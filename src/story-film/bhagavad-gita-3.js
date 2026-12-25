// 《薄伽梵歌》第 3 章，「讲成故事」的写法：阿周那盼着听到一句「那就别做了」，黑天却说没有人停得下来；他最后问是什么推着人做错事，才知道敌人不在对面。
// 人和战车在 people.js、gita-stage.js；这里只有这一章自己的布景。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  sit: { cx: 110, cy: 150, z: 1.3, plate: 0, tie: 0 },
  ring: { cx: 200, cy: 60, z: 1.1, born: 0, rain: 0, grow: 0, wheel: 0 },
  alone: { cx: 150, cy: 160, z: 1.7, dark: 0 },
  still: { cx: 200, cy: 150, z: 1.1 },
  king: { cx: 200, cy: 150, z: 1.05 },
  path: { cx: 190, cy: 160, z: 1.5, sit: 0 },
  world: { cx: 200, cy: 140, z: 1.2, stop: 0 },
  pots: { cx: 190, cy: 160, z: 1.15, join: 0 },
  river: { cx: 200, cy: 140, z: 0.95 },
  road: { cx: 120, cy: 160, z: 1.5, go: 0, out: 0 },
  beg: { cx: 200, cy: 150, z: 1.15 },
  push: { cx: 215, cy: 150, z: 1.2, grab: 0, grow: 0 },
  veils: { cx: 60, cy: 150, z: 1.3, one: 0, two: 0, three: 0 },
  fort: { cx: 190, cy: 120, z: 0.72, free: 0, self: 0, down: 0 },
};
export const BEATS = chain(START, [
  ['阿周那抬起头。他有点生气', 'field', 6, { cx: 176, cy: 152, z: 2, nod: -0.1, lean: 0.02 }],
  ['他坐在战车的车板上', 'field', 6, { cx: 200, cy: 146, z: 0.72, nod: 0.05 }],
  ['替他驾车的黑天', 'field', 6, { cx: 250, cy: 154, z: 1.9 }],
  ['如果你认为智慧比行动更好', 'field', 7, { cx: 206, cy: 160, z: 1.6, palm: 1, lean: 0.26, nod: -0.1 }],
  ['他的手还在抖', 'field', 7, { cx: 188, cy: 182, z: 3, lean: 0.2, nod: 0.1 }],
  ['有一句他没说出口', 'field', 6, { cx: 186, cy: 172, z: 2.1, palm: 0, nod: 0.45, lean: 0.2 }],
  ['这世上有两种修行之道', 'field', 7, { cx: 224, cy: 156, z: 1.55, tell: 1, nod: 0, lean: 0.1 }],
  ['没有人能哪怕一刻不做事', 'sit', 7, { cx: 268, cy: 146, z: 0.76 }],
  ['他闭着眼，盘腿坐得', 'sit', 6, { cx: 104, cy: 172, z: 1.9, plate: 0.25 }],
  ['他的心跟着那盘饼走了', 'sit', 7, { cx: 176, cy: 160, z: 1.4, plate: 1 }],
  ['隔壁的铁匠从早忙到晚', 'sit', 8, { cx: 452, cy: 162, z: 1.55 }],
  ['做了事，又会被那件事绑住', 'sit', 7, { cx: 458, cy: 178, z: 2.4, plate: 1, tie: 1 }],
  ['他讲起世界刚开始的时候', 'ring', 8, { born: 1, cy: 132, cx: 130 }],
  ['人把食物放进火里', 'ring', 7, { cx: 78, cy: 168, z: 2 }],
  ['食物靠雨水而生', 'ring', 7, { cx: 300, cy: 74, z: 1.25, rain: 1 }],
  ['雨落在田里，稻子长高', 'ring', 7, { cx: 330, cy: 186, z: 1.8, grow: 1 }],
  ['一圈接着一圈，像一个轮子', 'ring', 8, { cx: 200, cy: 116, z: 0.72, wheel: 1 }],
  ['有一个人不肯推这个轮子', 'alone', 6, { cx: 142, cy: 178, z: 2 }],
  ['只为自己做饭的恶人', 'alone', 8, { cx: 226, cy: 152, z: 1.02, dark: 1 }],
  ['阿周那看了一眼自己的车轮', 'field', 6, { cx: 158, cy: 212, z: 2.7, nod: 0.55, lean: 0.3 }],
  ['有没有人，可以什么都不用做呢', 'still', 8, { cx: 200, cy: 168, z: 1.6 }],
  ['阿周那等着。这样的人', 'field', 6, { cx: 184, cy: 150, z: 2.2, nod: -0.1, lean: 0.22 }],
  ['黑天却说起一个古时候的国王', 'king', 8, { cx: 215, cy: 156, z: 1.25 }],
  ['想一支夜里走山路的队伍', 'path', 7, { cx: 130, cy: 160, z: 1.05 }],
  ['他累了，坐下来', 'path', 8, { cx: 95, cy: 158, z: 0.85, sit: 1 }],
  ['阿周那回过神来', 'field', 7, { cx: 104, cy: 154, z: 1.2, nod: 0.3, lean: 0.15 }],
  ['在三界中我没有任何必须做的事', 'field', 7, { cx: 254, cy: 148, z: 2, tell: 1, aura: 0.6, nod: 0 }],
  ['如果我不行动，这些世界就会毁灭', 'world', 8, { cx: 200, cy: 146, z: 0.9, stop: 1 }],
  ['阿周那看着他手边的缰绳', 'field', 7, { cx: 284, cy: 190, z: 3 }],
  ['两个陶匠并排坐着', 'pots', 8, { cx: 212, cy: 166, z: 1.12 }],
  ['第二个陶匠没有笑话旁边的人', 'pots', 7, { cx: 190, cy: 180, z: 1.45, join: 1 }],
  ['黑天又往深处讲了一层', 'river', 7, { cx: 200, cy: 130, z: 0.8 }],
  ['河水推着一条小船往下走', 'river', 7, { cx: 212, cy: 178, z: 1.4 }],
  ['的错觉迷住的人，却以为', 'river', 7, { cx: 212, cy: 190, z: 2.7 }],
  ['阿周那低头看自己的手', 'field', 7, { cx: 188, cy: 184, z: 3.1, palm: 1, nod: 0.5, lean: 0.16 }],
  ['把一切行动都托付给我', 'field', 7, { cx: 216, cy: 154, z: 1.55, palm: 0, tell: 1, aura: 0.6, nod: 0 }],
  ['又是这一句，去战斗', 'field', 6, { cx: 216, cy: 200, z: 3, tell: 0, aura: 0, nod: 0.45, lean: 0.2 }],
  ['要当心的，是路边', 'road', 7, { cx: 165, cy: 164, z: 1.3, go: 0.5 }],
  ['一个捧着亮闪闪的东西', 'road', 8, { cx: 200, cy: 160, z: 1.45, out: 1 }],
  ['不要落入它们的掌控', 'road', 7, { cx: 330, cy: 156, z: 1.05, go: 1 }],
  ['阿周那是武士。就在刚才', 'beg', 7, { cx: 205, cy: 166, z: 1.5 }],
  ['风从两支军队中间吹过去', 'field', 6, { cx: 196, cy: 112, z: 1.05, nod: 0.3 }],
  ['是什么驱使人去犯罪', 'field', 6, { cx: 198, cy: 156, z: 1.85, palm: 1, nod: -0.08, lean: 0.24 }],
  ['明明知道那样东西不该拿', 'push', 8, { cx: 225, cy: 158, z: 1.5, grab: 1 }],
  ['黑天马上回答了', 'field', 6, { cx: 262, cy: 146, z: 2.4, tell: 1 }],
  ['像火一样永远填不满', 'push', 8, { cx: 178, cy: 142, z: 1.15, grab: 1, grow: 1 }],
  ['它还会把东西遮起来', 'veils', 7, { cx: 60, cy: 164, z: 1.5, one: 1 }],
  ['镜子被灰尘遮住', 'veils', 7, { cx: 345, cy: 158, z: 1.6, two: 1 }],
  ['胎儿被胎膜包住', 'veils', 7, { cx: 640, cy: 140, z: 1.3, three: 1 }],
  ['阿周那望向对面的军队', 'field', 7, { cx: 292, cy: 152, z: 1.05, nod: -0.02, lean: 0.06 }],
  ['据说是它的据点', 'fort', 8, { cx: 190, cy: 128, z: 0.9 }],
  ['眼睛、耳朵听它的', 'field', 7, { cx: 170, cy: 158, z: 2.3, dusk: 0.9, chest: 1, tangle: 0.7, nod: 0.4, lean: 0.26 }],
  ['你先控制住感官', 'fort', 6, { cx: 70, cy: 176, z: 1.6, free: 1 }],
  ['他抬起手，一层一层往上指', 'fort', 8, { cx: 234, cy: 118, z: 1.35 }],
  ['而比理智还高的，就是那一位', 'fort', 7, { cx: 366, cy: 20, z: 1.4, self: 1 }],
  ['用自己稳住自己', 'fort', 8, { cx: 210, cy: 104, z: 0.82, down: 1 }],
  ['阿周那低下头，看着自己的胸口', 'field', 7, { cx: 170, cy: 166, z: 2.7, nod: 0.5, lean: 0.1, chest: 1, spark: 0.45 }],
  ['他本来只想问清楚', 'field', 7, { cx: 214, cy: 146, z: 0.78, nod: 0.1, chest: 0, spark: 0.4 }],
  ['弓还在车板上', 'field', 6, { cx: 214, cy: 205, z: 3.4, spark: 0, nod: 0.4, lean: 0.16 }],
  ['黑天转过身去，把缰绳理顺', 'field', 7, { cx: 246, cy: 150, z: 1.5, turn: 0, nod: -0.05, lean: 0.08 }],
]);

