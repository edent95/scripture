// 《出埃及记》第 1 章，「讲成故事」的写法：两个接生婆，半夜提着灯走巷子；埃及王叫她们做一件事，她们没有做。
// 生产只画母亲盖着毯子、裹好的孩子；扔进河里的命令只画河面和岸上的人。镜头：p 里的 cx、cy、z。埃及的大殿在 egypt-stage.js，这里加接生婆、巷子、小屋、砖场、河边。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...EGYPT_FOLK,
  shiphrah: { ...FOLK.woman, skin: '#a86c45', hair: '#2a1a18', top: '#3f5f8f', cloth: '#3f5f8f', shade: '#304a72', sash: '#efd9a8', wrap: '#c9654a', band: '#f0d9a0' },
  puah: { ...FOLK.woman, skin: '#b57c55', hair: '#3a221c', top: '#8f4a5f', cloth: '#8f4a5f', shade: '#6f3748', sash: '#e9dcc0', wrap: '#ead9c8', band: '#8f4a5f' },
  mother: { ...FOLK.woman, top: '#93a86a', cloth: '#93a86a', shade: '#73864f', sash: '#6b4a30', wrap: undefined, bun: 0 },
  worker: { ...FOLK.servant, skin: '#94603d', top: '#c2b08b', cloth: '#d8c39a', shade: '#b39d74', sash: '#8a5a3a', beard: '#1d1518' },
  worker2: { ...FOLK.servant, skin: '#a56b45', top: '#a69070', cloth: '#b9a07c', shade: '#957e5c', sash: '#5a4636', wrap: '#d8cfb8', band: '#8a5a3a' },
};

