// 《薄伽梵歌》第 11 章，「讲成故事」的写法：阿周那求着要亲眼看，看见了又受不了，跪下来道歉，最后还是那张朋友的脸。
// 宇宙形相画成没有边的光：里面有太阳、星、河、山、一排排小小的人影和一处处火口，不画成多头多手的样子；阿周那在画面里只有一点点大。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, COURT, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD, court: COURT,
  land: { cx: 120, cy: 140, z: 1.3, wind: 0.3, night: 0 },
  gaze: { cx: 200, cy: 138, z: 1, on: 0, red: 0, rub: 0, cover: 0, things: 0, back: 0 },
  // zo 拉开多远（每加 1，车就小成原来的三分之一多）；对准他身上离脚 fy 高的地方，摆在画面的 (ox, oy)。一进来总是从他的脸拉开；all 1 时脚下也是光；roll 天地歪过去；big 头顶上一张大得装不下的火口
  cosmos: { zo: -1.6, ox: 280, oy: 140, fy: 62, red: 0, all: 0, stand: 0, kneel: 0, join: 0, shake: 0, roll: 0, eyes: 0, calm: 0, big: 0 },
  within: { cx: 60, cy: 145, z: 1.25 },
  rush: { cx: 250, cy: 160, z: 1.2 },
  rivers: { cx: 200, cy: 100, z: 1.35, fire: 0 }, moths: { cx: 200, cy: 150, z: 1.5 },
  time: { cx: 200, cy: 120, z: 1.3, age: 0, day: 0 },
  named: { cx: 110, cy: 150, z: 1.4 },
  old: { cx: 60, cy: 170, z: 1.2 },
  form: { cx: 200, cy: 130, z: 1, four: 1, home: 0 }, form2: { cx: 200, cy: 138, z: 1.3, four: 1, home: 1 },
  seek: { cx: 60, cy: 160, z: 1.35 },
};
export const BEATS = chain(START, [
  ['阿周那盯着黑天的脸看', 'field', 6, { cx: 216, cy: 154, z: 1.95, turn: 1, nod: 0, lean: 0.12 }],
  ['可是就在刚才，这个朋友说', 'land', 8, { cx: 190, cy: 128, z: 0.8 }],
  ['听是听见了', 'gaze', 6, { z: 1.12, cx: 185 }],
  ['话一出口，他又有点没底', 'field', 6, { cx: 188, cy: 156, z: 2.1, turn: 1, join: 1, nod: 0.18, lean: 0.2 }],
  ['黑天放下了缰绳', 'field', 6, { cx: 240, cy: 154, z: 1.7, join: 0, tell: 1, aura: 0.35, nod: 0, lean: 0.1 }],
  ['阿周那睁大眼睛', 'field', 6, { cx: 262, cy: 150, z: 1.05, tell: 0, nod: -0.1 }],
  ['今天就在我的身体里', 'field', 6, { cx: 258, cy: 142, z: 2.5, aura: 0.9, tell: 0.4 }],
  ['阿周那揉了揉眼睛', 'gaze', 6, { rub: 1, z: 1.2, cx: 180 }],
  ['你用自己这双肉眼', 'field', 5, { cx: 222, cy: 152, z: 1.5, turn: 1, aura: 1, dusk: 0.75, nod: -0.05 }],
  ['我给你一双天眼', 'gaze', 7, { on: 1, z: 1.32, cx: 172, cy: 128 }],
  ['风停了。旗垂下来', 'field', 6, { cx: 200, cy: 130, z: 0.8, wind: 0, turn: 1, aura: 1, dusk: 0.55 }],
  ['正在说话的全胜忽然停住了', 'court', 5, { cx: 278, cy: 158, z: 1.9, see: 1 }],
  ['他看得见远处的战场', 'court', 6, { cx: 196, cy: 152, z: 1.0 }],
  ['老国王往前倾了倾身子', 'court', 5, { cx: 104, cy: 150, z: 2.0, bend: 1 }],
  ['全胜说，黑天刚刚', 'cosmos', 9, { zo: 0.75, ox: 200, oy: 205, fy: 0 }],
  ['全胜想找一样东西来比', 'cosmos', 8, { zo: 2.1, oy: 218 }],
  ['他连一个太阳也没有见过', 'court', 6, { cx: 98, cy: 128, z: 2.9, see: 1, bend: 0.4, lamps: 0.25 }],
  ['小得像一粒芝麻', 'cosmos', 8, { zo: 3.9, ox: 200, oy: 206, fy: 0 }],
  ['那个人是阿周那', 'cosmos', 7, { zo: -0.95, oy: 150, ox: 226, fy: 50, join: 1 }],
  ['他开口了，看见一样', 'within', 10, { cx: 470, cy: 140, z: 1.05 }],
  ['阿周那想找到它的边', 'cosmos', 7, { zo: 1.2, ox: 120, oy: 232, fy: 0, roll: -0.12 }],
  ['再往上，还是光', 'cosmos', 8, { zo: 4.6, ox: 200, oy: 330, roll: 0 }],
  ['光里有一顶宝冠', 'gaze', 7, { on: 1, cover: 1, things: 1, z: 1.04 }],
  ['太阳和月亮也在里面', 'cosmos', 7, { zo: 2.2, ox: 200, oy: 240, fy: 0, eyes: 1 }],
  ['天地之间的这片空间', 'cosmos', 8, { zo: 4.4, ox: 200, oy: 142, all: 1, eyes: 0 }],
  ['车板在抖', 'cosmos', 6, { zo: -1.3, ox: 214, oy: 160, fy: 26, all: 0, stand: 0.3, shake: 1, red: 0.15 }],
  ['那一群群天神正进入', 'within', 9, { cx: 910, cy: 140, z: 1.0 }],
  ['那形相「高触天空', 'cosmos', 7, { zo: 0.9, ox: 200, oy: 238, fy: 0, red: 0.85, stand: 0.3, shake: 1 }],
  ['他想找东边，找不到', 'cosmos', 7, { zo: 2.4, ox: 210, oy: 150, red: 1, all: 1, roll: 0.95 }],
  ['刚才是他自己求着要看的', 'gaze', 6, { on: 1, red: 1, cover: 1, back: 1, z: 1.25, cx: 175 }],
  ['他在光里看见了认识的人', 'rush', 8, { cx: 270, cy: 164, z: 1.3 }],
  ['他们跑得很急', 'rush', 7, { cx: 640, cy: 138, z: 0.8 }],
  ['还有一队人，举的是蓝旗', 'rush', 7, { cx: -60, cy: 160, z: 1.35 }],
  ['有些人卡在你的牙缝间', 'rush', 6, { cx: 800, cy: 150, z: 1.65 }],
  ['就像无数条河的急流', 'rivers', 8, { cy: 150, z: 1.0, fire: 1 }],
  ['又像夜里的飞蛾', 'moths', 7, { z: 1.0 }],
  ['那些嘴合上，又张开', 'cosmos', 8, { zo: 2.9, ox: 200, oy: 238, fy: 0, red: 1, big: 1 }],
  ['替他驾车的那个朋友呢', 'cosmos', 6, { zo: -0.62, ox: 122, oy: 158, fy: 46, big: 0, stand: 0.3, shake: 0.6, red: 0.9 }],
  ['形相如此可怖的你究竟是谁', 'cosmos', 7, { zo: 1.7, ox: 200, oy: 236, fy: 0 }],
  ['「我是时间。」', 'time', 7, { cx: 200, cy: 132, z: 0.95, day: 0.8 }],
  ['太阳升起，落下，又升起', 'time', 9, { cx: 190, cy: 160, z: 1.15, day: 4, age: 1 }],
  ['即使没有你', 'time', 6, { cx: 300, cy: 178, z: 1.9, day: 4.4 }],
  ['他以为这样，那些人就不会死', 'field', 6, { cx: 190, cy: 184, z: 2.3, turn: 0, wind: 0, dusk: 0.8, nod: 0.5, lean: 0.35 }],
  ['它念出一个个名字', 'named', 9, { cx: 230, cy: 146, z: 0.98 }],
  ['弓就在脚边', 'cosmos', 6, { zo: -1.25, ox: 150, oy: 160, fy: 34, stand: 0, shake: 1, red: 0.3 }],
  ['老国王听见了那几个名字', 'court', 6, { cx: 108, cy: 160, z: 2.3, see: 0.8, bend: 0.8 }],
  ['全胜的声音也低了', 'court', 6, { cx: 230, cy: 146, z: 1.45, see: 0.5 }],
  ['额头贴着木头', 'cosmos', 7, { zo: -1, ox: 146, oy: 166, fy: 22, kneel: 1, shake: 0.7, red: 0.1 }],
  ['刚才吹在他脸上的风', 'land', 8, { cx: 215, cy: 136, z: 0.84, wind: 1, night: 1 }],
  ['致敬一千次', 'cosmos', 8, { zo: 1.5, ox: 200, oy: 156, fy: 0, all: 1, kneel: 1 }],
  ['忽然想起一些事', 'cosmos', 6, { zo: -1.45, ox: 128, oy: 160, fy: 22, all: 0, kneel: 1, calm: 1 }],
  ['两个人躺在河边的树下', 'old', 7, { cx: 96, cy: 170, z: 1.45 }],
  ['还有一回吃饭', 'old', 7, { cx: 520, cy: 168, z: 1.3 }],
  ['他一直就是这样叫的', 'old', 7, { cx: 900, cy: 158, z: 1.15 }],
  ['就像父亲包容儿子', 'old', 8, { cx: 1300, cy: 156, z: 1.1 }],
  ['看到从未见过的景象', 'cosmos', 6, { zo: -0.45, ox: 140, oy: 158, fy: 52, kneel: 0, join: 1, calm: 1 }],
  ['我想看你像从前一样', 'form', 7, { z: 1.12 }],
  ['火先合上了', 'form', 8, { four: 1, home: 1, z: 1.12 }],
  ['光里站着一个人，戴着宝冠', 'form2', 7, { four: 1, z: 1.36, cy: 136 }],
  ['举着的那两只手放下去', 'form2', 6, { four: 0, z: 1.6, cy: 146 }],
  ['全胜松了一口气', 'court', 6, { cx: 200, cy: 152, z: 1.15, see: 0.25 }],
  ['阿周那先听见旗子的响声', 'field', 6, { cx: 176, cy: 124, z: 1.35, turn: 1, nod: 0.4, lean: 0.6, join: 1 }],
  ['一根孔雀羽毛', 'field', 6, { cx: 254, cy: 148, z: 2.9, join: 0, lean: 0.12, nod: -0.05 }],
  ['看到你这温和的人形', 'field', 6, { cx: 196, cy: 158, z: 1.9 }],
  ['这个形相，是极难见到的', 'field', 6, { cx: 226, cy: 146, z: 1.3, tell: 1 }],
  ['有人把经书背得一字不差', 'seek', 10, { cx: 520, cy: 150, z: 1.2 }],
  ['只有靠专一的虔爱', 'field', 7, { cx: 178, cy: 160, z: 2.4, turn: 1, spark: 1, join: 1, nod: 0.1 }],
  ['阿周那望着对面', 'field', 8, { cx: 320, cy: 156, z: 1.05, turn: 1, souls: 1, spark: 0, join: 0 }],
  ['天上只有一个太阳', 'field', 6, { cx: 290, cy: 118, z: 1.3, near: 1, souls: 0 }],
  ['阿周那还想问一件事', 'field', 7, { cx: 212, cy: 158, z: 1.75, near: 0, nod: 0.12, lean: 0.16 }],
]);

