// 《以斯帖记》第 9 章，「讲成故事」的写法：掷签掷出来的那一天到了，又过去了；刀放下以后，人们端着盘子互相送吃的，末底改和以斯帖把这一天写下来，免得忘记。
// 人是平涂的（people.js），长相在 bible-stage.js，王宫在 esther-stage.js。杀戮不画，只画开着的门、灭掉的灯。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const MORE = {
  ...PERSIA_FOLK,
  father: { ...FOLK.man, cloth: '#7f9a6a', top: '#7f9a6a', shade: '#637c50' },
  girl: { ...FOLK.child, cloth: '#e07a4a', top: '#e07a4a', shade: '#b85c34', sash: '#f4dca0' },
  granny: { ...FOLK.elder, beard: 0, cloth: '#8a6a9a', top: '#8a6a9a', shade: '#6c5079', wrap: '#e6dcea', band: '#8a6a9a' },
  girlold: { ...FOLK.elder, beard: 0, cloth: '#e07a4a', top: '#e07a4a', shade: '#b85c34', sash: '#f4dca0', wrap: '#f4e6cc', band: '#b85c34' },
  poor: { ...FOLK.elder, cloth: '#8a7a68', top: '#8a7a68', shade: '#6c5e4e', wrap: '#a5967f', band: '#6c5e4e' },
  kid2: { ...FOLK.child, cloth: '#4f9a94', top: '#4f9a94', shade: '#3a7a75', sash: '#f4dca0' },
};

