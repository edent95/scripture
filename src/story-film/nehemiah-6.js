// 《尼希米记》第 6 章，「讲成故事」的写法：墙合拢了，敌人换了法子。四次口信、一封没封口的信、一个收了钱的先知，都是要他从墙上下来；他没有下来。五十二天。
// 人是平涂的（people.js），长相在 bible-stage.js，耶路撒冷的布景在 nehemiah-stage.js，波斯王的大殿借 esther-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';
import { NEH_FOLK, ROOM, WALL, nehemiahStage } from './nehemiah-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...PERSIA_FOLK, ...NEH_FOLK,
  courier: C(FOLK.servant, '#a8503f', '#83392c', { turban: '#e6d3a0', beard: '#1d1518', sash: '#e0a040', gown: 1 }), shemaiah: C(FOLK.elder, '#8a86a0', '#686480', { hair: '#8a8078', beard: '#8a8078', wrap: '#d6cfe0', band: '#5a4636' }), kid: C(FOLK.child, '#e07a4a', '#b85c34', { gown: 0 }),
  noble2: C(NEH_FOLK.nobleman, '#a8503f', '#83392c', { turban: '#e6d3a0', hair: '#cfc6b4', beard: '#cfc6b4' }), noble3: C(NEH_FOLK.official, '#4f5f8f', '#3a476d', { wrap: '#d3cfe0', band: '#3a476d' }), palehand: C(NEH_FOLK.youth, '#c9b48a', '#a6916a'),
};
const W = { cx: 170, cy: 130, z: 0.8, mx: -330, laugh: 0, shake: 0, light: 0, work: 1 }, H = { cx: 250, cy: 140, z: 0.85, fist: 0, away: 0 }, R = { cx: 120, cy: 150, z: 1.2, got: 0, open: 0, work: 1, mx: 142 }, M = { cx: 220, cy: 150, z: 1.1, stand: 0, nod: 0 }, Z = { cx: 120, cy: 100, z: 1, fill: 0, down: 0 }, D = { cx: 230, cy: 150, z: 1, mx: 40 };
const START = {
  wall: W, hills: H, plain: { cx: 200, cy: 140, z: 0.8 }, top: { ...W, mx: 40 }, wall2: { ...W, z: 0.9, mx: -260 }, wall4: { ...W, cx: 60, cy: 100, z: 1.1, mx: -420, laugh: 1 }, wall5: { ...W, z: 1, mx: -120, work: 0 }, read: R, palace: { cx: 260, cy: 140, z: 0.9, pour: 0 }, back: { ...R, got: 1, open: 1, work: 0 },
  shake: { ...W, cx: 120, cy: 40, z: 1.6, mx: -900, work: 0 }, hills2: H, steady: { ...W, cx: 120, cy: 30, z: 2.2, mx: -900, work: 0, shake: 1 }, knock: { cx: 200, cy: 150, z: 0.9, nx: 200, open: 0 }, secret: M, temple: { cx: 200, cy: 130, z: 0.8, open: 0 }, sleep: { cx: 200, cy: 150, z: 0.9 }, lost: { cx: 200, cy: 150, z: 0.95 }, secretB: M, paid: { cx: 200, cy: 150, z: 1.1, pay: 0 }, walk: { cx: 60, cy: 150, z: 1, nx: 20 },
  last: Z, tally: { cx: 200, cy: 140, z: 1, n: 0 }, run: { cx: 0, cy: 80, z: 1.1, kx: -160 }, hills3: H, gate: D, letter: { ...D, mx: 208, z: 2.2, cx: 226, cy: 180 }, desk: { cx: 200, cy: 150, z: 1.1 }, table: { cx: 200, cy: 150, z: 1.1, hide: 0 }, alone: { cx: 200, cy: 150, z: 1.2 }, gateN: { ...D, mx: -30, z: 0.85 }, city: { cx: 200, cy: 130, z: 1.1 },
};
export const BEATS = chain(START, [
  ['最后一处缺口也堵上了', 'wall', 7, { cx: 230, cy: 120, z: 0.88 }],
  ['下面来了一个骑驴的人', 'wall', 7, { cx: 110, cy: 130, z: 0.95, mx: 40 }],
  ['参巴拉和基善派来的', 'hills', 7, { cx: 280, cy: 150, z: 1.15 }],
  ['口信很客气', 'top', 6, { cx: 60, cy: 172, z: 1.7 }],
  ['往西边看了一眼', 'plain', 7, { cx: 230, cy: 130, z: 1.0 }],
  ['手里还拿着一把抹灰的木铲', 'top', 7, { cx: 118, cy: 22, z: 1.9 }],
  ['我怎么能离开工程', 'top', 6, { cx: 100, cy: 118, z: 1.0 }],
  ['骑驴的人又来了', 'wall2', 7, { cx: 100, cy: 130, z: 1.0, mx: 50 }],
  ['远远看见驴子', 'wall4', 7, { cx: 40, cy: 40, z: 1.4, mx: -180 }],
  ['第五次，没有人笑', 'wall5', 5, { cx: 90, cy: 125, z: 1.0, mx: 40 }],
  ['信没有封口', 'wall5', 7, { cx: 72, cy: 166, z: 2.3 }],
  ['接过信，念了出来', 'read', 7, { cx: 104, cy: 150, z: 1.6, got: 1, open: 1 }],
  ['信上说，他连先知都安排好了', 'read', 6, { cx: 104, cy: 128, z: 2.6 }],
  ['抹灰的人停了手', 'read', 6, { cx: 70, cy: 130, z: 1.2, work: 0 }],
  ['替他端酒', 'palace', 7, { cx: 312, cy: 150, z: 1.7, pour: 1 }],
  ['他把信卷起来', 'back', 7, { cx: 112, cy: 150, z: 1.8, got: 0, open: 0 }],
  ['发现自己的手在抖', 'shake', 7, { cx: 134, cy: 22, z: 2.5, shake: 1 }],
  ['那些人等的就是这个', 'hills2', 6, { cx: 318, cy: 160, z: 1.9, fist: 1 }],
  ['他低声说了一句', 'steady', 8, { cx: 122, cy: 40, z: 1.3, shake: 0, light: 1 }],
  ['把自己关在家里不出来', 'knock', 7, { cx: 280, cy: 160, z: 1.4, nx: 276, open: 0.4 }],
  ['屋里只点了一盏小灯', 'secret', 8, { cx: 214, cy: 165, z: 1.6 }],
  ['有一个地方很安全', 'temple', 6, { cx: 200, cy: 130, z: 0.95 }],
  ['只有祭司可以进去', 'temple', 7, { cx: 200, cy: 166, z: 1.7, open: 1 }],
  ['今晚就睡在墙边', 'sleep', 7, { cx: 230, cy: 165, z: 1.15 }],
  ['要是找不到他', 'lost', 6, { cx: 200, cy: 145, z: 1.15 }],
  ['像我这样的人会逃跑吗', 'secretB', 7, { cx: 190, cy: 150, z: 1.3, stand: 1 }],
  ['示玛雅不敢看他', 'secretB', 6, { cx: 270, cy: 170, z: 2.1, nod: 1 }],
  ['这一次，他们要的是他害怕', 'paid', 7, { cx: 200, cy: 170, z: 1.8, pay: 1 }],
  ['他走回墙边', 'walk', 7, { cx: 172, cy: 158, z: 1.45, nx: 180 }],
  ['只剩一个放石头的地方', 'last', 7, { cx: 120, cy: 60, z: 1.3 }],
  ['几个人把石头抬上去', 'last', 7, { cx: 118, cy: 34, z: 1.75, fill: 1 }],
  ['没有下一块了', 'last', 7, { cx: 110, cy: 80, z: 1.0, down: 1 }],
  ['一共用了五十二天', 'tally', 7, { cx: 200, cy: 140, z: 1.2, n: 1 }],
  ['有个孩子先跑起来', 'run', 9, { cx: 480, cy: 70, z: 1.1, kx: 560 }],
  ['四围的人都看见了', 'hills3', 6, { cx: 250, cy: 145, z: 1.0 }],
  ['他们「大大泄了气」', 'hills3', 7, { cx: 330, cy: 150, z: 1.2, away: 1 }],
  ['天天从尼希米眼皮底下过去', 'gate', 7, { cx: 230, cy: 150, z: 1.15, mx: 196 }],
  ['信。', 'letter', 5, { mx: 236, cx: 244, cy: 190, z: 2.6 }],
  ['犹大的贵族常常寄信给多比雅', 'desk', 8, { cx: 200, cy: 166, z: 1.5 }],
  ['他们坐在尼希米的桌上吃饭', 'table', 8, { cx: 220, cy: 160, z: 1.35, hide: 1 }],
  ['多比雅也寄信给他本人', 'alone', 7, { cx: 212, cy: 172, z: 1.9 }],
  ['尼希米站在城门口', 'gateN', 6, { cx: 240, cy: 120, z: 0.9 }],
  ['送信的人从他身边走过去', 'gateN', 7, { cx: 270, cy: 160, z: 1.4, mx: 205 }],
  ['住在里面的人呢', 'city', 8, { cx: 200, cy: 140, z: 0.8 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = nehemiahStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, oil } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.05; last[id] = x; return go ? x * 0.13 : null; };
  const wrap = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  const CL = ['#a8705a', '#6f8f9a', '#c9a468', '#8a7a9a', '#7f9a6a', '#b98a4a', '#5f7f8f', '#c98a8a'], WR = ['#e6d8b4', '#d8d2c0', '#efe3cc', '#c9d4d8', '#dcb0ba', '#cfdcc0'];
  /** 远处或背对着我们的一个人：袍子和头巾。up 举手，bow 伏下去 */
  const mini = (x, y, k, n, up = 0, bow = 0) => put(x, y, k, () => { const c = CL[((n % 8) + 8) % 8], w = WR[((n * 5 % 6) + 6) % 6]; if (bow > 0.5) { oval(0, -13, 22, 14, c); oval(19, -8, 9, 8, w); return; } const h = lerp(62, 40, bow); if (up > 0.02) for (const e of [-1, 1]) { limb([[e * 10, -h + 4], [e * 17, -h - 16 * up], [e * 14, -h - 36 * up]], c, 7); oval(e * 14, -h - 39 * up, 4, 4.4, '#a26a44'); } poly([[-11, -h], [11, -h], [17, 0], [-17, 0]], c); oval(0, -h + 1, 12, 7, c); limb([[4, -h + 8], [7, -4]], 'rgba(40,24,34,.16)', 4); oval(0, -h - 13, 10.5, 12, w); poly([[-10, -h - 12], [10, -h - 12], [12, -h + 6], [-12, -h + 6]], w); });
  /** 搬石头的人：背压弯，石头在背上 */
  const carrier = (who, x, y, now, k = 1, face = 1, go = 1) => { person(who, x, y, { k, face, lean: 0.62, step: go ? now * 5 + x * 0.02 : null, h1: [6, -78], h2: [2, -76] }); J.stone(x + face * 2 * k, y - 80 * k, 1.35 * k); };
  /** 一堆人的背影，前后几排 */
  const back = (now, x0, x1, y, k, seed = 0, step = 27, o = {}) => { for (let x = x0, n = seed; x <= x1; x += step * k, n++) mini(x + RN[(n * 7) % 500] * 8, y + RN[(n * 3) % 500] * 6 + Math.sin(now * 1.1 + n) * 0.6, k * (0.94 + RN[n % 500] * 0.12), n, o.up ?? 0, o.bow ?? 0); };
  const cup = (x, y, k = 1, c = '#c07a45') => put(x, y, k, () => { poly([[-5, -10], [5, -10], [3.4, 0], [-3.4, 0]], c); limb([[-5, -10], [5, -10]], '#f0cf9a', 1.6); });
  /** 山头上看着城的几个仇敌；build 城墙修了几成 */
  const hillView = ({ now, p }, time = 'day', build = 0.5) => { const v = cam(p, now), t = J.tone(time); J.backdrop(v, now, time, 'out', 176); lens(v, 0.6, () => { J.ground(time, 176, '#b9a47c'); poly([[-60, 216], [0, 176], [300, 176], [380, 216]], t('#c9b288')); J.city(v, 0.6, 184, { time, ruin: 0.2, u: 0.42, temple: 0 }); J.run(v, 0.6, { foot: 200, u: 0.34, build, time, x0: -30, x1: 330 }); }); lens(v, 1, () => { poly([[-1700, 330], [60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 1200], [-1700, 1200]], t('#8f8158')); poly([[60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 214], [420, 234], [300, 242], [190, 264]], t('#a69668')); S.rock(232, 252, 0.9, t('#a08a6c'), t('#836f58')); const aw = p.away ?? 0; [['sanballat', 300, 238, 0], ['tobiah', 344, 236, 1], ['geshem', 388, 234, 2]].forEach(([w, x, y, n]) => { const q = cl(aw * 1.5 - (2 - n) * 0.25), X = x + q * 90; person(w, X, y, { face: aw > 0.12 + (2 - n) * 0.17 ? 1 : -1, nod: q > 0.05 ? 0.3 : 0.02, step: gait('h' + w, X), h1: q > 0.05 ? null : n === 0 && p.fist ? [14, -58] : n === 1 ? [13, -56] : null, breath: br(now, n) }); }); }); J.night(time); };
  const E = estherStage(S, K), TOP = WALL.top;
  const stiffLetter = (x, y, k, open, rot = 0) => put(x, y, k, () => { if (open < 0.05) return J.letter(0, 0, 1, 0); const w = lerp(5, 17, open); box(-w, -11, w * 2, 22, '#f3e6c4', 1); for (let n = 0; n < 5; n++) limb([[-w + 4, -7 + n * 3.6], [w - 4 - (n * 5 % 7), -7 + n * 3.6]], 'rgba(110,74,54,.55)', 1); for (const e of [-1, 1]) limb([[-w, e * 11], [w, e * 11]], '#d9c393', 3); }, rot);
  /** 站在墙上抹灰的人 */
  const plaster = (who, x, now, w, n, face = 1) => { const q = Math.sin(now * 2.4 + n) * w; person(who, x, TOP, { face, k: 0.95, lean: 0.2 + 0.1 * w, h1: [26, -44 + q * 10], h2: [14, -48], breath: br(now, n) }); J.trowel(x + face * 25, TOP - 42 + q * 9.5, 0.5, face); };
  /** 从城外看：尼希米在墙头，送信的骑驴来到墙下 */
  const wallTop = ({ now, p, B }) => {
    const time = B.set === 'wall2' ? 'dusk' : B.set === 'steady' || B.set === 'shake' ? 'dawn' : 'day', v = cam(p, now); J.wall(v, now, { view: 'out', build: 1, gate: 'frame', time, rubble: 0.12 });
    lens(v, 1, () => {
      const L = p.laugh, look = p.mx > -900;
      if (L > 0.01) for (const [w, x, n] of [['mason', 20, 0], ['mason2', 62, 1], ['youth2', -30, 2]]) person(w, x, TOP, { face: -1, k: 0.95, lean: -0.1 + 0.1 * Math.sin(now * 5 + n * 2), nod: -0.12, h1: n === 1 ? [36, -72 + Math.sin(now * 3) * 2] : [10, -56], h2: [8, -52] }); else { plaster('mason', 30, now, p.work, 0); plaster('mason2', -46, now, p.work, 2, -1); plaster('youth2', 420, now, p.work, 4); }
      const sh = p.shake * Math.sin(now * 23) * 2.6, talk = B.set === 'top' && p.z < 1.5 || B.set === 'top' && p.cy < 60, f = look ? -1 : 1, hx = p.shake > 0.05 || B.set === 'steady' ? 28 : talk ? 24 : 12, hy = p.shake > 0.05 || B.set === 'steady' ? -58 : talk ? -70 + Math.sin(now * 2.2) * 3 : -46;
      S.above(120, TOP - 10, 0.8 * p.light, now); person('nehemiah', 118, TOP, { face: f, nod: look ? 0.18 : lerp(0.05, 0.26, p.shake) - 0.1 * p.light, lean: look ? 0.06 : 0.04, h1: [hx + sh * 0.4, hy + sh], breath: br(now, 5) }); J.trowel(118 + f * hx + sh * 0.4, TOP + hy + sh, -0.2 + sh * 0.03, f);
      if (look) { const x = p.mx, go = gait('mule', x) !== null, letter = B.set === 'wall5'; J.mule('courier', x, 258, now, { go, o: { nod: -0.3, h1: letter ? [22, -82] : [20, -58 + Math.sin(now * 1.6) * 3] } }); if (letter) stiffLetter(x + 20, 258 - 32 - 90, 0.95, 1, 0.12); }
    });
    if (time === 'dusk') J.night('dusk');
  };
  /** 下来几级，接信 */
  const read = ({ now, p }) => {
    const v = cam(p, now); J.wall(v, now, { view: 'out', build: 1, gate: 'frame', scaffold: 1, rubble: 0.2 });
    lens(v, 1, () => { plaster('mason', 26, now, p.work, 0); plaster('mason2', 96, now, p.work, 2, -1); const q = p.got, x = lerp(108, 96, q), y = lerp(164, 130, q); J.mule('courier', 158, 258, now, { face: -1, o: { nod: -0.16, h1: [lerp(38, 22, q), lerp(-66, -46, q)] } }); person('nehemiah', 74, 190, { nod: 0.24 * q, h1: [lerp(33, 24, q), lerp(-34, -58, q)], h2: q > 0.5 ? [18, -52] : null, lean: 0.28 * (1 - q), breath: br(now) }); stiffLetter(x + 6, y - 2, 1, p.open, 0.08); });
  };
  /** 夜里在示玛雅屋里 */
  const secret = ({ now, p, B }) => {
    const v = cam(p, now); J.room(v, now, { time: 'night', build: 1, open: 0 }); lens(v, 1, () => { const s = p.stand, x = ROOM.stool; box(284, 216, 34, 6, '#7a5238', 2); for (const u of [288, 314]) limb([[u, 220], [u, 242]], '#4a3028', 4); person('shemaiah', 302, 240, { face: p.nod > 0.4 ? 1 : -1, sit: 1, seat: 24, lean: lerp(0.32, 0.12, p.nod), nod: 0.14 + 0.32 * p.nod, h1: p.nod > 0.4 ? [20, -34] : [30, -50 + Math.sin(now * 2.6) * 3], h2: [18, -34], breath: br(now, 1) }); person('nehemiah', x, 240, { sit: 1 - s, seat: 24, lean: 0.12 * (1 - s), nod: 0.05, h1: s > 0.6 ? [30, -62] : null, breath: br(now, 2) }); if (B.set === 'secretB') { oval(246, 197, 7, 6, '#8a5a34'); limb([[242, 191], [250, 191]], '#e0a040', 2); for (const u of [256, 261]) oval(u, 200, 2.6, 1.6, '#dfe6ea'); } });
  };
  const gateSet = (o, time) => { const { now, p } = o, v = cam(p, now); J.wall(v, now, { view: 'out', build: 1, gate: 'doors', open: 1, time, rubble: 0 }); lens(v, 1, () => { if (time === 'night') { J.torch(166, 236, now, 74, 0.9); J.torch(374, 236, now, 74, 0.9); } const f = p.mx > 240 ? -1 : 1; person('nehemiah', 340, 244, { face: -1, breath: br(now), nod: 0.1 * f }); const x = time === 'night' ? 420 - p.mx : p.mx; person('palehand', x, 246, { face: time === 'night' ? -1 : 1, step: gait('ml', x), nod: 0.36, h1: [16, -52], h2: [12, -50] }); stiffLetter(x + (time === 'night' ? -16 : 16), 246 - 53, 0.72, 0, 0.5); if (time !== 'night') for (const [w, a] of [['woman2', 60], ['man2', 20]]) person(w, a, 244, { h1: [15, -54], breath: br(now, a) }); }); J.night(time, time === 'night' ? 0.16 : undefined); };

  return {
    wall: wallTop, top: wallTop, wall2: wallTop, wall4: wallTop, wall5: wallTop, shake: wallTop, steady: wallTop, read, back: read, secret, secretB: secret,
    hills: (o) => hillView(o, 'day', 1), hills2: (o) => hillView(o, 'day', 1), hills3: (o) => hillView(o, 'dusk', 1), gate: (o) => gateSet(o, 'day'), letter: (o) => gateSet(o, 'day'), gateN: (o) => gateSet(o, 'night'),
    /** 往西看：很远的平原，空路 */
    plain({ now, p }) { const v = cam(p, now); S.sky('noon', v, now, { sun: [330, 30, 14], hills: ['#b9b29c', '#a89f84'], y: 170 }); lens(v, 0.6, () => { S.flat(172, '#c4b27c'); for (let n = 0; n < 16; n++) { const x = -300 + n * 62; poly([[x, 180 + (n % 3) * 9], [x + 50, 180 + (n % 3) * 9], [x + 62, 190 + (n % 3) * 9], [x - 10, 190 + (n % 3) * 9]], n % 2 ? '#aeb06a' : '#d6bf80'); } for (const x of [236, 262, 290]) S.house(x, 190, 0.26); }); lens(v, 1, () => { poly([[-1700, 226], [120, 214], [400, 232], [2000, 220], [2000, 1200], [-1700, 1200]], '#b59f6a'); poly([[246, 214], [256, 214], [214, 236], [270, 262], [220, 330], [120, 330], [214, 264], [176, 236]], '#e0cb9a'); S.bush(330, 250, 0.9, '#8a8f5a'); S.rock(110, 262, 0.8); box(-1700, 268, 1786, 900, '#d8bf92'); for (let n = 0; n < 6; n++) { box(-60 + n * 28, 252, 18, 18, '#e2c99c'); } person('nehemiah', 60, 300, { k: 1.5, nod: 0.02, breath: br(now), h1: [16, -96] }); }); },
    /** 从前在波斯王身边端酒 */
    palace({ now, p }) { const v = cam(p, now); E.hall(v, now, { queen: 0 }); lens(v, 1, () => { const q = p.pour; person('artaxerxes', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [lerp(18, 32, q), lerp(-40, -56, q)], breath: br(now) }); person('nehemiah', 256, HALL.dais, { h1: [lerp(22, 36, q), lerp(-52, -58, q)], h2: [18, -50], nod: 0.24, breath: br(now, 1) }); E.goblet(lerp(278, 294, q), lerp(168, 162, q), 1.1); E.guard(120, 238); E.guard(56, 240); }); },
    knock({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'night', ruin: 0.2, lit: 0.12 }); J.night('night'); lens(v, 1, () => { const q = p.open; if (q > 0.02) { const w = 30 * q; poly([[302, 166], [302 + w, 166], [302 + w, 226], [302, 226]], '#ffcf82'); poly([[302, 228], [302 + w, 228], [300 + w, 262], [276, 262]], 'rgba(255,207,130,.28)'); glow(306, 200, 70, 0.5 * q); g.save(); g.beginPath(); g.rect(302, 160, w, 66); g.clip(); person('shemaiah', 318, 236, { face: -1, k: 0.7 }); g.restore(); } person('nehemiah', p.nx, 244, { step: gait('k', p.nx), h1: [24, -62], breath: br(now) }); }); },
    /** 夜里的圣殿 */
    temple({ now, p }) { const v = cam(p, now), t = J.tone('night'); J.backdrop(v, now, 'night', 'in', 200); lens(v, 1, () => { J.ground('night', 214); for (let n = 0; n < 4; n++) box(76 - n * 10, 214 + n * 9, 248 + n * 20, 10, t(n % 2 ? '#d9c094' : '#e6d2a8')); box(96, 30, 208, 186, t('#efdcb4')); box(236, 30, 68, 186, t('#d6bd8e')); box(84, 18, 232, 15, t('#d9b060')); for (const u of [112, 272]) { box(u, 48, 16, 168, t('#e8c98e')); box(u - 4, 42, 24, 9, t('#e9b860')); box(u - 4, 208, 24, 8, t('#e9b860')); } const q = p.open, w = lerp(34, 11, q); box(164, 74, 72, 142, q > 0.02 ? '#f0b86a' : '#241c30'); if (q > 0.02) { limb([[200, 200], [200, 140]], '#8a5a24', 4); for (const e of [-1, 0, 1]) S.oil(200 + e * 14, 142 + Math.abs(e) * 4, 0.8, now, 1); glow(200, 150, 120, 0.5 * q); } for (const e of [-1, 1]) { const a = 200 + e * 36, b = a - e * w; poly([[a, 74], [b, 76], [b, 217], [a, 216]], t('#a8784a')); for (const y of [104, 150, 194]) limb([[a, y], [b, y]], t('#e9b860'), 4); } person('priestj', lerp(150, 190, q), 238, { step: gait('pt', lerp(150, 190, q)), h1: [16, -62], breath: br(now) }); S.oil(lerp(150, 190, q) + 17, 238 - 64, 0.8, now, 1); }); J.night('night', 0.12); },
    sleep({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'in', time: 'night', build: 1, gate: 'frame', rubble: 0.1 }); J.night('night'); lens(v, 1, () => { S.blaze(236, 246, 30, 28, now); limb([[216, 248], [256, 244]], '#5a3626', 6); limb([[218, 243], [254, 249]], '#5a3626', 6); for (const [x, y, n, f] of [[128, 246, 0, 1], [54, 240, 1, -1], [330, 246, 2, -1], [404, 240, 3, 1], [-30, 250, 4, 1], [180, 268, 5, 1], [300, 272, 6, -1]]) put(x, y, 1, () => { const c = CL[n % 8], b = Math.sin(now * 1.1 + n) * 1; g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-26, -20 - b, 0, -19 - b); g.quadraticCurveTo(26, -17, 36, 0); g.closePath(); g.fillStyle = c; g.fill(); oval(-38, -6, 9, 8, '#a26a44'); oval(-41, -8, 8, 7, WR[n % 6]); limb([[-6, -17], [4, -2]], 'rgba(40,24,34,.2)', 3); }, 0, f); person('mason', 284, 246, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.5, h1: [22, -20] }); }); },
    lost({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'in', time: 'dawn', build: 1, gate: 'frame', rubble: 0.1 }); lens(v, 1, () => { box(180, 216, 40, 6, '#9a6a42', 2); for (const u of [184, 216]) limb([[u, 220], [u, 244]], '#754c2e', 4); J.trowel(194, 213, 0.1); for (const [w, x, y, f] of [['mason', 96, 246, 1], ['mason2', 54, 242, 1], ['youth', 136, 242, 1], ['woman2', 270, 244, -1], ['porter2', 312, 246, -1], ['youth2', 354, 242, -1]]) person(w, x, y, { face: f, nod: 0.2, h1: x === 136 ? [34, -44] : null, breath: br(now, x) }); }); },
    paid({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'night', ruin: 0.2, lit: 0.1 }); J.night('night', 0.2); lens(v, 1, () => { glow(200, 180, 120, 0.25); const q = p.pay; person('tobiah', 160, 246, { h1: [lerp(16, 38, q), lerp(-50, -60, q)], breath: br(now) }); person('shemaiah', 246, 246, { face: -1, h1: [lerp(16, 34, q), lerp(-46, -54, q)], nod: 0.24, breath: br(now, 1) }); person('sanballat', 116, 244, { nod: 0.05, breath: br(now, 2) }); const x = lerp(178, 206, q), y = 246 - lerp(50, 66, q); oval(x, y + 6, 8, 8, '#a8703f'); poly([[x - 4, y], [x - 7, y - 6], [x + 7, y - 6], [x + 4, y]], '#a8703f'); limb([[x - 5, y], [x + 5, y]], '#e0a040', 2.2); }); },
    walk({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'in', time: 'night', build: 1, gate: 'frame', rubble: 0.1 }); J.night('night'); lens(v, 1, () => { person('nehemiah', p.nx, 246, { step: gait('w', p.nx), h1: [18, -62], nod: -0.05, breath: br(now) }); J.torch(p.nx + 18, 246 - 60, now, 32); }); },
    /** 最后一块石头 */
    last({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'out', build: 1, gate: 'frame', time: 'dusk', rubble: 0 }); const t = J.tone('dusk'); { const X = (x) => 200 + (x - v.cx) * v.z, Y = (y) => 145 + (y - v.cy) * v.z; g.save(); g.beginPath(); g.rect(X(86), Y(TOP - 22), 74 * v.z, 22 * v.z); g.clip(); J.backdrop(v, now, 'dusk', 'out'); g.restore(); } lens(v, 1, () => { const f = p.fill, d = p.down, y = lerp(TOP - 40, TOP + 16, ramp(f, 0.1, 0.75)); box(104, TOP, 34, 17, f > 0.74 ? t('#c4a676') : '#4a2f3c'); box(88, TOP - 1, 14, 18, t('#e2c99c')); box(140, TOP - 1, 14, 18, t('#c4a676')); J.stone(121, f < 0.05 ? TOP - 40 : y, 1.18, t('#f0dcb2'), t('#cfb488')); const hold = 1 - ramp(f, 0.7, 0.95); for (const [w, x, F] of [['mason', 84, 1], ['mason2', 160, -1]]) person(w, x, TOP, { face: F, lean: 0.35 * hold * (0.4 + f), h1: hold > 0.05 ? [25, y - TOP - 8] : F > 0 && d < 0.1 ? [22, -34 + Math.abs(Math.sin(now * 5)) * 10] : [7 + d * 2, -40], h2: hold > 0.05 ? [20, y - TOP - 4] : null, nod: 0.18, breath: br(now, x) }); person('nehemiah', 30, TOP, { h1: [10, -44], nod: 0.12, breath: br(now, 1) }); person('youth', -14, TOP, { breath: br(now, 2), nod: 0.1 }); person('porter2', 204 + 200, TOP, { face: -1, breath: br(now, 3), nod: 0.1 }); if (f > 0.7 && d < 0.1) J.hammer(106, TOP - 34 + Math.abs(Math.sin(now * 5)) * 10, 1.4); }); J.night('dusk'); },
    /** 墙里一块石头上，一天一道刻痕 */
    tally({ now, p }) { const v = cam(p, now); S.wash(['#c4a676', '#d8bd8c', '#c9ad7e'], -100, 290); lens(v, 1, () => { for (let y = -300, r = 0; y < 600; y += 92, r++) for (let x = -1600 + (r % 2) * 90; x < 1900; x += 180) { box(x + 2, y + 2, 176, 88, RN[(r * 17 + Math.round(x / 180) + 40) % 500] > 0.5 ? '#e2c99c' : '#d6ba88', 3); } box(60, 70, 280, 150, '#ead3a6', 4); const n = Math.floor(lerp(0, 52.5, p.n)); for (let i = 0; i < n; i++) { const c = i % 13, r = Math.floor(i / 13), x = 84 + c * 19 + RN[i] * 3, y = 88 + r * 31; limb([[x + 1, y + 1], [x + RN[i + 60] * 4 - 1, y + 20]], '#fbeecb', 3); limb([[x, y], [x + RN[i + 60] * 4 - 2, y + 19]], '#7a5238', 2.6); } const i = Math.min(51, n), hx = 84 + (i % 13) * 19, hy = 108 + Math.floor(i / 13) * 31; poly([[hx, hy], [hx + 8, hy + 16], [hx + 15, hy + 11]], '#77808a'); limb([[hx + 11, hy + 14], [hx + 22, hy + 32]], '#754c2e', 7); limb([[hx + 24, hy + 30], [hx + 80, hy + 130]], '#3f7f8f', 30); limb([[hx + 24, hy + 32], [hx + 38, hy + 56]], '#a56b45', 17); oval(hx + 20, hy + 27, 12, 10, '#a56b45'); limb([[hx + 40, hy + 54], [hx + 46, hy + 64]], '#e9c27a', 20); }); },
    run({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'out', build: 1, gate: 'frame', time: 'dusk', rubble: 0 }); lens(v, 1, () => { for (const [w, x] of [['mason', -60], ['youth2', 60], ['mason2', 420], ['porter2', 640]]) person(w, x, TOP, { face: p.kx > x ? 1 : -1, k: 0.95, h1: [14, -92], h2: [4, -40], breath: br(now, x) }); const x = p.kx, y = x > 176 && x < 364 ? (x > 233 && x < 307 ? WALL.foot - 176 : WALL.foot - 210) : TOP; last.ky = lerp(last.ky ?? y, y, 0.18); person('kid', x, last.ky, { k: 0.64, step: x < 558 ? x * 0.2 : null, lean: 0.16, h1: [24, -84], h2: [-18, -76] }); }); J.night('dusk'); },
    desk({ now, p }) { const v = cam(p, now); J.room(v, now, { time: 'night', build: 0, open: 0 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) stiffLetter(206 + (n % 5) * 12, 198 - Math.floor(n / 5) * 8, 0.6, 0, 1.5 + RN[n] * 0.4); person('tobiah', ROOM.stool, 240, { sit: 1, seat: 24, h1: [28, -56], h2: [20, -50], nod: 0.16, breath: br(now) }); stiffLetter(ROOM.stool + 28, 178, 0.9, 1, 0.1); person('palehand', 326, 242, { face: -1, h1: [18, -56], nod: 0.2, breath: br(now, 1) }); stiffLetter(308, 186, 0.7, 0, 0.4); }); },
    /** 桌上说好话，桌下递信 */
    table({ now, p }) { const v = cam(p, now); J.room(v, now, { time: 'dusk', build: 1, table: 0, open: 1 }); lens(v, 1, () => { [['noble3', 186], ['nobleman', 236], ['noble2', 286]].forEach(([w, x], n) => person(w, x, 232, { face: -1, k: 0.96, sit: 1, seat: 26, h1: n === 0 ? [26, -60 + Math.sin(now * 2) * 4] : [20, -42], nod: 0.04, breath: br(now, n) })); person('nehemiah', 106, 240, { sit: 1, seat: 28, h1: [24, -42], breath: br(now, 5) }); box(88, 212, 38, 6, '#8a5a34', 2); for (const u of [92, 122]) limb([[u, 216], [u, 244]], '#754c2e', 4); box(136, 204, 186, 9, '#a8744a', 2); box(136, 211, 186, 5, '#7d5533'); for (const x of [146, 312]) limb([[x, 214], [x, 246]], '#7d5533', 7); oval(212, 202, 28, 5, '#e6d3a8'); oval(208, 195, 17, 8, '#a8603a'); for (const x of [158, 256, 294]) cup(x, 204, 0.95); S.jar(180, 205, 0.8); const q = p.hide; person('palehand', lerp(430, 334, q), 246, { face: -1, step: gait('ph', lerp(430, 334, q)), nod: 0.3, h1: [24, -34], h2: [18, -34] }); stiffLetter(lerp(406, 308, q), 214, 0.75, 0, 0.6); }); J.night('dusk'); },
    alone({ now, p }) { const v = cam(p, now); J.room(v, now, { time: 'night', build: 1, open: 0 }); lens(v, 1, () => { person('nehemiah', ROOM.stool, 240, { sit: 1, seat: 24, h1: [28, -54], h2: [20, -48], nod: 0.24, breath: br(now) }); stiffLetter(ROOM.stool + 28, 180, 0.95, 1, 0.1); }); },
    city({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'night', ruin: 0.12, lit: 0.62 }); lens(v, 1, () => { for (const [w, a, b, n] of [['palehand', 0.02, 0, 0], ['nobleman', -0.016, 0.45, 1]]) { const x = -100 + wrap(b + now * a) * 640; person(w, x, 244, { face: a > 0 ? 1 : -1, step: now * 4, nod: 0.3 }); } }); J.night('night', 0.2); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