const ALLEY = { cx: 130, cy: 150, z: 1.1, night: 1, dusk: 0, x: 900, lit: 0.35, men: 900, dir: 1, kids: 0, boss: 0, knock: 0, light: 0 };
const BIRTH = { cx: 200, cy: 165, z: 1.3, night: 1, lift: 0, baby: 1, give: 0, grip: 0, up: 0, arrive: 1 };
const COURT = { cx: 200, cy: 140, z: 1.05, wx: 132, dir: 1, near: 0, point: 0, hands: 0, shake: 0, talk: 0, bow: 0 };
const START = {
  home: { cx: 190, cy: 170, z: 1.35, up: 0, knock: 1 }, homeS: { cx: 210, cy: 160, z: 1.3, up: 1, knock: 1 },
  alley: { ...ALLEY, x: 60 }, alleyD: { ...ALLEY, night: 0, men: 40, boss: 1, cx: 220, lit: 0 }, alleyB: { ...ALLEY, night: 0.5, dusk: 1, men: 420, dir: -1, cx: 250, lit: 0.5 }, alleyK: { ...ALLEY, x: 192, knock: 1, z: 1.4, cx: 180 },
  alleyM: { ...ALLEY, x: 40, lit: 0.2, cx: 140, z: 0.9 }, alleyC: { ...ALLEY, night: 0, kids: 1, lit: 0, cx: 220 }, alleyG: { ...ALLEY, night: 0, kids: 1, lit: 0, cx: 200, z: 1 }, alleyW: { ...ALLEY, night: 0.35, dusk: 0.6, x: 176, cx: 190, z: 1.4 },
  birth: { ...BIRTH, baby: 0 }, birthA: { ...BIRTH, night: 0.35 }, born: { ...BIRTH, give: 1, arrive: 0, cx: 230, z: 1.1 }, stool: { cx: 200, cy: 160, z: 1.2 }, own: { ...BIRTH, cx: 210 },
  road: { cx: 120, cy: 145, z: 1, x: -70 }, seat: { cx: 250, cy: 140, z: 0.95 },
  land: { cx: 200, cy: 150, z: 1.6, n: 0.06 }, terrace: { cx: 170, cy: 140, z: 0.9, point: 0, war: 0 },
  brick: { cx: 120, cy: 160, z: 1.1, hit: 0, dusk: 0 }, brickE: { cx: 330, cy: 130, z: 1.05, hit: 0, dusk: 0.7 },
  throne: { ...COURT, cx: 300, z: 1.4, wx: -900 }, court: { ...COURT, wx: 70, cx: 170, z: 0.8 }, courtB: { ...COURT, wx: 132, point: 1, cx: 240, z: 1 }, courtX: { ...COURT, wx: 20, dir: -1, cx: 0, z: 1 }, courtW: { ...COURT, wx: 132, cx: 260, z: 1.4 },
  river: { cx: 220, cy: 150, z: 0.9, x: 60, both: 0, moms: 1, night: 0 }, riverP: { cx: 100, cy: 140, z: 0.8, x: 330, both: 1, moms: 0, night: 0.15, dir: -1 }, water: { cx: 200, cy: 172, z: 1.6, x: 900, both: 0, moms: 0, night: 0.1 },
  square: { cx: 180, cy: 140, z: 0.85 }, window: { cx: 200, cy: 138, z: 0.9, hide: 0 },
};
export const BEATS = chain(START, [
  ['半夜有人敲门', 'home', 6, { cx: 176, cy: 184, z: 1.75, up: 1 }],
  ['她的同伴普阿提着灯', 'alley', 6, { cx: 100, cy: 156, z: 1.6, x: 84 }],
  ['两个人沿着巷子走', 'alley', 8, { cx: 330, cy: 146, z: 1.1, x: 330 }],
  ['又一个孩子哭出了声', 'birthA', 7, { cx: 226, cy: 176, z: 1.75, night: 0.2 }],
  ['一位叫雅各的老人来到这里', 'road', 8, { cx: 170, cy: 146, z: 0.95, x: 60 }],
  ['那时家乡闹饥荒', 'road', 8, { cx: 440, cy: 150, z: 1.35, x: 330 }],
  ['后来约瑟死了', 'seat', 7, { cx: 312, cy: 168, z: 1.7 }],
  ['可是孩子接连地来', 'land', 8, { cx: 200, cy: 140, z: 0.85, n: 1 }],
  ['王宫里，有一个人也在看着他们', 'terrace', 6, { cx: 200, cy: 150, z: 0.75 }],
  ['埃及换了一个新王', 'throne', 7, { cx: 322, cy: 150, z: 2 }],
  ['他站在高台上往下看', 'terrace', 7, { cx: 230, cy: 150, z: 1.15 }],
  ['以色列人这一族比我们还多', 'terrace', 7, { cx: 130, cy: 156, z: 1.75, point: 1 }],
  ['他怕一件还没有发生的事', 'terrace', 8, { cx: 260, cy: 118, z: 1.25, point: 0, war: 1 }],
  ['聪明的办法是这样的', 'alleyD', 8, { cx: 300, cy: 146, z: 1.1, men: 190 }],
  ['和泥，做砖，背砖', 'brick', 8, { cx: 190, cy: 140, z: 0.85 }],
  ['谁慢下来，棍子就到了', 'brick', 6, { cx: 236, cy: 156, z: 1.75, hit: 1 }],
  ['天黑了，男人们走回巷子', 'alleyB', 8, { cx: 190, cy: 152, z: 1.25, men: 250 }],
  ['施弗拉的门照样有人敲', 'alleyK', 6, { cx: 166, cy: 158, z: 1.9, x: 192, knock: 1 }],
  ['逼得更狠了。还是没有用', 'brickE', 7, { cx: 420, cy: 110, z: 0.72, dusk: 1 }],
  ['于是王想了另一个办法', 'throne', 7, { cx: 312, cy: 160, z: 1.45, bow: 0.3 }],
  ['施弗拉没有进过王宫', 'court', 8, { cx: 168, cy: 120, z: 0.72, wx: 120 }],
  ['法老坐在高处看着她们', 'court', 6, { cx: 300, cy: 146, z: 1.7, wx: 132 }],
  ['你们给希伯来妇女接生的时候', 'stool', 8, { cx: 200, cy: 190, z: 2 }],
  ['要是男孩，就把他弄死', 'courtW', 8, { cx: 230, cy: 150, z: 1.2, wx: 132, point: 1 }],
  ['施弗拉低头看自己的手', 'courtW', 7, { cx: 160, cy: 168, z: 2.9, wx: 132, point: 0, hands: 1 }],
  ['没有人问她们愿不愿意', 'courtX', 6, { cx: -70, cy: 140, z: 0.95, wx: -80, dir: -1 }],
  ['走回去的路很长', 'riverP', 8, { cx: 160, cy: 146, z: 1.05, x: 130 }],
  ['当天夜里，门又响了', 'homeS', 6, { cx: 180, cy: 180, z: 2 }],
  ['一个抓着施弗拉的手不放的女人', 'birth', 6, { cx: 240, cy: 180, z: 1.95, baby: 0, grip: 1 }],
  ['普阿把灯举高', 'birth', 6, { cx: 212, cy: 160, z: 1.45, baby: 1, grip: 0, lift: 1 }],
  ['施弗拉托着他', 'birth', 8, { cx: 196, cy: 192, z: 3.1 }],
  ['可是有一位，她更不敢得罪', 'birth', 8, { cx: 184, cy: 138, z: 1.3, up: 1 }],
  ['她把孩子擦干净', 'birth', 8, { cx: 248, cy: 184, z: 2.15, up: 0, give: 1, lift: 0.4 }],
  ['第二天夜里是另一家', 'alleyM', 8, { cx: 320, cy: 126, z: 0.72, x: 420, lit: 1 }],
  ['到处是刚学会走路的小男孩', 'alleyC', 8, { cx: 250, cy: 182, z: 1.6 }],
  ['王又把接生婆叫来了', 'courtB', 7, { cx: 300, cy: 150, z: 1.6, point: 1, wx: 132 }],
  ['普阿的手在抖', 'courtB', 6, { cx: 120, cy: 184, z: 3, point: 0, shake: 1 }],
  ['她们回答了', 'courtB', 7, { cx: 140, cy: 152, z: 1.7, shake: 0.3, talk: 1 }],
  ['接生婆还没到，她们就已经生了', 'born', 7, { cx: 190, cy: 158, z: 1.2, arrive: 1 }],
  ['一块，两块，三块', 'courtW', 7, { cx: 220, cy: 124, z: 0.7, wx: 132 }],
  ['他信了没有，谁也不知道', 'courtX', 7, { cx: -150, cy: 142, z: 1.25, wx: -150, dir: -1 }],
  ['上帝善待接生婆', 'alleyG', 7, { cx: 250, cy: 130, z: 0.78, light: 1 }],
  ['于是有一天夜里，亮着灯的', 'own', 8, { cx: 242, cy: 178, z: 1.8, give: 1, lift: 0.3 }],
  ['经文记下了这两个接生婆的名字', 'alleyW', 7, { cx: 206, cy: 146, z: 1.95, x: 206 }],
  ['可是王没有停手', 'square', 7, { cx: 210, cy: 140, z: 1.05 }],
  ['你们都要扔进尼罗河里', 'water', 7, { cx: 200, cy: 186, z: 1.05, night: 0.3 }],
  ['傍晚，施弗拉走到河边', 'river', 7, { cx: 150, cy: 150, z: 1.2, x: 150, night: 0.35 }],
  ['岸上站着几个母亲', 'river', 7, { cx: 300, cy: 156, z: 1.65, x: 170, night: 0.45 }],
  ['两个接生婆可以不听王的话', 'square', 7, { cx: 80, cy: 156, z: 1.6 }],
  ['巷子尽头有一扇窗刚亮起来', 'window', 7, { cx: 200, cy: 138, z: 1.25, hide: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, stars, flat, sky, wash, jar, donkey, palm } = S;
  const mod = (x, m = 1) => ((x % m) + m) % m;
  /** 裹好的孩子，横着，头在左 */
  const babe = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(3, 0, 16, 7.6, '#d9c9a4'); oval(2, -1.2, 15, 6.4, '#f3e8cc'); oval(-11, -1.6, 8, 7.6, '#f3e8cc'); oval(-11.6, -2.6, 5.4, 5.4, '#b57c55'); for (const u of [-1, 5, 11]) limb([[u, -7], [u + 3.4, 5]], '#cdb98c', 1.5); }, rot);
  const cover = (x0, x1, y, h, c, d) => { g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 - 5, y - h * 0.8, x0 + 8, y - h * 1.05, lerp(x0, x1, 0.4), y - h); g.bezierCurveTo(lerp(x0, x1, 0.7), y - h * 0.8, x1 - 4, y - h * 1.05, x1 + 6, y); g.closePath(); g.fillStyle = c; g.fill(); for (let n = 1; n < 4; n++) limb([[lerp(x0, x1, n / 4), y - h * 0.84], [lerp(x0, x1, n / 4) + 5, y - 2]], d, 2); limb([[x0 + 1, y - 1], [x1 + 4, y - 1]], '#e8cf9a', 2); };
  /** 远处的一个人：一件衣服一个头 */
  const COL = ['#e2cfa4', '#c98a5a', '#8fa3b0', '#b8735f', '#a9b083', '#d9b560', '#94788f'];
  const mini = (x, y, k, i, bob = 0) => { poly([[x - 2.2 * k, y - 15 * k - bob], [x + 2.2 * k, y - 15 * k - bob], [x + 4 * k, y], [x - 4 * k, y]], COL[i % 7]); oval(x, y - 17.6 * k - bob, 2.8 * k, 3.1 * k, i % 3 ? '#7a4a30' : '#ddd0b0'); };
  /** 巷子里的泥砖房：底在 (x, 232)，门 46 宽 */
  const mud = (x, w, h, lit, night, i) => {
    const c = night ? ['#6d6078', '#645872', '#75677a'][i % 3] : ['#d3ac7c', '#c79f70', '#dcb98a'][i % 3], d = night ? '#524863' : '#a98459';
    box(x - w / 2, 232 - h, w, h, c); box(x + w * 0.32, 232 - h, w * 0.18, h, d); box(x - w / 2 - 5, 232 - h - 8, w + 10, 10, d, 2); for (let n = 0; n < 5; n++) box(x - w * 0.42 + RN[n + i * 7] * w * 0.6, 232 - h * (0.2 + 0.7 * RN[n + i * 9 + 40]), 13, 3, 'rgba(70,46,40,.16)', 1);
    box(x - w * 0.34, 120, 46, 112, '#3c2a30', 3); box(x - w * 0.34 + 4, 125, 38, 107, night ? '#4d3a3c' : '#7a5238', 2); limb([[x - w * 0.34 + 5, 160], [x - w * 0.34 + 41, 160]], 'rgba(30,20,24,.4)', 2.4);
    if (lit > 0.02) glow(x + 24, 142, 74, 0.6 * lit, '255,196,110'); box(x + 9, 128, 28, 26, '#3c2a30', 2); if (lit > 0.02) fade(lit, () => { box(x + 12, 131, 22, 20, '#ffcf82', 1); limb([[x + 23, 131], [x + 23, 151]], '#a8743f', 2); });
  };
  const nightSky = (v, now, n, dusk) => { if (n < 0.99) sky(dusk > 0.3 ? 'dusk' : 'day', v, now, { sun: dusk > 0.3 ? null : [320, 30, 14], hills: ['#c9a57e', '#b89068'], y: 190 }); fade(n, () => { sky('night', v, now, { sun: [330, 20, 11], hills: ['#3d3a66', '#332f58'], y: 190 }); }); };
  /** 走路的两个接生婆，施弗拉在后（右）面一点；普阿提着灯 */
  const pair = (x, y, now, face, moving, lamp = 1, o = {}) => {
    const st = moving ? now * 6 : null, br = Math.sin(now * 1.3) * 0.5;
    person('shiphrah', x - 44 * face, y - 2, { face, step: st, h1: [14, -50], h2: [10, -46], breath: br, ...o }); put(x - 28 * face, y - 48, 1, () => { oval(0, 0, 10, 8, '#b98d5a'); limb([[-6, -4], [0, -10], [6, -4]], '#8a5f38', 3); });
    person('puah', x, y, { face, step: st ? st + 1.2 : null, h1: lamp ? [26, -62] : null, breath: -br, ...o }); if (lamp) oil(x + 27 * face, y - 62, 0.95, now, lamp);
  };
  const reed = (x, y, h, now, i = 0) => { const w = Math.sin(now * 0.9 + x * 0.05 + i) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); g.strokeStyle = i % 2 ? '#4f7a4a' : '#3f6844'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); for (let n = -3; n <= 3; n++) limb([[x + w, y - h], [x + w + n * 5.4, y - h - 15 + Math.abs(n) * 3]], i % 2 ? '#86a35a' : '#72924f', 1.8); };
  /** 小屋里面：泥墙、壁龛里的灯、一扇窗 */
  const inside = (v, now, night, door = 0) => {
    wash(['#6f5240', '#8d6a4e', '#a07a58']);
    lens(v, 1, () => {
      box(-1600, 236, 3600, 700, '#6b4c38'); limb([[-1600, 236], [1900, 236]], '#573b2c', 3); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 280, 24, 4, 'rgba(70,46,34,.2)', 2); for (let k = -6; k < 10; k++) box(k * 150 - 30, -400, 20, 450, '#5a3f2e'); box(-1600, 40, 3600, 14, '#4e3627');
      box(176, 74, 48, 44, '#4e3627', 3); box(181, 79, 38, 34, night > 0.6 ? '#1a2350' : '#d89a78', 1); if (night > 0.6) for (let k = 0; k < 7; k++) oval(184 + RN[k] * 32, 82 + RN[k + 9] * 27, 0.9, 0.9, '#f0ecff'); box(198, 79, 3, 34, '#4e3627');
      box(-2, 108, 56, 128, '#4e3627', 3); box(4, 114, 44, 122, door > 0.02 ? '#1f2750' : '#7a5238', 2); if (door < 0.98) { box(4, 114, lerp(44, 10, door), 122, '#7a5238', 2); for (const y of [140, 190]) limb([[6, y], [4 + lerp(41, 8, door), y]], '#573b2c', 3); }
      box(330, 152, 62, 7, '#4e3627', 2); jar(346, 152, 0.7, '#b0653a'); jar(372, 152, 0.56, '#c98a4a');
    });
  };
  const roomDark = (now, n, x, y, on = 1) => { E.dim(0.34 * n, '20,12,40'); glow(x, y, 210, 0.62 * on, '255,186,104'); };

  function home({ s, now, p }) {
    const v = cam(p, now), u = p.up; inside(v, now, 1);
    lens(v, 1, () => {
      box(96, 238, 176, 6, '#8a5a4a', 3); roomDark(now, 1, 250, 160, 0.5);
      if (p.knock > 0.02) { const q = Math.sin(now * 14) > 0 && mod(now, 1.6) < 0.8 ? 1 : 0; for (let n = -1; n <= 1; n++) limb([[60, 162 + n * 13], [71 + q * 5, 162 + n * 19]], `rgba(255,226,170,${0.35 + 0.55 * q})`, 3); }
      if (u < 0.5) oval(134, 238, 18, 7, '#c8b48a');
      put(lerp(246, 176, u), lerp(233, 242, u), 1, () => person('shiphrah', 0, 0, { sit: u, seat: 12, lean: 0.12 * u, face: 1, breath: Math.sin(now * 1.1), h1: [lerp(9, 38, u), lerp(-58, -16, u)], h2: [lerp(4, 14, u), lerp(-44, -20, u)] }), -Math.PI / 2 * (1 - u));
      cover(lerp(172, 176, u), 246, 244, 26, '#7a5a6a', '#5d4452');
      put(222, 236, 1, () => { oval(0, -9, 15, 11, '#b98d5a'); limb([[-9, -15], [0, -24], [9, -15]], '#8a5f38', 4); limb([[-13, -9], [13, -9]], '#e8cf9a', 2); });
      box(248, 178, 26, 5, '#4e3627', 1); oil(260, 178, 0.8, now, 0.6);
    });
  }
  /** 巷子 */
  function alley({ now, p, B }) {
    const v = cam(p, now), n = p.night, dark = n > 0.45; nightSky(v, now, n, p.dusk);
    lens(v, 0.7, () => { for (let k = -8; k < 14; k++) box(k * 120 - 40, 150 - RN[k + 20] * 34, 104, 120, dark ? '#453d5e' : '#dcc09a'); for (const x of [-190, 40, 300, 560]) palm(x, 176, 0.9, now); });
    lens(v, 1, () => {
      flat(230, dark ? '#574b5f' : '#c9a57a'); poly([[-1600, 246], [2000, 246], [2000, 900], [-1600, 900]], dark ? '#6a5c6c' : '#dabb8e');
      const HS = [-560, -400, -240, -86, 66, 224, 384, 540, 700, 860]; HS.forEach((x, i) => { const on = i === 4 && p.knock > 0.5 ? 0 : cl((p.lit - RN[i + 3] * 0.75) * 6) * (dark ? 1 : 0); mud(x, 138, 136 + RN[i] * 34, on, dark, i); }); if (dark) E.dim(0.1);
      if (p.light > 0.02) S.above(230, 236, p.light * 0.9, now);
      const go = Math.abs(p.men - B.p.men) > 2;
      if (p.men < 800) { const t = p.dir < 0; for (let k = 0; k < 5; k++) person(k % 2 ? 'worker2' : 'worker', p.men + k * 46 - 60, 240 + (k % 2) * 8, { face: p.dir, step: go ? now * (t ? 3.2 : 4.4) + k : null, lean: t ? 0.28 : 0.1, nod: t ? 0.4 : 0.2 }); }
      if (p.boss > 0.5) { for (const [x, f] of [[430, -1], [96, 1]]) { person('taskmaster', x, 246, { face: f, h1: [22, -58] }); limb([[x + 22 * f, 246 - 40], [x + 24 * f, 246 - 96]], '#7a4a2c', 4); } }
      if (p.kids > 0.5) { for (let k = 0; k < 7; k++) { const x = 130 + k * 42 + Math.sin(now * 0.5 + k * 2) * 15, f = Math.cos(now * 0.5 + k * 2) > 0 ? 1 : -1; person(k % 3 === 1 ? 'davidboy' : 'child', x, 246 + (k % 3) * 9, { k: 0.4 + RN[k] * 0.1, face: f, step: now * 5 + k, h1: k % 2 ? [22, -78] : [26, -60], h2: k % 2 ? [-14, -80] : [-18, -58] }); } person('woman2', 84, 242, { face: 1, nod: 0.2, h1: [24, -44], lean: 0.12 }); person('woman', 444, 242, { face: -1, nod: 0.15, lean: 0.2, h1: [30, -36] }); }
      if (p.x < 800) { if (p.knock > 0.5) { const q = Math.max(0, Math.sin(now * 9)) * (mod(now, 1.8) < 1 ? 1 : 0); person('man', 160, 243, { face: 1, lean: 0.1, h1: [27 + q * 4, -74], breath: Math.sin(now * 3) }); person('puah', 108, 246, { face: 1, h1: [22, -60] }); oil(131, 186, 0.95, now); } else pair(p.x, 246, now, 1, Math.abs(p.x - B.p.x) > 2); }
    });
  }
  /** 接生的小屋：母亲靠墙坐着，盖着毯子；give 孩子从施弗拉手里到母亲怀里。who 谁在床上，by 谁抱过去 */
  function birth({ now, p, B }) {
    const v = cam(p, now), own = B.set === 'own', born = B.set === 'born', A = own ? 'puah' : 'shiphrah', M = own ? 'shiphrah' : 'mother', br = Math.sin(now * 1.4) * 0.6, G = p.give;
    inside(v, now, p.night, born ? 1 : 0);
    lens(v, 1, () => {
      box(150, 238, 210, 6, '#8a5a4a', 3); poly([[318, 240], [312, 176], [330, 164], [350, 170], [356, 240]], '#8a6a7a'); oval(330, 190, 15, 22, '#a5859a');
      const lx = 110 + 26, ly = 242 - lerp(56, 92, p.lift); roomDark(now, p.night, born ? 330 : own ? 260 : lx, born ? 130 : own ? 150 : ly, 0.9);
      person(M, 306, 240, { face: -1, sit: 1, seat: 14, lean: lerp(-0.2, 0.42, p.grip), nod: 0.28 * G + 0.1, breath: br * (p.grip > 0.3 ? 2.4 : 1), h1: p.grip > 0.02 ? [lerp(20, 52, p.grip), lerp(-28, -42, p.grip)] : [lerp(20, 27, G), lerp(-26, -38, G)], h2: [lerp(14, 20, G), lerp(-24, -36, G)] });
      cover(222, 312, 244, 30, own ? '#7a5a6a' : '#5f7a78', own ? '#5d4452' : '#48605e');
      if (born) { babe(283, 201 + br, 1.05, -0.2); const X = lerp(6, 116, p.arrive), st = p.arrive < 0.97 ? now * 6 : null; person('shiphrah', X, 244, { step: st, h1: [26, -66], h2: [16, -52] }); if (p.arrive > 0.4) fade(ramp(p.arrive, 0.4, 0.5), () => { person('puah', X - 48, 246, { step: st ? st + 1 : null, h1: [22, -60] }); oil(X - 25, 186, 0.9, now); }); return; }
      if (!own) { person('puah', 110, 242, { face: 1, breath: br, nod: 0.15 - 0.15 * p.lift, h1: [26, -lerp(56, 92, p.lift)] }); oil(lx + 1, ly, 1, now); } else { box(118, 150, 30, 5, '#4e3627', 1); oil(134, 150, 1, now); }
      const bx = lerp(204, 283, G), by = lerp(196, 201, G) + br * 0.6, hx = bx - 178;
      person(A, 172 + 22 * p.grip, 244, { face: 1, sit: 1, seat: 13, legs: 'cross', lean: lerp(lerp(0.12, 0.5, G), 0.4, p.grip), nod: lerp(0.3, 0.1, G) - 0.62 * p.up, breath: -br, h1: p.baby > 0.5 ? [Math.min(38, hx + 12), by - 240] : [lerp(30, 58, p.grip), lerp(-36, -40, p.grip)], h2: p.baby > 0.5 ? [Math.min(34, hx + 2), by - 238] : [24, -34] });
      if (p.baby > 0.5) { babe(bx, by, 1.05, Math.sin(now * 3.2) * 0.04 - 0.14); for (const [u, w] of [[-6, 1], [3, -1]]) oval(bx + u, by + 6, 4, 3.4, G > 0.6 ? MORE[M].skin : MORE[A].skin); }
    });
  }
  /** 大殿 */
  function court({ now, p, B }) {
    const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; E.hall(v, now, { royal: 1 });
    lens(v, 1, () => {
      person('guard', 226, 230, { face: -1, h1: [14, -50] }); limb([[212, 230], [212, 104]], '#c9a26a', 3); poly([[207, 106], [212, 88], [217, 106]], '#e8dcc0'); person('guard', 452, 232, { face: -1, h1: [14, -50] }); limb([[438, 232], [438, 106]], '#c9a26a', 3); poly([[433, 108], [438, 90], [443, 108]], '#e8dcc0');
      person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br, lean: 0.04 + p.point * 0.14 + p.bow * 0.3, nod: 0.06, h1: [lerp(16, 42, p.point), lerp(-44, -66, p.point)], h2: [14, -44] });
      if (p.wx < -500) { E.bowing('scribe', 262, 242, p.bow > 0.05 ? cl(p.bow * 3) : 0, { face: 1 }); return; }
      const go = Math.abs(p.wx - B.p.wx) > 2, st = go ? now * 5.5 : null, f = p.dir, q = p.shake, tr = Math.sin(now * 17) * 0.9 * q;
      person('puah', p.wx - 42 * (f > 0 ? 1 : -1), 240, { face: f, step: st, nod: 0.3, breath: br, h1: q > 0.02 ? [lerp(6, 20, q) + tr, lerp(-40, -42, q)] : [10, -44], h2: [6, -42] });
      person('shiphrah', p.wx, 242, { face: f, step: st ? st + 1 : null, nod: 0.24 + 0.3 * p.hands - 0.2 * p.talk, breath: -br, h2: q > 0.02 ? [lerp(-5, -20, q) + tr * 0.6, lerp(-40, -40, q)] : p.hands > 0.02 ? [lerp(-5, 25, p.hands), lerp(-40, -53, p.hands)] : null, h1: p.hands > 0.02 ? [lerp(6, 34, p.hands), lerp(-40, -50, p.hands)] : p.talk > 0.02 ? [lerp(6, 28, p.talk), lerp(-40, -60 - 3 * Math.sin(now * 2), p.talk)] : null });
      if (p.hands > 0.4) fade(ramp(p.hands, 0.4, 0.9), () => { for (const [x, y] of [[p.wx + 26, 188], [p.wx + 35, 191]]) for (let k = 0; k < 4; k++) limb([[x, y], [x + 6 - k * 1.3, y - 3.4 + k * 1.7]], '#a86c45', 1.7); });
    });
  }
  function land({ now, p }, terrace = 0) {
    const v = cam(p, now), w = p.war ?? 0; sky('day', v, now, { sun: [330, 10, 14], hills: ['#d8b98c', '#c9a675'], y: 142 }); fade(w, () => sky('fire', v, now, { hills: ['#7a3a34', '#5f2b30'], y: 142 }));
    lens(v, 0.6, () => {
      flat(146, w > 0.5 ? '#8a5a3a' : '#a9b56a'); poly([[-1500, 156], [-200, 160], [180, 154], [2000, 170], [2000, 190], [200, 172], [-200, 180], [-1500, 176]], '#5aa0b4'); for (let k = -10; k < 16; k++) palm(k * 92 + 20, 158, 0.34, now);
      if (w > 0.02) fade(w, () => { for (let r = 0; r < 2; r++) for (let k = 0; k < 40; k++) S.soldier(-300 + k * 26 + r * 12, 150 + r * 9, 0.95 + r * 0.2, '#3a1a22', '#2a1218'); });
    });
    lens(v, 0.85, () => {
      poly([[-1500, 192], [200, 182], [2000, 196], [2000, 1200], [-1500, 1200]], '#cfae78'); for (let k = -12; k < 20; k++) box(k * 74 + RN[k + 20] * 30, 180 + RN[k + 30] * 10, 30, 20, k % 2 ? '#dcc09a' : '#c9a57a');
      const N = 190, n = terrace ? 1 : p.n; for (let i = 0; i < N; i++) { const u = i / N; if (RN[i + 200] > n) continue; const wide = i % 3 ? 560 : 1500, x = 200 + (RN[i] - 0.5) * wide + Math.sin(now * 0.4 + i) * 5; mini(x, 202 + u * u * 78, 0.7 + u * 1.15, i, Math.abs(Math.sin(now * 3 + i)) * 0.8); }
    });
    if (!terrace) return;
    lens(v, 1, () => {
      box(-1600, 238, 3600, 900, '#c99a62'); box(-1600, 238, 3600, 4, '#e8cf9a'); for (let k = -12; k < 20; k++) limb([[k * 90, 242], [k * 90 - 40, 420]], 'rgba(110,70,44,.25)', 2); E.column(20, 240, 330, 40); E.column(-190, 240, 330, 40); E.column(-400, 240, 330, 40);
      for (let x = 176; x < 640; x += 26) box(x, 208, 9, 30, '#e8d2a4', 2); box(168, 200, 480, 10, '#f3e2bd', 2); box(168, 232, 480, 7, '#d9bd8a', 1); box(150, 196, 26, 44, '#e8d2a4', 2);
      const br = Math.sin(now * 1.2) * 0.5; person('pharaoh', 112, 240, { face: 1, breath: br, lean: 0.05, h1: [lerp(16, 37, p.point), lerp(-46, -76, p.point)], h2: [-8, -44] });
      person('scribe', 58, 242, { face: 1, nod: 0.12, h1: [18, -50], h2: [12, -48] }); person('steward', -40, 242, { face: 1, nod: 0.1, h1: [16, -46] });
    });
  }
  /** 砖场：左边和泥，中间晾着砖，右边是正在往上砌的城墙 */
  function brick({ now, p }) {
    const v = cam(p, now), d = p.dusk; sky('noon', v, now, { sun: [280, 10, 17], hills: ['#dcbf90', '#cda877'], y: 196 }); fade(d, () => sky('dusk', v, now, { hills: ['#9a6a68', '#7d5560'], y: 196 }));
    lens(v, 0.6, () => { flat(206, d > 0.5 ? '#a87c62' : '#d9b983'); for (const x of [-180, -60, 90]) palm(x, 210, 0.7, now); });
    lens(v, 1, () => {
      flat(228, d > 0.5 ? '#b98a66' : '#dcb981');
      // 墙：一层一层的砖，坡道上有人往上搬
      const W = (x) => (x < 420 ? 96 : x < 560 ? 150 : 190); for (const x0 of [380, 420, 560, 760]) box(x0, 234 - W(x0), 1200, W(x0), d > 0.5 ? '#a06e4c' : '#c18d5c'); for (let r = 0; r < 12; r++) for (let k = 0; k < 26; k++) { const x = 384 + k * 27 + (r % 2) * 13, y = 224 - r * 15; if (234 - W(x) < y - 1) box(x, y, 24, 12, (r * 3 + k) % 4 ? (d > 0.5 ? '#8f6042' : '#b07c4e') : (d > 0.5 ? '#a87552' : '#cd9a68'), 1); }
      poly([[270, 236], [430, 138], [452, 138], [452, 236]], d > 0.5 ? '#a87c5a' : '#cda06a'); for (let k = 0; k < 7; k++) { const u = mod(now * 0.05 + k / 7), x = lerp(286, 440, u); mini(x, lerp(228, 140, u), 1.5, k); box(x - 5, lerp(228, 140, u) - 38, 11, 6, '#9a6440', 1); } for (let k = 0; k < 9; k++) mini(470 + k * 34 + Math.sin(now + k) * 3, k < 3 ? 84 : 44, 1.4, k + 2, Math.abs(Math.sin(now * 2 + k)));
      // 泥坑
      oval(40, 246, 92, 17, '#6b4630'); oval(40, 244, 84, 13, '#80563a'); for (const [x, w, o] of [[2, 'worker', 0], [58, 'worker2', 2]]) { const t = Math.sin(now * 3 + o); person(w, x, 252 + t * 2, { face: o ? -1 : 1, step: now * 3 + o, lean: 0.3, h1: [20, -42], h2: [14, -40] }); oval(x, 251, 24, 6, '#80563a'); }
      for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) box(130 + k * 21 + r * 7, 244 + r * 12, 17, 8, k % 2 ? '#b07c4e' : '#9a6a42', 1);
      person('worker2', 112, 256, { face: 1, sit: 1, seat: 12, lean: 0.55, h1: [36, -8], h2: [28, -10] });
      // 背砖的人；一个慢下来了
      const q = p.hit; person('worker', 246, 246, { face: 1, lean: lerp(0.5, 0.62, q), nod: 0.35, step: q > 0.3 ? null : now * 3.4, h1: [6, -72], h2: [-6, -66], breath: Math.sin(now * 3) }); put(246 + 6, 246 - 72, 1, () => { for (let r = 0; r < 3; r++) box(-22, -8 - r * 9, 30, 8, r % 2 ? '#d9a06c' : '#c4854f', 1); }, 0.4);
      const u = q * (0.5 + 0.5 * Math.sin(now * 2.4)); person('taskmaster', 186, 240, { face: 1, lean: 0.12 * q, h1: [lerp(22, 24, q), lerp(-58, -96 - 6 * u, q)], h2: [-6, -44] }); { const hx = 186 + lerp(22, 24, q), hy = 240 + lerp(-58, -96 - 6 * u, q); limb([[hx, hy + 6], [hx + lerp(4, 30, q * (1 - u)), hy - 42 + 12 * q * (1 - u)]], '#7a4a2c', 4); }
      S.dust(262, now, 0.2);
    });
  }
  /** 尼罗河边 */
  function river({ now, p, B }) {
    const v = cam(p, now), n = p.night; sky('dusk', v, now, { sun: [300, 148, 17], hills: ['#8f5a70', '#6f4560'], y: 172 }); fade(n * 0.8, () => sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 172 }));
    lens(v, 0.5, () => { box(-1500, 174, 3500, 12, '#5a4a58'); for (let k = -9; k < 15; k++) palm(k * 104 + 30, 178, 0.5, now); });
    lens(v, 0.8, () => { const q = g.createLinearGradient(0, 180, 0, 250); q.addColorStop(0, n > 0.25 ? '#a8707a' : '#d98f70'); q.addColorStop(1, '#33507a'); g.fillStyle = q; g.fillRect(-1600, 182, 3700, 900); for (let k = 0; k < 46; k++) { const y = 188 + RN[k] * 56, x = -560 + mod(RN[k + 50] * 1500 + now * 7, 1500), w = 10 + (y - 184) * 0.5; limb([[x - w, y], [x + w, y]], `rgba(255,220,180,${0.16 + RN[k + 90] * 0.26})`, 1.8); } });
    lens(v, 1, () => {
      const wet = B.set === 'water'; if (wet) { poly([[-1500, 186], [2000, 182], [2000, 206], [-1500, 208]], '#6d585a'); for (let k = 0; k < 11; k++) person(['egyptman', 'woman', 'man2', 'woman2', 'worker', 'egyptwoman', 'elder', 'mother', 'man', 'woman', 'egyptman'][k], 10 + k * 37 + RN[k] * 12, 202 + (k % 2) * 3, { k: 0.4, face: k % 3 ? 1 : -1, nod: 0.3 }); const q = g.createLinearGradient(0, 200, 0, 330); q.addColorStop(0, n > 0.2 ? '#a0687a' : '#d98f70'); q.addColorStop(1, '#263f68'); g.fillStyle = q; g.fillRect(-1600, 207, 3700, 900); for (let k = 0; k < 60; k++) { const y = 212 + RN[k] * 110, x = -560 + mod(RN[k + 50] * 1500 + now * 9, 1500), l = 8 + (y - 205) * 0.32; g.beginPath(); g.moveTo(x - l, y); g.quadraticCurveTo(x, y - 3 + Math.sin(now * 1.4 + k) * 2, x + l, y); g.strokeStyle = `rgba(255,216,184,${0.2 + RN[k + 90] * 0.3})`; g.lineWidth = 2; g.lineCap = 'round'; g.stroke(); } for (const [x, i] of [[-70, 0], [-20, 1], [16, 2], [404, 1], [440, 0], [486, 2]]) reed(x, 330, 96 + RN[i + 9] * 50, now, i); return; } for (let k = 0; k < 26; k++) reed(-420 + k * 38 + RN[k] * 18, 246, 44 + RN[k + 30] * 44, now, k);
      poly([[-1500, 244], [-300, 240], [120, 236], [400, 240], [2000, 236], [2000, 1200], [-1500, 1200]], '#5c4a50'); poly([[-1500, 262], [100, 252], [2000, 258], [2000, 1200], [-1500, 1200]], '#6d585a');
      if (p.moms > 0.5) [['woman', 254, -1], ['mother', 306, -1], ['woman2', 356, -1], ['leah', 408, -1]].forEach(([w, x, f], i) => { const b = Math.sin(now * 1.2 + i) * 0.7; person(w, x, 254 + (i % 2) * 5, { face: f, nod: 0.34, breath: b, h1: [18, -58], h2: [10, -52] }); babe(x + 11 * f, 254 + (i % 2) * 5 - 57 + b, 0.9, -0.3 * f); oval(x + 17 * f, 254 + (i % 2) * 5 - 52, 4, 3.6, MORE[w]?.skin ?? FOLK[w].skin); });
      if (p.x < 800) { const go = Math.abs(p.x - B.p.x) > 2, f = B.p.x < 200 && B.set === 'riverP' ? -1 : 1; if (p.both > 0.5) { person('puah', p.x + 46, 256, { face: f, step: go ? now * 4.6 : null, nod: 0.35 }); person('shiphrah', p.x, 258, { face: f, step: go ? now * 4.6 + 1 : null, nod: 0.35 }); } else person('shiphrah', p.x, 256, { face: f, step: go ? now * 4.6 : null, nod: 0.2, h1: [10, -52], h2: [6, -48] }); }
      for (const [x, i] of [[-60, 0], [-36, 1], [470, 2], [500, 1]]) reed(x, 284, 104 + i * 8, now, i);
    });
  }
  return {
    home, homeS: home, alley, alleyD: alley, alleyB: alley, alleyK: alley, alleyM: alley, alleyC: alley, alleyG: alley, alleyW: alley, birth, birthA: birth, born: birth, own: birth,
    throne: court, court, courtB: court, courtX: court, courtW: court, land: (q) => land(q), terrace: (q) => land(q, 1), brick, brickE: brick, river, riverP: river, water: river,
    /** 空着的产凳 */
    stool({ now, p }) {
      const v = cam(p, now); inside(v, now, 1);
      lens(v, 1, () => {
        box(120, 240, 170, 6, '#8a5a4a', 3); roomDark(now, 1, 262, 150); const c = '#b07c4c', d = '#8a5a38';
        for (const x of [168, 222]) { limb([[x, 204], [x - 3, 242]], d, 7); limb([[x + 4, 204], [x + 3, 246]], c, 7); } poly([[158, 198], [240, 198], [246, 210], [152, 210]], c); poly([[152, 210], [246, 210], [244, 216], [154, 216]], d); g.beginPath(); g.ellipse(200, 200, 20, 5, 0, 0, Math.PI); g.fillStyle = '#4e3627'; g.fill(); limb([[166, 228], [232, 228]], d, 4);
        poly([[120, 238], [126, 220], [152, 222], [150, 240]], '#f3e8cc'); limb([[127, 228], [150, 230]], '#cdb98c', 2); jar(276, 246, 1.1, '#c2713f'); box(248, 164, 28, 5, '#4e3627', 1); oil(260, 164, 1, now);
      });
    },
    /** 雅各一家来到埃及 */
    road({ now, p, B }) {
      const v = cam(p, now), x = p.x, go = Math.abs(x - B.p.x) > 2, st = go ? now * 5 : null; sky('dawn', v, now, { sun: [330, 120, 15], hills: null }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(224, '#dcbd86'); poly([[-1500, 240], [2000, 236], [2000, 272], [-1500, 276]], '#ead2a2');
        for (let k = 0; k < 26; k++) mini(x - 230 - k * 17 + RN[k] * 10, 232 + RN[k + 5] * 8, 1.9 + RN[k + 9] * 0.6, k, go ? Math.abs(Math.sin(now * 5 + k)) * 1.6 : 0);
        [['judah', -44], ['reuben', -86], ['simeon', -170]].forEach(([w, d], i) => person(w, x + d, 246 + i * 2, { step: st ? st + i * 1.3 : null, h1: i === 1 ? [18, -54] : null })); donkey(x - 128, 252, 1.05, now, { load: 1, go: go ? 1 : 0 }); person('leah', x - 212, 250, { step: st, h1: [16, -56], h2: [9, -50] }); babe(x - 201, 194, 0.85, -0.3);
        person('jacobold', x + 4, 250, { step: st ? st * 0.8 : null, lean: 0.14, h1: [24, -58] }); S.staff(x + 28, 252, 82);
        const near = ramp(x, 220, 330); E.chariot(560, 246, 0.9, now, { go: 0 }); E.lord(420 - near * 34, 250, { face: -1, step: near > 0.02 && near < 0.98 ? now * 6 : null, h1: [34, -66], h2: [32, -54] });
      });
    },
    /** 约瑟坐过的椅子，空了 */
    seat({ now, p }) { const v = cam(p, now); E.hall(v, now, { night: 0.55 }); lens(v, 1, () => { glow(HALL.seat, 176, 120, 0.4, '255,220,170'); put(HALL.seat - 3, 194, 1, () => { limb([[-9, -1], [-3, 2], [6, 2], [12, -1]], '#ffd277', 2.8); oval(1, 3.4, 3, 2.6, '#2f7f8a'); }); for (let k = 0; k < 14; k++) oval(270 + RN[k] * 120, 80 + mod(RN[k + 20] * 140 + now * 6, 140), 1.2, 1.2, 'rgba(255,236,200,.5)'); }); E.dim(0.06); },
    /** 城门口念命令，路人都在听 */
    square({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5; sky('noon', v, now, { sun: [120, 16, 15], hills: ['#dcbf90', '#cda877'], y: 190 });
      lens(v, 0.65, () => { flat(200, '#d9bd8c'); for (let k = -5; k < 9; k++) S.house(k * 130, 214, 1.5 + RN[k + 9] * 0.4, 0, '#efe0c0', '#cfb890'); for (let k = 0; k < 40; k++) mini(-300 + RN[k] * 900, 218 + RN[k + 40] * 6, 1.5, k); });
      lens(v, 1, () => {
        flat(230, '#e2c896'); box(330, 60, 300, 176, '#d8b27c'); box(320, 44, 320, 20, '#e8cc98', 2); E.frieze(330, 630, 72, 0.9); box(440, 116, 74, 120, '#5a3a28'); E.column(352, 236, 176, 26); E.column(566, 236, 176, 26);
        box(262, 224, 96, 16, '#c79a6c', 2); box(248, 236, 124, 12, '#b0855a', 2);
        person('scribe', 312, 224, { face: -1, breath: br, h1: [30, -66], h2: [22, -50], lean: 0.04 }); poly([[272, 142], [290, 140], [292, 184], [274, 186]], '#f1e2b8'); limb([[270, 142], [292, 139]], '#b98d5a', 4); limb([[272, 187], [294, 184]], '#b98d5a', 4); for (let r = 0; r < 5; r++) limb([[276, 149 + r * 7], [287 - (r % 2) * 4, 148 + r * 7]], 'rgba(110,74,50,.55)', 1.6);
        person('guard', 386, 240, { face: -1, h1: [14, -50] }); limb([[372, 240], [372, 112]], '#c9a26a', 3); poly([[367, 114], [372, 96], [377, 114]], '#e8dcc0');
        [['egyptman', 186, 0], ['egyptwoman', 144, 0.1], ['steward', 100, 0], ['egyptwoman', 56, 0.05], ['egyptman', 14, 0.1], ['interp', -34, 0]].forEach(([w, x, nd], i) => person(w, x, 246 + (i % 2) * 8, { face: i === 3 ? -1 : 1, nod: nd + Math.sin(now * 1.1 + i) * 0.05, breath: br, h1: i === 2 ? [16, -62] : i === 3 ? [26, -62] : null }));
      });
    },
    /** 巷子尽头的一扇窗，灯刚亮，有一只手来遮 */
    window({ now, p }) {
      const v = cam(p, now), h = p.hide; wash(['#1a1e40', '#262a50']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 2200, '#4d435f'); for (let k = 0; k < 60; k++) box(-500 + RN[k] * 1400, -160 + RN[k + 60] * 520, 34, 7, k % 2 ? 'rgba(30,24,50,.22)' : 'rgba(150,130,160,.12)', 2);
        glow(200, 136, 250, 0.7 * (1 - h * 0.72), '255,190,104'); box(126, 72, 148, 130, '#2c2338', 5); box(136, 82, 128, 110, `rgb(${Math.round(lerp(236, 104, h))},${Math.round(lerp(164, 62, h))},${Math.round(lerp(88, 54, h))})`, 2);
        oil(190, 186, 2.1, now, 1 - h * 0.35);
        // 手从右边伸过来，拢在火前面
        const x = lerp(150, 0, h); g.save(); g.beginPath(); g.rect(136, 82, 128, 110); g.clip(); put(x + 206, 148, 1, () => { limb([[90, 54], [20, 14]], '#5a2f2c', 30); limb([[84, 44], [22, 8]], '#8a4a36', 5); oval(6, 6, 20, 22, '#5a2f2c'); for (let k = 0; k < 4; k++) limb([[2 + k * 2, -4 + k * 9], [-20 + k * 2.4, -13 + k * 11], [-31 + k * 3, -9 + k * 11]], '#5a2f2c', 9.4); limb([[8, -10], [-2, -28]], '#5a2f2c', 10); limb([[-29, -15], [-18, -18]], '#e8925a', 2); }); g.restore();
        box(126, 192, 148, 12, '#5f5472', 2); E.dim(0.12 * h);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