const hex = (c) => [1, 3, 5].map((n) => parseInt(c.slice(n, n + 2), 16));
const mix = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, n) => Math.round(lerp(v, q[n], cl(k)))).join(',')})`; };
const mod = (x, m) => ((x % m) + m) % m;

const LOOKS = {
  // 阿周那想象里去讨饭的自己：没有冠，没有甲
  beggar: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#c9a26a', cloth: '#b9a488', shade: '#988468', sash: '#8d6a4a' },
  miser: { skin: '#a56b45', hair: '#241a22', top: '#6b3a5c', edge: '#e8d3a0', cloth: '#8a5a48', shade: '#6d4438', sash: '#c98a3c', bun: 1 },
  greed: { skin: '#7d4f3a', hair: '#161118', top: '#6b5a22', edge: '#f4cf7d', cloth: '#54461f', shade: '#3f3518', sash: '#e0a040', turban: '#c99a35' },
  hate: { skin: '#74442f', hair: '#161118', top: '#5e2026', edge: '#8a4a4a', cloth: '#471a22', shade: '#36131a', sash: '#c2413c', turban: '#a0323a' },
  enemy: { skin: '#3a1420', hair: '#1c0a14', top: '#8f2530', edge: '#e8602c', cloth: '#5c1a26', shade: '#43121c', sash: '#e8602c', turban: '#b83038' },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, cam, stars, ridge, flat } = S;
  const cow = (x, y, k, f = 1, c = '#efe3cf', d = '#cdbba3') => put(x, y, k, () => { for (const [u, q] of [[-16, d], [12, d], [-22, c], [18, c]]) limb([[u, -20], [u, -2]], q, 6); limb([[-27, -36], [-34, -16]], d, 3); oval(0, -31, 28, 14, c); oval(-6, -34, 9, 6, d); oval(32, -41, 10, 8, c); limb([[27, -48], [22, -59]], '#8a6a4a', 2.6); limb([[34, -48], [39, -59]], '#8a6a4a', 2.6); }, 0, f);
  const pot = (x, y, k, c = '#c2713f') => put(x, y, k, () => { poly([[-5, -24], [5, -24], [6, -19], [13, -12], [12, -4], [6, 0], [-6, 0], [-12, -4], [-13, -12], [-6, -19]], c); limb([[-7, -24], [7, -24]], '#e0a06a', 3); limb([[-12, -11], [12, -11]], '#e0a06a', 1.4); });
  const altar = (x, y, h, now) => { for (let n = 0; n < 3; n++) box(x - 22 - n * 6, y - 26 + n * 9, 44 + n * 12, 9, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(x, y - 26, 36, h, now); };
  const cloud = (x, y, k, c, d) => { for (const [u, v, a, b] of [[0, 6, 54, 15], [-26, -3, 24, 17], [22, -5, 28, 19], [-2, -12, 27, 20]]) oval(x + u * k, y + v * k, a * k, b * k, d); for (const [u, v, a, b] of [[0, 2, 50, 12], [-26, -7, 21, 14], [22, -9, 25, 16], [-2, -16, 24, 17]]) oval(x + u * k, y + v * k, a * k, b * k, c); };
  let walked = 0, was = 0;

  return {
    // 问那句话的时候，摊着的手在抖
    field(o) { const shake = o.B.at.startsWith('他的手还在抖') ? 0.07 * Math.sin(o.now * 23) + 0.04 * Math.sin(o.now * 31) : 0; S.field({ ...o, p: { ...o.p, palm: o.p.palm + shake } }); },

    /** 一条村街：打坐的人心跟着甜饼走了；隔壁的铁匠一直在打铁 */
    sit({ s, now, p, B }) {
      const v = cam(p, now); wash(['#4d7fa6', '#9cc3c4', '#f3dcae']); lens(v, 0.3, () => ridge(188, 26, '#8fb2a6', 0.012, 2)); lens(v, 0.55, () => { ridge(206, 14, '#739878', 0.02, 1); hut(-90, 214, 1.1); hut(236, 214, 1); hut(640, 214, 1.1); });
      lens(v, 1, () => {
        flat(228, '#b58a5e'); for (let n = 0; n < 40; n++) limb([[-420 + RN[n] * 1300, 238 + RN[n + 50] * 60], [-408 + RN[n] * 1300, 238 + RN[n + 50] * 60]], '#a47a50', 2);
        tree(40, 230, 1.5, '#4c8a5c', '#3c744c'); oval(112, 232, 44, 5, '#8f3b38'); oval(112, 231, 38, 3.6, '#c96a4c');
        // 端着甜饼走过去的人，和他追出去的心
        const px = lerp(-10, 268, p.plate), going = s < 3 && p.plate > 0.01 && p.plate < 0.985, tx = lerp(112, 224, ramp(p.plate, 0.45, 1));
        person('man', 112, 231, { sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now * 1.4) * 0.5 });
        const plate = () => { person('woman', px, 234, { step: going ? now * 7 : null, h1: [27, -56], h2: [22, -54] }); const qx = px + 29, qy = 176; oval(qx, qy, 17, 4, '#d8a045'); for (const [a, b] of [[-9, -4], [0, -5], [9, -4], [-4, -10], [5, -10]]) oval(qx + a, qy + b, 5.4, 4.4, '#f0b45c'); for (let n = 0; n < 3; n++) { const u = mod(now * 0.4 + n / 3, 1); limb([[qx - 7 + n * 7, qy - 16 - u * 18], [qx - 5 + n * 7 + Math.sin(now * 2 + n) * 2, qy - 23 - u * 18]], `rgba(255,248,228,${0.7 * (1 - u)})`, 2.4); } };
        const heart = ramp(p.plate, 0.45, 0.65);
        if (heart > 0.01) { for (let n = 0; n < 9; n++) { const u = n / 9; oval(lerp(118, tx - 6, u), 186 - Math.sin(u * Math.PI) * 10 + Math.sin(now * 3 + n) * 1.5, 2, 2, `rgba(255,244,200,${0.8 * heart})`); } glow(tx, 180, 50, 0.5 * heart, '255,240,180'); fade(0.55 * heart, () => person('man', tx, 234, { step: going ? now * 7 : null, lean: 0.24, h1: [34, -58], h2: [28, -54] })); }
        plate();
        // 铁匠铺
        box(384, 118, 8, 112, '#6d4a38'); box(540, 118, 8, 112, '#6d4a38'); box(392, 150, 148, 80, '#8f6a50'); poly([[366, 124], [466, 82], [568, 124]], '#7a4a3a'); limb([[366, 124], [466, 82], [568, 124]], '#a56a4a', 3);
        box(506, 190, 34, 40, '#5d463c'); blaze(523, 192, 24, 24 + 4 * Math.sin(now * 3), now); for (const u of [406, 420, 434]) limb([[u, 142], [u, 160]], '#4a3a3a', 3);
        box(466, 206, 22, 24, '#5a3a2c', 2); poly([[452, 198], [498, 198], [490, 207], [464, 207]], '#4a4a56'); limb([[468, 196], [492, 196]], '#ff9a4a', 4);
        const t = mod(now * 0.95, 1), up = t < 0.62 ? Math.sin((t / 0.62) * Math.PI * 0.5) : 1 - ramp(t, 0.62, 0.74), hx = lerp(30, 20, up), hy = lerp(-42, -82, up), sx = 436;
        person('smith', sx, 231, { lean: lerp(0.26, 0.06, up), nod: 0.14, h1: [hx, hy], h2: [28, -36] }); limb([[sx + hx, 231 + hy], [sx + hx + lerp(15, 3, up), 231 + hy - lerp(1, 17, up)]], '#a0703f', 3.6); put(sx + hx + lerp(16, 4, up), 231 + hy - lerp(0, 19, up), 1, () => box(-6, -8, 12, 15, '#3e4048', 2), lerp(0, -1.1, up));
        const hit = t > 0.72 ? 1 - (t - 0.72) / 0.28 : 0; if (hit > 0.02) { glow(481, 194, 34, 0.8 * hit, '255,190,100'); for (let n = 0; n < 8; n++) { const a = Math.PI + (n / 7) * Math.PI, r = (1 - hit) * 30 + 5; oval(481 + Math.cos(a) * r, 194 + Math.sin(a) * r * 0.8, 1.7, 1.7, `rgba(255,214,120,${hit})`); } }
        // 甜饼的香味飘过来
        if (B.at.startsWith('隔壁')) for (let n = 0; n < 5; n++) { const u = mod(now * 0.14 + n / 5, 1), x = lerp(330, 446, u), y = 150 + Math.sin(u * 9 + n) * 6; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 7, y - 8, x + 15, y + 8, x + 23, y); g.strokeStyle = `rgba(255,248,226,${0.75 * Math.sin(Math.PI * u)})`; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); }
        // 做出来的事反过来绑住他
        if (p.tie > 0.02) fade(p.tie, () => { const rope = (f) => { for (const [c, w] of [['#4a2f66', 5], ['#a585c8', 1.8]]) { g.beginPath(); f(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); } }; rope(() => { g.moveTo(sx + 10, 190); g.quadraticCurveTo(sx + 20, 234 + Math.sin(now * 1.6) * 2, 466, 219); }); for (let n = 0; n < 3; n++) { rope(() => { g.moveTo(sx - 9, 183 + n * 6); g.quadraticCurveTo(sx + 1, 187 + n * 6, sx + 11, 182 + n * 6); }); rope(() => { g.moveTo(465, 213 + n * 5); g.quadraticCurveTo(477, 217 + n * 5, 489, 212 + n * 5); }); } });
      });
    },

    /** 祭火的烟升成云，云落成雨，雨长出稻子，稻子煮成饭，又分一份回到火里 */
    ring({ now, p }) {
      const v = cam(p, now), b = p.born; wash([mix('#1a1640', '#3a5f8c', b), mix('#4a3468', '#8fb0b8', b), mix('#a86a6a', '#f0cf9c', b)]); lens(v, 0.2, () => stars(0.9 * (1 - b), now)); lens(v, 0.4, () => ridge(196, 26, mix('#3a2c55', '#7d9d98', b), 0.012, 3));
      lens(v, 1, () => {
        flat(228, mix('#33283f', '#7a8a55', b));
        // 轮子
        if (p.wheel > 0.02) fade(0.62 * p.wheel, () => { const r = 122, x = 200, y = 108, t0 = now * 0.25, hoop = (q, w, c) => { g.beginPath(); g.arc(x, y, q, 0, TAU); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }; for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + t0, c = Math.cos(t), d = Math.sin(t); poly([[x + c * 22 - d * 6, y + d * 22 + c * 6], [x + c * r - d * 3, y + d * r + c * 3], [x + c * r + d * 3, y + d * r - c * 3], [x + c * 22 + d * 6, y + d * 22 - c * 6]], '#b87a44'); } hoop(r, 17, '#8a4f35'); hoop(r, 11, '#c9843f'); hoop(r + 8, 2.4, '#f4cf7d'); for (let n = 0; n < 10; n++) { const t = ((n + 0.5) / 10) * TAU + t0; limb([[x + Math.cos(t) * (r - 6), y + Math.sin(t) * (r - 6)], [x + Math.cos(t) * (r + 6), y + Math.sin(t) * (r + 6)]], '#8a4f35', 2.4); } oval(x, y, 27, 27, '#8a4f35'); oval(x, y, 21, 21, '#c9843f'); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + t0; oval(x + Math.cos(t) * 13, y + Math.sin(t) * 13, 2.4, 2.4, '#8a4f35'); } });
        // 诸神：云上的几点光
        glow(200, -10, 190, 0.35 + 0.3 * (1 - b), '255,226,160'); for (const [x, y, k] of [[150, 6, 1], [212, -8, 1.25], [300, 12, 1.15], [372, 4, 0.8]]) cloud(x + Math.sin(now * 0.3 + x) * 3, y, k, mix('#f6e6d0', '#8f9fb8', p.rain * (x > 250 ? 1 : 0.25)), mix('#d9bfae', '#6f7f9c', p.rain * (x > 250 ? 1 : 0.25))); for (let n = 0; n < 6; n++) { const x = 146 + n * 30, y = -30 - 12 * Math.sin(n * 1.9) + Math.sin(now + n) * 2; glow(x, y, 26, 0.8, '255,232,160'); oval(x, y, 4.4, 4.4, '#fff3cc'); }
        // 生主造众生：一束光落到火坛
        if (b < 0.995) { const a = Math.sin(Math.PI * cl(b)); poly([[90, -40], [130, -40], [150, 226], [20, 226]], `rgba(255,236,180,${0.4 * a})`); }
        // 烟往上走
        for (let n = 0; n < 12; n++) { const u = mod(now * 0.07 + n / 12, 1); oval(84 + u * u * 74 + Math.sin(u * 8 + n) * 5, 184 - u * 170, 4 + u * 15, 4 + u * 13, `rgba(238,228,224,${0.34 * b * Math.sin(Math.PI * u)})`); }
        fade(b, () => { altar(84, 230, 34 + 8 * Math.sin(now * 2), now); person('priest', 22, 232, { sit: 1, seat: 12, lean: 0.24, h1: [38, -42], h2: [34, -37], nod: 0.05 }); oval(62, 189, 10, 3.6, '#d8a045'); oval(62, 186, 7.4, 3.6, '#fbf3dc'); for (let n = 0; n < 4; n++) { const u = mod(now * 0.7 + n / 4, 1); oval(70 + u * 10, 188 + u * u * 10, 1.7, 1.7, `rgba(255,248,220,${1 - u})`); } });
        // 田和雨
        fade(b, () => { poly([[258, 230], [420, 230], [446, 330], [240, 330]], '#5f9aa0'); limb([[258, 230], [420, 230]], '#8a6a44', 4); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const x = 262 + n * 15 + r * 4, y = 240 + r * 17, h = lerp(9, 34, p.grow) * (0.9 + RN[n + r * 11] * 0.2), q = Math.sin(now * 1.3 + n * 0.6) * 1.6; limb([[x, y], [x + q, y - h]], '#5aa653', 2.2); limb([[x, y - h * 0.4], [x + 5, y - h * 0.8]], '#79c065', 1.8); limb([[x, y - h * 0.4], [x - 5, y - h * 0.8]], '#79c065', 1.8); if (p.grow > 0.4) { const e = ramp(p.grow, 0.4, 1); limb([[x + q, y - h], [x + q + 5 * e, y - h + 7 * e]], '#f0c75a', 3.4 * e); } } });
        if (p.rain > 0.02) for (let n = 0; n < 44; n++) { const y = mod(RN[n] * 220 + now * 210, 220); limb([[252 + RN[n + 40] * 160, 14 + y], [250 + RN[n + 40] * 160, 27 + y]], `rgba(214,238,250,${0.75 * p.rain})`, 1.6); }
        // 一家人的饭：先分一份出来
        fade(b, () => { blaze(186, 232, 18, 13, now + 2); put(186, 224, 1, () => { poly([[-15, -18], [15, -18], [17, -6], [9, 2], [-9, 2], [-17, -6]], '#4a3a40'); limb([[-17, -18], [17, -18]], '#8a7a7a', 3); oval(0, -19, 12, 3, '#fbf3dc'); }); person('woman2', 222, 232, { k: 0.86, face: -1, sit: 1, seat: 11, legs: 'cross', h1: [28, -38] }); person('child', 150, 233, { k: 0.62, sit: 1, seat: 9, legs: 'cross', h1: [24, -30] }); });
      });
    },

    /** 关着门一个人吃；门外站着没吃的人 */
    alone({ now, p }) {
      const v = cam(p, now), d = p.dark; wash(['#141434', '#2c2a56', '#5a4668']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.45, () => ridge(204, 26, '#2a2546', 0.013, 1));
      lens(v, 1, () => {
        flat(230, '#3c3347'); box(58, 96, 206, 134, mix('#c98a52', '#4a2f48', d * 0.75)); glow(150, 190, 110, 0.7 * (1 - d * 0.8), '255,206,130'); poly([[34, 104], [160, 34], [288, 104]], '#5a3d38'); limb([[34, 104], [160, 34], [288, 104]], '#7d5a48', 4); box(54, 96, 9, 134, '#5a3d38'); box(256, 96, 12, 134, '#5a3d38'); box(262, 142, 9, 88, '#8a5f45', 1); limb([[256, 180], [276, 180]], '#d8a045', 5);
        for (const [x, y] of [[84, 128], [106, 128], [84, 146], [106, 146]]) { pot(x, y + 6, 0.62, '#a05a38'); } limb([[72, 133], [120, 133]], '#5a3d38', 3); limb([[72, 151], [120, 151]], '#5a3d38', 3);
        oval(130, 232, 60, 4.6, '#7a2f3a'); const e = 0.5 + 0.5 * Math.sin(now * 2.2); person('miser', 118, 231, { sit: 1, seat: 10, legs: 'cross', lean: lerp(0.3, 0.14, e), nod: 0.16, h1: [lerp(38, 17, e), lerp(-26, -56, e)], h2: [34, -20] });
        put(166, 231, 1, () => { poly([[-24, -24], [24, -24], [27, -9], [15, 0], [-15, 0], [-27, -9]], '#4a3a40'); limb([[-26, -24], [26, -24]], '#a08a80', 3.4); for (const [a, b, r] of [[-12, -27, 9], [0, -31, 11], [12, -27, 9]]) oval(a, b, r, 7, mix('#fbf3dc', '#6a4a72', d)); });
        for (let n = 0; n < 8; n++) { const u = mod(now * 0.22 + n / 8, 1); oval(166 + Math.sin(u * 6 + n * 2) * (6 + u * 10) - u * 24 * d, 198 - u * 62, 3 + u * 8, 3 + u * 8, d > 0.4 ? `rgba(58,28,72,${0.55 * d * Math.sin(Math.PI * u)})` : `rgba(255,246,226,${0.35 * (1 - d) * Math.sin(Math.PI * u)})`); }
        person('woman', 312, 232, { k: 0.95, face: -1, nod: 0.22, h1: [24, -44], h2: [19, -41] }); oval(290, 189, 8, 3.4, '#c9975a'); person('child', 338, 232, { k: 0.62, face: -1, nod: -0.05 }); person('elder', 372, 232, { k: 0.95, face: -1, lean: 0.24, nod: 0.12, h1: [28, -46] }); limb([[345, 188], [343, 232]], '#a0703f', 3);
      });
    },

    /** 什么都不缺的人：湖水不动，他也不动，心里有一点光 */
    still({ now, p }) {
      const v = cam(p, now); wash(['#0f1838', '#28406c', '#7d8fa8']); lens(v, 0.15, () => { stars(0.9, now); oval(310, 58, 20, 20, '#fbf3dc'); glow(310, 58, 80, 0.5, '240,240,220'); }); lens(v, 0.4, () => { ridge(186, 44, '#33456a', 0.011, 2); });
      lens(v, 1, () => {
        box(-1600, 196, 3600, 500, '#3c5c82'); for (let n = 0; n < 9; n++) limb([[316 - 20 + n * 1.6, 201 + n * 5], [316 + 20 - n * 1.6, 201 + n * 5]], `rgba(251,243,220,${0.5 - n * 0.045})`, 2); for (let n = 0; n < 16; n++) limb([[-300 + RN[n] * 1000, 200 + RN[n + 20] * 30], [-272 + RN[n] * 1000, 200 + RN[n + 20] * 30]], 'rgba(170,200,226,.25)', 1.4);
        poly([[-1600, 900], [-1600, 244], [40, 236], [130, 226], [262, 226], [350, 240], [2000, 262], [2000, 900]], '#2f4a4a'); tree(92, 232, 1.5, '#2f5a5a', '#254a4c');
        const b = Math.sin(now * 0.9) * 0.9; person('monk', 200, 230, { k: 1.1, sit: 1, seat: 10, legs: 'cross', breath: b }); glow(201, 190, 40 + b * 3, 0.85, '255,232,170'); g.beginPath(); g.moveTo(202, 183); g.quadraticCurveTo(209, 194, 202, 200); g.quadraticCurveTo(195, 194, 202, 183); g.fillStyle = '#fff6d8'; g.fill();
        for (let n = 0; n < 9; n++) { const u = mod(now * 0.07 + RN[n], 1); oval(70 + RN[n + 30] * 260, 220 - u * 90, 1.4, 1.4, `rgba(255,240,180,${0.7 * Math.sin(Math.PI * u)})`); }
      });
    },

    /** 遮那迦王坐在殿上听人说事：两个人为一头牛争 */
    king({ now, p }) {
      const v = cam(p, now); wash(['#5a3a5c', '#a5604f', '#f0b87a']); lens(v, 0.4, () => { for (let n = -4; n < 9; n++) { const x = -30 + n * 92; box(x, -200, 22, 430, '#8a4a4c'); box(x - 6, -40, 34, 9, '#b0685a'); box(x - 7, 208, 36, 14, '#b0685a'); } });
      lens(v, 1, () => {
        flat(230, '#6e3f42'); poly([[70, 230], [380, 230], [450, 330], [0, 330]], '#a5463c'); limb([[70, 230], [0, 330]], '#f4cf7d', 2); limb([[380, 230], [450, 330]], '#f4cf7d', 2); box(50, 214, 112, 17, '#7d4a3a'); box(62, 200, 88, 16, '#96604a'); poly([[66, 200], [66, 118], [88, 100], [110, 118], [110, 200]], '#2f6b6a'); limb([[66, 200], [66, 118], [88, 100], [110, 118]], '#f4cf7d', 3);
        const who = Math.sin(now * 0.9); person('king', 102, 200, { sit: 1, seat: 22, lean: 0.14, nod: 0.06 + 0.04 * who, breath: Math.sin(now * 1.3) * 0.5, h1: [31, -48 - 3 * who], h2: [18, -30] });
        cow(352, 234, 1, -1); person('farmer', 214, 233, { face: -1, k: 0.98, h1: [30, -56 + 6 * Math.max(0, who)], h2: [12, -42] }); person('smith', 276, 233, { face: -1, k: 0.98, h1: [30, -56 + 6 * Math.max(0, -who)], h2: [-24, -46] }); limb([[300, 188], [322, 196]], '#c9975a', 2);
        { const hx = 214 - 29.4, hy = 233 - (56 - 6 * Math.max(0, who)) * 0.98; for (let n = 0; n < 5; n++) limb([[hx, hy], [hx - 8 + n * 4, hy - 9], [hx - 15 + n * 7, hy - 14 + Math.abs(n - 2) * 5]], n % 2 ? '#5aa653' : '#d9b45a', 2.2); }
      });
    },

    /** 夜里走山路：前面的人提灯；他坐下，后面一个个坐下 */
    path({ now, p }) {
      const v = cam(p, now); walked += cl(now - was, 0, 0.1) * 24 * (1 - ramp(p.sit, 0, 0.12)); was = now; const st = p.sit < 0.1;
      wash(['#0e1230', '#262a58', '#55487a']); lens(v, 0.12, () => { stars(1, now); }); lens(v, 0.3, () => ridge(170, 60, '#2a2c56', 0.01, walked * 0.001)); lens(v, 0.55, () => ridge(206, 50, '#23244a', 0.012, 2 + walked * 0.004));
      const Y = (x) => 224 - (x - 200) * 0.14 + 4 * Math.sin((x + walked) * 0.021);
      lens(v, 1, () => {
        const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, Y(x)]); q.push([1900, 1100]); poly(q, '#3d3654'); for (let x = -600; x < 900; x += 25) limb([[x, Y(x) + 3], [x + 25, Y(x + 25) + 3]], '#6a5a78', 5);
        for (let n = 0; n < 7; n++) { const x = mod(n * 190 - walked, 1330) - 480; put(x, Y(x) + 26, 1, () => poly([[-20, 6], [-13, -9], [2, -14], [17, -5], [22, 6]], '#574c70')); }
        const X = 262, WHO = ['man', 'farmer', 'woman', 'child', 'smith', 'woman2', 'monk', 'king2', 'man', 'farmer'];
        for (let i = 9; i >= 0; i--) { const x = X - i * 44, s1 = ramp(p.sit, 0.06 + i * 0.08, 0.2 + i * 0.08), k = WHO[i] === 'child' ? 0.66 : 0.92; person(WHO[i], x, Y(x) + 2, { k, sit: s1, seat: 12, step: st && s1 < 0.01 ? now * 4.6 + i * 1.7 : null, lean: st ? 0.08 : 0.12 * s1, nod: 0.2 * s1, h1: i === 0 ? [lerp(32, 28, s1), lerp(-56, -22, s1)] : null }); }
        const s0 = ramp(p.sit, 0.06, 0.2), lx = X + lerp(33, 32, s0) * 0.95, ly = Y(X) + lerp(-44, -1, s0) + (st ? Math.sin(now * 4.6) * 1.4 : 0); limb([[lx, ly - 12], [lx, ly - 3]], '#d8a045', 1.6); glow(X - 40, 190, 130, 0.35, '255,200,120'); oil(lx, ly, 1.25, now, 1);
      });
    },

    /** 有人在做，世界才在动；一停，天暗、水断、田裂 */
    world({ now, p }) {
      const v = cam(p, now), d = p.stop, live = 1 - ramp(d, 0.1, 0.7), m = (a, b) => mix(a, b, d);
      wash([m('#3f86b8', '#0f0b1c'), m('#9fd0d0', '#2a1a30'), m('#f7dfa6', '#5a2f38')]); lens(v, 0.15, () => { const y = lerp(66, 176, d); glow(296, y, 130, 0.8 * (1 - d * 0.8), '255,226,150'); oval(296, y, 24, 24, m('#fff0b8', '#7a2f34')); for (const [x, y1, w] of [[60, 56, 1], [190, 30, 0.8], [430, 70, 1.1]]) cloud(x + Math.sin(now * 0.25 + x) * 8, y1, w, m('#ffffff', '#3a2c40'), m('#d3e6e6', '#2a1e30')); });
      lens(v, 0.4, () => ridge(188, 44, m('#6fa596', '#2f2034'), 0.012, 2)); lens(v, 0.7, () => ridge(206, 22, m('#5f9a6c', '#352333'), 0.018, 5));
      lens(v, 1, () => {
        flat(214, m('#79ab5a', '#4a3438')); poly([[196, 212], [222, 212], [262, 250], [330, 330], [450, 700], [60, 700], [120, 330], [168, 250]], m('#4f9ac4', '#5a4245'));
        if (live > 0.02) for (let n = 0; n < 16; n++) { const u = mod(now * 0.16 + n / 16, 1), y = 214 + u * u * 120, w = 8 + u * 50; limb([[209 + (RN[n] - 0.5) * w * 1.4, y], [209 + (RN[n] - 0.5) * w * 1.4 + 6 + u * 14, y]], `rgba(226,246,252,${0.8 * live})`, 1.4 + u * 1.6); }
        for (let n = 0; n < 11; n++) { const c = ramp(d, 0.4 + RN[n] * 0.3, 1), x = -120 + n * 62 + RN[n + 9] * 20, y = 236 + RN[n + 30] * 40; if (c > 0.02) limb([[x, y], [x + 15 * c, y + 7 * c], [x + 21 * c, y + 19 * c], [x + 38 * c, y + 24 * c]], '#21131d', 2.6); }
        for (const [x, y, k] of [[34, 226, 1.15], [96, 220, 0.8], [330, 222, 1], [414, 230, 1.3]]) { fade(live, () => tree(x, y, k, '#4c9a58', '#3a8049')); fade(1 - live, () => put(x, y, k, () => { poly([[-7, 0], [-4, -50], [5, -50], [9, 0]], '#2c1c28'); for (const [a, b] of [[-24, -78], [26, -80], [2, -96], [-34, -60], [36, -62]]) limb([[0, -44], [a * 0.5, -62], [a, b]], '#2c1c28', 4); })); }
        hut(276, 226, 0.9, live); hut(140, 222, 0.7, live); fade(live, () => { person('farmer', 74, 240, { k: 0.66, lean: 0.3 + 0.14 * Math.sin(now * 2), h1: [30, -34 + 8 * Math.sin(now * 2)], h2: [24, -34] }); cow(368, 244, 0.7, -1); person('woman', 310, 242, { k: 0.62, step: now * 4, h1: [20, -50] }); });
        for (let n = 0; n < 6; n++) { const x = 90 + mod(now * 16 + n * 40, 260), y = 88 + Math.sin(n * 2 + now) * 10, f = Math.sin(now * 7 + n) * 4; limb([[x - 6, y - f], [x, y], [x + 6, y - f]], `rgba(60,50,80,${0.8 * live})`, 1.8); }
      });
    },

    /** 两个陶匠：一个抱着刚做好的等人夸，一个放下，再做下一只 */
    pots({ now, p }) {
      const v = cam(p, now), j = p.join; wash(['#5f86a0', '#b7c4ac', '#f4d9a4']); lens(v, 0.35, () => ridge(196, 24, '#8fa88f', 0.013, 4));
      lens(v, 1, () => {
        flat(230, '#a87a52'); for (const x of [30, 206, 384]) box(x, 70, 7, 160, '#6d4a38'); poly([[-4, 84], [40, 48], [376, 48], [420, 84]], '#b08a4a'); for (let n = 0; n < 21; n++) limb([[4 + n * 20, 84], [40 + n * 16.4, 50]], '#94723a', 2); limb([[-4, 84], [420, 84]], '#7d5f30', 4);
        for (const [y, r] of [[142, 4]]) for (let n = 0; n < r; n++) { pot(236 + n * 30, y, 0.8, n % 2 ? '#b8683a' : '#a85a34'); } limb([[222, 143], [342, 143]], '#6d4a38', 4);
        const wheel = (x, h) => { box(x - 4, 214, 8, 16, '#5a3a2c'); oval(x, 214, 26, 6, '#7d5a48'); oval(x, 211.5, 26, 6, '#a07a60'); for (let n = 0; n < 3; n++) { const t = now * 6 + n * 2.1; oval(x + Math.cos(t) * 19, 211.5 + Math.sin(t) * 4, 2, 1, '#c9a484'); } put(x, 211, 1, () => { const w = 9 + 1.2 * Math.sin(now * 2); poly([[-6, -h], [6, -h], [w + 2, -h * 0.5], [8, 0], [-8, 0], [-w - 2, -h * 0.5]], '#b87a52'); oval(0, -h, 6, 2, '#8a5638'); }); };
        // 左：抱着，张望；后来也埋头做起来
        const a = Math.sin(now * 1.1); wheel(122, lerp(4, 20, j)); person('smith', 78, 231, { sit: 1, seat: 12, legs: 'cross', lean: lerp(-0.06, 0.2, j), nod: lerp(-0.12 + 0.12 * a, 0.2, j), h1: [lerp(23, 34, j), lerp(-37, -31, j)], h2: [lerp(17, 30, j), lerp(-25, -27, j)] }); fade(1 - j, () => pot(97, 212, 1.05, '#d08048')); fade(j, () => pot(38, 231, 1.05, '#d08048'));
        // 右：手没停过，身边一只一只多起来
        const h = 10 + 12 * mod(now * 0.2, 1); wheel(292, h); person('farmer', 248, 231, { sit: 1, seat: 12, legs: 'cross', lean: 0.2, nod: 0.18, h1: [35 + Math.sin(now * 3) * 1.4, -29 - h * 0.4], h2: [31, -27] }); for (const [x, y] of [[336, 231], [362, 232], [349, 244], [377, 245]]) pot(x, y, 0.95); glow(262, 184, 50, 0.4, '255,244,200');
      });
    },

    /** 大河推着小船；船上的孩子以为是自己划的 */
    river({ now, p }) {
      const v = cam(p, now); wash(['#3d6d98', '#8fbcc0', '#f2dcab']); lens(v, 0.12, () => { glow(90, 60, 120, 0.7, '255,240,190'); for (const [x, y, k] of [[0, 40, 1.1], [210, 22, 0.9], [420, 52, 1.2], [-240, 30, 1]]) cloud(mod(x + now * 9 + 400, 1200) - 400, y, k, '#ffffff', '#d5e6e2'); }); lens(v, 0.3, () => ridge(160, 44, '#7fa7a0', 0.011, now * 0.02));
      lens(v, 1, () => {
        const T = now * 26; poly([[-1600, 166], [2000, 166], [2000, 190], [-1600, 190]], '#5f8f5c'); for (let n = 0; n < 12; n++) { const x = mod(n * 130 - T, 1560) - 580; tree(x, 172, 0.55 + RN[n] * 0.3, n % 2 ? '#4c8a5c' : '#5a9a60', '#3c744c'); }
        box(-1600, 176, 3600, 900, '#3f86ac'); box(-1600, 176, 3600, 7, '#8fc4d4'); for (let n = 0; n < 60; n++) { const y = 184 + RN[n] * 130, sp = 0.6 + (y - 184) / 90, x = mod(RN[n + 70] * 1700 + now * 52 * sp, 1700) - 640, w = 16 + sp * 26; limb([[x, y], [x + w * 0.5, y - 2], [x + w, y]], n % 3 ? 'rgba(200,232,242,.55)' : '#2f7096', 1.6 + sp); }
        const b = Math.sin(now * 1.9) * 1.8, o = Math.sin(now * 5); put(204, 216 + b, 0.92, () => { person('child', -6, 2, { k: 0.74, sit: 1, seat: 9, lean: 0.12, nod: -0.12, h1: [30 + o * 5, -34 - o * 3], h2: [16, -56 + o * 4] }); poly([[-46, -9], [48, -11], [34, 13], [-32, 13]], '#8a4f35'); limb([[-46, -9], [48, -11]], '#f4cf7d', 3); limb([[17 + o * 3.7, -24 - o * 2], [38 + o * 5, 15]], '#8a6a3a', 2); limb([[33 + o * 4, 6], [40 + o * 4, 2]], '#8a6a3a', 1.6); }, 0.03 * Math.sin(now * 1.3)); for (let n = 0; n < 3; n++) { const u = mod(now * 0.6 + n / 3, 1); limb([[158 - u * 40, 229 + b * 0.4 + n * 2], [172 - u * 30, 228 + b * 0.4 + n * 2]], `rgba(230,246,250,${0.8 * (1 - u)})`, 2); }
        // 近处的水面，盖住船底
        g.beginPath(); g.moveTo(-700, 700); for (let x = -700; x <= 1100; x += 14) g.lineTo(x, 226 + Math.sin(x * 0.035 - now * 2.2) * 2); g.lineTo(1100, 700); g.closePath(); g.fillStyle = 'rgba(52,118,156,.72)'; g.fill(); for (let n = 0; n < 26; n++) { const y = 234 + RN[n + 140] * 90, x = mod(RN[n + 170] * 1500 + now * 96, 1500) - 540; limb([[x, y], [x + 26, y - 2], [x + 50, y]], 'rgba(206,236,244,.5)', 2.4); }
      });
    },

    /** 夜路：草丛里两个贼，一个拿亮东西引他，一个跳出来吓他 */
    road({ now, p }) {
      const v = cam(p, now), x = lerp(60, 206, cl(p.go * 2)) + 230 * cl(p.go * 2 - 1), walk = (p.go > 0.005 && p.go < 0.49) || (p.go > 0.51 && p.go < 0.99), scare = p.out * (1 - ramp(p.go, 0.5, 0.75));
      wash(['#0c1230', '#22305a', '#4c5678']); lens(v, 0.15, () => { stars(1, now); oval(70, 40, 15, 15, '#f3ecd6'); oval(76, 36, 14, 14, '#1a2548'); }); lens(v, 0.45, () => { ridge(200, 40, '#1f2c4c', 0.012, 4); }); lens(v, 0.8, () => { for (const [a, k] of [[-60, 1.5], [40, 1.1], [330, 1.6], [470, 1.2], [600, 1.5]]) tree(a, 226, k, '#24464c', '#1b373e'); });
      lens(v, 1, () => {
        flat(222, '#29434a'); poly([[-1600, 230], [2000, 230], [2000, 252], [-1600, 252]], '#7d6a6a'); limb([[-900, 231], [1400, 231]], '#94807a', 2);
        const lit = 1; glow(x + 24, 190, 120, 0.6 * lit, '255,204,130');
        // 憎恶，从背后的草里跳出来
        const q = p.out, w = Math.sin(now * 5) * 3 * scare; person('hate', 112, lerp(268, 236, q), { k: lerp(0.8, 1.04, q), sit: 1 - q, seat: 10, lean: 0.16, h1: [31, lerp(-30, -88 + w, scare)], h2: [18, lerp(-26, -92 - w, scare)] });
        person('man', x, 240, { k: 0.98, step: walk ? now * 6.4 : null, lean: 0.02 - 0.05 * scare, nod: -0.02, h1: [30, -52] }); { const lx = x + 31, ly = 192; limb([[lx, ly - 13], [lx, ly - 3]], '#d8a045', 1.6); oil(lx, ly, 1.15, now, lit); }
        // 贪爱，在前面捧着亮的东西
        person('greed', 316, lerp(270, 238, q), { k: lerp(0.8, 1.02, q), face: -1, sit: 1 - q, seat: 10, lean: 0.24, nod: 0.06, h1: [36, -47 + Math.sin(now * 2) * 2], h2: [31, -44] }); if (q > 0.05) fade(q, () => { const jx = 279, jy = 185 + Math.sin(now * 2) * 2; glow(jx, jy, 36, 0.9, '255,216,110'); for (const [a, b] of [[-6, 0], [0, 1], [6, 0], [-3, -5], [4, -5]]) oval(jx + a, jy + b, 4.4, 3.2, a % 2 ? '#f0b840' : '#ffdf7a'); poly([[jx - 4, jy - 9], [jx, jy - 15], [jx + 5, jy - 9], [jx, jy - 4]], '#e0506a'); });
        // 草丛
        for (let n = 0; n < 70; n++) { const a = n < 24 ? 74 + RN[n] * 76 : n < 48 ? 278 + RN[n] * 78 : -300 + RN[n] * 1100, y = 256 + RN[n + 90] * 12, h = 24 + RN[n + 60] * 22; limb([[a, y], [a + (RN[n + 200] - 0.5) * 12 + Math.sin(now * 1.4 + n) * 2, y - h * (n < 48 ? 1 : 0.5)]], n % 2 ? '#1c3a3c' : '#2f5a50', 3); }
      });
    },

    /** 他说过宁可去讨饭：没有冠也没有甲的自己，站在别人门口 */
    beg({ now, p }) {
      const v = cam(p, now); wash(['#8a93a8', '#cdbfae', '#f0ddb8']); lens(v, 0.4, () => ridge(196, 24, '#a8a59a', 0.013, 2));
      lens(v, 1, () => {
        flat(230, '#a89272'); box(262, 92, 170, 138, '#b58a68'); poly([[238, 98], [346, 36], [458, 98]], '#7d5c4a'); box(286, 124, 58, 106, '#4a3638'); limb([[286, 230], [286, 124], [344, 124], [344, 230]], '#8a5f45', 5); tree(48, 232, 1.4, '#7d9a78', '#6a8868');
        person('woman2', 298, 232, { face: -1, lean: 0.12, nod: 0.12, h1: [37, -56], h2: [30, -50] }); const u = mod(now * 0.5, 1); for (let n = 0; n < 5; n++) oval(259 - n * 1.6, 178 + mod(u + n / 5, 1) * 13, 1.8, 1.8, '#fffaf0');
        person('beggar', 206, 233, { lean: 0.16, nod: 0.36, h1: [41, -39], h2: [34, -37] }); poly([[240, 189], [270, 189], [264, 201], [246, 201]], '#5a4640'); limb([[240, 189], [270, 189]], '#8a7264', 3); oval(255, 188, 11, 3, '#fbf3dc');
      });
    },

    /** 他自己伸手，还是背后有人推？背后那团火越喂越大 */
    push({ now, p }) {
      const v = cam(p, now), r = p.grab, f = p.grow, turn = ramp(f, 0, 0.22); wash([mix('#17102e', '#2a0f1c', f), mix('#33204a', '#5c1f28', f), mix('#5a3450', '#a8482e', f)]); lens(v, 0.5, () => { for (let n = -4; n < 8; n++) { const x = n * 96; box(x, -260, 20, 490, 'rgba(20,10,30,.35)'); } });
      lens(v, 1, () => {
        flat(230, '#33202f'); const fh = lerp(92, 196, f), fx = lerp(112, 92, f), sway = Math.sin(now * 1.8) * 2;
        // 火里伸出来的两只手，推着他的背
        if (f < 0.5) fade(1 - f * 2, () => { const px = lerp(158, 186, r) - 12; for (const [y0, y1, d] of [[176, 176, -16], [200, 188, 6]]) for (const [c, w] of [['#e8602c', 12], ['#f59a3a', 7], ['#ffe19a', 2.4]]) { const y = y1 + sway * 0.4, x0 = fx - 4, cx = (x0 + px) / 2; g.beginPath(); g.moveTo(x0, y0 + 8); g.bezierCurveTo(cx - 6, y0 + d + sway, cx + 10, y1 + d * 0.6 - sway, px, y); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); if (w > 3) for (const q of [-7, 0, 7]) limb([[px - 1, y], [px + 5, y + q]], c, w * 0.42); } });
        blaze(fx, 231, lerp(58, 128, f), fh, now);
        // 别人的匣子
        fade(1 - turn, () => { box(262, 200, 62, 31, '#6d4a38', 2); limb([[258, 200], [328, 200]], '#a0703f', 4); box(276, 178, 34, 22, '#8f3b38', 2); limb([[276, 188], [310, 188]], '#f4cf7d', 2); glow(293, 172, 40, 0.8, '255,216,110'); for (const [a, b] of [[282, 176], [290, 173], [298, 174], [305, 177]]) oval(a, b, 5, 4, '#ffd36a'); poly([[288, 169], [293, 162], [298, 169], [293, 174]], '#5fc0c8'); });
        const mx = lerp(158, 186, r); fade(1 - turn, () => person('man', mx, 232, { k: 1.04, lean: lerp(-0.1, 0.36, r), nod: lerp(0, -0.42, r), h1: [lerp(16, 47, r), lerp(-46, -58, r) + Math.sin(now * 14) * 0.7 * r], h2: [lerp(-8, -20, r), -44] }));
        // 喂一根，又要一根
        fade(turn, () => { const u = mod(now * 0.55, 1), toss = u < 0.45 ? u / 0.45 : 1, x = lerp(222, 258, f); person('man', x, 232, { k: 1.04, face: -1, lean: lerp(-0.1, 0.24, toss), h1: [lerp(14, 40, toss), lerp(-74, -56, toss)], h2: [lerp(10, 32, toss), -48] }); const hx = x - lerp(14, 40, toss) * 1.04, hy = 232 - lerp(74, 56, toss) * 1.04, k = cl((u - 0.45) / 0.45); if (u < 0.92) put(lerp(hx, fx + 26, k), lerp(hy, 176, k) - Math.sin(Math.PI * k) * 26, 1, () => box(-17, -4, 34, 8, '#8a5636', 4), 0.2 + k * 3); for (let r1 = 0; r1 < 3; r1++) for (let n = 0; n < 3 - r1; n++) { box(306 + n * 27 + r1 * 13, 221 - r1 * 10, 25, 9, '#8a5636', 4); oval(329 + n * 27 + r1 * 13, 225.5 - r1 * 10, 3.6, 4.4, '#d8a46c'); } });
        for (let n = 0; n < 26; n++) { const u = mod(now * (0.18 + RN[n] * 0.16) + RN[n + 40], 1); oval(fx + (RN[n + 80] - 0.5) * 110 + Math.sin(now * 2 + n) * 8, 210 - u * (120 + 130 * f), 1.8, 1.8, `rgba(255,${Math.round(150 + RN[n] * 80)},90,${(1 - u) * (0.4 + 0.6 * f)})`); }
      });
    },

    /** 三样被遮住的东西：烟里的火、灰底下的镜子、胎膜里的孩子 */
    veils({ now, p }) {
      const v = cam(p, now); wash(['#1b1636', '#3a2850', '#6e4358']); lens(v, 0.4, () => { for (let n = -5; n < 12; n++) { const x = n * 90; box(x, -260, 16, 500, 'rgba(20,12,34,.3)'); } });
      lens(v, 1, () => {
        flat(230, '#3a2636');
        // 火与烟
        for (let n = 0; n < 5; n++) put(60 + (n - 2) * 15, 226, 1, () => box(-22, -4, 44, 9, n % 2 ? '#6d4430' : '#855238', 4), (n - 2) * 0.24); blaze(60, 224, 66, 84, now, 1 - 0.55 * p.one); for (let n = 0; n < 24; n++) { const u = mod(now * 0.12 + n / 24, 1), a = p.one * Math.sin(Math.PI * cl(u * 1.05)); oval(60 + Math.sin(u * 5 + n * 1.9) * (18 + u * 34), 222 - u * 160, 17 + u * 27, 15 + u * 22, n % 2 ? `rgba(120,112,134,${0.5 * a})` : `rgba(88,80,104,${0.5 * a})`); }
        // 镜子与灰：铜镜立在架上，照着站在前面的人
        { const mx = 376, my = 160; person('woman', 300, 232, { lean: 0.06, nod: 0.02, h1: [16, -48] }); limb([[mx - 20, 232], [mx, 200], [mx + 20, 232]], '#a0703f', 5); limb([[mx, 200], [mx, 214]], '#d8a045', 5); oval(mx, my, 36, 47, '#a5702e'); oval(mx, my, 31, 42, '#e6c88a'); g.save(); g.beginPath(); g.ellipse(mx, my, 31, 42, 0, 0, TAU); g.clip(); poly([[mx - 40, my + 20], [mx + 10, my - 60], [mx + 26, my - 60], [mx - 24, my + 40]], 'rgba(255,250,226,.5)'); person('woman', mx + 6, 256, { k: 1.18, face: -1, lean: 0.04 }); const d = p.two; if (d > 0.01) { fade(d * 0.86, () => box(mx - 40, my - 50, 80, 100, '#93827a')); for (let n = 0; n < 150; n++) oval(mx - 32 + RN[n] * 64, my - 42 + RN[n + 150] * 84, 0.7 + RN[n + 300] * 1.1, 0.6 + RN[n + 300] * 0.7, n % 2 ? `rgba(196,180,166,${0.7 * d})` : `rgba(112,98,96,${0.6 * d})`); for (let n = 0; n < 5; n++) oval(mx - 24 + n * 12, my + 38 - (n % 2) * 4, 13, 7, `rgba(170,154,142,${0.6 * d})`); } g.restore(); for (let n = 0; n < 26; n++) { const u = mod(now * 0.12 + RN[n], 1); oval(mx - 60 + RN[n + 33] * 120, my - 90 + u * 150, 1.5, 1.5, `rgba(214,196,176,${0.75 * d * Math.sin(Math.PI * u)})`); } }
        // 胎膜里的孩子
        { const c = 640, y = 138, b = 1 + 0.018 * Math.sin(now * 1.6), w = p.three; glow(c, y, 130, 0.5 * (1 - 0.5 * w), '255,170,140'); put(c, y, b, () => { const egg = (k, col) => { g.beginPath(); g.moveTo(0, -84 * k); g.bezierCurveTo(62 * k, -84 * k, 84 * k, -20 * k, 74 * k, 26 * k); g.bezierCurveTo(64 * k, 74 * k, 26 * k, 88 * k, 0, 88 * k); g.bezierCurveTo(-26 * k, 88 * k, -64 * k, 74 * k, -74 * k, 26 * k); g.bezierCurveTo(-84 * k, -20 * k, -62 * k, -84 * k, 0, -84 * k); g.fillStyle = col; g.fill(); }; egg(1, '#8a3646'); egg(0.9, '#c0606a'); const q = 1 + 0.03 * Math.sin(now * 0.8); put(3, 8, 1.12 * q, () => { g.beginPath(); g.moveTo(26, 14); g.bezierCurveTo(52, 4, 44, 40, 56, 34); g.strokeStyle = '#a8485a'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.moveTo(-6, -22); g.bezierCurveTo(26, -24, 38, 8, 12, 30); g.strokeStyle = '#f2c0a0'; g.lineWidth = 27; g.lineCap = 'round'; g.stroke(); limb([[12, 32], [-15, 18], [-4, 40]], '#eab592', 11); limb([[-4, 40], [-13, 42]], '#eab592', 7); limb([[4, -8], [-10, 6], [-23, -2]], '#eab592', 8.5); oval(-18, -28, 21, 19, '#f8d0b4', -0.3); oval(-6, -25, 3, 4.4, '#e2a688'); }, 0.12 * Math.sin(now * 0.5)); if (w > 0.01) { egg(0.9, `rgba(150,60,76,${0.42 * w})`); for (let n = 0; n < 4; n++) { const o = -30 + n * 22 + Math.sin(now * 0.7 + n) * 3; g.beginPath(); g.moveTo(-58 + n * 4, o - 8); g.bezierCurveTo(-20, o + 16, 22, o - 16, 60 - n * 3, o + 8); g.strokeStyle = `rgba(236,160,150,${0.32 * w})`; g.lineWidth = 7 - n; g.stroke(); } } }); }
      });
    },

    /** 三座城楼，一座比一座高，都插着敌人的旗；最高的山顶上只有光 */
    fort({ now, p }) {
      const v = cam(p, now), dn = p.down; wash([mix('#160d24', '#3a3a6a', dn), mix('#3a1a2e', '#a06a72', dn), mix('#7a2f30', '#f0bf86', dn)], -220, 230); lens(v, 0.12, () => { stars(0.6, now); }); lens(v, 0.35, () => ridge(206, 40, mix('#2c1428', '#6a4a66', dn), 0.011, 2));
      lens(v, 1, () => {
        poly([[-1600, 900], [-1600, 252], [-60, 240], [20, 232], [126, 230], [146, 196], [232, 194], [252, 154], [330, 152], [350, 96], [372, 48], [388, 46], [414, 100], [480, 190], [620, 246], [2000, 262], [2000, 900]], mix('#3a2233', '#6d5560', dn)); poly([[350, 96], [372, 48], [388, 46], [398, 70], [376, 110], [360, 150]], mix('#4c2e40', '#a08078', dn));
        const T3 = [[74, 232, 0], [190, 196, 1], [292, 154, 2]], TOP = [380, 22];
        for (let i = 0; i < 2; i++) { const [a, b] = T3[i], [c, d] = T3[i + 1]; for (let n = 0; n < 6; n++) box(lerp(a + 40, c - 34, n / 6), lerp(b - 5, d + 3, n / 6), 12, 9, '#8a6a68', 1); }
        glow(TOP[0], TOP[1], 60 + 110 * p.self, 0.5 + 0.5 * p.self, '255,240,190'); for (let n = 0; n < 10; n++) { const u = mod(now * 0.12 + n / 10, 1); oval(TOP[0] + Math.sin(n * 2.4 + now * 0.4) * (14 + u * 26), TOP[1] + 14 - u * 50, 1.5, 1.5, `rgba(255,246,214,${0.9 * p.self * Math.sin(Math.PI * u)})`); } g.beginPath(); g.moveTo(TOP[0], TOP[1] - 24); g.bezierCurveTo(TOP[0] + 5, TOP[1] - 10, TOP[0] + 15, TOP[1] - 2, TOP[0], TOP[1] + 13); g.bezierCurveTo(TOP[0] - 15, TOP[1] - 2, TOP[0] - 5, TOP[1] - 10, TOP[0], TOP[1] - 24); g.fillStyle = '#fff6d8'; g.fill();
        for (const [x, y, i] of T3) {
          const h = 74, free = cl(i === 0 ? Math.max(p.free, dn) : ramp(dn, 0.25 * i, 0.4 + 0.25 * i)), lit = free, wall = mix('#6a4450', '#c09a7a', lit), wd = mix('#553542', '#a07c64', lit);
          if (dn > 0.05) { const [bx, by] = i === 2 ? TOP : [T3[i + 1][0], T3[i + 1][1] - 80]; limb([[bx, by + (i === 2 ? 10 : 0)], [lerp(bx, x, ramp(dn, 0.25 * (2 - i), 0.5 + 0.25 * (2 - i))), lerp(by, y - h, ramp(dn, 0.25 * (2 - i), 0.5 + 0.25 * (2 - i)))]], `rgba(255,240,190,${0.4 * dn})`, 9); }
          limb([[x, y - h - 10], [x, y - h - 60]], '#d8b777', 2.4); { const drop = free * 38, fy = y - h - 58 + drop, w = Math.sin(now * 4 + i) * 3; fade(1 - free * 0.94, () => { g.beginPath(); g.moveTo(x, fy); g.quadraticCurveTo(x + 18, fy - 5 + w, x + 40, fy + 6 - w); g.lineTo(x + 30, fy + 14); g.lineTo(x + 38, fy + 23 + w); g.quadraticCurveTo(x + 18, fy + 17 - w, x, fy + 22); g.closePath(); g.fillStyle = '#d23a34'; g.fill(); }); }
          if (free < 0.97) fade(1 - free, () => { person('enemy', x - 14, y - h + 2, { k: 0.5, face: -1, h1: [22, -58] }); limb([[x - 25, y - h + 2], [x - 25, y - h - 56]], '#d8a045', 1.6); glow(x, y - h + 26, 60, 0.6, '232,80,50'); });
          poly([[x - 31, y + 3], [x - 27, y - h], [x + 27, y - h], [x + 31, y + 3]], wall); poly([[x + 6, y + 3], [x + 6, y - h], [x + 27, y - h], [x + 31, y + 3]], wd); for (let n = 0; n < 4; n++) box(x - 31 + n * 17, y - h - 11, 11, 13, n > 1 ? wd : wall, 1); limb([[x - 31, y - h + 3], [x + 31, y - h + 3]], '#f0b451', 2);
          // 三座楼的窗：外面那座开着几个口（感官），中间一扇（心意），上面一扇高窗（理智）
          const win = lit > 0.5 ? '#ffe6a4' : mix('#e8502c', '#ffe6a4', lit); if (i === 0) for (const [a, b] of [[-15, -52], [0, -52], [15, -52], [-8, -34], [9, -34]]) oval(x + a, y + b, 4, 5.4, win); else if (i === 1) { box(x - 9, y - 56, 18, 26, win, 9); } else { box(x - 5, y - 62, 10, 36, win, 5); }
          box(x - 9, y - 19, 18, 22, '#2a1620', 8);
        }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
