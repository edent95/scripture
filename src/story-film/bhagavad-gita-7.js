// 《薄伽梵歌》第 7 章，「讲成故事」的写法：阿周那以为他很认识替他驾车的朋友，听着听着才发现，这么多年自己也是从他身边走过去的一个。
// 人是平涂的（people.js），镜头连着走：p 里的 cx、cy、z 是镜头对准哪里、放多大，同一个布景里前后两刻会自己推过去。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  climb: { cx: 200, cy: 226, z: 1.7 },
  land: { cx: 60, cy: 210, z: 1.5, life: 0 },
  beads: { cx: 200, cy: 150, z: 2.6, open: 0, thread: 0 },
  sip: { cx: 214, cy: 160, z: 1.5, give: 0, sip: 0, low: 0, tip: 0 },
  signs: { cx: 90, cy: 150, z: 1.2 },
  cart: { cx: 190, cy: 160, z: 1.3, lift: 0 },
  shadow: { cx: 200, cy: 158, z: 1.1, up: 0 },
  four: { cx: 60, cy: 166, z: 1.5, one: 0 },
  births: { all: 0 },
  shrines: { cx: 250, cy: 150, z: 0.9, near: 0, steady: 0, gift: 0, src: 0, eat: 0, back: 0 },
  road: { cx: 200, cy: 160, z: 1.2, veil: 0, know: 0 },
  house: { cx: 150, cy: 150, z: 1.2, want: 0, calm: 0 },
};
export const BEATS = chain(START, [
  ['阿周那看着替他驾车的人', 'field', 6, { cx: 200, cy: 146, z: 0.76, turn: 0, nod: -0.02, lean: 0.1 }],
  ['那是黑天，他的表亲', 'field', 6, { cx: 256, cy: 158, z: 1.8, turn: 0 }],
  ['他一直以为', 'field', 5, { cx: 172, cy: 156, z: 2.3, turn: 0, nod: 0 }],
  ['黑天放下缰绳', 'field', 7, { cx: 214, cy: 158, z: 1.65, turn: 1, tell: 1 }],
  ['千千万万人中', 'climb', 7, { cx: 200, cy: 214, z: 1.25 }],
  ['山脚下全是人', 'climb', 7, { cx: 214, cy: 96, z: 0.78 }],
  ['就算爬得很高的人里', 'climb', 7, { cx: 204, cy: -84, z: 2 }],
  ['阿周那不点头了', 'field', 6, { cx: 176, cy: 160, z: 2.1, nod: 0.3, lean: 0.14 }],
  ['黑天先从看得见的东西讲起', 'land', 9, { cx: 760, cy: 150, z: 1.25 }],
  ['阿周那摸了摸身下的车板', 'field', 6, { cx: 186, cy: 188, z: 2.7, lean: 0.3, nod: 0.4, touch: 0.35 }],
  ['而这些，还只是', 'land', 6, { cx: 400, cy: 150, z: 0.85 }],
  ['我还有另一种更高的原质', 'land', 7, { cx: 400, cy: 160, z: 1.05, life: 1 }],
  ['像天亮的时候', 'land', 7, { cx: 604, cy: 184, z: 1.9 }],
  ['我是整个世界的起源', 'land', 9, { cx: 400, cy: 120, z: 0.68 }],
  ['这话太大了', 'field', 7, { cx: 366, cy: 186, z: 2.5 }],
  ['没有任何东西比我更高', 'beads', 7, { cx: 200, cy: 150, z: 1.25, thread: 1 }],
  ['山是一颗，河是一颗', 'beads', 8, { cx: 470, cy: 150, z: 1.55, open: 1 }],
  ['太阳升高了', 'sip', 7, { cx: 212, cy: 164, z: 1.8, give: 1 }],
  ['阿周那喝了一口', 'sip', 6, { cx: 184, cy: 152, z: 2.6, give: 0, sip: 1 }],
  ['我是水中的味道', 'sip', 6, { cx: 220, cy: 156, z: 1.7, sip: 0, low: 1 }],
  ['阿周那端着碗，停住了', 'sip', 6, { cx: 190, cy: 180, z: 3 }],
  ['是日月的光辉', 'signs', 8, { cx: 160, cy: 142, z: 0.95 }],
  ['雨停了，种田的人', 'signs', 7, { cx: 470, cy: 170, z: 1.5 }],
  ['埋在土里的', 'signs', 7, { cx: 760, cy: 206, z: 1.6 }],
  ['一辆牛车陷在泥里', 'cart', 9, { cx: 160, cy: 160, z: 1.08, lift: 1 }],
  ['人的天性，清明的', 'field', 7, { cx: 246, cy: 146, z: 2, tell: 1, aura: 0.6 }],
  ['碗底剩下的那点水', 'sip', 6, { cx: 188, cy: 176, z: 2.5, low: 1, tip: 1 }],
  ['不只是他', 'field', 6, { cx: 200, cy: 150, z: 0.9, dusk: 0.5 }],
  ['天黑了，村口挂起一块布', 'shadow', 8, { cx: 196, cy: 152, z: 1.15 }],
  ['看戏的人跟着哭', 'shadow', 7, { cx: 30, cy: 184, z: 1.75 }],
  ['确实很难超越', 'shadow', 7, { cx: 212, cy: 140, z: 1.9 }],
  ['有人一心作恶', 'shadow', 6, { cx: -112, cy: 184, z: 1.8 }],
  ['有一个人站了起来', 'shadow', 8, { cx: 320, cy: 164, z: 1.35, up: 1 }],
  ['阿周那望着对面的军队', 'field', 7, { cx: 300, cy: 156, z: 1.15, nod: -0.05, near: 1 }],
  ['第一个病得站不直', 'four', 7, { cx: 40, cy: 172, z: 1.75 }],
  ['第二个抱着书来', 'four', 7, { cx: 232, cy: 168, z: 1.5 }],
  ['第四个什么也没带', 'four', 7, { cx: 470, cy: 166, z: 1.6 }],
  ['阿周那数了数自己', 'field', 6, { cx: 184, cy: 172, z: 2.6, palm: 1, nod: 0.4, lean: 0.16 }],
  ['这些人都很高尚', 'four', 8, { cx: 318, cy: 152, z: 0.66, one: 1 }],
  ['要走到那里，得走很久', 'births', 10, { all: 0 }],
  ['有一天他抬起头', 'births', 8, { all: 1 }],
  ['这样的伟大灵魂极其难得', 'climb', 6, { cx: 206, cy: -70, z: 1.15 }],
  ['那别的人呢', 'shrines', 7, { cx: 230, cy: 150, z: 0.85 }],
  ['他们「被种种欲望夺去了知识」', 'field', 6, { cx: 226, cy: 154, z: 1.9, nod: 0, lean: 0.02, tell: 0.4 }],
  ['有个妇人捧着灯', 'shrines', 8, { cx: 150, cy: 178, z: 2, near: 1, steady: 1 }],
  ['后来，她求的东西也来了', 'shrines', 8, { cx: 316, cy: 112, z: 0.66, gift: 1, src: 1 }],
  ['可是果子会吃完', 'shrines', 7, { cx: 560, cy: 186, z: 2.1, src: 0, gift: 1, eat: 1 }],
  ['篮子空了', 'shrines', 7, { cx: 420, cy: 168, z: 1.3, back: 1 }],
  ['祭拜诸神的人去到诸神那里', 'field', 6, { cx: 212, cy: 156, z: 1.45, tell: 1, aura: 0.4 }],
  ['阿周那又看了黑天一眼', 'field', 6, { cx: 256, cy: 140, z: 2.7, turn: 1, tell: 0 }],
  ['无知的人以为我这原本不显现的', 'road', 7, { cx: 200, cy: 186, z: 1.8 }],
  ['我被瑜伽幻力遮蔽着', 'road', 7, { cx: 200, cy: 180, z: 1.4, veil: 1 }],
  ['他就站在路边', 'road', 8, { cx: 200, cy: 172, z: 1, veil: 0.25 }],
  ['他却认得每一个', 'road', 8, { cx: 200, cy: 140, z: 0.7, veil: 0, know: 1 }],
  ['风把旗吹起来，又放下', 'field', 5, { cx: 172, cy: 92, z: 1.5, wind: 0.1 }],
  ['阿周那低下头，不敢看他', 'field', 7, { cx: 182, cy: 162, z: 2.2, nod: 0.6, lean: 0.36, wind: 0.2 }],
  ['看不清，不是从今天开始的', 'house', 6, { cx: 140, cy: 150, z: 1.1 }],
  ['一个刚会伸手的孩子', 'house', 8, { cx: 140, cy: 172, z: 2, want: 1 }],
  ['阿周那知道那种荡法', 'field', 6, { cx: 206, cy: 176, z: 1.9, nod: 0.5, lean: 0.24, wind: 0.4 }],
  ['也有人停下来了', 'house', 6, { cx: 144, cy: 166, z: 1.6, want: 1, calm: 1 }],
  ['摇篮收起来了', 'house', 7, { cx: 566, cy: 160, z: 1.25, calm: 1 }],
  ['灯油不多了', 'house', 7, { cx: 566, cy: 168, z: 2 }],
  ['黑天说完了', 'field', 7, { cx: 184, cy: 174, z: 2.7, palm: 1, nod: 0.42, lean: 0.2 }],
  ['还有第七样，他没有数', 'field', 6, { cx: 330, cy: 160, z: 1.3, nod: 0, lean: 0.05 }],
  ['早上他还以为', 'field', 7, { cx: 212, cy: 154, z: 1.7, nod: -0.12, lean: 0.24, palm: 0.6 }],
]);