const WIN = { cx: 200, cy: 130, z: 0.95, t: 0, lit: 0.5, fest: 0, ride: 0, turn: 0 };
const DESK = { cx: 200, cy: 170, z: 1.2, write: 0, stop: 0, look: 0, es: 0, down: 0, wait: 0, reach: 0 };
const START = {
  window: WIN, window2: { ...WIN, lit: 0.25, z: 1.25 }, window3: { ...WIN, t: 2, lit: 0, z: 1.15 },
  lot: { cx: 200, cy: 170, z: 1.6, roll: 0 },
  city: { cx: 200, cy: 130, z: 0.8, t: 0, lit: 0.6 }, city2: { cx: 200, cy: 130, z: 1.0, t: 0, lit: 0.8 },
  gate: { cx: 200, cy: 130, z: 0.75, bow: 0 }, sack: { cx: 200, cy: 150, z: 1 },
  stand: { cx: 200, cy: 150, z: 1.0 }, ten: { cx: 200, cy: 140, z: 1.15 },
  street: { cx: 220, cy: 140, z: 0.95, mx: -60, shut: 0, far: 0 }, room: { cx: 200, cy: 150, z: 1.2 },
  court: { cx: 200, cy: 135, z: 0.85, tell: 0, turn: 0, ask: 0, say: 0, rod: 0, empty: 0 },
  desk: DESK, desk2: { ...DESK, cx: 210 }, desk3: { ...DESK, es: 1, z: 1.05 },
  inside: { cx: 200, cy: 145, z: 1.1, hang: 0, open: 0 },
  village: { cx: 200, cy: 145, z: 0.9, run: 0, table: 0, gx: 116, ox: 500, swap: 0, all: 0 },
  lane: { cx: 200, cy: 150, z: 1, gx: 20, give: 0, sit: 0 },
  house: { cx: 200, cy: 155, z: 1.1, take: 0 }, cast: { cx: 200, cy: 155, z: 1.15 },
  palm: { cx: 200, cy: 150, z: 1.1 },
  later: { cx: 200, cy: 150, z: 1.2, gx: 150 },
  riders: { cx: 200, cy: 130, z: 0.8 }, riders2: { cx: 200, cy: 130, z: 1.15 }, feast: { cx: 200, cy: 150, z: 1.15 },
  hush: { cx: 200, cy: 140, z: 0.95, wx: 60 }, scroll: { cx: 200, cy: 150, z: 1.3 },
};
export const BEATS = chain(START, [
  ['以斯帖已经站在窗前了', 'window', 7, { cx: 214, cy: 150, z: 1.35 }],
  ['一颗小小的签掷出来的', 'lot', 6, { roll: 1, z: 2.0, cx: 304, cy: 186 }],
  ['两道命令，落在同一天', 'city', 7, { cx: 210, cy: 120, z: 1.05, lit: 0.5 }],
  ['还有谁回得了家', 'city', 6, { cx: 330, cy: 170, z: 1.9, lit: 0.45 }],
  ['王的门口，站着末底改', 'gate', 6, { cx: 214, cy: 158, z: 1.15 }],
  ['他穿着麻布在这里哭', 'sack', 6, { cx: 190, cy: 178, z: 1.55 }],
  ['都先低下头', 'gate', 7, { cx: 190, cy: 165, z: 1.45, bow: 1 }],
  ['太阳升起来了', 'city', 7, { cx: 200, cy: 118, z: 0.85, t: 1, lit: 0 }],
  ['拿起了刀', 'stand', 7, { cx: 215, cy: 165, z: 1.3 }],
  ['他们也杀了哈曼的十个儿子', 'ten', 9, { z: 1.0 }],
  ['有一扇门开着', 'street', 6, { cx: 266, cy: 184, z: 1.75 }],
  ['桌上摆着银碗', 'room', 7, { cx: 166, cy: 202, z: 1.7 }],
  ['提着灯走到门口', 'street', 6, { cx: 240, cy: 172, z: 1.5, mx: 198 }],
  ['他把门拉上', 'street', 6, { cx: 330, cy: 165, z: 1.15, shut: 1, mx: 420 }],
  ['别的人家也一样', 'street', 6, { cx: 520, cy: 135, z: 0.72, mx: 640 }],
  ['有人报到了王面前', 'court', 6, { cx: 170, cy: 150, z: 1.15, tell: 1 }],
  ['亚哈随鲁王转过头', 'court', 6, { cx: 288, cy: 140, z: 1.5, turn: 1 }],
  ['你还请求什么，就办成', 'court', 6, { cx: 300, cy: 128, z: 2.1, ask: 1 }],
  ['上一次，她求的是自己的命', 'court', 6, { cx: 226, cy: 150, z: 2.3, ask: 0 }],
  ['求王准书珊的犹大人', 'court', 7, { cx: 262, cy: 146, z: 1.55, say: 1 }],
  ['为什么还要一天', 'court', 6, { cx: 200, cy: 120, z: 0.68, say: 0 }],
  ['书珊的犹大人又杀了三百人', 'city2', 7, { cx: 200, cy: 128, z: 0.8, lit: 0.1 }],
  ['还是只是天黑了', 'window2', 6, { cx: 196, cy: 142, z: 1.9, lit: 0.1 }],
  ['数目写在一块泥板上', 'desk', 7, { cx: 176, cy: 188, z: 1.7, look: 1 }],
  ['有个男人把刀挂回墙上', 'inside', 8, { cx: 215, cy: 155, z: 1.3, hang: 1, open: 1 }],
  ['他的女儿先跑了出去', 'village', 6, { cx: 190, cy: 165, z: 1.25, run: 1, gx: 215 }],
  ['有人把桌子搬到了门外', 'village', 7, { cx: 100, cy: 178, z: 1.45, table: 1, gx: 142, run: 1 }],
  ['隔壁的老婆婆也端着一盘', 'village', 7, { cx: 265, cy: 170, z: 1.3, gx: 236, ox: 312 }],
  ['两只盘子换了手', 'village', 7, { cx: 270, cy: 165, z: 0.95, swap: 1, all: 1 }],
  ['以斯帖推开窗', 'window3', 7, { cx: 222, cy: 150, z: 1.5, fest: 1 }],
  ['铺开一张皮卷', 'desk2', 7, { cx: 200, cy: 178, z: 1.5, write: 1 }],
  ['明年还有人记得吗', 'desk2', 6, { cx: 172, cy: 160, z: 2.2, write: 0, stop: 1 }],
  ['寄给全国的犹大人', 'riders', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['动刀的十三日，不在里面', 'scroll', 7, { cx: 206, cy: 158, z: 1.8 }],
  ['女孩又端着盘子出门', 'lane', 7, { cx: 230, cy: 168, z: 1.3, gx: 232, give: 0 }],
  ['老人接过盘子', 'lane', 7, { cx: 290, cy: 186, z: 1.9, gx: 266, give: 1, sit: 1 }],
  ['拿出了一颗泥做的签', 'house', 7, { cx: 190, cy: 176, z: 1.7, take: 1 }],
  ['给犹大人挑了一个死的日子', 'cast', 7, { cx: 206, cy: 176, z: 1.6 }],
  ['末底改把签放在手心里', 'palm', 6, { cy: 160, z: 1.5 }],
  ['他们就拿它来叫这两天', 'feast', 7, { cx: 200, cy: 172, z: 1.0 }],
  ['那个送饼的女孩后来也老了', 'later', 8, { cx: 206, cy: 166, z: 1.4, gx: 268 }],
  ['这一封，以斯帖也一起写', 'desk3', 6, { cx: 222, cy: 164, z: 1.35, write: 1 }],
  ['末底改叫她别告诉人', 'hush', 6, { cx: 146, cy: 178, z: 1.6, wx: 80 }],
  ['连她父亲的名字也写上了', 'desk3', 7, { cx: 276, cy: 184, z: 2.0, write: 1 }],
  ['送信的人又骑马出发了', 'riders2', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['末底改把笔放下', 'desk3', 7, { cx: 268, cy: 168, z: 0.95, write: 0, down: 1, wait: 1, es: 0.99 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, oil, blaze, jar, wash, palm, bush, stars, ridge } = S;
  /** 脚步跟着走过的距离，停下就站好 */
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const teeth = (x0, x1, y, c, w = 10) => { for (let x = x0; x < x1 - w * 0.5; x += w * 1.7) { box(x, y - w * 0.6, w, w * 0.6 + 1, c); box(x + w * 0.25, y - w * 1.1, w * 0.5, w * 0.6, c); } };
  /** 天：0 夜 1 日出 2 白天 */
  const skyAt = (t, v, now, sunX = 320) => { sky('night', v, now, { sun: [90, 6, 11], hills: null }); fade(ramp(t, 0.05, 0.9), () => sky('dawn', v, now, { sun: [sunX, lerp(190, 96, cl(t)), 17], hills: null })); fade(t - 1, () => sky('day', v, now, { sun: [sunX, 30, 15], hills: null })); };
  /** 书珊城：高台上的王宫，下面一排排平顶房子；base 是最前排的脚，lit 多少窗亮着 */
  const susa = (base, t, lit, now) => {
    const d = cl(t), A = ['#d9ba8c', '#cda978', '#e3c99c'], N = ['#37345c', '#302d52', '#403c68'], col = (n) => mix(N[n % 3], A[n % 3], d), blue = mix('#2a3a6a', '#3f7f9a', d);
    poly([[30, base], [70, base - 92], [330, base - 92], [372, base]], mix('#2b284c', '#b8935f', d)); box(76, base - 100, 250, 9, blue);
    for (let n = 0; n < 9; n++) { box(92 + n * 26, base - 150, 8, 52, mix('#4a4674', '#ecd8b0', d)); box(88 + n * 26, base - 154, 16, 6, mix('#4a4674', '#ecd8b0', d)); } box(82, base - 166, 238, 13, mix('#403c68', '#d9b981', d)); teeth(82, 322, base - 166, mix('#403c68', '#d9b981', d), 9); box(96, base - 148, 212, 50, 'rgba(40,24,50,.28)');
    for (let r = 0; r < 3; r++) for (let n = -14; n < 24; n++) { const i = (n + 14) * 3 + r * 37, h = 34 + RN[i % 200] * 24, x = n * 44 + (r % 2) * 20, y = base - 28 + r * 34, c = col(n + r + 40); box(x, y - h, 42, h + 60, c); box(x + 31, y - h, 11, h + 60, 'rgba(50,30,50,.16)'); box(x - 1, y - h - 3, 44, 4, mix('#4a4674', '#b48f62', d)); for (let k = 0; k < 2; k++) { const on = RN[(i * 7 + k * 13) % 400] < lit; box(x + 7 + k * 14, y - h + 11, 7, 9, on ? '#ffcf82' : mix('#1c1a38', '#5a4030', d), 1); if (on && (n + r + k) % 5 === 0) glow(x + 10 + k * 14, y - h + 15, 20, 0.4); } }
  };
  /** 泥砖房子一栋，门在 door 处（相对左边） */
  const block = (x, y, w, h, n, { t = 1, lit = 0, door = 0.16, leaf = 1 } = {}) => {
    const c = mix(['#4a4468', '#433d60', '#514a70'][n % 3], ['#dcbd8e', '#cfac7c', '#e5cc9f'][n % 3], t), d = mix('#3a3556', '#b48f62', t);
    box(x, y - h, w, h, c); box(x + w * 0.8, y - h, w * 0.2, h, d); box(x - 4, y - h - 6, w + 8, 9, d, 1);
    if (door !== null) { box(x + w * door - 3, y - 72, 40, 72, d, 2); box(x + w * door, y - 68, 34, 68, leaf ? mix('#2f2333', '#7a5236', t) : lit ? '#ffcf82' : '#241c30', 1); if (leaf) for (let k = 1; k < 3; k++) limb([[x + w * door + k * 11, y - 66], [x + w * door + k * 11, y - 2]], 'rgba(30,16,20,.3)', 1.4); }
    for (let k = 0; k < Math.floor(w / 60); k++) { box(x + w * 0.5 + k * 40, y - h + 26, 13, 16, lit ? '#ffcf82' : mix('#1c1a30', '#5a4030', t), 1); if (lit) glow(x + w * 0.5 + 6 + k * 40, y - h + 34, 40, 0.4 * lit); }
    for (let k = 0; k < 7; k++) box(x + 6 + RN[n * 7 + k] * (w - 26), y - 8 - RN[n * 5 + k + 90] * (h - 30), 12, 2, 'rgba(80,54,34,.16)');
  };
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 9, 4.6, '#c98a45'); oval(-1, -1.2, 7, 3, '#e6b066'); });
  /** 端着的一盘饼，(x, y) 是盘底 */
  const plate = (x, y, k = 1, c = '#c2713f') => put(x, y, k, () => { bread(-4, -5, 0.8); bread(5, -5, 0.8); bread(0, -9, 0.75); poly([[-15, -5], [15, -5], [9, 1], [-9, 1]], c); limb([[-15, -5], [15, -5]], '#e9b478', 1.8); });
  /** 签：一颗泥做的小方块，六面有小坑；r 转了多少 */
  const lotCube = (x, y, k, r = 0) => E.lot(x, y, k * 1.35, r);
  const sword = (x, y, len, rot) => put(x, y, 1, () => { limb([[0, 0], [0, -len]], '#aeb8c4', 4); limb([[0, -len], [0, -len - 3]], '#dfe6ec', 2); limb([[-6, 0], [6, 0]], '#c9963c', 3); limb([[0, 2], [0, 10]], '#6b4028', 4); }, rot);
  /** 奔跑的马，头朝右 */
  const horse = (x, y, k, now, c, d, ph = 0, rider = null) => put(x, y, k, () => {
    const t = now * 9 + ph, bob = Math.sin(t) * 3; for (const [u, q, o] of [[-22, d, 0.5], [20, d, 2.4], [-17, c, 0], [25, c, 1.9]]) { const a = Math.sin(t + o); limb([[u, -36 + bob], [u + a * 10 + 3, -20 + bob], [u + a * 22 - 3, -3 - Math.max(0, Math.cos(t + o)) * 10]], q, 6); }
    put(0, bob, 1, () => { limb([[-31, -46], [-44, -44], [-56, -34 + Math.sin(t) * 3]], d, 6); oval(0, -43, 35, 14, c); poly([[14, -52], [38, -76], [49, -70], [34, -36]], c); limb([[42, -74], [58, -62]], c, 11); poly([[37, -80], [40, -90], [45, -79]], c); poly([[12, -54], [32, -80], [38, -82], [25, -56]], d); poly([[-14, -57], [12, -57], [10, -44], [-12, -44]], '#b8433a'); if (rider) { person(rider, 0, -46, { k: 0.86, sit: 1, seat: 8, lean: 0.32, h1: [34, -30], h2: [30, -28] }); limb([[29, -72], [52, -62]], '#7a3b30', 1.8); put(-14, -60, 1, () => { box(-9, -6, 16, 14, '#8a5a34', 3); limb([[-6, -8], [6, -11]], '#f3e4bd', 5); }); } });
  });
  const hen = (x, y, now, c, f = 1) => put(x, y, 1, () => { const p = Math.max(0, Math.sin(now * 2 + x)) * 7; limb([[-1, -6], [-2, 0]], '#d08a3c', 1.4); limb([[3, -6], [3, 0]], '#d08a3c', 1.4); oval(0, -10, 8, 6, c); poly([[-6, -12], [-13, -18], [-10, -8]], c); limb([[5, -12], [9, -18 + p]], c, 4); oval(10, -19 + p, 3, 3, c); oval(10, -22 + p, 1.8, 1.6, '#c2413c'); }, 0, f);
  const table = (x, y, w) => { for (const u of [-w / 2 + 6, w / 2 - 6]) limb([[x + u, y], [x + u, y - 34]], '#6b4430', 5); box(x - w / 2, y - 40, w, 7, '#a8744a', 2); };
  /** 卷轴：摊在 (x, y) 的皮卷，w 宽；线是写好的字行，看不出字 */
  const sheet = (x, y, w, h, n, c = '#ecd9ae') => { poly([[x - w / 2, y], [x - w / 2 + h * 0.5, y - h], [x + w / 2 + h * 0.5, y - h], [x + w / 2, y]], c); for (let k = 0; k < n; k++) { const u = (k + 1) / 7, yy = y - h * (1 - u); limb([[x - w / 2 + h * 0.5 * (1 - u) + 6, yy], [x + w / 2 + h * 0.5 * (1 - u) - 8 - RN[k] * 16, yy]], 'rgba(90,56,40,.55)', 1); } for (const e of [-1, 1]) limb([[x + e * w / 2, y + 1], [x + e * w / 2 + h * 0.5, y - h - 1]], '#c9a870', 5); };
  const post = (x, y0, y1, w, c, d) => { box(x - w / 2, y0, w, y1 - y0, c); for (let n = 0; n < 3; n++) box(x - w / 2 + 3 + n * (w / 3), y0 + 14, 2, y1 - y0 - 28, d); box(x - w * 0.8, y1 - 12, w * 1.6, 12, d, 2); box(x - w * 0.8, y0, w * 1.6, 12, d, 2); };
  /** 村子的地和远处的田 */
  const country = (v, now) => { lens(v, 0.5, () => { ridge(204, 14, '#8fa468', 0.012, 2); }); lens(v, 0.7, () => { palm(-60, 226, 0.9, now); palm(236, 218, 0.7, now + 1); palm(276, 220, 0.85, now + 2); palm(620, 226, 1, now + 3); }); };

  /** 王宫的窗：以斯帖站在窗前，外面是城 */
  const window = ({ now, p }) => {
    const v = cam(p, now); skyAt(p.t, v, now); const d = cl(p.t);
    lens(v, 0.45, () => { ridge(128, 18, mix('#232548', '#8f8a96', d), 0.012, 1); poly([[250, 126], [262, 126], [330, 190], [210, 420], [90, 420], [250, 184]], mix('#3a3860', '#e0c492', d)); if (p.ride > 0.01) for (let n = 0; n < 4; n++) { const u = cl(p.ride * 0.95 - n * 0.09 + 0.12), x = u < 0.55 ? lerp(250, 318, u / 0.55) : lerp(318, 258, (u - 0.55) / 0.45), y = lerp(196, 128, u); oval(x - 5, y, 6, 2, 'rgba(240,220,180,.6)'); horse(x, y, lerp(0.24, 0.06, u), now, '#7a4a34', '#5a3426', n * 2, null); } });
    lens(v, 0.6, () => { put(230, 186, 0.8, () => { put(-200, -190, 1, () => { const was = 190; for (let r = 0; r < 3; r++) for (let n = -8; n < 18; n++) { if (p.ride > 0.01 && r < 2 && n > 3 && n < 8) continue; const i = (n + 14) * 3 + r * 37, h = 30 + RN[i % 200] * 26, x = n * 44 + (r % 2) * 20, y = was - 4 + r * 30, c = mix(['#37345c', '#302d52', '#403c68'][(n + r + 40) % 3], ['#d9ba8c', '#cda978', '#e3c99c'][(n + r + 40) % 3], d); box(x, y - h, 42, h + 200, c); box(x + 31, y - h, 11, h + 200, 'rgba(50,30,50,.16)'); box(x - 1, y - h - 3, 44, 4, mix('#4a4674', '#b48f62', d)); for (let k = 0; k < 2; k++) { const on = RN[(i * 7 + k * 13) % 400] < p.lit; box(x + 7 + k * 14, y - h + 11, 7, 9, on ? '#ffcf82' : mix('#1c1a38', '#5a4030', d), 1); if (on && (n + k) % 4 === 0) glow(x + 10 + k * 14, y - h + 15, 22, 0.4); } if (p.fest > 0.05 && r === 1 && n > 1 && n < 9) { const w = ['woman', 'man', 'girl', 'woman2', 'man2'][(n + 5) % 5], j = Math.abs(Math.sin(now * 3 + n)) * 3; person(w, x + 20, y - h - 3 - j, { k: w === 'girl' ? 0.26 : 0.36, face: n % 2 ? 1 : -1, h1: [22, -100 + Math.sin(now * 3 + n) * 8], h2: [-18, -96 + Math.cos(now * 3 + n) * 8] }); } } }); }); });
    lens(v, 1, () => {
      const W = mix('#2a2146', '#a8707a', d), D = mix('#211a3a', '#8a5866', d), B = mix('#2d4478', '#3f8aa0', d); box(-1500, -900, 1604, 2200, W); box(336, -900, 1564, 2200, W); box(-1500, -900, 3400, 912, W); box(-1500, 196, 3400, 1100, D); box(-1500, -26, 3400, 14, B); for (let n = -20; n < 30; n++) oval(n * 34, -19, 4, 4, '#e0b860');
      for (const x of [104, 336]) post(x, 0, 200, 22, mix('#5a4a78', '#ecd3ae', d), mix('#463a66', '#cda985', d)); box(96, 192, 252, 11, mix('#6a5888', '#f0dcb8', d), 2);
      for (const e of [-1, 1]) { const x = 220 + e * 104, w = Math.sin(now * 0.9 + e) * 4; poly([[x - e * 2, 8], [x - e * 30, 8], [x - e * (20 + w), 80], [x - e * (8 + w), 150], [x + e * 6, 156]], mix('#7a3a5c', '#d98a7a', d)); }
      for (const x of [-60, -240, 500, 680]) post(x, -12, 240, 30, mix('#3c3160', '#c08e86', d), mix('#31284f', '#a87478', d)); box(-1500, 242, 3400, 5, B);
      person('estherqueen', 196, 262, { k: 1.12, face: 1, nod: p.fest > 0.05 || p.ride > 0.01 ? 0.06 : 0.12, h1: p.fest > 0.05 ? [lerp(24, 40, p.fest), -62] : [28, -60], h2: [20, -58], breath: Math.sin(now * 1.4) * 0.7 });
      if (d < 0.5) { oil(150, 192, 0.9, now, 1); }
    });
  };
  /** 送信的人骑马出城 */
  const riders = ({ now, p, B }) => {
    const v = cam(p, now), two = B.set === 'riders2'; sky(two ? 'dawn' : 'day', v, now, { sun: two ? [330, 90, 16] : [70, 20, 13], hills: ['#a9949a', '#a08a78'] }); const m = now * 170;
    lens(v, 0.4, () => { const x = 60 - ((now * 5) % 400); put(x, 206, 0.6, () => { put(-200, -200, 1, () => susa(200, 1, 0, now)); }); });
    lens(v, 1, () => { flat(206, '#c9a56c'); box(-1600, 232, 3600, 40, '#e2c792'); for (let n = 0; n < 30; n++) { const x = ((((n * 71 - m) % 2100) + 2100) % 2100) - 800; if (n % 4 === 0) bush(x, 222, 0.7, '#8f9a58'); else oval(x, 238 + (n % 3) * 14, 9, 2, n % 2 ? '#b98f58' : '#f1dfb6'); }
      const H = [['#8a5238', '#643626', 0, 322, 246], ['#efe6d8', '#cfc3b2', 2, 196, 258], ['#5a4038', '#3e2a26', 4, 66, 248]]; H.forEach(([c, d, o, x, y], n) => { for (let k = 0; k < 4; k++) { const u = (((now * 1.3 + k / 4 + n * 0.3) % 1) + 1) % 1; oval(x - 40 - u * 50, y - 3 - u * 9, 5 + u * 10, 3 + u * 5, `rgba(240,220,180,${0.5 * (1 - u)})`); } oval(x, y + 2, 40, 4, 'rgba(90,60,40,.28)'); horse(x + Math.sin(now * 0.8 + n) * 8, y, 1.05, now, c, d, o, n === 1 ? 'servant' : n ? 'sailor2' : 'sailor'); }); });
  };
  /** 末底改的书桌；es 以斯帖坐在对面 */
  const desk = ({ now, p, B }) => {
    const v = cam(p, now); wash(['#1c1636', '#33244a', '#4a3048']);
    lens(v, 0.8, () => { box(-1500, -400, 3400, 700, '#3b2a4c'); box(286, 40, 60, 74, '#141a3c', 3); for (let n = 0; n < 8; n++) oval(292 + RN[n] * 48, 46 + RN[n + 8] * 60, 1, 1, '#eef'); oval(326, 62, 8, 8, '#f1ecd8'); box(280, 112, 72, 7, '#5c4364', 2); for (let r = 0; r < 3; r++) { box(-40, 62 + r * 44, 130, 6, '#5c4364', 1); for (let n = 0; n < 8; n++) { limb([[-30 + n * 16, 57 + r * 44], [-30 + n * 16, 40 + r * 44 + RN[n + r] * 8]], ['#e6d2a4', '#d2b880', '#c9a870'][(n + r) % 3], 8); } } for (const x of [-140, 470]) post(x, -60, 240, 30, '#54406a', '#46345a'); });
    lens(v, 1, () => {
      flat(236, '#4a2f3e'); poly([[-60, 262], [40, 236], [380, 236], [470, 262]], '#8c3a44'); limb([[-60, 262], [470, 262]], '#e0b060', 3);
      if (p.wait > 0.01) { box(414, 112, 60, 126, '#ffcf82'); glow(444, 180, 90, 0.5 * p.wait); person('servant', 440, 240, { face: -1, k: 0.98, lean: 0.12, nod: 0.15 }); }
      glow(206, 190, 150, 0.6, '255,190,110');
      const wr = p.write > 0.5 ? 1 : 0, wx = Math.sin(now * 5) * 1.6 + (((now * 6) % 34) - 17) * wr, look = p.look, dn = p.down, two = B.set === 'desk3';
      if (two) { const q = Math.sin(now * 4.4 + 1) * 1.4 - (((now * 5) % 20) - 10); person('estherqueen', 306, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.2, nod: 0.3, h1: dn > 0.5 ? [26, -30] : [48 + (p.write > 0.5 ? q : 0), -38], h2: [32, -36], breath: Math.sin(now * 1.3) * 0.6 }); }
      person('mordlord', 116, 246, { sit: 1, seat: 12, legs: 'cross', lean: lerp(0.24, 0.08, Math.max(p.stop, dn)), nod: lerp(0.32, -0.05, Math.max(p.stop, dn)), h1: look > 0.05 ? [42, -58] : dn > 0.5 ? [38, -38] : p.stop > 0.4 ? [40, -62] : [50 + wx, -42], h2: look > 0.05 ? [34, -52] : [38, -39], breath: Math.sin(now * 1.3) * 0.7 });
      box(140, 208, 140, 8, '#8a5a3c', 2); for (const x of [150, 268]) box(x, 216, 8, 34, '#6b4430');
      sheet(188, 209, 54, 11, p.write > 0.5 || p.stop ? 6 : 4); if (two) sheet(246, 209, 40, 11, 5); oil(222, 206, 0.95, now, 1);
      if (look > 0.05) put(162, 178, 1, () => { box(-15, -19, 30, 38, '#a8744a', 3); box(-12, -16, 24, 32, '#d8b98a', 2); for (let n = 0; n < 6; n++) limb([[-9, -12 + n * 5], [3 + RN[n] * 6, -12 + n * 5]], 'rgba(90,50,30,.6)', 1.3); }, 0.18);
      else if (dn > 0.5) limb([[158, 205], [176, 203]], '#5a3a28', 2); else { const hx = p.stop > 0.4 ? 156 : 166 + wx, hy = p.stop > 0.4 ? 184 : 204; limb([[hx, hy + 3], [hx + 7, hy - 17]], '#5a3a28', 2.2); }
      if (two && dn < 0.5) limb([[258, 206], [264, 188]], '#5a3a28', 2.2);
    });
  };

  const SETS = {
    window, window2: window, window3: window, riders, riders2: riders, desk, desk2: desk, desk3: desk,
    /** 签在桌上滚，停住 */
    lot({ now, p }) {
      const v = cam(p, now), r = p.roll; wash(['#241a30', '#4a2c34']);
      lens(v, 1, () => { box(-1500, 160, 3400, 900, '#6b4030'); for (let n = 0; n < 14; n++) limb([[-1400, 176 + n * n * 3], [1900, 176 + n * n * 3]], 'rgba(40,20,20,.22)', 1.5); glow(230, 180, 170, 0.55); for (let n = 0; n < 12; n++) { const x = 92 + n * 24; put(x, 170, 1, () => { oval(0, 0, 8.5, 4.4, n === 11 ? '#c2413c' : '#cdb58c'); oval(0, -1.4, 7, 3.2, n === 11 ? '#e0685a' : '#e6d3ac'); }); }
        const x = lerp(20, 330, r), y = 194 - Math.abs(Math.sin(r * Math.PI * 4)) * 34 * (1 - r); oval(x, 206, 14, 4, 'rgba(20,8,14,.4)'); lotCube(x, y, 1.3, (1 - r) * 14); });
    },
    city({ now, p }) { const v = cam(p, now); skyAt(p.t, v, now, 330); lens(v, 0.3, () => ridge(196, 26, mix('#20234a', '#a98f9a', p.t), 0.011, 1)); lens(v, 0.85, () => susa(222, p.t, p.lit, now)); lens(v, 1, () => { for (let n = 0; n < 7; n++) palm(-420 + n * 150 + RN[n] * 40, 330, 0.8, now + n); }); },
    /** 男人们站在自家门前，刀尖朝下 */
    stand({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null });
      lens(v, 1, () => { for (let n = -5; n < 9; n++) block(n * 158 - 60, 232, 150, 150 + RN[n + 9] * 40, n + 9, { t: 0.62, door: n === 1 ? 0.42 : 0.2, leaf: 1 }); flat(230, '#a88560'); for (let n = 0; n < 20; n++) box(-300 + n * 43, 240 + (n % 4) * 13, 22, 3, 'rgba(70,42,30,.25)', 1);
        // 窗里的孩子
        box(204, 86, 40, 40, '#ffcf82', 2); person('girl', 222, 158, { k: 0.62, h1: [10, -48] }); box(196, 124, 56, 60, mix('#433d60', '#cfac7c', 0.62)); box(194, 122, 60, 6, '#8a6a58');
        [['man', 84, -1], ['father', 146, -1], ['elder', 208, 1], ['man2', 272, 1], ['man', 334, 1], ['father', 400, 1], ['man2', 20, -1]].forEach(([w, x, f], n) => { oval(x, 244, 20, 4, 'rgba(60,34,30,.3)'); person(w, x, 243, { face: f, breath: Math.sin(now * 1.8 + n) * 0.9, nod: 0.04, h1: [18, -48], h2: [12, -46] }); if (n < 6 && n !== 2) sword(x + f * 18, 198, 34, Math.PI - f * 0.12); }); });
    },
    /** 十盏灯，一盏一盏灭了 */
    ten({ s, now, p }) {
      const v = cam(p, now); wash(['#0b0a18', '#1a1428', '#2a1c2c']); lens(v, 1, () => { box(-1500, 168, 3400, 12, '#4a3038'); box(-1500, 180, 3400, 700, '#2a1c28'); for (let n = 0; n < 10; n++) { const x = 38 + n * 36, on = 1 - ramp(s, 1.2 + n * 0.62, 1.7 + n * 0.62); oil(x, 167, 1.25, now, on); if (on < 0.6) for (let k = 0; k < 3; k++) { const u = cl((s - 1.5 - n * 0.62) / 3 - k * 0.12); if (u > 0 && u < 1) oval(x + 8 + Math.sin(u * 7 + n) * 6, 152 - u * 64, 2 + u * 5, 2 + u * 5, `rgba(190,180,200,${0.3 * (1 - u)})`); } } });
    },
    /** 夜里的街：中间那扇门开着 */
    street({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [400, 8, 12], hills: null });
      lens(v, 0.5, () => { for (let n = 0; n < 22; n++) box(-500 + n * 66, 116 - RN[n] * 40, 62, 200, ['#2a2850', '#26244a', '#302d58'][n % 3]); });
      lens(v, 1, () => { flat(230, '#2c2848'); for (let n = -5; n < 12; n++) if (n !== 1) block(n * 176 + 4, 232, 168, 140 + RN[n + 6] * 36, n + 6, { t: 0.06, door: 0.3 });
        // 开着的那一家
        block(180, 232, 168, 158, 4, { t: 0.1, door: null }); const X = 250, sw = p.shut > 0.005 ? lerp(0.55, 0, ramp(p.shut, 0.05, 0.5)) : 0.55 + Math.sin(now * 2.1) * 0.13; box(X - 4, 146, 50, 86, '#3a3556', 2); box(X, 150, 42, 82, '#17122a', 1);
        if (p.shut < 0.5) { box(X + 4, 196, 26, 4, '#5a4460'); for (let n = 0; n < 2; n++) { poly([[X + 7 + n * 11, 189], [X + 16 + n * 11, 189], [X + 14 + n * 11, 196], [X + 9 + n * 11, 196]], '#c5d0e0'); } glow(X + 16, 190, 16, 0.35, '200,215,245'); }
        const w = 42 * (1 - sw) , e = sw * 12; poly([[X + 42, 150], [X + 42 - w, 150 + e], [X + 42 - w, 232 + e * 0.6], [X + 42, 232]], '#7a5236'); limb([[X + 42 - w, 151 + e], [X + 42 - w, 231 + e * 0.6]], '#5a3a28', 2);
        const x = p.shut > 0.001 && p.shut < 0.999 ? lerp(198, 420, ramp(p.shut, 0.5, 1)) : p.mx, st = gait('street', x), pull = p.shut > 0.01 && p.shut < 0.56; glow(x + 22, 200, 110, 0.55); oval(x, 246, 20, 4, 'rgba(10,8,24,.4)'); person('father', x, 245, { step: st, nod: x > 190 && x < 215 && st === null ? 0.14 : 0, lean: 0.05, h1: [24, -56 + Math.sin(now * 1.6)], h2: pull ? [36, -42] : null }); oil(x + 26, 190, 0.8, now, 1); });
    },
    /** 门里面：月光照着桌上的银碗 */
    room({ now, p }) {
      const v = cam(p, now), sw = Math.sin(now * 2.1) * 10; wash(['#161230', '#241d42']);
      lens(v, 1, () => { box(-1500, -500, 3400, 732, '#2c2450'); flat(230, '#211a3c'); box(330, 96, 72, 136, '#4a5a92'); glow(366, 150, 130, 0.45, '170,195,255'); poly([[402, 96], [372 + sw, 104], [372 + sw, 240], [402, 232]], '#4c3650'); poly([[330, 232], [394 + sw, 232], [250 + sw, 290], [60, 290]], 'rgba(150,175,240,.2)');
        table(178, 246, 176); limb([[92, 207], [264, 207]], '#8e7aa0', 1.6); for (const [x, k] of [[116, 1], [152, 1.2], [194, 0.95], [230, 1.15]]) put(x, 206, k, () => { poly([[-14, -13], [14, -13], [8, -1], [-8, -1]], '#aebbd2'); oval(0, -13, 14, 3.4, '#e4ecf8'); oval(0, -12.6, 11, 2.2, '#6d7a9a'); limb([[-9, -8], [-6, -3]], '#eef4ff', 1.6); box(-5, -2, 10, 2.4, '#8e9ab6', 1); });
        put(52, 246, 1, () => { box(-34, -40, 68, 40, '#5d4030', 3); poly([[-36, -40], [-30, -54], [30, -54], [36, -40]], '#7a5540'); for (const u of [-22, 20]) box(u, -54, 5, 54, '#c9963c'); box(-6, -38, 12, 12, '#e0b058', 2); }); box(104, 60, 120, 6, '#5a4668', 1); jar(128, 60, 0.7, '#6a4a5a'); jar(162, 60, 0.6, '#5a4460'); jar(196, 60, 0.75, '#6a4a5a'); });
    },
    /** 男人把刀挂上墙，抽开门闩，光进来 */
    inside({ s, now }) {
      const v = cam(START_NOW(s), now); wash(['#5a3a34', '#7a5244']); const hang = ramp(s, 0.5, 1.9), walk = ramp(s, 2.1, 3.2), bar = ramp(s, 3.4, 4.3), op = ramp(s, 4.5, 6);
      lens(v, 1, () => { box(-1500, -400, 3400, 632, '#8a604a'); for (let n = 0; n < 30; n++) box(-460 + (n % 10) * 130 + (n > 19 ? 50 : 0), 30 + Math.floor(n / 10) * 50, 60, 3, 'rgba(60,34,26,.22)', 1); flat(230, '#6b4838'); limb([[104, 112], [146, 112]], '#4a2c22', 5);
        // 门
        const X = 284; box(X - 8, 96, 86, 136, '#5a3a2c', 2); box(X, 104, 70, 128, '#fbe6b0'); poly([[X, 232], [X + 70, 232], [X + 70 - 60 * op, 290], [X - 140 * op, 290]], `rgba(255,232,170,${0.55 * op})`); glow(X + 35, 170, 190, 0.7 * op); const w = 70 * (1 - 0.82 * op); poly([[X + 70, 104], [X + 70 - w, 104 + op * 8], [X + 70 - w, 232 + op * 12], [X + 70, 232]], '#7d5236'); limb([[X + lerp(-14, -96, bar), 172], [X + lerp(84, 2, bar), 172]], '#c9965c', 8);
        const x = lerp(108, 232, walk), hx = lerp(34, 26, hang), hy = lerp(-56, -112, hang), carry = hang < 0.98; person('woman', 40, 242, { h1: [16, -56], h2: [10, -52], nod: 0.08 }); person('girl', 72, 246, { k: 0.62, h1: [-6, -58] });
        const sx = carry ? 108 + hx : 126, sy = carry ? 242 + hy : 126; sword(sx, sy, 44, Math.PI); person('father', x, 242, { step: gait('inside', x), h1: walk < 0.05 ? (s < 2 ? [hx, hy] : null) : bar > 0.01 || walk > 0.95 ? [lerp(38, 22, bar), -69] : null }); });
    },
    /** 没有城墙的小村：两户人家，中间一条巷子 */
    village({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 10, 14], hills: ['#9fb0a0', '#93a878'] }); country(v, now);
      lens(v, 1, () => { flat(226, '#c9a96e'); poly([[-1500, 246], [1900, 246], [1900, 268], [-1500, 268]], '#dcc08a'); block(-40, 232, 138, 128, 5, { door: 0.62, leaf: 0 }); block(384, 232, 138, 122, 3, { door: 0.12, leaf: 0 }); block(-330, 232, 150, 118, 4, {}); block(660, 232, 150, 126, 7, {}); bush(362, 232, 0.8, '#7f9a58'); bush(-170, 232, 1, '#7f9a58');
        hen(188, 262, now, '#e8ddc4'); hen(330, 266, now + 1, '#b8693c', -1); hen(300, 240, now + 2, '#e8ddc4');
        if (p.table > 0.02) { const tx = lerp(40, 92, p.table); table(tx, 244, 78); bread(tx - 22, 201); bread(tx - 4, 200); bread(tx + 14, 201); person('woman', tx - 50, 242, { lean: 0.1, nod: 0.18, h1: [p.gx < 160 ? 42 + Math.sin(now * 2.2) * 5 : 34, -48], h2: [30, -46] }); person('father', p.all > 0.1 ? 20 : -20, 240, { h1: [16, -52] }); }
        else person('father', 66, 240, { h1: [16, -92], h2: [-5, -40] });
        // 走来走去的邻居
        if (p.all > 0.05) for (const [w, a, b, sp, y, k] of [['man2', 120, 460, 0.055, 238, 0.92], ['woman2', 560, -60, 0.05, 256, 0.96], ['kid2', -80, 400, 0.075, 270, 0.6], ['man', 640, 330, 0.06, 240, 0.94]]) { const u = (((now * sp + a * 0.013) % 2) + 2) % 2, q = u < 1 ? u : 2 - u, f = (u < 1) === (b > a) ? 1 : -1, x = lerp(a, b, q); person(w, x, y, { k, face: f, step: now * 5.5, h1: [27, -56], h2: [20, -54] }); plate(x + f * 27 * k, y - 57 * k, 0.8, '#7fa0a8'); }
        const gx = p.gx, ox = p.ox, st = gait('girl', gx), so = gait('granny', ox), have = p.table > 0.6 && gx > 141, sw = p.swap;
        if (ox < 480) person('granny', ox, 262, { k: 0.94, face: -1, step: so, lean: 0.14, h1: [28, -54], h2: [20, -52] });
        person('girl', gx, 264, { k: 0.66, face: gx > 200 && p.table < 0.1 ? 1 : 1, step: st, lean: st !== null ? 0.1 : 0, h1: have || gx > 141 && p.table > 0.3 ? [28, -56] : st !== null ? [20, -66] : [14, -62], h2: p.table > 0.3 ? [20, -54] : null });
        if (p.table > 0.3) { const A = [gx + 19, 264 - 38], C = [ox - 27, 262 - 52]; plate(lerp(A[0], C[0], sw), lerp(A[1], C[1], sw) - Math.sin(Math.PI * sw) * 12, 0.85); if (ox < 480) plate(lerp(C[0], A[0], sw), lerp(C[1], A[1], sw) + Math.sin(Math.PI * sw) * 8, 0.85, '#4f8f9a'); } });
    },
    /** 村口：老人坐在树下 */
    lane({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 14, 14], hills: ['#9fb0a0', '#93a878'] }); country(v, now);
      lens(v, 1, () => { flat(226, '#c9a96e'); poly([[-1500, 248], [1900, 248], [1900, 272], [-1500, 272]], '#dcc08a'); block(-150, 232, 130, 122, 5, {}); block(-330, 232, 150, 118, 4, {}); S.tree(330, 234, 1.45, '#5f8a4c', '#4b733c'); for (let n = 0; n < 6; n++) bush(430 + n * 90, 234, 0.8 + RN[n] * 0.5, '#7f9a58');
        box(252, 234, 96, 12, '#a08a70', 5); box(258, 244, 84, 12, '#84705a', 3); const mv = p.sit * 14; person('poor', 316 + mv, 256, { face: -1, sit: 1, seat: 22, nod: lerp(0.4, 0.08, Math.max(p.give, ramp(p.gx, 150, 230))), lean: 0.16, h1: [lerp(22, 30, p.give), lerp(-30, -40, p.give)], h2: [20, -34], breath: Math.sin(now * 1.2) * 0.7 });
        const gx = p.gx, st = gait('lane', gx), up = p.sit; person('girl', gx + up * 4, 262 - up * 4, { k: 0.66, step: up > 0.05 ? null : st, sit: up, seat: 30, h1: up > 0.5 ? [30, -56] : [28, -56], h2: up > 0.5 ? null : [20, -54] }); plate(lerp(gx + 19, 284, p.give), lerp(225, 217, p.give), 0.9); });
    },
    /** 哈曼留下的房子：末底改从盒子里拿出那颗签 */
    house({ now, p }) {
      const v = cam(p, now), t = p.take; E.hamanRoom(v, now, 1, 0);
      lens(v, 1, () => { table(224, 246, 130); put(228, 206, 1, () => { box(-24, -18, 48, 18, '#7a4a2c', 2); box(-24, -18, 48, 3, '#e0b058'); poly([[-24, -18], [-30, -38], [18, -42], [24, -18]], '#8f5a36'); }); const hx = lerp(62, 48, t), hy = lerp(-62, -82, t); person('mordlord', 142, 246, { lean: lerp(0.18, 0.04, t), nod: 0.24, h1: [hx, hy], h2: [38, -52], breath: Math.sin(now * 1.3) * 0.6 }); if (t > 0.05) { const lx = 142 + lerp(62, 42, t), ly = 246 + hy - 9; glow(lx, ly, 34, 0.5 * t); lotCube(lx, ly, 0.6); } });
    },
    /** 从前：哈曼一天一天地掷 */
    cast({ now, p }) { E.lotRoom(cam(p, now), now, { m: 1 + ((((now * 0.62) % 12) + 12) % 12), roll: 1, lean: 0.6 }); },
    /** 手心里的签 */
    palm({ now, p }) {
      const v = cam(p, now); wash(['#2a1a2c', '#5a3038', '#7a4640']); lens(v, 0.5, () => { glow(220, 100, 220, 0.4); });
      lens(v, 1, () => { const y = Math.sin(now * 1.2) * 1.6; put(200, 178 + y, 1, () => { const c = '#a56b45', d = '#8a5638'; poly([[-420, 60], [-120, 6], [-96, 44], [-400, 170]], '#3f6fa8'); poly([[-126, 2], [-112, 0], [-88, 46], [-102, 52]], '#f4cf7d'); poly([[-112, 4], [-60, -8], [-50, 40], [-92, 46]], c); g.beginPath(); g.moveTo(-70, -8); g.quadraticCurveTo(0, -2, 50, -10); g.quadraticCurveTo(66, 16, 44, 32); g.quadraticCurveTo(-10, 56, -72, 40); g.closePath(); g.fillStyle = c; g.fill(); for (const [x0, y0, x1, y1, x2, y2] of [[44, 22, 84, 24, 112, 8], [48, 12, 92, 12, 122, -6], [48, 2, 88, -2, 116, -19], [42, -4, 74, -13, 98, -29]].reverse()) { limb([[x0, y0], [x1, y1], [x2, y2]], d, 17); limb([[x0, y0 - 1.5], [x1, y1 - 1.5], [x2, y2 - 1.5]], c, 13.5); } limb([[-46, -4], [-18, -26], [10, -30]], d, 18); limb([[-46, -5], [-18, -27], [10, -31]], c, 14.5); g.beginPath(); g.moveTo(-40, 20); g.quadraticCurveTo(0, 30, 40, 12); g.strokeStyle = d; g.lineWidth = 2; g.stroke(); oval(20, 10, 20, 5, 'rgba(60,30,24,.4)'); lotCube(20, -6, 1.5); }); });
    },
    /** 两天的节日：长桌、灯、人 */
    feast({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 15], hills: null });
      lens(v, 1, () => { for (let n = -5; n < 9; n++) block(n * 162 - 60, 226, 152, 118 + RN[n + 9] * 34, n + 8, { t: 0.55, lit: 1, door: 0.22, leaf: 0 }); flat(224, '#9a6f58'); for (let n = -4; n < 8; n++) { const x = n * 130; g.beginPath(); g.moveTo(x, 78); g.quadraticCurveTo(x + 65, 108, x + 130, 78); g.strokeStyle = '#5a3a3a'; g.lineWidth = 1.6; g.stroke(); for (const [u, h] of [[32, 88], [65, 93], [98, 88]]) { poly([[x + u - 5, h], [x + u + 5, h], [x + u + 3, h + 9], [x + u - 3, h + 9]], '#e0a04a'); if (n > -3 && n < 5) glow(x + u, h + 5, 22, 0.4); } }
        const P = [['man', 20, 1], ['woman2', 66, -1], ['granny', 112, 1], ['child', 150, 1], ['father', 196, -1], ['woman', 244, 1], ['maid', 284, -1], ['man2', 326, 1], ['elder', 376, -1]]; P.forEach(([w, x, f], n) => person(w, x, 232, { k: w === 'child' ? 0.72 : 0.94, face: f, breath: Math.sin(now * 2 + n) * 0.8, h1: n % 3 === 0 ? [20, -78 + Math.sin(now * 1.6 + n) * 5] : [26, -56], h2: [16, -50] }));
        box(-20, 208, 440, 9, '#b07a4c', 2); poly([[-10, 217], [410, 217], [410, 234], [-10, 234]], '#f0e2c4'); for (let n = 0; n < 5; n++) { plate(20 + n * 88, 208, 0.9, n % 2 ? '#4f8f9a' : '#c2713f'); jar(60 + n * 88, 209, 0.5, '#a85a34'); } for (const x of [0, 400]) limb([[x, 217], [x, 256]], '#6b4430', 6);
        for (const [w, a, sp, y] of [['kid2', 60, 0.09, 268], ['girl', 300, 0.08, 272]]) { const u = (((now * sp + a * 0.01) % 2) + 2) % 2, q = u < 1 ? u : 2 - u; person(w, lerp(-60, 460, q), y, { k: 0.6, face: u < 1 ? 1 : -1, step: now * 9, lean: 0.12, h1: [22, -74] }); } });
    },
    /** 很多年以后：同一条巷子，女孩老了 */
    later({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a6a86', '#7a6a70'] }); lens(v, 0.7, () => { palm(236, 218, 1.15, now + 1); palm(276, 220, 1.3, now + 2); });
      lens(v, 1, () => { flat(226, '#b08a62'); poly([[-1500, 246], [1900, 246], [1900, 268], [-1500, 268]], '#c9a274'); block(-40, 232, 138, 128, 5, { t: 0.8, door: 0.62, leaf: 0, lit: 1 }); block(384, 232, 138, 122, 3, { t: 0.8, door: 0.12, leaf: 0, lit: 1 }); block(-330, 232, 150, 118, 4, { t: 0.8 }); block(660, 232, 150, 126, 7, { t: 0.8 }); table(82, 244, 70); bread(66, 201); bread(84, 200); bread(100, 201); person('girlold', 134, 248, { k: 0.94, lean: 0.14, nod: 0.1, h1: [30, -60], h2: [16, -48] }); const st = gait('later', p.gx); person('kid2', p.gx, 262, { k: 0.64, step: st, h1: [28, -56], h2: [20, -54] }); plate(p.gx + 18, 226, 0.85); person('man2', 408, 240, { face: -1, k: 0.96, h1: [20, -58] }); });
    },
    /** 皮卷特写：两天，一天天数过去的小圆 */
    scroll({ s, now, p }) {
      const v = cam(p, now); wash(['#2a1c2c', '#5a3a38']); lens(v, 1, () => { box(-1500, -400, 3400, 1200, '#6b4232'); for (let n = 0; n < 16; n++) limb([[-1400, -100 + n * 28], [1900, -96 + n * 28]], 'rgba(40,20,20,.18)', 1.5); glow(300, 60, 240, 0.5); poly([[70, 62], [334, 56], [340, 236], [66, 240]], '#ecd9ae'); for (const [x, a, b] of [[68, 52, 250], [337, 46, 246]]) { limb([[x, a], [x, b]], '#c9a870', 13); limb([[x, a - 8], [x, a - 2]], '#8a5a34', 7); limb([[x, b + 2], [x, b + 8]], '#8a5a34', 7); }
        for (let n = 0; n < 4; n++) limb([[92, 80 + n * 9], [300 - RN[n] * 50, 80 + n * 9]], 'rgba(90,56,40,.5)', 1.6); for (let n = 0; n < 30; n++) { const x = 104 + (n % 10) * 22, y = 134 + Math.floor(n / 10) * 28, hot = n === 13 || n === 14, q = hot ? ramp(s, n === 13 ? 1.2 : 2.2, n === 13 ? 2 : 3) : 0; if (hot) glow(x, y, 24, 0.7 * q, '240,170,60'); oval(x, y, 5.4 + 3 * q, 5.4 + 3 * q, hot ? mix('#b79a70', '#d9803a', q) : '#b79a70'); if (n === 12) limb([[x - 7, y + 7], [x + 7, y - 7]], '#6b4232', 2.4); } });
    },
  };
  /** 屋里那一幕的镜头：先看刀，再看门 */
  const START_NOW = (s) => { const u = ramp(s, 1.9, 3.8); return { cx: lerp(128, 236, u), cy: lerp(158, 160, u), z: lerp(1.55, 1.25, u) }; };
  const KING = (o = {}) => person('ahasuerus', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, breath: Math.sin(now0 * 1.3) * 0.6, ...o });
  let now0 = 0;
  const PALACE = {
    /** 王的门口：末底改穿着朝服站着，官员走过都低头 */
    gate({ now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'dawn' });
      lens(v, 1, () => { E.guard(196, 236, { face: 1 }); E.guard(330, 236, { face: -1 }); const b = p.bow, x = lerp(-40, 96, b); person('noble2', x - 52, 242, { step: gait('n2', x), lean: 0.5 * ramp(b, 0.7, 1), nod: 0.4 * ramp(b, 0.6, 1) }); person('memucan', x + 14, 246, { step: gait('n1', x), lean: 0.55 * ramp(b, 0.7, 1), nod: 0.4 * ramp(b, 0.6, 1), h1: b > 0.8 ? [22, -46] : null }); oval(248, 246, 22, 4, 'rgba(70,40,40,.25)'); person('mordlord', 246, 245, { k: 1.04, face: -1, h1: [15, -56], h2: [11, -53], breath: Math.sin(now * 1.3) * 0.7 }); });
    },
    /** 年初：同一个门口，他穿着麻布坐在地上哭，长矛拦着门 */
    sack({ now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'dusk', open: 0.1 });
      lens(v, 1, () => { E.guard(226, 236, { face: 1 }); E.guard(300, 236, { face: -1 }); limb([[232, 196], [296, 176]], '#8a5a34', 3); const w = Math.sin(now * 2.2) * 0.05; oval(160, 250, 40, 5, '#8b858c'); person('mordsack', 160, 246, { sit: 1, seat: 10, legs: 'cross', lean: 0.42 + w, nod: 0.5 + w, h1: [26, -58], h2: [23, -56] }); for (let n = 0; n < 6; n++) oval(130 + n * 13, 250 - (n % 2) * 2, 3, 1.5, '#a7a1a6'); });
    },
    /** 大殿：报数目的人、王、以斯帖 */
    court({ now, p }) {
      const v = cam(p, now); now0 = now; E.hall(v, now, { night: 0.35 });
      lens(v, 1, () => {
        E.guard(-40, 236, { k: 0.98 }); E.guard(492, 236, { face: -1, k: 0.98 });
        const t = p.tell, sx = lerp(-90, 118, t), back = ramp(p.turn, 0.1, 0.9), st = gait('scribe', sx); person('scribe', sx - 50 * back, 240, { step: st, lean: 0.12 + 0.12 * back, nod: 0.15 + 0.2 * back, h1: [26, -58], h2: [22, -50] }); put(sx - 50 * back + 28, 180, 1, () => { box(-9, -13, 18, 25, '#a8744a', 2); box(-7, -11, 14, 21, '#d8b98a', 1); });
        KING({ nod: lerp(0.02, 0.16, Math.max(p.turn, p.ask)), lean: lerp(0, 0.12, p.turn), h2: [21, -41], h1: p.ask > 0.05 ? [lerp(20, 42, p.ask), lerp(-38, -66, p.ask)] : [20, -38] }); E.scepter(HALL.seat - 20, HALL.dais - 40, 44, -0.42);
        const say = p.say; person('estherqueen', 226, 240, { k: 1.02, nod: say > 0.3 ? -0.04 : 0.24, h1: say > 0.05 ? [lerp(14, 32, say), lerp(-54, -62, say) + Math.sin(now * 2.2) * 1.5] : [14, -54], h2: [10, -51], breath: Math.sin(now * 1.5) * 0.9 });
      });
    },
    /** 刚进宫那一年：末底改弯下身，小声叮嘱她 */
    hush({ now, p }) {
      const v = cam(p, now); E.court(v, now, { time: 'dusk' });
      lens(v, 1, () => { oval(p.wx + 42, 247, 20, 4, 'rgba(70,40,40,.25)'); person('esthergirl', 162, 246, { k: 0.95, face: -1, nod: 0.24, h1: [14, -54], h2: [10, -51] }); person('mordecai', p.wx + 40, 246, { step: gait('hush', p.wx), lean: 0.14, nod: 0.12, h1: [19, -82 + Math.sin(now * 2) * 1], h2: [10, -46] }); });
    },

  };
  return { ...SETS, city2: SETS.city, ...PALACE };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