const sets = (K) => {
  const { g } = K, S = gitaStage(K, {}, 0.6), { poly, limb, box, oval, glow, fade, put, wash, lens, person, bow, blaze, tree, banner, cam, stars, ridge, flat, armies, chariot } = S;
  const mod = (x, m) => ((x % m) + m) % m, frac = (x) => mod(x, 1), hash = (n) => RN[mod(Math.round(n), 600)];
  const mix = (a, b, k) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), cl(k)))).join(',')})`;

  /** 光的底子：中心在 (x, y)，越往外越深；red 1 是末日的火 */
  const GOLDS = ['#fffdf0', '#ffe9a6', '#eda24f', '#8c4078', '#33206a', '#120d3a'], REDS = ['#fff3c4', '#ffab42', '#cf4420', '#7a1526', '#380a22', '#120312'];
  const blazeSky = (x, y, r, red, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); [0, 0.08, 0.23, 0.44, 0.7, 1].forEach((o, i) => q.addColorStop(o, mix(GOLDS[i], REDS[i], red))); const was = g.globalAlpha; g.globalAlpha = was * a; g.fillStyle = q; g.fillRect(-1700, -1100, 3800, 2600); g.globalAlpha = was; };
  /** 光线：从 (x, y) 往四面射，长短明暗一直在变 */
  const rays = (x, y, now, red, a = 1, n = 26) => { for (let i = 0; i < n; i++) { const t = (i / n) * TAU + RN[i] * 0.2 + now * (i % 2 ? 0.014 : -0.01), w = 0.018 + RN[i + 30] * 0.055, k = a * (0.05 + 0.13 * (0.5 + 0.5 * Math.sin(now * (0.5 + RN[i + 60]) + i * 2))); poly([[x, y], [x + Math.cos(t - w) * 1900, y + Math.sin(t - w) * 1900], [x + Math.cos(t + w) * 1900, y + Math.sin(t + w) * 1900]], `rgba(255,${Math.round(lerp(238, 150, red))},${Math.round(lerp(180, 80, red))},${k})`); } };
  /** 一个小小的人影，脚在 (x, y)，高 h */
  const mini = (x, y, h, c, bend = 0, step = 0) => { const X = x + bend * h * 0.3; if (step) for (const d of [0, Math.PI]) limb([[x, y - h * 0.44], [x + Math.sin(step + d) * h * 0.2, y - h * 0.2], [x + Math.sin(step + d) * h * 0.26 - h * 0.08, y - Math.max(0, Math.cos(step + d)) * h * 0.12]], c, h * 0.1); poly(step ? [[x - h * 0.1, y - h * 0.4], [X - h * 0.13, y - h * 0.74], [X + h * 0.12, y - h * 0.74], [x + h * 0.1, y - h * 0.4]] : [[x - h * 0.19, y], [X - h * 0.12, y - h * 0.72], [X + h * 0.12, y - h * 0.72], [x + h * 0.17, y]], c); oval(X + bend * h * 0.12, y - h * 0.87, h * 0.1, h * 0.12, c); limb([[X + h * 0.05, y - h * 0.66], [X + h * 0.2, y - h * 0.5], [X + h * 0.27, y - h * (step ? 0.56 : 0.68)]], c, h * 0.075); };
  /** 火口：一圈火舌围着烧亮的口子，上下是火做的尖牙。open 张多大 */
  const maw = (x, y, r, open, now, a = 1, rot = 0) => { if (a <= 0.01 || r < 2) return; fade(a, () => put(x, y, r / 100, () => {
    const o = lerp(0.2, 0.72, open), P = (t, k) => [Math.cos(t) * 100 * k, Math.sin(t) * 100 * k * lerp(o, 1, 0.3)];
    if (r > 9) glow(0, 0, 190, 0.5, '255,120,50');
    // 往外烧的火舌：每一条都朝同一边卷
    const crown = (k, h, n, c, f) => { g.beginPath(); g.moveTo(...P(0, k)); for (let i = 0; i < n; i++) { const t = (i / n) * TAU, u = ((i + 1) / n) * TAU, q = h * (0.7 + 0.3 * Math.sin(now * 3.4 + i * 2.1 + f)) * (0.75 + 0.5 * RN[i + f]); g.quadraticCurveTo(...P(t + 0.1, k + q * 0.55), ...P(u + 0.12, k + q)); g.quadraticCurveTo(...P(u + 0.02, k + q * 0.3), ...P(u, k)); } g.closePath(); g.fillStyle = c; g.fill(); };
    crown(0.92, 0.52, 11, '#8e1a22', 1); crown(0.9, 0.36, 12, '#dd4a1e', 14); crown(0.88, 0.2, 13, '#ffab3d', 28);
    const W = 88, H = 88 * lerp(o, 1, 0.3) * lerp(0.62, 1, open), q = g.createRadialGradient(0, 0, 0, 0, 0, W); q.addColorStop(0, '#ff9a34'); q.addColorStop(0.24, '#d23a16'); q.addColorStop(0.6, '#5a0c1a'); q.addColorStop(1, '#22040f'); g.beginPath(); g.ellipse(0, 0, W, H, 0, 0, TAU); g.fillStyle = q; g.fill(); g.strokeStyle = '#ffe08a'; g.lineWidth = 5; g.stroke();
    // 上下两排火做的獠牙
    for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 4.3, h = H * Math.sqrt(Math.max(0, 1 - u * u)), l = Math.min(h * 0.86, (i === 1 || i === 6 ? 50 : 20 + RN[i] * 12) * lerp(0.6, 1, open)); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(u * W - 9, d * h); const b = 7 + Math.sin(now * 2.6 + i * 1.7 + d) * 4; g.bezierCurveTo(u * W - 9, d * (h - l * 0.45), u * W + b, d * (h - l * 0.6), u * W * 0.92 + b * 0.4, d * (h - l)); g.bezierCurveTo(u * W + 12 + b * 0.5, d * (h - l * 0.6), u * W + 6, d * (h - l * 0.3), u * W + 11, d * h); g.closePath(); g.fillStyle = r > 100 ? (i % 2 ? '#ffb648' : '#ffdf94') : i % 2 ? '#f58a30' : '#ffb84e'; g.fill(); } }
  }, rot)); };
  const sunny = (x, y, r, now, c = '#fff1b8') => { glow(x, y, r * 2.6, 0.7, '255,226,140'); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; poly([[x + Math.cos(t - 0.1) * r * 1.06, y + Math.sin(t - 0.1) * r * 1.06], [x + Math.cos(t) * r * 1.42, y + Math.sin(t) * r * 1.42], [x + Math.cos(t + 0.1) * r * 1.06, y + Math.sin(t + 0.1) * r * 1.06]], '#ffd46a'); } oval(x, y, r, r, '#ffca54'); oval(x, y, r * 0.84, r * 0.84, c); };
  const moony = (x, y, r) => { glow(x, y, r * 2.2, 0.5, '196,214,255'); oval(x, y, r, r, '#e9eefc'); for (const [u, v, k] of [[-0.3, -0.2, 0.22], [0.32, 0.26, 0.16], [0.1, -0.45, 0.12], [-0.2, 0.42, 0.14]]) oval(x + u * r, y + v * r, k * r, k * r, '#c3cdea'); };
  const lotus = (x, y, r) => { for (const [n, c, h] of [[7, '#c9527c', 1], [5, '#e8799a', 0.86], [3, '#f7b3c2', 0.7]]) for (let i = 0; i < n; i++) { const t = -Math.PI / 2 + ((i - (n - 1) / 2) / n) * 2.9; put(x, y, r / 100, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-26 * h, -34 * h, -16 * h, -78 * h, 0, -100 * h); g.bezierCurveTo(16 * h, -78 * h, 26 * h, -34 * h, 0, 0); g.fillStyle = c; g.fill(); }, t + Math.PI / 2); } };
  const serpent = (x, y, r, now, c = '#3f9a7c', dk = '#2f7f68', heads = 1) => put(x, y, r / 100, () => {
    const d = '#f4cf7d', w = Math.sin(now * 1.1 + x) * 6; limb([[-40, -4], [-78, -3], [-104, -12 + w]], dk, 9); limb([[-78, -3], [-104, -12 + w], [-116, -20 + w]], dk, 5);
    for (let n = 0; n < 3; n++) { const q = 60 - n * 13, h = -8 - n * 15; oval(n * 3, h, q, 14, n % 2 ? dk : c); g.beginPath(); g.ellipse(n * 3, h + 1, q - 5, 9, 0, 0.35, 2.8); g.strokeStyle = d; g.lineWidth = 2; g.stroke(); }
    const neck = (e, k) => { const X = w + e * 60, Y = -150 + Math.abs(e) * 34, sw = (q, c1) => { g.beginPath(); g.moveTo(8, -44); g.bezierCurveTo(-34 + e * 20, -70, 26 + e * 34, -92, X, Y); g.strokeStyle = c1; g.lineWidth = q; g.lineCap = 'round'; g.stroke(); }; sw(19 * k, k < 1 ? dk : c); sw(4 * k, d);
      put(X, Y, k, () => { g.beginPath(); g.moveTo(-6, 32); g.bezierCurveTo(-40, 14, -34, -24, -4, -30); g.bezierCurveTo(30, -26, 34, 12, 6, 32); g.closePath(); g.fillStyle = k < 1 ? dk : c; g.fill(); g.beginPath(); g.moveTo(-3, 24); g.bezierCurveTo(-22, 8, -18, -12, -2, -18); g.bezierCurveTo(16, -12, 18, 8, 3, 24); g.closePath(); g.fillStyle = '#f7e2ae'; g.fill(); for (let n = 0; n < 4; n++) limb([[-11 + n, -8 + n * 8], [11 - n, -8 + n * 8]], k < 1 ? dk : c, 1.8); oval(6, -28, 17, 10, k < 1 ? dk : c, 0.1); limb([[22, -26], [32, -23 + Math.sin(now * 7 + e) * 2]], '#b8433a', 1.8); poly([[-3, -37], [1, -48], [7, -38]], d); }, e * 0.45); };
    (heads > 1 ? [-1, 1, -0.5, 0.5, 0] : [0]).forEach((e) => neck(e, e ? 0.74 : 1));
  });
  const peaks = (x, y, r) => put(x, y, r / 100, () => { oval(0, 6, 110, 16, 'rgba(255,240,205,.5)'); poly([[-104, 4], [-56, -66], [-26, -28], [8, -104], [52, -34], [70, -58], [108, 4]], '#5b5f9c'); poly([[8, -104], [52, -34], [40, 4], [18, 4]], '#474a83'); poly([[8, -104], [-10, -66], [2, -72], [10, -60], [20, -70], [29, -70]], '#f7f4ff'); poly([[-56, -66], [-72, -43], [-58, -50], [-44, -48]], '#f7f4ff'); });
  /** 战车停在光里：k 多大；p.stand 站、p.kneel 跪拜、p.join 合十、p.shake 抖 */
  const ark = (x, y, k, now, p) => put(x, y, k, () => { g.translate(-196, -214);
    const jit = p.shake * Math.sin(now * 31) * 1.1, sit = 1 - p.stand;
    if (k > 0.14) { poly([[-430, 236], [-250, 268], [-60, 300], [120, 372], [205, 402], [310, 364], [470, 304], [660, 268], [830, 236]], '#2b1838'); poly([[-430, 236], [-60, 300], [205, 402], [180, 300], [40, 262]], '#3b2347'); }
    oval(200, 236, 632, 44, '#4a2c4a'); oval(200, 233, 616, 38, '#6b4054');
    if (k > 0.14) armies(now, 0.4, 0); else for (const d of [-1, 1]) for (let n = 0; n < 5; n++) box(200 + d * (150 + n * 80) - 34, 200, 68, 24, d < 0 ? '#2a406a' : '#652836', 10);
    glow(196, 170, 150, 0.32, '255,236,180');
    if (k < 0.07) { box(110, 206, 190, 20, '#5a2024', 6); box(178, 118, 26, 96, '#2a1420', 12); oval(191, 104, 18, 20, '#2a1420'); return; }
    chariot(now, 0.35, () => {
      box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2); limb([[266, 195], [284, 207], [306, 196], [368, 176]], '#c2413c', 1.6); // 驾车的位子空着，缰绳松着
      bow(221, 210, 76);
      const b = p.kneel, up = p.join * (1 - b), sy = lerp(-49, -82, p.stand), kn = b > 0.02;
      const h1 = [lerp(lerp(27, 17, up), 54, b) + jit * 1.6, lerp(lerp(-34 - 24 * p.stand, sy + 10, up), -7, b) + jit], h2 = [lerp(lerp(22, 16, up), 50, b) + jit, lerp(lerp(-30 - 22 * p.stand, sy + 12, up), -5, b) - jit]; if (p.stand > 0.05 && !kn) { const q = cl(p.stand / 0.3); h2[0] = lerp(h2[0], -44, q); h2[1] = lerp(h2[1], -56, q) + jit * 0.3; } // 跪起半身，一只手抓着旗杆
      person('arjuna', (kn ? lerp(170, 158, b) : 172 + p.stand * 10) + jit * 0.5, 214, { k: 0.95, sit: kn ? lerp(1, 0.75, b) : sit, seat: lerp(13, 15, b), lean: lerp(lerp(0.12, -0.08, p.stand), 1.42, b) + jit * 0.01, nod: lerp(up * 0.35, 1.25, b), breath: Math.sin(now * (1.4 + p.shake * 2.4)) * 0.8, h1, h2, rim: 0.7, rimC: p.red > 0.5 ? '255,170,90' : '255,232,170' });
    });
  });

  /** 光里面漂着的一样东西 */
  function thing(kind, x, y, r, now, n, red) {
    if (kind === 0) sunny(x, y, r * 0.5, now);
    else if (kind === 1) for (let i = 0; i < 9; i++) { const t = i * 2.4 + n, d = r * Math.sqrt(i / 9), q = r * 0.06 * (1 + 0.4 * Math.sin(now * 2 + i)) * (i % 3 ? 0.7 : 1.3), X = x + Math.cos(t) * d, Y = y + Math.sin(t) * d * 0.7; poly([[X, Y - q * 2.8], [X + q * 0.6, Y - q * 0.6], [X + q * 2.8, Y], [X + q * 0.6, Y + q * 0.6], [X, Y + q * 2.8], [X - q * 0.6, Y + q * 0.6], [X - q * 2.8, Y], [X - q * 0.6, Y - q * 0.6]], '#fffbe8'); }
    else if (kind === 2) peaks(x, y + r * 0.3, r * 0.8);
    else if (kind === 3) { for (let i = 0; i < 5; i++) oval(x + (i - 2) * r * 0.42, y + r * 0.4 + Math.abs(i - 2) * r * 0.03, r * 0.34, r * 0.15, '#ffe6b4'); for (let i = 0; i < 9; i++) mini(x + (i - 4) * r * 0.21, y + r * (0.34 + (i % 2) * 0.07), r * (0.38 + hash(n + i) * 0.1), mix(i % 2 ? '#5a3568' : '#7a3f5e', '#2b0a1c', red)); }
    else if (kind === 4) { glow(x, y, r * 1.3, 0.5, '255,220,230'); lotus(x, y + r * 0.4, r * 0.8); mini(x, y + r * 0.02, r * 0.52, '#fff3cf'); }
    else if (kind === 5) moony(x, y, r * 0.42);
    else if (kind === 6) for (let i = 0; i < 7; i++) { const X = x + (Math.abs(i - 3) - 1.5) * -r * 0.34, Y = y + (i - 3) * r * 0.22, w = Math.sin(now * 5 + i + n) * r * 0.09; limb([[X - r * 0.15, Y - w], [X, Y], [X + r * 0.15, Y - w]], '#fff8e4', r * 0.045); }
    else { oval(x, y + r * 0.36, r * 0.6, r * 0.12, '#5b8a5e'); poly([[x - r * 0.58, y + r * 0.37], [x + r * 0.58, y + r * 0.37], [x + r * 0.1, y + r * 0.74]], '#6a4058'); tree(x - r * 0.12, y + r * 0.36, r / 110, '#4b9468', '#377a5a'); }
  }
  const KINDS = [0, 3, 1, 2, 0, 5, 3, 6, 4, 0, 1, 7, 3];
  let far = 0, seen = -9, fresh = null; // 到位以后镜头还在慢慢往后退
  function cosmos({ s, now, p, B }) {
    if (Math.abs(now - seen) > 0.3 || s === 0) { if (now - seen > 0.3) far = 0; if (fresh !== B) fresh = Math.abs(now - seen) > 0.3 ? B : null; } else if (fresh !== B) fresh = null;
    const dt = cl(now - seen, 0, 0.1); seen = now; if (fresh === B) p = { ...p, red: B.p.red, all: B.p.all, big: B.p.big, stand: B.p.stand, calm: B.p.calm, kneel: B.at.startsWith('额头') ? p.kneel : B.p.kneel }; // 从别的布景切回来：颜色和姿势直接是这一刻的
 far += ((B.p.zo > 0.5 ? s * 0.13 : 0) - far) * (1 - Math.exp(-dt * 1.4));
    const zo = p.zo + far, k = Math.max(0.022, Math.exp(-zo)), x = p.ox + Math.sin(now * 0.5) * 0.9 + p.shake * Math.sin(now * 23) * 0.8, ly = p.oy + Math.sin(now * 0.37) * 0.7 + p.shake * Math.sin(now * 29) * 0.8 - (p.fy > 1 ? 0 : 14 * Math.min(1, k)), y = p.oy + p.fy * k, red = p.red;
    g.save(); g.translate(x, y); g.rotate(p.roll); g.translate(-x, -y);
    blazeSky(x, ly, 560, red); rays(x, ly, now, red, 1.15);
    // 几条大河从光里流过，绕着他转进去
    for (let v = 0; v < 3; v++) { const a = [], b = [], c = []; for (let n = 0; n <= 60; n++) { const e = 3 + n * 0.0726, d = Math.exp(e), t = v * 2.09 + 0.62 * (e + zo) + 0.09 * Math.sin(e * 5 + now * 0.5 + v), w = 0.055 + 0.018 * Math.sin(e * 3 + v); a.push([x + Math.cos(t - w) * d, ly + Math.sin(t - w) * d]); b.unshift([x + Math.cos(t + w) * d, ly + Math.sin(t + w) * d]); c.push([x + Math.cos(t) * d, ly + Math.sin(t) * d]); }
      poly([...a, ...b], `rgba(${Math.round(lerp(150, 255, red))},${Math.round(lerp(206, 120, red))},${Math.round(lerp(255, 50, red))},.42)`); for (let q = 0; q < 26; q++) { const u = frac(q / 26 - now * 0.035), i = u * 59, [X, Y] = c[Math.floor(i)], r = Math.exp(3 + i * 0.0726) * 0.012 + 0.5; oval(X, Y, r * 1.7, r, red > 0.5 ? '#ffe9a8' : '#f4fbff'); } }
    // 一粒一粒的星，远近不同，跟着镜头一起退
    for (let n = Math.floor(zo / 0.024); n < Math.floor(zo / 0.024) + 140; n++) { const d = 16 * Math.exp(n * 0.024 - zo), t = -Math.PI / 2 + (hash(n * 3 + 5) - 0.5) * lerp(4, TAU, p.all), q = (0.5 + d * 0.0042) * (0.6 + hash(n) * 0.8) * (0.8 + 0.3 * Math.sin(now * 2 + n)); oval(x + Math.cos(t) * d * 1.1, ly + Math.sin(t) * d, q, q, red > 0.5 ? 'rgba(255,214,130,.85)' : 'rgba(255,252,232,.9)'); }
    // 三队人影，一圈一圈排进光里去，近的大，远的小到数不清
    for (let v = 0; v < 3; v++) for (let q = 0; q < 24; q++) { const e = 2.9 + ((q + frac(now * 0.05 * (1 + red * 5))) / 24) * 3.3, d = Math.exp(e), t = v * 2.09 + 1.05 + 0.62 * (e + zo), X = x + Math.cos(t) * d, Y = ly + Math.sin(t) * d; if (d < 190 * k || X < -400 || X > 800 || Y < -300 || Y > 420) continue; for (let i = -1; i <= 1; i++) mini(X - Math.sin(t) * d * 0.052 * i, Y + Math.cos(t) * d * 0.052 * i + d * 0.04, d * 0.085, mix(i ? '#6a3a6e' : '#4a2a62', '#1c0614', red), red * 0.4, red > 0.6 ? now * 9 + q * 2 + i : 0); }
    // 离他越远的东西越大；镜头往后退，它们就一样一样缩到他身边去
    const R0 = Math.max(26, 235 * k), step = 0.125, n0 = Math.floor((zo - 0.4) / step), n1 = Math.ceil((zo + 3.05) / step);
    for (let n = n0; n <= n1; n++) {
      const d = 28 * Math.exp(n * step - zo), a = ramp(d, R0, R0 * 1.5); if (a <= 0.02 || d > 620) continue;
      const u = frac(n * 0.618034 + 0.13), t = -Math.PI / 2 + (u - 0.5) * lerp(3.5, TAU, p.all), X = x + Math.cos(t) * d * 1.08, Y = ly + Math.sin(t) * d, r = d * (0.13 + hash(n * 7) * 0.07);
      if (X < -420 || X > 820 || Y < -330 || Y > 460) continue;
      const fire = red > 0.05 && mod(n, 3) !== 1 ? cl(red * 1.6 - hash(n * 3) * 0.6) : 0;
      if (fire < 0.98) fade(a * (1 - fire), () => thing(KINDS[mod(n, 13)], X, Y, r, now, mod(n, 500), red));
      if (fire > 0.02) maw(X, Y, r * 1.15, 0.5 + 0.5 * Math.sin(now * (0.9 + hash(n) * 0.6) + n), now, a * fire, (hash(n * 11) - 0.5) * 0.9);
    }
    if (p.big > 0.02) maw(200, 78, 178 * lerp(0.7, 1, p.big), 0.5 + 0.5 * Math.sin(now * 0.9), now, p.big);
    if (p.eyes > 0.02) fade(p.eyes, () => { sunny(286, 82, 43, now); moony(110, 88, 37); });
    // 冲进火口里去的人：一粒一粒的光
    if (red > 0.5) for (let n = 0; n < 40; n++) { const u = frac(now * 0.12 + RN[n]), t = RN[n + 50] * TAU, d = lerp(R0 * 0.8, 420, u * u); oval(x + Math.cos(t + u) * d, ly + Math.sin(t + u) * d * 0.9, 1.3 + u * 2, 1.3 + u * 2, `rgba(255,244,200,${0.8 * Math.sin(Math.PI * u)})`); }
    if (p.calm > 0.02) glow(x + 60, ly - 50, 300, 0.45 * p.calm, '255,246,216');
    ark(x, y, k, now, p);
    g.restore();
  }

  return {
    cosmos,
    /** 战车。旗子不动的那一刻，黑天身后的光已经开始漏出来 */
    field: (o) => S.field(o, o.B.at.startsWith('风停了') ? { far: () => { const a = ramp(o.s, 1.6, 5.6); glow(258, 150, 260 * a + 1, 0.95 * a, '255,248,220'); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + o.now * 0.04; poly([[258, 150], [258 + Math.cos(t - 0.04) * 900 * a, 150 + Math.sin(t - 0.04) * 900 * a], [258 + Math.cos(t + 0.04) * 900 * a, 150 + Math.sin(t + 0.04) * 900 * a]], `rgba(255,244,205,${0.3 * a})`); } } } : undefined),
    court: S.court,
    /** 雪山、大海、春天的树、月亮、火：一眼看过去都是他。wind 风多大，night 1 夜里 */
    land({ now, p }) {
      const v = cam(p, now), m = p.night, W = p.wind;
      wash([mix('#4d7fb0', '#0f1236', m), mix('#9cc4d4', '#2b2f68', m), mix('#f7dfb4', '#7a5a8a', m)]);
      lens(v, 0.12, () => { if (m > 0.05) fade(m, () => { stars(0.9, now); moony(300, 62, 26); }); if (m < 0.95) fade(1 - m, () => { glow(310, 90, 150, 0.8, '255,238,190'); oval(310, 90, 22, 22, '#fff3c8'); }); for (let n = 0; n < 6; n++) oval(mod(n * 170 + now * (6 + W * 34), 1100) - 350, 96 + (n % 3) * 22, 74, 8, `rgba(255,255,255,${lerp(0.4, 0.16, m)})`); });
      lens(v, 0.5, () => { const q = [mix('#7c9cc4', '#33407c', m), mix('#6484b0', '#283266', m)]; for (const [x, y, k] of [[-190, 216, 1.5], [70, 216, 2.2], [150, 216, 1.3], [-420, 216, 1.9], [-640, 216, 1.6]]) put(x, y, k, () => { poly([[-90, 4], [0, -92], [90, 4]], q[0]); poly([[0, -92], [90, 4], [14, 4]], q[1]); poly([[0, -92], [-26, -65], [-12, -68], [-2, -56], [9, -68], [26, -65]], mix('#ffffff', '#c9d6ff', m)); }); });
      lens(v, 1, () => {
        poly([[210, 206], [2000, 206], [2000, 900], [120, 900]], mix('#3f86a8', '#1f3a78', m)); if (m > 0.1) for (let n = 0; n < 12; n++) { const w = 8 + n * 3 + Math.sin(now * 1.6 + n) * 4; limb([[330 - w, 211 + n * 6], [330 + w, 211 + n * 6]], `rgba(232,238,255,${0.55 * m})`, 1.8); }
        for (let r = 0; r < 7; r++) { const y = 212 + r * 13; g.beginPath(); for (let x = 200 - r * 12; x <= 900; x += 9) { const Y = y + Math.sin(x * 0.05 + now * (1 + W) + r * 1.7) * (2 + r * 0.5 + W * 2.4); x === 200 - r * 12 ? g.moveTo(x, Y) : g.lineTo(x, Y); } g.strokeStyle = `rgba(220,240,255,${0.5 - r * 0.04})`; g.lineWidth = 1.8; g.stroke(); }
        poly([[-1500, 214], [150, 214], [236, 208], [214, 244], [280, 300], [330, 900], [-1500, 900]], mix('#7d9a5c', '#2f4256', m)); for (let n = 0; n < 60; n++) { const x = -330 + RN[n] * 560, y = 222 + RN[n + 60] * 70, q = Math.sin(now * (1.6 + W * 3) + x * 0.03) * (2 + W * 3) + W * 7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + q * 0.3, y - 7, x + q, y - 11); g.strokeStyle = mix('#5d8046', '#4b6580', m); g.lineWidth = 2; g.stroke(); }
        // 开满花的树
        put(150, 238, 1.15, () => { const q = W * 5 + Math.sin(now * (1 + W * 2)) * (1 + W * 2); limb([[0, 0], [-3, -30], [4 + q * 0.3, -62]], '#6a4238', 11); limb([[-2, -36], [-26 + q * 0.5, -66]], '#6a4238', 6); limb([[2, -44], [30 + q * 0.5, -70]], '#6a4238', 6); for (const [u, w, r] of [[-30, -76, 22], [30, -78, 23], [0, -96, 27], [-16, -84, 20], [16, -86, 21]]) oval(u + q, w, r * 1.1, r, mix(u % 4 ? '#f29ab0' : '#f7b8c6', '#8f6a9c', m)); for (let n = 0; n < 26; n++) oval(-46 + RN[n] * 92 + q, -112 + RN[n + 30] * 50, 2.6, 2.6, mix('#fff0f2', '#d9c4ea', m)); });
        for (let n = 0; n < 16; n++) { const u = frac(now * (0.07 + W * 0.13) + RN[n]); oval(150 + u * (90 + W * 330) + Math.sin(now + n) * 8, 140 + RN[n + 9] * 40 + u * 90, 3, 1.8, mix('#f7b8c6', '#e0c4f0', m), now + n); }
        blaze(70, 246, 30, lerp(0, 46, m), now, m); if (m > 0.05) limb([[52, 247], [88, 243]], '#5a3a34', 7);
        if (W > 0.4) for (let n = 0; n < 9; n++) { const u = frac(now * 0.22 + n / 9), x = -120 + u * 640, y = 70 + n * 17; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 44, y - 13, x + 84, y + 12, x + 130, y - 4); g.strokeStyle = `rgba(236,244,255,${0.6 * W * Math.sin(Math.PI * u)})`; g.lineWidth = 2.2; g.stroke(); }
      });
    },
    /** 阿周那的近景，光从右边来。on 看见了没有，rub 揉眼睛，cover 抬手挡，back 往后缩，things 光里的宝冠、大棒、飞轮 */
    gaze({ s, now, p }) {
      const v = cam(p, now), on = p.on, red = p.red;
      wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']); lens(v, 0.2, () => { glow(S.sun.x + 60, S.sun.y, 170, 0.6 * (1 - on), S.sun.light); oval(S.sun.x + 60, S.sun.y, 24, 24, '#ffe9b4'); }); lens(v, 0.4, () => { ridge(214, 24, '#8d4c68', 0.011, 1); flat(212, '#a8684f'); });
      const sx = 356, sy = 112;
      if (on > 0.01) { blazeSky(sx, sy, lerp(60, 620, on), red, cl(on * 1.5)); rays(sx, sy, now, red, 1.7 * on, 30); }
      lens(v, 0.6, () => { if (p.things > 0.02) fade(p.things, () => { const c = '#fffbe6', d = '#e08a2e', b = Math.sin(now * 0.8) * 3;
        for (const [q, w] of [[d, 4], [c, 0]]) { put(276, 62 + b, 1.15, () => { poly([[-30 - w, 18 + w], [-34 - w, -14 - w], [-16, 0 - w], [0, -30 - w * 1.4], [16, 0 - w], [34 + w, -14 - w], [30 + w, 18 + w]], q); }); put(346, 150 - b, 1, () => { limb([[-24, 44], [6, -10]], q, 9 + w * 1.6); oval(14, -26, 19 + w, 21 + w, q); limb([[14, -45], [17, -56 - w]], q, 6 + w); }); }
        oval(276, 64 + b, 5, 6, '#c2413c'); for (const u of [-20, 20]) oval(276 + u, 70 + b, 3.4, 4, '#c2413c');
        put(258, 158 + b * 0.6, 1, () => { for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 2; poly([[Math.cos(t) * 25, Math.sin(t) * 25], [Math.cos(t + 0.2) * 40, Math.sin(t + 0.2) * 40], [Math.cos(t + 0.42) * 25, Math.sin(t + 0.42) * 25]], d); } g.beginPath(); g.arc(0, 0, 22, 0, TAU); g.strokeStyle = c; g.lineWidth = 8; g.stroke(); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + now * 2; limb([[0, 0], [Math.cos(t) * 20, Math.sin(t) * 20]], c, 3); } }); }); if (red > 0.4) for (const [x, y, r, f] of [[330, 80, 62, 0], [300, 196, 44, 2], [400, 180, 70, 4]]) maw(x, y, r, 0.5 + 0.5 * Math.sin(now + f), now, red * on, -0.2 + f * 0.1); });
      lens(v, 1, () => {
        const jit = red * Math.sin(now * 27) * 0.012, k = 4.5, X = 138 - p.back * 16, Y = 560;
        if (on > 0.05) glow(210, 150, 190, 0.5 * on, red > 0.5 ? '255,150,70' : '255,240,190');
        const hand = Math.max(p.rub, p.cover), w = Math.sin(now * 5) * 1.2 * p.rub;
        person('arjuna', X, Y, { k, lean: 0.04 - 0.2 * p.back + jit, nod: 0.16 * p.rub - 0.05 * on - 0.1 * p.back, breath: Math.sin(now * (1.3 + 2 * red)) * 0.4, h1: hand > 0.02 ? [lerp(9, p.cover > p.rub ? 27 - p.back * 9 : 12.5 + w, hand), lerp(-40, p.cover > p.rub ? -96 : -97 + w, hand)] : [8, -37.6], h2: p.rub > 0.02 ? [lerp(-5, 8 - w, p.rub), lerp(-40, -95, p.rub)] : undefined });
        // 手张开挡在脸前
        if (p.cover > 0.3) fade(ramp(p.cover, 0.3, 0.9), () => { const hx = X + (27 - p.back * 9 + 1) * k, hy = Y - 97 * k; put(hx, hy, 1, () => { for (let n = 0; n < 4; n++) limb([[-6 + n * 8, -4], [-13 + n * 12, -42 + Math.abs(n - 1.5) * 5]], n % 2 ? '#b67a50' : '#c0845a', 8.4); limb([[-10, 8], [-28, -8]], '#b67a50', 9); oval(4, 6, 18, 17, '#b67a50'); }, 0.12); });
      });
      if (on > 0.05) for (let n = 0; n < 26; n++) { const u = frac(now * (0.18 + RN[n] * 0.2) + RN[n + 40]); oval(sx - u * 420, sy + (RN[n + 80] - 0.45) * 330 * (0.3 + u), 1.6 + RN[n] * 1.8, 1.2 + RN[n], `rgba(255,${red > 0.5 ? 190 : 250},${red > 0.5 ? 110 : 220},${on * Math.sin(Math.PI * u) * 0.9})`); }
      const flash = on * (1 - ramp(s, 0.4, 3)) * (p.cover < 0.5 && p.red < 0.5 ? 1 : 0); if (flash > 0.01) { g.fillStyle = `rgba(255,250,228,${0.55 * flash})`; g.fillRect(-1700, -1100, 3800, 2600); }
    },
    /** 光的里面：左边是仙人、坐莲花的梵天、神圣的蛇，右边诸神低着头走进光里 */
    within({ s, now, p, B }) {
      const v = cam({ ...p, cx: B.p.cx < 600 ? lerp(40, 470, ramp(s, 0.4, 8.4)) : lerp(740, 930, ramp(s, 0.2, 7)) }, now), lx = 1160;
      wash(['#2a1f62', '#7a4a90', '#e0935f', '#ffe3a2']); lens(v, 0.2, () => { stars(0.9, now); rays(300, 190, now, 0, 0.9); });
      const cloud = (x, y, w, c = '#ffe9bd') => { for (let n = 0; n < 7; n++) oval(x + (n - 3) * w * 0.3, y + Math.abs(n - 3) * 2.4 + 5, w * 0.25, 11 + (n % 2) * 3, c); box(x - w, y + 7, w * 2, 10, c, 5); };
      lens(v, 0.55, () => { for (let n = 0; n < 9; n++) { const x = -160 + n * 104, y = 108 + (n % 3) * 24; cloud(x, y, 44, 'rgba(255,226,190,.6)'); for (let i = 0; i < 5; i++) mini(x - 28 + i * 14, y + 2, 21, i % 2 ? '#8a5486' : '#74437a'); } });
      lens(v, 1, () => {
        glow(lx, 130, 360, 1, '255,250,224'); glow(lx, 130, 200, 1, '255,255,245'); for (let n = 0; n < 9; n++) { const t = Math.PI + (n - 4) * 0.2 + Math.sin(now * 0.4 + n) * 0.04; poly([[lx, 130], [lx + Math.cos(t - 0.03) * 520, 130 + Math.sin(t - 0.03) * 520], [lx + Math.cos(t + 0.03) * 520, 130 + Math.sin(t + 0.03) * 520]], 'rgba(255,250,220,.26)'); }
        // 仙人一排一排坐着
        for (const [y, x0, n] of [[158, -50, 3], [226, -84, 4]]) { cloud(x0 + (n - 1) * 27, y, 34 * n * 0.6 + 18); for (let i = 0; i < n; i++) person(['elder', 'monk', 'priest'][(i + n) % 3], x0 + i * 54, y + 4, { k: 0.72, sit: 1, seat: 10, legs: 'cross', breath: Math.sin(now * 1.2 + i) * 0.7, h1: [17, -52], h2: [16, -50], nod: 0.15 }); }
        // 梵天坐在莲花上
        glow(246, 150, 130, 0.8, '255,240,190'); lotus(246, 236, 92); oval(246, 190, 40, 11, '#ffd778'); for (let n = 0; n < 9; n++) oval(212 + n * 8.5, 189 + Math.abs(n - 4) * 0.5, 1.8, 1.8, '#d9952f'); person('elder', 244, 192, { k: 1.05, sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now) * 0.6, h1: [21, -26], h2: [15, -24], rim: 0.8, rimC: '255,236,170' });
        // 神圣的蛇
        cloud(488, 232, 78); serpent(404, 232, 56, now); serpent(590, 232, 56, now + 2, '#9a62b4', '#744690'); serpent(496, 238, 84, now + 1, '#2f8fb0', '#23708e', 5);
        // 诸神走进光里去，有的合着掌，有的缩着身子
        cloud(880, 236, 260); cloud(1010, 232, 120, '#fff3d2');
        ['king', 'woman2', 'sun', 'king2', 'woman', 'king'].forEach((w, i) => { const u = mod(i * 62 + now * 9, 372), x = 730 + u; person(w, x, 236 - i % 2 * 5, { k: 0.86, step: now * 2.6 + i, lean: 0.16 + (i % 3) * 0.13, nod: 0.2 + (i % 2) * 0.2, h1: [19 + (i % 3) * 4, -72 + (i % 3) * 6], h2: [18 + (i % 3) * 4, -70 + (i % 3) * 6], a: Math.min(ramp(u, 0, 40), 1 - ramp(u, 300, 372)), rim: 0.4, rimC: '255,240,190' }); });
        for (let i = 0; i < 9; i++) mini(690 + i * 46, 318 + (i % 2) * 10, 72, i % 3 ? '#5a3568' : '#3f2a5c'); 
      });
    },
    /** 两边的人都往火口里跑。对面的人在 x 100 到 460，自己这边的在 -160 到 40，火口在 x 860 */
    rush({ now, p }) {
      const v = cam(p, now); wash(['#160616', '#4a1026', '#a8301f', '#f08a34']); lens(v, 0.2, () => { rays(420, 170, now, 1, 1); for (const [x, y, r, f] of [[90, 40, 40, 0], [250, 10, 30, 1.7], [-60, 76, 30, 3], [430, 62, 26, 5]]) maw(x, y, r, 0.5 + 0.5 * Math.sin(now + f), now, 0.6, f * 0.1 - 0.2); }); lens(v, 0.5, () => { ridge(216, 18, '#5a1626', 0.014, 3); });
      lens(v, 1, () => {
        flat(228, '#3a1022'); const mx = 860, my = 132, open = 0.62 + 0.38 * Math.sin(now * 0.8);
        glow(mx, my, 420, 0.8, '255,140,60'); maw(mx, my, 190, open, now);
        for (let n = 0; n < 34; n++) limb([[mod(RN[n] * 1500 - now * 70, 1500) - 480, 238 + RN[n + 50] * 60], [mod(RN[n] * 1500 - now * 70, 1500) - 456, 238 + RN[n + 50] * 60]], '#6a1f2a', 2.4);
        // 跑到火口前的人只剩一个影子，再变成一点光
        for (let n = 0; n < 20; n++) { const u = frac(now * 0.13 + RN[n + 7]), x = lerp(480, 840, u), y = lerp(232, my + 14 + (RN[n] - 0.5) * 50, u * u), h = lerp(74, 9, u); if (u < 0.93) mini(x, y + (n % 3) * 7 * (1 - u), h, u > 0.6 ? '#fff0b0' : '#2a0a18', 0.55, now * 9 + n); }
        const run = (w, x, y, k, i, o = {}) => person(w, x + Math.sin(now * 1.3 + i) * 5, y, { k, lean: 0.44, nod: -0.2, step: now * 9 + i * 1.7, h1: [22 + Math.sin(now * 9 + i) * 10, -54], h2: [-4 - Math.sin(now * 9 + i) * 10, -48], rim: 0.45, rimC: '255,150,80', ...o });
        for (let n = 0; n < 9; n++) { const x = 100 + n * 44; S.soldier(x + Math.sin(now * 8 + n) * 2, 226, 2, '#652836', '#8a5a48'); }
        run('king2', 452, 230, 0.86, 5); run('drona', 172, 240, 1.02, 3); run('bhishma', 272, 238, 1.1, 2); run('duryodhana', 372, 240, 1.02, 1); banner(330, 226, 92, '#e07a62', now, 1);
        for (let n = 0; n < 8; n++) S.soldier(-230 + n * 34 + Math.sin(now * 8 + n) * 2, 226, 2, '#2a406a', '#c69a74'); banner(-112, 228, 104, '#5f95e0', now, 1); banner(12, 228, 96, '#5f95e0', now + 1, 1);
        run('yudhishthira', -20, 240, 1, 6); run('bhima', -96, 240, 1.12, 7); run('man', -176, 240, 0.96, 8);
        // 牙缝里：一顶头盔、一面断了的旗、一面盾
        put(812, 208 - open * 12, 1, () => { poly([[-17, 6], [-16, -8], [-8, -19], [8, -19], [16, -8], [17, 6]], '#8f5a28'); box(-19, 3, 38, 7, '#f4cf7d', 2); limb([[0, -19], [0, 4]], '#f4cf7d', 3); poly([[-5, -18], [0, -36], [5, -18]], '#b8433a'); }, 0.5 + Math.sin(now * 3) * 0.05); put(896, 200 - open * 10, 1, () => { limb([[-6, 26], [6, -34]], '#d8b777', 3); poly([[6, -34], [36, -24], [4, -10]], '#5f95e0'); }, -0.4); put(858, 214 - open * 14, 1, () => { oval(0, 0, 19, 21, '#7a4a2a'); oval(0, 0, 14, 16, '#b8433a'); oval(0, 0, 5, 5, '#f4cf7d'); limb([[-12, -12], [8, 13]], '#3a1022', 2.4); }, 0.3);
      });
    },
    /** 许多条河从山里冲下来，奔进同一片海；fire 1 时那片海是火 */
    rivers({ now, p }) {
      const v = cam(p, now), f = p.fire; wash([mix('#5f8fb8', '#4a1430', f), mix('#c9dce0', '#c9502c', f), mix('#f4e6c4', '#ffb35a', f)], -160, 120);
      lens(v, 1, () => {
        for (let n = 0; n < 9; n++) { const x = -260 + n * 116, h = 86 + RN[n] * 54; poly([[x - 96, 106], [x, 104 - h], [x + 96, 106]], mix(n % 2 ? '#5d6f9c' : '#6d80ac', n % 2 ? '#4a1c3c' : '#5e2444', f)); poly([[x, 104 - h], [x - 20, 122 - h], [x - 6, 120 - h], [x + 4, 128 - h], [x + 20, 122 - h]], mix('#ffffff', '#ffc79a', f)); }
        poly([[-1500, 100], [1900, 100], [1900, 900], [-1500, 900]], mix('#6f8f5c', '#3c1a30', f));
        const heads = [-330, -170, -40, 90, 200, 310, 430, 560, 730];
        for (let n = 0; n < 40; n++) { const u = RN[n + 200], y = 106 + u * u * 100; oval(-200 + RN[n + 240] * 800, y, 14 + u * 40, 2 + u * 5, mix('#7fa067', '#4a2038', f)); }
        heads.forEach((x0, i) => { const e = 200 + (x0 - 200) * 0.26, at = (u) => [lerp(x0, e, u ** 0.8) + Math.sin(u * 8 + i * 2) * 16 * (1 - u), 102 + u * u * 70 + u * 50], a = [], b = []; for (let n = 0; n <= 22; n++) { const u = n / 22, [x, y] = at(u), w = 2.4 + u * u * 26; a.push([x - w, y]); b.unshift([x + w, y]); } poly([...a, ...b], mix('#4f9ccc', '#6fb8ea', f)); limb(a.slice(0, 17), 'rgba(230,246,255,.5)', 1.3);
          for (let n = 0; n < 9; n++) { const u = frac(now * 0.2 + n / 9 + RN[i]), [x, y] = at(u); if (f > 0.4) mini(x + (n % 3 - 1) * u * u * 13, y + 4, 4 + u * 17, '#1d0a2a', 0.3, now * 8 + n); else limb([[x - 3 * u, y], [x + 3 * u, y + 5]], 'rgba(240,250,255,.9)', 1.6 + u); } });
        poly([[-1500, 216], [1900, 216], [1900, 900], [-1500, 900]], mix('#2f6a9c', '#d8481f', f)); for (let r = 0; r < 6; r++) { const q = [[-500, 900]]; for (let x = -500; x <= 900; x += 14) q.push([x, 218 + r * 13 - Math.abs(Math.sin(x * 0.03 + now * (1.2 + f) + r * 1.4)) * (4 + 15 * f) ]); q.push([900, 900]); poly(q, mix(['#3f80b0', '#34719f', '#2b628e', '#23547e', '#1c476e', '#163c60'][r], ['#ffcf6a', '#ffa83e', '#f5822c', '#de5a22', '#b83a20', '#8c2420'][r], f)); }
        if (f > 0.1) { glow(200, 226, 260, 0.5 * f, '255,220,120'); for (let n = 0; n < 26; n++) { const u = frac(now * 0.3 + RN[n]); oval(-60 + RN[n + 30] * 520, 226 - u * 120, 1.8, 1.8, `rgba(255,220,140,${f * (1 - u)})`); } }
      });
    },
    moths({ now, p }) {
      const v = cam(p, now); wash(['#0a0716', '#1a0f26', '#3a1a28']); lens(v, 0.2, () => stars(0.35, now));
      lens(v, 1, () => { flat(238, '#20121c'); glow(200, 170, 300, 0.7, '255,140,60'); for (const [a, b] of [[[150, 240], [252, 228]], [[152, 228], [250, 241]], [[170, 244], [232, 224]]]) limb([a, b], '#5a3428', 11); blaze(200, 232, 118, 128, now);
        for (let n = 0; n < 30; n++) { const u = frac(now * (0.13 + RN[n] * 0.09) + RN[n + 30]), t = RN[n + 60] * TAU, r = 260 * (1 - u) ** 1.3, x = 200 + Math.cos(t + u * 2.6) * r, y = 180 + Math.sin(t + u * 2.6) * r * 0.62 - 8, w = 0.35 + 0.65 * Math.abs(Math.sin(now * 17 + n * 2)), c = r < 70 ? '#ffe9b0' : '#cdb79c';
          if (u > 0.955) { glow(x, y, 26, 0.9, '255,250,210'); continue; } put(x, y, 1.5 - u * 0.5, () => { for (const d of [-1, 1]) { poly([[0, 0], [d * 12 * w, -9], [d * 13 * w, 0], [d * 5 * w, 4]], c); poly([[0, 1], [d * 8 * w, 5], [d * 5 * w, 10]], '#a58a74'); } limb([[0, -4], [0, 6]], '#4a3430', 2.6); }, t + u * 2.6 + Math.PI / 2 + Math.PI); } });
    },
    /** 时间过去：太阳一次次升起落下，营火灭、帐篷空、旗倒、草长。day 过了几天，age 荒了多少 */
    time({ s, now, p }) {
      const v = cam(p, now), d = p.day + now * 0.02, a = p.age, up = Math.sin(d * TAU), day = cl(up * 1.6 + 0.4), edge = cl(1 - Math.abs(up) * 2.2);
      wash([mix('#0b0f30', '#5c93bf', day), mix('#2a2a5c', '#a9ccd4', day), mix(edge > 0.4 ? '#8a4c60' : '#3c3a6c', '#f6e2b4', day)]);
      lens(v, 0.12, () => { if (day < 0.95) fade(1 - day, () => { g.save(); g.translate(200, 220); g.rotate(d * 1.2); for (let n = 0; n < 90; n++) { const t = RN[n] * TAU, r = 60 + RN[n + 90] * 330; oval(Math.cos(t) * r, Math.sin(t) * r, 1 + RN[n + 180], 1 + RN[n + 180], '#f4ecff'); } g.restore(); });
        for (const [o, f] of [[0, 1], [0.5, 0]]) { const t = Math.PI + (d + o) * TAU, x = 200 + Math.cos(t) * 200, y = 206 + Math.sin(t) * 158; if (y > 250) continue; if (f) { glow(x, y, 110, 0.8, '255,226,150'); oval(x, y, 25, 25, '#fff0bd'); } else moony(x, y, 19); } });
      lens(v, 0.4, () => { ridge(204, 26, mix('#26264e', '#8c9fb0', day), 0.011, 1); }); const gr = (n, m) => mix(n, m, day * 0.8 + 0.1);
      lens(v, 1, () => {
        flat(214, gr('#2c2a3e', '#a58a5e')); flat(232, gr('#24243a', '#8f7a50'));
        const tent = (x, y, k, c, e) => put(x, y, k, () => { const r = a * e; poly([[-46, 0], [-2 + r * 10, -56 + r * 16], [46, 0]], gr('#39324e', c)); poly([[-2 + r * 10, -56 + r * 16], [46, 0], [20, 0]], gr('#2c2740', '#8a5a48')); poly([[-13, 0], [-1 + r * 5, -36 + r * 10], [12, 0]], a < 0.5 ? mix('#ffcf7a', '#2a1c26', a * 2) : '#1c1624'); if (r > 0.3) { poly([[-34, -8], [-26, -20], [-22, -8]], '#1c1624'); poly([[22, -14], [30, -20], [30, -8]], '#1c1624'); } });
        for (let n = 0; n < 7; n++) tent(-190 + n * 130, 222, 0.62, n < 3 ? '#8ea4c8' : '#c88a7a', RN[n]); tent(84, 238, 1.2, '#7f9cc8', 1); tent(330, 236, 1.25, '#cf7a68', 0.8);
        for (const [x, c, f] of [[24, '#5f86c8', -1], [150, '#5f86c8', 1], [262, '#c9523f', -1], [394, '#c9523f', 1]]) put(x, 236, 1, () => banner(0, 0, 78, mix(c, '#8f8478', a * 0.8), now, 1 - a * 0.8), f * 1.32 * ramp(a, 0.35, 0.85));
        for (const x of [205, 126]) { limb([[x - 14, 242], [x + 14, 238]], '#3a2a2a', 5); limb([[x - 12, 238], [x + 13, 243]], '#3a2a2a', 5); blaze(x, 240, 20, 26 * (1 - ramp(a, 0.05, 0.4)), now); }
        for (let n = 0; n < 8; n++) if (a < 0.6) fade(1 - ramp(a, 0.1, 0.5), () => S.soldier(170 + n * 13 - (n > 3 ? -30 : 60), 240, 1.7, n < 4 ? '#2a406a' : '#652836', '#a87a5c'));
        // 倒在地上的车轮，草从中间长出来
        put(268, 246, 1, () => { g.beginPath(); g.ellipse(0, 0, 34, 30, 0, 0, TAU); g.strokeStyle = gr('#4a3a40', '#8a5a34'); g.lineWidth = 7; g.stroke(); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.3; limb([[0, 0], [Math.cos(t) * 32, Math.sin(t) * 28]], gr('#4a3a40', '#8a5a34'), 4); } oval(0, 0, 7, 7, gr('#5a4a40', '#b8874a')); }, 0.2);
        for (let n = 0; n < 120; n++) { const near = n < 26, x = near ? 236 + RN[n] * 64 : -260 + RN[n] * 920, y = near ? 262 + RN[n + 120] * 14 : 240 + RN[n + 120] * 60, h = (near ? 48 : 22) * (0.5 + RN[n + 240] * 0.7) * ramp(a, 0.1 + RN[n + 50] * 0.3, 0.75); if (h < 1) continue; const q = Math.sin(now * 1.4 + x * 0.04) * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + q + 3, y - h); g.strokeStyle = gr('#3a4a4a', n % 3 ? '#6f9150' : '#8fae5c'); g.lineWidth = 2.2; g.stroke(); }
      });
    },
    /** 念到谁，谁就只剩一个影子：德罗纳、毗湿摩、胜车、迦尔纳 */
    named({ s, now, p }) {
      const v = cam(p, now); wash(['#1a0c2c', '#4a1f48', '#b0503c', '#f0a452']); lens(v, 0.2, () => { rays(300, 190, now, 0.5, 1); glow(300, 170, 200, 0.6, '255,214,140'); }); lens(v, 0.5, () => ridge(216, 16, '#4a2040', 0.013, 2));
      lens(v, 1, () => { flat(228, '#33182c'); [['drona', 66, 1.12], ['bhishma', 172, 1.2], ['king2', 284, 1.12], ['sun', 390, 1.16]].forEach(([w, x, k], i) => { const t = 0.8 + i * 1.6, off = ramp(s, t, t + 1.3); glow(x + 4, 150, 72, 0.6 * (1 - off), '255,226,160'); oval(x + 6, 234, 34, 6, 'rgba(14,4,18,.45)');
        fade(1 - off * 0.94, () => person(w, x, 232, { k, face: -1, breath: Math.sin(now * 1.3 + i) * 0.5, h1: [16, -44], h2: [-5, -40] })); if (off > 0.02) fade(off * 0.8, () => { put(x, 232, k, () => { limb([[0, -8], [0, -46]], '#241026', 17); limb([[0, -50], [0, -78]], '#241026', 25); oval(-2, -97, 11, 13, '#241026'); }); });
        for (let n = 0; n < 7; n++) { const u = frac(now * 0.25 + n / 7); oval(x + Math.sin(u * 6 + n) * 14, 170 - u * 90, 2, 2, `rgba(255,232,170,${off * (1 - u) * 0.8})`); } limb([[x - 24, 234], [x - 21, 128]], '#c98a3c', 3.4); poly([[x - 25.6, 129], [x - 20.6, 110], [x - 16.4, 129]], '#e9dcc0'); }); });
    },
    /** 从前的日子：河边树下、一屋子人吃饭、并肩走路、三对互相包容的人 */
    old({ now, p }) {
      const v = cam(p, now); wash(['#5f8fb0', '#a8c4b4', '#f7dda0', '#f9c884']); lens(v, 0.15, () => { glow(260, 120, 170, 0.8, '255,240,196'); oval(260, 120, 24, 24, '#fff5d2'); }); lens(v, 0.4, () => { ridge(204, 26, '#8fae9c', 0.012, 2); }); lens(v, 0.65, () => ridge(216, 14, '#7b9f7c', 0.02, 5));
      lens(v, 1, () => {
        flat(226, '#86a35c'); poly([[-900, 250], [300, 250], [350, 270], [320, 900], [-900, 900]], '#5ba0b8'); for (let n = 0; n < 16; n++) limb([[-250 + mod(n * 71 + now * 12, 540), 258 + (n % 5) * 8], [-226 + mod(n * 71 + now * 12, 540), 258 + (n % 5) * 8]], 'rgba(240,252,255,.7)', 2);
        // 河边
        tree(104, 232, 1.85, '#4f8f58', '#3f7a4c'); const lie = (w, x, y, o) => put(x, y, 1, () => person(w, 0, 0, o), -Math.PI / 2 + 0.1);
        const t = frac(now * 0.36), fx = lerp(66, 156, t), fy = 204 - Math.sin(Math.PI * t) * 62; lie('krishna', 210, 240, { k: 0.86, h1: [26, -78], h2: [8, -96] }); lie('arjuna', 104, 243, { k: 0.86, h1: [lerp(26, 34, Math.sin(Math.PI * t)), -80], h2: [6, -98] }); oval(fx, fy, 5.6, 5.6, '#d9483b'); limb([[fx, fy - 5], [fx + 2, fy - 9]], '#4f7a3c', 1.6);
        for (let n = 0; n < 14; n++) limb([[-20 + n * 19, 250], [-22 + n * 19 + Math.sin(now + n) * 2, 239 - (n % 3) * 3]], '#5f8546', 2.2);
        // 吃饭
        box(376, 66, 300, 164, '#c98f62'); box(366, 56, 320, 14, '#8f5638', 4); for (const x of [384, 524, 658]) box(x - 6, 66, 14, 164, '#a5663f'); for (const x of [452, 592]) { oval(x, 98, 24, 5, '#f7e3b8'); limb([[x - 40, 70], [x - 24, 98]], '#8f5638', 1.4); limb([[x + 40, 70], [x + 24, 98]], '#8f5638', 1.4); } box(366, 226, 320, 30, '#a5463c', 3); limb([[366, 230], [686, 230]], '#f4cf7d', 2.4);
        const ha = (i) => Math.abs(Math.sin(now * 5 + i)) * 1.8; [['woman', 404, 1], ['arjuna', 462, 1], ['krishna', 566, -1], ['man', 618, -1], ['king', 662, -1]].forEach(([w, x, f], i) => { person(w, x, 232, { k: 0.86, face: f, sit: 1, seat: 10, legs: 'cross', lean: i === 1 ? 0.18 : i === 2 ? 0.02 : -0.06, breath: i === 2 ? 0.3 : ha(i), h1: i === 1 ? [39, -58 + ha(1)] : i === 2 ? [20, -26] : [12, -44], h2: i === 1 ? [18, -26] : [16, -26], nod: i > 2 || !i ? -0.14 : 0 }); });
        for (const x of [434, 492, 536, 588, 640]) { oval(x, 243, 15, 5, '#4f8a4a'); oval(x - 3, 240, 6, 4, '#fbf5e6'); oval(x + 6, 241, 3.6, 3, '#e8a23c'); }
        // 并肩走路
        poly([[720, 238], [1110, 238], [1140, 262], [690, 262]], '#d8bf86'); for (const x of [752, 1064]) tree(x, 232, 1.25, '#5a9a5c', '#478550'); const w = now * 4.6; person('krishna', 926, 250, { k: 1.02, step: w, h1: [14, -44] }); person('arjuna', 884, 252, { k: 1.02, step: w + 0.5, h1: [40, -74 + Math.sin(w) * 1.5], nod: 0.05 }); for (let n = 0; n < 8; n++) oval(1000 - mod(n * 40 + now * 34, 320), 256 + (n % 3) * 3, 3, 1.4, '#b89a62');
        // 三对人
        glow(1300, 190, 260, 0.75, '255,246,214'); poly([[1100, 260], [1200, 232], [1300, 226], [1400, 232], [1520, 262]], '#7a9a54');
        person('elder', 1186, 240, { k: 0.95, h1: [22, -46], lean: 0.12, nod: 0.25 }); person('child', 1220, 240, { k: 0.66, face: -1, h1: [22, -66], nod: -0.2 }); limb([[1207, 196], [1206, 198]], '#a8714a', 7);
        person('arjuna', 1282, 236, { k: 0.95, h1: [34, -70] }); person('krishna', 1322, 236, { k: 0.95, face: -1, h1: [34, -66] });
        person('man', 1392, 240, { k: 0.95, h1: [24, -50], nod: 0.1 }); person('woman', 1428, 240, { k: 0.9, face: -1, h1: [18, -52], nod: 0.16 });
      });
    },
    /** 光收回来，变成一个人。four 1 时看得见戴冠、四臂、拿着大棒和飞轮的样子；home 1 时只剩朋友 */
    form2(o) { this.form(o); }, // 光收完以后：先是四只手的样子，再变回两只手
    form({ s, now, p, B }) {
      const v = cam(p, now), h = p.home, inn = B.set === 'form2' ? 99 : B.p.home ? s : 0, X = 226, Y = 250, k = lerp(1.78, 1.36, h), C = [X, 150];
      wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']); lens(v, 0.62, () => { flat(206, '#a8684f'); flat(222, '#935847'); }); const lit = 1 - ramp(inn, 3.4, 7); blazeSky(C[0], C[1], lerp(300, 620, lit), 0, lit); rays(C[0], C[1], now, 0, 1.4 * lit);
      lens(v, 1, () => {
        // 先是火，再是河，再是星和太阳，绕着他收进去
        for (let n = 0; n < 26; n++) { const kind = n < 6 ? 9 : n < 10 ? 2 : n < 16 ? 1 : n < 22 ? 0 : 5, t0 = kind === 9 ? 0.3 : kind === 2 ? 1.3 : kind === 1 ? 2.2 : 3.1, u = B.p.home ? ramp(inn, t0 + RN[n] * 0.8, t0 + 2.4 + RN[n] * 0.8) : 0, t = n * 2.4 + now * 0.03 + u * 3.4, d = lerp(120 + RN[n + 9] * 130, 4, u), r = lerp(20 + RN[n + 20] * 16, 1.5, u); if (u > 0.985) continue; const x = C[0] + Math.cos(t) * d * 1.35, y = C[1] + Math.sin(t) * d * 0.9; if (kind === 9) { if (B.p.home) maw(x, y, r, 1 - u, now, 1 - u); } else fade(1 - u * 0.4, () => thing(kind, x, y, r, now, n, 0)); }
        for (let q = 0; q < 3; q++) { const u = B.p.home ? ramp(inn, 1 + q * 0.4, 4 + q * 0.4) : 0; if (u > 0.98) continue; g.beginPath(); for (let n = 0; n <= 40; n++) { const e = n / 40, t = q * 2.1 + e * 2.6 + u * 3, d = (30 + e * 330) * (1 - u); const x = C[0] + Math.cos(t) * d, y = C[1] + Math.sin(t) * d * 0.8; n ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = `rgba(190,226,255,${0.75 * (1 - u)})`; g.lineWidth = 12 * (1 - u) + 1; g.stroke(); }
        glow(C[0], C[1], 190, 0.9 * lerp(1, 0.35, h), '255,250,226');
        if (p.four > 0.02) fade(p.four, () => { const at = (x, y) => [X + x * k, Y + y * k], c = '#417aae'; limb([at(-8, -76), at(-26, -84), at(-34, -108)], c, 11); limb([at(8, -76), at(27, -84), at(35, -108)], c, 11); oval(...at(-34, -110), 7, 7, c); oval(...at(35, -110), 7, 7, c);
          put(...at(35, -124), 1, () => { for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 3; poly([[Math.cos(t) * 15, Math.sin(t) * 15], [Math.cos(t + 0.2) * 24, Math.sin(t + 0.2) * 24], [Math.cos(t + 0.44) * 15, Math.sin(t + 0.44) * 15]], '#e08a2e'); } g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.strokeStyle = '#f4cf7d'; g.lineWidth = 5; g.stroke(); }); put(...at(-34, -112), 1, () => { limb([[0, 30], [0, -18]], '#c98a3c', 6); oval(0, -30, 13, 15, '#f4cf7d'); limb([[0, -44], [0, -52]], '#f4cf7d', 4); limb([[-11, -30], [11, -30]], '#c98a3c', 2); }); });
        person('krishna', X, Y, { k, face: -1, h1: [lerp(18, 26, h), lerp(-58, -48, h)], h2: [lerp(-14, -5, h), lerp(-58, -40, h)], breath: Math.sin(now * 1.2) * 0.5, rim: 1.2 - h * 0.7, rimC: '255,244,206' });
        person('arjuna', 92, 262, { k: 1.05, sit: 0.75, seat: 15, lean: 0.5 - 0.3 * h, nod: 0.1 - 0.4 * h, h1: [30, -47], h2: [29, -45], rim: 0.5, rimC: '255,236,190' });
      });
    },
    /** 四个人各有各的苦功，光在云后面，他们没有一个抬头看得见 */
    seek({ s, now, p }) {
      const v = cam({ ...p, cx: lerp(60, 545, ramp(s, 0.5, 8.6)) }, now); wash(['#0f1236', '#2b2a62', '#5a467c']); lens(v, 0.2, () => stars(0.6, now));
      lens(v, 0.55, () => { glow(230, 46, 210, 0.75, '255,240,190'); for (let n = 0; n < 12; n++) oval(-190 + n * 78 + Math.sin(now * 0.2 + n) * 8, 66 + (n % 3) * 9, 62, 21, n % 2 ? '#4a4580' : '#3f3b72'); ridge(214, 20, '#2f2c60', 0.013, 4); });
      lens(v, 1, () => {
        flat(228, '#33305c'); for (const x of [60, 220, 382, 550]) oval(x + 4, 236, 66, 8, '#26234a');
        person('priest', 52, 232, { k: 1.05, sit: 1, seat: 11, legs: 'cross', nod: 0.42, breath: Math.sin(now * 2) * 0.5, h1: [24, -33], h2: [18, -33] }); box(66, 198, 42, 3, '#8a5636', 1); for (let n = 0; n < 4; n++) box(68, 194 - n * 2.4, 38, 2, n % 2 ? '#e8d3a0' : '#f3e6c0', 1); { const u = frac(now * 0.4); box(68, 184 - Math.sin(Math.PI * u) * 12, 38, 2, '#fbf5e6', 1); } for (let n = 0; n < 3; n++) { box(6, 226 - n * 6, 26, 5, n % 2 ? '#c9975a' : '#a5663f', 1); } S.oil(120, 232, 1.2, now);
        person('monk', 214, 232, { k: 1.02, sit: 1, seat: 11, legs: 'cross', h1: [9, -92], h2: [1, -92], breath: Math.sin(now * 0.9) * 0.4 }); oval(262, 234, 13, 4.4, '#8a5636'); oval(262, 232.6, 10, 2.6, '#1c1838'); // 空的碗
        person('king', 346, 234, { k: 1.02, lean: 0.14, h1: [35, -50], h2: [30, -46] }); person('woman2', 424, 234, { k: 0.9, face: -1, nod: 0.2, h1: [34, -50], h2: [28, -47] }); for (let n = 0; n < 6; n++) { const u = frac(now * 0.5 + n / 6); oval(383 + u * 9, 180 - Math.sin(Math.PI * u) * 8 + u * 10, 3.4, 3.4, '#ffd36a'); } for (const [x, y, r] of [[316, 236, 10], [306, 238, 7]]) { oval(x, y - r * 0.6, r, r * 0.8, '#c9843f'); oval(x, y - r * 1.2, r * 0.6, r * 0.24, '#ffd36a'); }
        person('priest', 508, 234, { k: 1.02, sit: 1, seat: 12, lean: 0.2, h1: [38, -42], h2: [28, -36] }); for (let n = 0; n < 3; n++) box(562 - n * 6, 210 + n * 8, 46 + n * 12, 8, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(585, 210, 36, 46, now); limb([[546, 191], [576, 180]], '#c9975a', 4); for (let n = 0; n < 5; n++) { const u = frac(now * 0.12 + n / 5); oval(585 + Math.sin(u * 5 + n) * 13, 158 - u * 90, 6 + u * 13, 5 + u * 9, `rgba(150,140,190,${0.32 * (1 - u)})`); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