const DARK = { skin: '#4a2436', hair: '#4a2436', top: '#4a2436', edge: '#4a2436', cloth: '#4a2436', shade: '#4a2436', sash: '#4a2436', far: '#4a2436' };
const LOOKS = {
  shadeA: { ...DARK, bun: 1 }, shadeB: { ...DARK, turban: '#4a2436' }, shadeW: { ...DARK, veil: '#4a2436', bun: 1 },
  sick: { skin: '#a98468', hair: '#8b8078', top: null, edge: '#b9a98c', cloth: '#b7ab96', shade: '#978b78', sash: '#7d6f63', beard: '#8b8078' },
  student: { skin: '#a26a44', hair: '#241b20', top: null, edge: '#f2ecdc', cloth: '#f2ecdc', shade: '#d3cbb5', sash: '#4f8f8a', bun: 1, thread: 1 },
  trader: { skin: '#9b6340', hair: '#241b20', top: '#6a4a8a', edge: '#e8c27a', cloth: '#d9a95a', shade: '#b5873f', sash: '#b8433a', turban: '#d8574a' },
  knower: { skin: '#a56c45', hair: '#2a2024', top: null, edge: '#f0e2bd', cloth: '#f4ead2', shade: '#d6c8a6', sash: '#f4ead2', bun: 1, robe: 1 },
  strong: { skin: '#8a5636', hair: '#1d1722', top: null, edge: '#d8a045', cloth: '#5f8f7a', shade: '#48705f', sash: '#b8433a', beard: '#1d1722' },
  soldier1: { skin: '#a26a44', hair: '#241b20', top: '#35507f', edge: '#d8b777', cloth: '#2a406a', shade: '#22355a', sash: '#d8b777', turban: '#7fa6dc' },
  aged: { skin: '#a8714a', hair: '#e9e4da', top: '#e8dcc2', edge: '#e8d3a0', cloth: '#efe0bf', shade: '#d3bf95', sash: '#8d5a34', beard: 1 },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS), { poly, limb, box, oval, glow, fade, put, wash, lens, person, bow, oil, blaze, tree, hut, cam, stars, ridge, flat, banner } = S;
  const mod = (x, m = 1) => ((x % m) + m) % m;
  const ox = (x, y, k, now, c = '#efe3cf', d = '#cdbba3', walk = 0) => put(x, y, k, () => { [-18, -11, 13, 20].forEach((u, i) => limb([[u, -20], [u + (walk ? Math.sin(now * 5 + i * 1.7) * 4 : 0), -2]], i % 2 ? c : d, 6)); limb([[-27, -36], [-31, -16 + Math.sin(now * 2) * 2]], d, 2.6); oval(0, -31, 28, 14, c); oval(10, -43, 9, 7, c); oval(31, -40, 10, 8, c); limb([[27, -47], [22, -59]], '#8a6a4a', 2.8); limb([[33, -47], [38, -59]], '#8a6a4a', 2.8); });
  const bird = (x, y, k, now) => { const f = Math.sin(now * 9 + x) * 5; limb([[x - 8 * k, y - f * k], [x, y], [x + 8 * k, y - f * k]], '#f8ecd2', 2 * k); };
  const fruit = (x, y, n) => { const Q = [[-10, 0, '#e0573f'], [0, -1, '#f0a53c'], [10, 0, '#d9484a'], [-5, -7, '#f3c04a'], [6, -7, '#e0573f'], [0, -13, '#f0a53c']]; for (let i = 0; i < Math.min(6, Math.ceil(n * 6 - 0.01)); i++) { oval(x + Q[i][0], y + Q[i][1], 6, 6, Q[i][2]); oval(x + Q[i][0] - 2, y + Q[i][1] - 2, 1.6, 1.4, 'rgba(255,255,255,.45)'); } };
  const basket = (x, y, n) => { fruit(x, y - 13, n); poly([[x - 18, y - 12], [x + 18, y - 12], [x + 12, y + 3], [x - 12, y + 3]], '#b07a42'); limb([[x - 18, y - 12], [x + 18, y - 12]], '#e2b06a', 3); limb([[x - 14, y - 5], [x + 14, y - 5]], '#8a5a30', 1.6); };
  /** 木碗：碗口中心 (x, y)，rot 倾斜；fill 里面的水 */
  const bowl = (x, y, rot, water) => put(x, y, 1, () => { g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-7, 9, 0, 9); g.quadraticCurveTo(7, 9, 8, 0); g.closePath(); g.fillStyle = '#c9873f'; g.fill(); oval(0, 0, 8, 2.3, '#7d4a28'); if (water) { oval(0, 0.3, 6.6 * water, 1.7, '#a6dcee'); oval(-1.6, 0, 2, 0.6, '#ffffff'); } }, rot);

  /** 山、河、火、风、天空；life 1 时天亮、长草、有人有鸟。k 0..1 */
  function landscape(now, k, sun) {
    const q = (a, b) => `rgb(${a.map((u, i) => Math.round(lerp(u, b[i], k))).join(',')})`;
    flat(214, q([48, 42, 66], [116, 150, 92]));
    poly([[-420, 214], [-250, 120], [-150, 160], [-40, 72], [60, 150], [120, 120], [230, 214]], q([58, 50, 82], [124, 122, 150])); poly([[-40, 72], [-66, 96], [-40, 92], [-20, 100], [-8, 95]], q([110, 104, 140], [250, 246, 240]));
    for (let n = 0; n < 9; n++) oval(-150 + n * 40, 226 + (n % 3) * 9, 14 + (n % 4) * 4, 8, q([64, 56, 84], [150, 142, 140]));
    poly([[196, 214], [232, 214], [300, 260], [420, 330], [560, 900], [120, 900], [180, 300]], q([34, 62, 104], [82, 162, 196])); for (let n = 0; n < 12; n++) { const u = mod(now * 0.1 + n / 12), x = lerp(214, 260, u) + (n % 3 - 1) * 26 * u; limb([[x - 5 - 8 * u, 217 + u * 74], [x + 5 + 8 * u, 217 + u * 74]], q([92, 128, 176], [206, 238, 244]), 1.2 + u); }
    // 火：旱雷点着的一堆枯枝
    for (const [a, b] of [[-20, 16], [18, -14], [2, 22]]) limb([[470 + a, 232], [470 + b, 218]], '#5a3a34', 5); blaze(470, 230, 38, 46, now, 1);
    // 风：草全往一边倒，风一道一道地过
    for (let n = 0; n < 44; n++) { const x = 560 + n * 11, h = 14 + RN[n] * 12 + 8 * k; limb([[x, 228 + (n % 4) * 7], [x + 8 + Math.sin(now * 2.4 + n * 0.5) * 6, 228 + (n % 4) * 7 - h]], q([82, 84, 110], [94, 158, 78]), 2.4); }
    for (let n = 0; n < 7; n++) { const u = mod(now * 0.16 + n / 7), x = 540 + u * 520, y = 128 + (n % 4) * 22; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 24, y - 9, x + 44, y + 9, x + 74, y); g.strokeStyle = `rgba(226,232,255,${0.5 * Math.sin(Math.PI * u)})`; g.lineWidth = 2.2; g.lineCap = 'round'; g.stroke(); }
    if (k > 0.02) {
      const up = ramp(k, 0.25, 1);
      for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 780, h = (7 + RN[n + 60] * 9) * up; if (x > 180 && x < 330) continue; limb([[x, 222 + RN[n + 120] * 34], [x + Math.sin(now * 1.6 + n) * 2, 222 + RN[n + 120] * 34 - h]], '#6cae5c', 2.4); }
      for (const [x, y, s] of [[86, 226, 1], [372, 222, 0.8], [770, 224, 1.15], [-120, 232, 1.1], [860, 226, 0.9]]) tree(x, y, s * up, '#3f8a5c', '#30704b');
      hut(590, 230, 1.15 * Math.max(0.01, up), up); fade(ramp(k, 0.6, 1), () => { person('woman', 638, 234, { k: 0.72, h1: [22, -70], breath: Math.sin(now) }); person('child', 664, 236, { k: 0.5, face: -1, h1: [16, -60 + Math.sin(now * 3) * 4] }); ox(534, 240, 0.62, now); for (let n = 0; n < 8; n++) bird(400 + mod(n * 77 + now * 26, 470), 92 + (n % 4) * 15 + Math.sin(now + n) * 5, 0.9, now + n); });
    }
  }

  /** 一颗珠子里装着的一样东西 */
  const WORLD = [
    (now) => { box(-40, -40, 80, 80, '#f0b98a'); poly([[-40, 30], [-14, -14], [4, 8], [18, -6], [40, 30], [40, 40], [-40, 40]], '#7d6a94'); poly([[-14, -14], [-20, -4], [-13, -7], [-7, -3]], '#fff6ea'); },
    (now) => { box(-40, -40, 80, 80, '#bfe0d8'); box(-40, 2, 80, 40, '#6fa36a'); poly([[-4, 2], [6, 2], [26, 40], [-22, 40]], '#3f86b4'); for (let n = 0; n < 4; n++) limb([[-6 + n, 10 + n * 7], [6 + n * 2, 10 + n * 7]], '#bfe6f2', 1.4); },
    (now) => { box(-40, -40, 80, 80, '#f3a978'); box(-40, 12, 80, 40, '#8a4b45'); for (let n = 0; n < 7; n++) S.soldier(-27 + n * 9, 20 + (n % 2) * 6, 1.25, n % 2 ? '#7d3340' : '#652836', '#c08a68'); banner(-14, 14, 34, '#d9484a', now); },
    (now) => { box(-40, -40, 80, 80, '#f8d694'); box(-40, 18, 80, 40, '#7fa05e'); tree(0, 22, 0.5, '#3f8a5c', '#30704b'); },
    (now) => { box(-40, -40, 80, 80, '#1c2552'); oval(4, -4, 12, 12, '#f3ead0'); oval(9, -7, 10, 10, '#1c2552'); for (let n = 0; n < 7; n++) oval(-28 + RN[n] * 56, -28 + RN[n + 9] * 50, 1.1, 1.1, '#fff'); },
    (now) => { box(-40, -40, 80, 80, '#f0c08a'); box(-40, 18, 80, 40, '#8a6a4a'); hut(-8, 22, 0.55, 1); person('woman', 18, 26, { k: 0.3 }); },
    (now) => { box(-40, -40, 80, 80, '#b8d8c4'); box(-40, 16, 80, 40, '#7f9a56'); ox(-2, 24, 0.6, now); },
  ];

  /** 小庙：石台、圆顶、旗；里面只点着一盏灯，不画神像 */
  const shrine = (x, k, c, roof, now, on = 1) => put(x, 228, k, () => {
    box(-40, -12, 80, 12, '#8d7a86'); box(-32, -66, 64, 54, c); g.beginPath(); g.moveTo(-38, -64); g.bezierCurveTo(-34, -96, -12, -104, 0, -128); g.bezierCurveTo(12, -104, 34, -96, 38, -64); g.closePath(); g.fillStyle = roof; g.fill(); limb([[-38, -64], [38, -64]], '#f4cf7d', 4); for (const u of [-22, 22]) limb([[u, -66], [u * 0.4, -106]], 'rgba(255,240,210,.35)', 2);
    box(-17, -52, 34, 40, '#2a1a30', 16); box(-17, -30, 34, 18, '#2a1a30'); limb([[0, -128], [0, -150]], '#d8b777', 2); poly([[0, -150], [20 + Math.sin(now * 3 + x) * 3, -144], [0, -137]], '#d9583b'); oil(-1, -13, 1, now + x, on);
  });

  return {
    field(o) {
      const at = o.B.at, near = at.startsWith('这话太大了');
      S.field(o, { on: () => { const t = Math.sin(o.now * 0.8 + 338) * 1.4 + (near ? Math.sin(o.now * 6) * 2 * Math.max(0, Math.sin(o.now * 0.9)) : 0); for (let n = 0; n <= 10; n++) { const u = n / 10, x = lerp(361, 384, u), y = lerp(182, 188, u) + Math.sin(Math.PI * u) * 17 + t * 0.6; oval(x, y, 2.3, 2.3, '#d9b7a0'); oval(x, y - 0.3, 2, 2, '#fff6ea'); oval(x - 0.6, y - 0.9, 0.7, 0.6, '#ffffff'); } } });
    },
    /** 一座山：山脚下挤满人，往上爬的没几个，山顶上只有一个 */
    climb({ now, p }) {
      const v = cam(p, now); wash(['#2c2350', '#6b4a80', '#d98a72', '#f7cf94'], -330, 210); lens(v, 0.15, () => { glow(200, -90, 240, 0.7, '255,226,170'); for (const [x, y, w] of [[20, 20, 70], [380, -20, 60], [330, 80, 80], [70, 100, 50]]) oval(x + Math.sin(now * 0.06 + x) * 14, y, w, 6, 'rgba(255,222,190,.4)'); }); lens(v, 0.4, () => ridge(196, 40, '#7a5078', 0.01, 2));
      lens(v, 1, () => {
        flat(212, '#8a6a4e'); poly([[-150, 230], [-60, 150], [-20, 128], [60, 30], [100, 6], [160, -84], [186, -104], [224, -104], [250, -76], [300, 6], [350, 40], [420, 136], [470, 160], [560, 230]], '#6a4c70'); poly([[224, -104], [250, -76], [300, 6], [350, 40], [420, 136], [470, 160], [560, 230], [300, 230], [262, 100], [240, 0]], '#563c60'); poly([[160, -84], [186, -104], [224, -104], [250, -76], [226, -84], [208, -70], [190, -86], [174, -72]], '#f3e6ec');
        const P = [[70, 214], [250, 172], [330, 142], [180, 96], [130, 62], [240, 26], [262, 2], [200, -40], [178, -62], [205, -103]]; for (let n = 0; n < P.length - 1; n++) limb([P[n], P[n + 1]], '#d8b08a', lerp(9, 3, n / 8));
        for (const [who, i, u, f, k] of [['monk', 0, 0.62, 1, 0.44], ['woman', 1, 0.7, 1, 0.4], ['priest', 2, 0.5, -1, 0.36], ['farmer', 4, 0.5, 1, 0.33], ['student', 7, 0.35, -1, 0.3]]) person(who, lerp(P[i][0], P[i + 1][0], u), lerp(P[i][1], P[i + 1][1], u) + 1, { k, face: f, lean: 0.22, step: now * 2.2 + i, h1: [22, -44] });
        glow(205, -122, 46, 0.8, '255,240,200'); person('knower', 205, -102, { k: 0.36, h1: [12, -50], breath: Math.sin(now) * 0.6 });
        const C = ['farmer', 'woman', 'smith', 'king', 'woman2', 'man', 'trader', 'thug', 'child'];
        for (let r = 0; r < 2; r++) for (let n = 0; n < 30; n++) { const i = r * 30 + n, x = -190 + n * 27 + RN[i] * 12; S.soldier(x, 224 + r * 7, 1.9, ['#8d4a52', '#4d7a78', '#a5763e', '#5d5284'][i % 4], '#b98768'); }
        for (let n = 0; n < 13; n++) { const x = 40 + n * 27, w = n % 3 === 0; person(C[n % 9], x + (w ? Math.sin(now * 0.4 + n) * 8 : 0), 256 + (n % 2) * 10, { k: C[n % 9] === 'child' ? 0.4 : 0.6, face: n % 2 ? -1 : 1, step: w ? now * 4 + n : null, h1: w ? null : [24, -50 + Math.sin(now * 3 + n) * 6] }); }
      });
    },
    /** 土、水、火、风、天空；没有生命时是静的，有了生命天就亮 */
    land({ s, now, p, B }) {
      const pan = B.at.startsWith('黑天先从'), whole = B.at.startsWith('我是整个世界'), t = ramp(s, 0, 8.4), v = cam(pan ? { cx: lerp(-60, 800, t), cy: lerp(176, 140, t), z: 1.35 } : p, now);
      const k = whole ? cl(0.5 + 0.62 * Math.cos(s * 1.25)) : pan ? 0 : p.life;
      wash([`rgb(${lerp(14, 74, k)},${lerp(14, 122, k)},${lerp(44, 176, k)})`, `rgb(${lerp(36, 186, k)},${lerp(32, 188, k)},${lerp(78, 190, k)})`, `rgb(${lerp(70, 252, k)},${lerp(56, 214, k)},${lerp(104, 156, k)})`]);
      lens(v, 0.25, () => { stars(1 - k, now); if (k > 0.02) { glow(330, lerp(250, 96, k), 150, 0.8 * k, '255,236,180'); oval(330, lerp(250, 96, k), 22, 22, '#fff2c4'); } }); lens(v, 0.5, () => ridge(206, 26, `rgb(${lerp(40, 132, k)},${lerp(36, 146, k)},${lerp(70, 150, k)})`, 0.012, 2)); lens(v, 1, () => landscape(now, k));
    },
    /** 一串珠子：每一颗里装着世上的一样东西，中间一根线 */
    beads({ now, p }) {
      const v = cam(p, now); wash(['#171238', '#33245a', '#5d3a66']); lens(v, 0.2, () => stars(0.7, now));
      const Y = (x) => 150 + Math.sin(x * 0.0085 + 0.6) * 16 + Math.sin(now * 0.8 + x * 0.006) * 3;
      lens(v, 1, () => {
        const q = []; for (let x = -900; x <= 1500; x += 14) q.push([x, Y(x)]); limb(q, `rgba(255,214,130,${0.25 + 0.25 * p.thread})`, 9); limb(q, '#ffe6a6', 2.6);
        for (let n = -10; n < 16; n++) { const x = 32 + n * 84, y = Y(x); if (Math.abs(x - v.cx) * v.z > 950) continue; put(x, y, 1, () => {
          oval(0, 0, 36, 36, '#cdb3bd'); oval(-1.5, -1.5, 34.4, 34.4, '#f7ece4');
          if (p.open > 0.02) fade(p.open, () => { g.save(); g.beginPath(); g.arc(-0.5, -0.5, 32, 0, TAU); g.clip(); WORLD[mod(n - 4, 7)](now); g.restore(); });
          g.beginPath(); g.arc(0, 0, 30, 3.5, 4.5); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); oval(-36, 0, 3, 5, '#e2b45a'); oval(36, 0, 3, 5, '#e2b45a');
        }); }
        if (p.thread > 0.02) for (let n = 0; n < 9; n++) { const x = mod(n * 210 + now * 70, 1900) - 700; glow(x, Y(x), 24, 0.8 * p.thread, '255,226,150'); }
      });
    },
    /** 车上的一碗水：黑天倒，阿周那喝 */
    sip({ now, p, B }) {
      const v = cam(p, now); wash(['#54507e', '#a56f86', '#eda671', '#fbd898']);
      lens(v, 0.12, () => { glow(290, 84, 210, 0.75, '255,232,170'); oval(290, 84, 24, 24, '#fff0c4'); }); lens(v, 0.3, () => { ridge(182, 26, '#9b5c74', 0.011, 1); ridge(188, 14, '#7a4866', 0.017, 4); }); lens(v, 0.62, () => { flat(186, '#b4745a'); flat(200, '#9d6250'); S.armies(now, 1, 0); });
      lens(v, 1, () => {
        flat(240, '#7d4b45'); oval(210, 249, 150, 7, 'rgba(40,18,30,.4)');
        S.chariot(now, 1, () => {
          box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2); limb([[272, 197], [306, 190], [368, 176]], '#c2413c', 1.6); bow(217, 210, 76);
          const go = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], kh = go([20, -34], [39, -62], p.give);
          person('krishna', 264, 214, { k: 0.84, face: -1, sit: 1, seat: 21, lean: 0.06 + 0.16 * p.give, nod: 0.08, breath: Math.sin(now * 1.5) * 0.5, h1: kh, h2: [kh[0] - 6, kh[1] + 5], rim: 0.25 * p.low });
          const wx = 264 - kh[0] * 0.84, wy = 214 + kh[1] * 0.84; put(wx, wy, 0.8, () => { poly([[-9, -4], [-14, -7], [-15, -3], [-10, 2]], '#c98a3c'); oval(6, 2, 17, 10, '#7a4a30', 0.1); oval(4, -1, 12, 5, '#96603f', 0.1); limb([[-6, -8], [6, -15], [18, -6]], '#c98a3c', 2); }, -0.42 * p.give);
          const h = go(go([27, -28], [47, -33], p.give), [14, -56], p.sip), hand = go(h, [30, -30], p.low);
          person('arjuna', 166, 214, { k: 0.92, sit: 1, seat: 13, lean: 0.1 + 0.16 * p.give + 0.06 * p.low, nod: lerp(0.06, -0.2, p.sip) + 0.34 * p.low, breath: Math.sin(now * 1.4) * 0.6, h1: hand, h2: [hand[0] - 5, hand[1] + 5] });
          const bx = 166 + hand[0] * 0.92 + 3, by = 214 + hand[1] * 0.92 - 6; bowl(bx, by, -0.75 * p.sip - 0.12 * p.tip, B.p.give ? 0.3 + 0.7 * p.give : 0.55 + 0.4 * p.low - 0.45 * p.tip);
          const sx = wx - 12, sy = wy + 1; if (p.give > 0.9) for (let n = 0; n < 7; n++) { const u = mod(now * 1.8 + n / 7); oval(lerp(sx, bx + 1, u), lerp(sy, by, u * u), 1.2, 2.6, '#bfe9f6'); }
          if (p.low > 0.5) { const u = mod(now * 0.5); glow(bx, by, 26, 0.5 * p.low, '190,236,255'); oval(bx, by - 1, 1 + u * 5, 0.4 + u * 1.2, `rgba(255,255,255,${0.5 * (1 - u)})`); }
        });
      });
    },
    /** 日月照着水、祭司念经；雨后闻泥土的人；土里的种子长成树 */
    signs({ s, now, p, B }) {
      const v = cam(p, now), grow = B.at.startsWith('埋在土里的') ? ramp(s, 1.4, 6) : 0; wash(['#2c3470', '#8a6a98', '#f0a98a', '#fbdca6']);
      lens(v, 0.4, () => { ridge(196, 24, '#7a6a9a', 0.012, 2); }); lens(v, 1, () => {
        // 月亮在左，太阳在右，水里都有光
        glow(60, 82, 80, 0.7, '226,234,255'); oval(60, 82, 19, 19, '#f3f0e2'); oval(54, 78, 4, 4, '#dcd8c8'); oval(66, 88, 3, 3, '#dcd8c8'); glow(262, 96, 120, 0.85, '255,220,140'); oval(262, 96, 23, 23, '#ffe9ac'); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + now * 0.08; limb([[262 + Math.cos(t) * 30, 96 + Math.sin(t) * 30], [262 + Math.cos(t) * 39, 96 + Math.sin(t) * 39]], '#ffe9ac', 2.4); }
        box(-1600, 208, 1980, 800, '#3f5f98'); for (const [x, c] of [[60, 'rgba(236,240,255,.75)'], [262, 'rgba(255,226,150,.85)']]) for (let n = 0; n < 11; n++) { const w = (6 + n * 1.6) * (0.65 + 0.35 * Math.sin(now * 1.7 + n * 1.9)); limb([[x - w, 214 + n * 7], [x + w, 214 + n * 7]], c, 2); }
        for (let n = 0; n < 16; n++) limb([[-300 + n * 41 + Math.sin(now + n) * 4, 220 + (n % 5) * 14], [-284 + n * 41 + Math.sin(now + n) * 4, 220 + (n % 5) * 14]], '#5f80b4', 1.8);
        poly([[104, 226], [118, 212], [214, 212], [228, 226], [220, 300], [112, 300]], '#6a4a58'); person('priest', 150, 214, { sit: 1, seat: 11, legs: 'cross', k: 0.92, nod: -0.12, h1: [20, -40], h2: [16, -38], breath: Math.sin(now * 2) }); blaze(196, 214, 18, 24, now); for (let n = 0; n < 4; n++) { const u = mod(now * 0.3 + n / 4), y = 140 - u * 60; g.beginPath(); for (let i = 0; i <= 12; i++) { const x = 160 + u * 20 + (i - 6) * (3 + u * 5); i ? g.lineTo(x, y + Math.sin(i * 0.9 + now * 3) * 4) : g.moveTo(x, y + Math.sin(now * 3) * 4); } g.strokeStyle = `rgba(255,240,200,${0.7 * Math.sin(Math.PI * u)})`; g.lineWidth = 2; g.stroke(); }
        // 雨后的田
        poly([[372, 1000], [380, 224], [420, 214], [1900, 214], [1900, 1000]], '#7a4c36'); for (let n = 0; n < 12; n++) limb([[410 + n * 22, 222], [384 + n * 24, 300]], '#613a2a', 5); for (const [x, y, w] of [[424, 236, 20], [534, 244, 24], [578, 230, 12]]) { oval(x, y, w, 4.4, '#8fb9cf'); oval(x - 4, y - 1, w * 0.4, 1.4, '#e4f4f8'); } hut(388, 218, 0.7, 0.4);
        person('farmer', 470, 236, { lean: 0.3, nod: 0.32, h1: [30, -72 + Math.sin(now * 1.2)], h2: [27, -68 + Math.sin(now * 1.2)] }); { const y = 236 - 77 + Math.sin(now * 1.2); oval(503, y, 8, 5.4, '#4f2f22'); oval(500, y - 4, 4, 3.4, '#4f2f22'); for (let n = 0; n < 3; n++) { const u = mod(now * 0.35 + n / 3); g.beginPath(); g.moveTo(511 + n * 6, y - 5 - u * 14); g.bezierCurveTo(507 + n * 6, y - 11 - u * 14, 515 + n * 6, y - 15 - u * 14, 511 + n * 6, y - 21 - u * 14); g.strokeStyle = `rgba(255,236,206,${0.8 * Math.sin(Math.PI * u)})`; g.lineWidth = 1.6; g.lineCap = 'round'; g.stroke(); } }
        for (let n = 0; n < 8; n++) { const x = 552 + n * 13; limb([[x, 232], [x + 1, 220]], '#6cb65f', 2.6); limb([[x, 226], [x + 5, 221]], '#6cb65f', 2.4); }
        // 剖开的土：种子发芽
        poly([[622, 1000], [622, 217], [1900, 217], [1900, 1000]], '#8a573c'); poly([[634, 1000], [634, 229], [1900, 229], [1900, 1000]], '#573424'); for (let n = 0; n < 30; n++) oval(650 + RN[n] * 340, 242 + RN[n + 30] * 70, 2 + RN[n + 50] * 3, 1.6 + RN[n + 50] * 2, '#74492f'); limb([[624, 217], [1900, 217]], '#7fae5a', 5);
        glow(760, 250, 40, 0.75, '255,226,140'); const r = ramp(grow, 0, 0.4), h = ramp(grow, 0.25, 1); if (r > 0.02) for (const [a, b] of [[-14, 26], [0, 36], [13, 24]]) limb([[760, 254], [760 + a * 0.5 * r, 254 + b * 0.6 * r], [760 + a * r, 254 + b * r]], '#e8cfa0', 2.4); if (h > 0.02) { limb([[760, 248], [762, lerp(246, 222, cl(h * 3))]], '#7fbf62', 4); if (h > 0.3) { const y = 222 - (h - 0.3) * 62; limb([[762, 224], [760 + Math.sin(now) * 1.5, y]], '#6fae55', 4.4); for (let n = 0; n < 4; n++) { const q = cl((h - 0.35 - n * 0.13) * 5); if (q > 0) for (const d of [-1, 1]) put(760, 216 - n * 11, q, () => oval(d * 10, -4, 11, 4.6, d > 0 ? '#7cc566' : '#5fa850', -d * 0.5)); } } }
        oval(760, 250, 9, 6.4, '#d99a4a', 0.3); oval(757, 248, 3, 1.8, '#f6d28e', 0.3);
      });
    },
    /** 牛车陷在泥里：壮汉抬起来，不等人道谢就走了 */
    cart({ s, now, p }) {
      const v = cam(p, now), up = ramp(s, 2.2, 3.8), off = ramp(s, 5, 9), go = ramp(s, 3.8, 5), y = 232 - 7 * go; wash(['#46587a', '#8297a8', '#cfc6b0']); lens(v, 0.4, () => ridge(200, 24, '#6f8290', 0.012, 5));
      lens(v, 1, () => {
        flat(222, '#80694c'); oval(176, 240, 92, 11, '#5c4534'); oval(150, 240, 40, 5, '#8a94a0'); tree(396, 226, 1.3, '#4f7d5a', '#3f6849'); tree(-70, 228, 1.1, '#4f7d5a', '#3f6849');
        ox(302, 238, 1.05, now, '#e9dcc6', '#c6b59c');
        put(176, y, 1, () => { const wheel = (x) => { oval(x, -10, 21, 21, '#5a3a2a'); oval(x, -10, 16, 16, '#a87848'); oval(x, -10, 13, 13, '#6f4c34'); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + go * 1.2; limb([[x, -10], [x + Math.cos(t) * 15, -10 + Math.sin(t) * 15]], '#c79a62', 3); } oval(x, -10, 4, 4, '#e2b45a'); };
          limb([[50, -26], [120, -34]], '#7a5236', 5); person('trader', 40, -29, { k: 0.8, face: off > 0.1 ? -1 : 1, sit: 1, seat: 8, h1: [30, off > 0.1 ? -52 : -30] }); if (off > 0.15) { oval(12, -73, 4.4, 4.4, '#ffd36a'); glow(12, -73, 16, 0.6); }
          box(-56, -36, 112, 10, '#96683f', 2); for (const [x, h] of [[-38, 24], [-14, 30], [8, 22]]) { oval(x, -36 - h * 0.45, 13, h * 0.5, '#d9bf8c'); limb([[x - 4, -36 - h * 0.85], [x + 4, -36 - h * 0.85]], '#a5834e', 3); } wheel(-28);
        }, lerp(-0.17, 0, up));
        oval(146, 246, 34, 6, '#5c4534');
        const wx = lerp(88, 6, off), leave = off > 0.02; person('strong', wx, 240, { k: 1.12, face: leave ? -1 : 1, step: leave ? now * 6 : null, lean: leave ? 0.04 : lerp(0.5, 0.2, up), nod: leave ? 0 : 0.1, h1: leave ? null : [38, lerp(-27, -36, up)], h2: leave ? null : [35, lerp(-22, -31, up)] });
        for (let n = 0; n < 26; n++) { const yy = mod(RN[n] * 380 + now * 290, 380) - 110, x = -140 + RN[n + 40] * 700; limb([[x, yy], [x - 3, yy + 13]], 'rgba(226,238,246,.35)', 1.3); }
      });
    },
    /** 影子戏：左边坐着看的人，中间一块布，布后面一盏灯 */
    shadow({ s, now, p }) {
      const v = cam(p, now); wash(['#0f0c2a', '#251a46', '#4a2f58']); lens(v, 0.2, () => stars(0.9, now)); lens(v, 0.45, () => { ridge(204, 26, '#2a1d44', 0.012, 2); for (const x of [-120, 420, 500]) hut(x, 214, 0.8, 0.5); });
      const u = p.up, stand = ramp(u, 0, 0.25), wk = ramp(u, 0.25, 1), wx = lerp(35, 356, wk);
      lens(v, 1, () => {
        flat(224, '#35243c'); glow(424, 150, 150, 1, '190,222,255'); poly([[424, 140], [290, 72], [290, 214]], 'rgba(214,232,255,.16)');
        // 布
        box(118, 62, 6, 166, '#7a5238', 2); box(288, 62, 6, 166, '#7a5238', 2); glow(206, 140, 140, 0.55, '255,226,170'); g.beginPath(); g.moveTo(122, 72); g.quadraticCurveTo(206, 80, 290, 72); g.lineTo(290, 208); g.quadraticCurveTo(206, 214 + Math.sin(now) * 2, 122, 208); g.closePath(); g.fillStyle = '#fbe7bd'; g.fill(); limb([[116, 68], [296, 68]], '#a5703f', 5);
        const a = mod(now * 0.12), show = (k) => ramp(a, k / 3, k / 3 + 0.03) * (1 - ramp(a, (k + 1) / 3 - 0.03, (k + 1) / 3)), pop = (k, f) => { const o = show(k); if (o < 0.02) return; g.save(); g.translate(0, (1 - o) * 140); f(); g.restore(); }, z = Math.sin(now * 3) * 4;
        g.save(); g.beginPath(); g.rect(124, 74, 164, 132); g.clip();
        pop(0, () => { person('shadeA', 166 + z, 206, { k: 0.98, h1: [30, -62 - z] }); limb([[166 + z + 29, 145 - z], [166 + z + 56, 118 - z]], DARK.skin, 3.4); person('shadeB', 250 - z, 206, { k: 0.98, face: -1, h1: [30, -64 + z] }); limb([[250 - z - 29, 143 + z], [250 - z - 56, 116 + z]], DARK.skin, 3.4); });
        pop(1, () => { person('shadeA', 182, 206, { k: 0.98, lean: 0.16, h1: [27, -56] }); person('shadeB', 232, 206, { k: 0.98, face: -1, lean: 0.16, h1: [27, -56] }); });
        pop(2, () => { person('shadeA', 180, 206, { k: 0.98, h1: [28, -58] }); person('shadeW', 234, 206, { k: 0.94, face: -1, nod: 0.2, h1: [28, -58] }); for (const x of [146, 268]) limb([[x, 206], [x, 96], [x + (x < 200 ? 16 : -16), 84]], DARK.skin, 4); });
        g.restore();
        // 灯：架子上的一盏，光是蓝白的
        limb([[424, 226], [424, 160]], '#c98a3c', 5); limb([[408, 227], [440, 227]], '#c98a3c', 5); oil(422, 160, 2, now);
        // 看戏的人
        const W = ['woman2', 'farmer', 'child', 'man', 'woman', 'smith']; W.forEach((w, i) => { const x = -40 + i * 25, kid = w === 'child', cry = Math.sin(now * 3 + i * 2); if (i === 3) return; person(w, x, 232 + (i % 2) * 5, { k: kid ? 0.6 : 0.84, sit: 1, seat: 10, legs: 'cross', nod: -0.08 + cry * 0.05, lean: 0.06, h1: i % 3 === 0 ? [16, -58 + cry * 2] : i === 5 ? [27, -52 + cry * 6] : null }); });
        person('knower', wx, 234, { k: 0.9, sit: 1 - stand, seat: 10, step: wk > 0.01 && wk < 0.99 ? now * 6 : null, h1: wk > 0.95 ? [28, -56] : null, rim: wk });
        // 背着灯的人：低头掷骰子、数抢来的东西
        person('thug', -92, 234, { k: 0.92, face: -1, sit: 1, seat: 10, nod: 0.4, lean: 0.22, h1: [32, -20 + Math.abs(Math.sin(now * 2.4)) * -10] }); person('thug', -166, 236, { k: 0.92, face: -1, sit: 1, seat: 10, nod: 0.34, lean: 0.2, h1: [28, -22] }); box(-140, 222, 18, 14, '#a5763e', 3); oval(-131, 222, 10, 4, '#ffd36a'); for (const x of [-126, -120]) box(x, 233, 5, 5, '#f6eeda', 1); box(-206, 220, 22, 16, '#7a4a3a', 4);
      });
    },
    /** 夜里，四个人来找他：病人、求学的、求财的，还有一个什么也没带 */
    four({ now, p }) {
      const v = cam(p, now), kx = 552; wash(['#0e1236', '#22285c', '#4d4478']); lens(v, 0.2, () => stars(1, now)); lens(v, 0.45, () => ridge(206, 34, '#1f2450', 0.012, 1));
      lens(v, 1, () => {
        flat(226, '#2f3658'); poly([[-700, 262], [-700, 238], [470, 229], [470, 246]], '#5a5478'); tree(604, 230, 1.8, '#2f6474', '#25505f'); glow(kx, 176, 190, 0.8, '120,186,255');
        box(520, 218, 70, 12, '#6a6488', 4); person('krishna', kx, 218, { k: 1, face: -1, sit: 1, seat: 12, legs: 'cross', h1: [26, -36], rim: 1, breath: Math.sin(now * 1.3) * 0.6 });
        // 病人扶着一堵矮墙
        box(-52, 182, 66, 50, '#6e5f74', 2); box(-56, 176, 74, 9, '#8a7a8c', 2); person('sick', 40, 238, { lean: 0.42, nod: 0.28, step: now * 1.1, h1: [31, -50], h2: [-4, -44] }); limb([[72, 238], [71, 172]], '#b98a54', 3.6);
        // 求学的：一叠贝叶书
        person('student', 188, 238, { nod: 0.22, step: now * 1.6, h1: [24, -56], h2: [20, -48] }); for (let n = 0; n < 5; n++) box(196, 190 - n * 4.6, 34, 3.6, n % 2 ? '#e8d3a0' : '#c9a868', 1); limb([[213, 194], [213, 170]], '#b8433a', 1.6); { const y = 116 + Math.sin(now * 1.2) * 2; for (let n = 0; n < 3; n++) { g.beginPath(); for (let i = 0; i <= 40; i++) { const t = (i / 40) * TAU * 2, r = 9 + n * 2; const x = 194 + Math.cos(t + n + now * 0.4) * r * 1.3, yy = y - 4 + Math.sin(t * 1.5 + n * 1.7 - now * 0.3) * r; i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.strokeStyle = 'rgba(206,190,240,.7)'; g.lineWidth = 1.6; g.stroke(); } }
        // 求财的：钱袋倒过来，什么也没有
        person('trader', 306, 238, { nod: 0.3, h1: [30, -58], h2: [9, -44] }); { const w = Math.sin(now * 3) * 0.12; put(337, 182, 1, () => { limb([[-6, 0], [6, 0]], '#e2b45a', 3); poly([[-6, 0], [6, 0], [13, 15], [9, 25], [-9, 25], [-13, 15]], '#8a5a3c'); oval(0, 25, 9, 3, '#3a2430'); }, w); }
        person('knower', 462, 238, { sit: 1, seat: 11, legs: 'cross', nod: 0.02, rim: p.one * 1.1, rimC: '120,186,255', breath: Math.sin(now * 1.3) * 0.6 });
        if (p.one > 0.02) { glow(467, 194, 40, 0.8 * p.one, '190,224,255'); }
      });
    },
    /** 一世又一世：同一个人一直往前走，过一棵树换一身样子；最后抬起头，样样东西里都是同一种光 */
    births({ s, now, p, B }) {
      const end = B.at.startsWith('有一天'), x = end ? 1010 : lerp(20, 1010, cl(s / 9.4)), v = cam({ cx: x + lerp(20, 60, p.all), cy: lerp(162, 150, p.all), z: lerp(1.35, 0.98, p.all) }, now), W = ['farmer', 'woman', 'soldier1', 'smith', 'knower'], T = [205, 405, 605, 805], w = T.filter((q) => x > q).length;
      wash(['#2a2a62', '#7d5c8e', '#ec9f80', '#fbd9a0']); lens(v, 0.15, () => { glow(300, 120, 170, 0.7, '255,230,180'); }); lens(v, 0.4, () => { ridge(194, 40, p.all > 0.5 ? '#6a78b0' : '#74608e', 0.011, 3); if (p.all > 0.02) { glow(500, 172, 60, 0.95 * p.all, '130,200,255'); oval(500, 172, 5 * p.all, 5 * p.all, '#f0f9ff'); } });
      const lit = (lx, ly, r) => { if (p.all > 0.02) { glow(lx, ly, r, 0.95 * p.all, '130,200,255'); oval(lx, ly, 3.4 * p.all, 3.4 * p.all, '#f0f9ff'); } };
      lens(v, 1, () => {
        const pal = ['#8a9a4e', '#5f9a68', '#b98a4a', '#8d95a8', '#7aa06a']; box(-1600, 226, 1700, 700, pal[0]); pal.forEach((c, i) => { const q = g.createLinearGradient(95 + i * 200, 0, 245 + i * 200, 0); q.addColorStop(0, pal[Math.max(0, i - 1)]); q.addColorStop(1, c); g.fillStyle = q; g.fillRect(95 + i * 200, 226, i === 4 ? 1500 : 201, 700); }); poly([[-1500, 238], [2300, 238], [2300, 256], [-1500, 256]], '#d9bd8c');
        for (let n = 0; n < 8; n++) { limb([[20 + n * 20, 236], [22 + n * 20 + Math.sin(now + n), 214]], '#d8b04a', 3); } hut(300, 230, 1, 1); for (let n = 0; n < 4; n++) banner(480 + n * 26, 232, 62, '#7fa6dc', now); blaze(706, 232, 26, 30, now);
        tree(906, 232, 1.35, '#3f8a5c', '#30704b'); lit(906, 124, 70); ox(1136, 236, 1, now); lit(1136, 206, 46); person('woman2', 1078, 246, { k: 0.98, face: -1, step: p.all > 0.9 ? null : now * 4, h1: p.all > 0.5 ? [22, -66] : null }); lit(1076, 194, 46);
        person(W[w], x, 247, { k: 1.02, step: end ? null : now * 6, nod: -0.16 * p.all, h1: w === 0 ? [14, -62] : w === 1 ? [18, -52] : end ? [lerp(8, 26, p.all), lerp(-42, -56, p.all)] : null, h2: w === 1 ? [14, -48] : null, rim: p.all }); if (w === 0) limb([[x + 14, 184], [x - 26, 158]], '#9a6a3a', 3.4); if (w === 1) { oval(x + 19, 192, 7, 11, '#f3e6c0', 0.5); oval(x + 24, 183, 5, 5, '#a87048'); } if (w === 2) limb([[x + 9, 247], [x + 9, 136]], '#d8b777', 3); lit(x + 3, 190, 44);
        for (const q of T) { tree(q, 232, 2.1, '#356e52', '#295a43'); box(q - 20, 118, 40, 154, '#4d342e', 8); limb([[q - 10, 150], [q - 12, 262]], '#5f4238', 4); limb([[q + 9, 140], [q + 10, 256]], '#3e2925', 4); }
      });
    },
    /** 一条街的小庙。灯前的妇人、满篮的果子；光其实都从后面同一处来 */
    shrines({ s, now, p }) {
      const v = cam(p, now), src = p.src; wash([`rgb(${lerp(60, 26, src)},${lerp(48, 34, src)},${lerp(104, 88, src)})`, `rgb(${lerp(176, 72, src)},${lerp(98, 78, src)},${lerp(112, 140, src)})`, `rgb(${lerp(246, 160, src)},${lerp(184, 140, src)},${lerp(128, 160, src)})`]); lens(v, 0.4, () => ridge(200, 26, '#7a5474', 0.012, 4));
      const X = [40, 190, 330], TOP = [240, -40];
      lens(v, 1, () => {
        if (src > 0.02) { glow(TOP[0], TOP[1], 230, src, '130,196,255'); glow(TOP[0], TOP[1], 80, src, '236,247,255'); }
        flat(226, '#8d6f62'); for (let n = 0; n < 18; n++) limb([[-300 + n * 62, 240 + (n % 3) * 12], [-272 + n * 62, 240 + (n % 3) * 12]], '#7a5d54', 2.4);
        shrine(X[0], 1, '#c9805a', '#a8503f', now); shrine(X[1], 1.12, '#d8b27a', '#5f7f8c', now, 1); shrine(X[2], 1, '#b98a9c', '#7a4a72', now); hut(612, 230, 1.7, 0.7); tree(470, 230, 1.2, '#4f8a5c', '#3d7049');
        if (src > 0.02) for (const x of [...X, 566]) { const y = x > 500 ? 200 : 206; limb([TOP, [x, y]], `rgba(176,220,255,${0.3 * src})`, 7); limb([TOP, [x, y]], `rgba(236,247,255,${0.7 * src})`, 1.8); for (let n = 0; n < 3; n++) { const u = mod(now * 0.3 + n / 3 + x); oval(lerp(TOP[0], x, u), lerp(TOP[1], y, u), 2.6, 2.6, `rgba(255,255,255,${src})`); } }
        person('farmer', -8, 236, { k: 0.84, nod: 0.2, h1: [22, -58], h2: [20, -55] }); person('trader', 376, 236, { k: 0.84, face: -1, nod: 0.2, h1: [22, -58], h2: [20, -55] });
        // 她：在庙前捧灯 → 带着果子回家 → 篮子空了再出门
        const home = ramp(p.gift, 0, 1), x = lerp(lerp(lerp(96, 134, p.near), 566, home), 452, p.back), moving = (p.near > 0.02 && p.near < 0.98) || (home > 0.02 && home < 0.98) || (p.back > 0.02 && p.back < 0.98), jit = (1 - ramp(s, 2.6, 4.4) * p.steady) * Math.sin(now * 23) * 2.4, f = p.back > 0.02 ? -1 : 1, lamp = p.gift < 0.02 || p.back > 0.3;
        person('woman', x, 238, { k: 0.9, face: f, step: moving ? now * 7 : null, nod: p.eat > 0.6 && p.back < 0.1 ? 0.42 : 0.14, h1: lamp ? [30, -48 + jit * 0.5] : [22, -44], h2: lamp ? [26, -44] : [18, -40] });
        if (lamp) oil(x + f * 29, 238 - 47 + jit * 0.5, 1, now + jit, 1); else if (p.eat < 0.02) basket(x + 25, 196, 1);
        if (p.eat > 0.02) { box(596, 214, 44, 6, '#8a5a34', 2); limb([[602, 220], [602, 238]], '#8a5a34', 4); limb([[634, 220], [634, 238]], '#8a5a34', 4); basket(618, 211, cl(1.05 - ramp(s, 1.2, 5.4) - (p.back > 0.02 ? 1 : 0))); }
      });
    },
    /** 一条走满人的大路：他就站在路边，没有人停下来 */
    road({ now, p }) {
      const v = cam(p, now), W = ['farmer', 'woman', 'trader', 'man', 'woman2', 'smith', 'monk', 'soldier1', 'king2', 'student', 'child', 'priest']; wash(['#2a2c62', '#80608f', '#eaa184', '#f9d8a4']); lens(v, 0.15, () => glow(330, 130, 170, 0.6, '255,226,170')); lens(v, 0.4, () => ridge(196, 28, '#7c6290', 0.012, 2));
      const one = (i, y, k, sp, dir) => { const span = 1040, x = mod(i * 173 + dir * now * sp, span) - 320, a = Math.min(1, (x + 320) / 60, (720 - x) / 60), who = W[i % 12], q = who === 'child' ? k * 0.66 : k; person(who, x, y, { k: q, face: dir, a: cl(a), step: now * (sp / 5.4) + i * 1.3, h1: who === 'farmer' ? [12, -66] : who === 'woman' ? [18, -52] : null, h2: who === 'woman' ? [14, -48] : null }); if (a > 0.5) { if (who === 'farmer') { limb([[x - 26 * q, y - 76 * q], [x + 30 * q, y - 74 * q]], '#9a6a3a', 3); for (const d of [-26, 30]) { limb([[x + d * q, y - 75 * q], [x + d * q, y - 48 * q]], '#c9a868', 1.4); oval(x + d * q, y - 42 * q, 10 * q, 8 * q, '#b07a42'); } } if (who === 'woman') { oval(x + dir * 19 * q, y - 54 * q, 7 * q, 11 * q, '#f3e6c0', 0.5 * dir); oval(x + dir * 23 * q, y - 63 * q, 5 * q, 5 * q, '#a87048'); } }
        if (p.know > 0.02 && a > 0.3) { glow(x, y - 64 * q, 26, 0.9 * p.know * a, '170,214,255'); oval(x, y - 64 * q, 3 * p.know, 3 * p.know, '#f4faff'); } };
      lens(v, 1, () => {
        flat(218, '#7d8a5a'); poly([[-1600, 224], [2000, 224], [2000, 256], [-1600, 256]], '#dcbf90'); tree(284, 224, 1.5, '#4f8a5c', '#3d7049'); tree(-70, 222, 1.1, '#4f8a5c', '#3d7049');
        for (let n = 0; n < 5; n++) one(n * 5 + 2, 232, 0.8, 19, -1); for (let n = 0; n < 6; n++) one(n * 5 + 1, 248, 0.92, 25, 1);
        glow(200, 192, 120, 0.7 * (1 - 0.6 * p.veil) + 0.3 * p.know, '120,186,255'); person('krishna', 200, 268, { k: 1.12, h1: [lerp(10, 26, p.know), lerp(-40, -60, p.know)], breath: Math.sin(now * 1.2) * 0.6, rim: 0.8 });
        // 幻力：一层一层从他前面飘过去的薄纱
        if (p.veil > 0.02) for (let n = 0; n < 5; n++) { const w = Math.sin(now * 0.5 + n) * 14, x0 = 118 + n * 34 + w; g.beginPath(); g.moveTo(x0, -160); g.bezierCurveTo(x0 + 22, 110, x0 - 22 + w, 180, x0 + 8, 420); g.lineTo(x0 + 54, 420); g.bezierCurveTo(x0 + 26 + w, 180, x0 + 70, 110, x0 + 46, -160); g.closePath(); g.fillStyle = `rgba(${['246,196,170', '236,170,160', '214,178,220'][n % 3]},${0.5 * p.veil})`; g.fill(); }
      });
    },
    /** 一间屋子：左边荡着的摇篮，右边多年后的床 */
    house({ s, now, p, B }) {
      const v = cam(p, now), amp = 0.34 * (1 - p.calm), t = now * 1.5, w = Math.sin(t) * amp, want = p.want * (1 - p.calm); wash(['#3a2436', '#5c3a48', '#7a5048']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#8a5f50'); for (let n = 0; n < 16; n++) limb([[-300 + n * 92, 70], [-300 + n * 92, 228]], '#7e5548', 3); box(-1600, 40, 3600, 13, '#5a3a34'); flat(228, '#5f3f38'); box(-1600, 226, 3600, 5, '#74503f');
        // 摇篮
        const px = 140, py = 53, len = 140, hx = px + Math.sin(w) * len, hy = py + Math.cos(w) * len; glow(26, 150, 90, 0.5, '255,206,130'); limb([[26, 228], [26, 160]], '#c98a3c', 4); oil(24, 160, 1.2, now);
        person('woman', 262, 232, { face: -1, sit: 1, seat: 24, k: 0.98, nod: 0.16, h1: [32, -40 + w * 10] }); box(246, 208, 44, 22, '#6d4636', 3);
        // 甜的在左，苦的在右
        fade(p.want * (1 - 0.7 * p.calm), () => { glow(62, 172, 34, 0.7, '255,200,90'); oval(62, 178, 12, 8, '#d08a3a'); oval(62, 173, 12, 3.6, '#ffc94f'); limb([[54, 176], [52, 184]], '#ffc94f', 3); oval(218, 180, 12, 8, '#4f5a48'); oval(218, 175, 12, 3.6, '#2f3a30'); limb([[218, 174], [224, 160]], '#6f8a5a', 2.6); oval(226, 158, 6, 3, '#6f8a5a', -0.6); });
        for (const d of [-1, 1]) limb([[px, py], [hx + d * 34 * Math.cos(w), hy - 12 - d * 34 * Math.sin(w)]], '#d8b777', 2.6);
        put(hx, hy, 1, () => { oval(-4, -13, 25, 9, '#f3e6c0'); const back = w > 0.05 ? 1 : 0, lr = lerp(1, -1, ramp(w, -0.12, 0.2)); // 荡向甜的伸手，荡向苦的扭头
          oval(18 * -1, -17, 10, 10, '#a87048'); oval(-20 - lr * 3, -21, 9, 6.6, '#1f1820', -0.2); oval(-18 - lr * 4.4, -14, 1.6, 1.4, '#c98a68'); const r = want * cl(lr); limb([[-6, -16], [-12 - r * 10, -24 - r * 8]], '#a87048', 5); oval(-12 - r * 10, -24 - r * 8, 3.2, 3.2, '#a87048'); limb([[4, -16], [6 + want * cl(-lr) * 8, -24]], '#a87048', 5);
          g.beginPath(); g.moveTo(-38, -14); g.quadraticCurveTo(-30, 16, 0, 16); g.quadraticCurveTo(30, 16, 38, -14); g.quadraticCurveTo(0, -2, -38, -14); g.closePath(); g.fillStyle = '#c2553f'; g.fill(); limb([[-38, -14], [-18, -7], [0, -5.6], [18, -7], [38, -14]], '#f4cf7d', 3); for (let n = -2; n <= 2; n++) oval(n * 11, 5 - Math.abs(n) * 1.4, 2.4, 2.4, '#f4cf7d');
        }, -w);
        // 多年后的床；窗外天快亮了
        box(560, 84, 74, 74, '#5a3a34', 4); { const q = g.createLinearGradient(0, 90, 0, 152); q.addColorStop(0, '#3b4a86'); q.addColorStop(1, '#f4b98a'); g.fillStyle = q; g.fillRect(566, 90, 62, 62); } limb([[597, 90], [597, 152]], '#5a3a34', 3);
        glow(566, 180, 100, 0.4, '150,205,255'); box(516, 206, 172, 10, '#6d4636', 3); for (const x of [524, 680]) limb([[x, 184], [x, 230]], '#5a3a34', 7); box(526, 196, 156, 12, '#e8dcc2', 5); oval(548, 191, 21, 8, '#f7efdc'); oval(551, 180, 11, 10, '#e9e4da'); oval(554, 179, 9, 9, '#a8714a', 0.1); poly([[559, 184], [566, 180], [578, 189], [572, 194], [560, 191]], '#efe9dd');
        const b = Math.sin(now * 1.1) * 1.4; g.beginPath(); g.moveTo(566, 200); g.bezierCurveTo(572, 180 - b, 604, 178 - b, 628, 184); g.bezierCurveTo(650, 178, 672, 182, 682, 200); g.lineTo(682, 206); g.lineTo(564, 206); g.closePath(); g.fillStyle = '#5f7fa0'; g.fill(); limb([[570, 202], [676, 202]], '#d8b777', 2.4); limb([[592, 184 - b], [606, 181 - b], [616, 184 - b]], '#a8714a', 5.6);
        limb([[498, 228], [498, 176]], '#c98a3c', 4); oil(496, 176, 1.2, 0, 0.75);
        person('woman2', 726, 232, { k: 0.96, face: -1, sit: 1, seat: 22, nod: 0.2, h1: [30, -40] }); box(712, 210, 40, 20, '#6d4636', 3);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
