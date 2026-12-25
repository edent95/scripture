// 《撒母耳记下》第 1 章，「讲成故事」的写法：一座烧过的城，一个从战场来的人；他捧出一顶冠，等着领赏；大卫没有伸手，撕了衣服，唱了一首歌。
// 镜头：p 里的 cx、cy、z。那顶冠从头到尾都在：捧着、放在石头上、天亮了还在。处死的事不画，只画地上剩下的包袱；战场只画盾牌、弓和剑。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  amal: { ...FOLK.man, skin: '#a26a44', hair: '#6e584a', top: '#9a7a54', cloth: '#9a7a54', shade: '#785c3e', sash: '#54402f', beard: '#5a463c' },
  band1: { ...FOLK.brother2, top: '#6f7a4a', cloth: '#6f7a4a', shade: '#555f38', sash: '#d0b27a', gown: 0 }, band2: { ...FOLK.man, top: '#a8643c', cloth: '#a8643c', shade: '#844c2c', sash: '#e0c48a', gown: 0 }, band3: { ...FOLK.brother, gown: 0, top: '#6a7f8c', cloth: '#6a7f8c', shade: '#50626e', sash: '#c98a4a' },
  scarlet: { ...FOLK.woman, top: '#c22f38', cloth: '#c22f38', shade: '#96222c', sash: '#f4cf7d', wrap: '#e0606a', band: '#f4cf7d', edge: '#f4cf7d' }, scarlet2: { ...FOLK.woman2, top: '#d04438', cloth: '#d04438', shade: '#a3322a', sash: '#f4cf7d', wrap: '#ef8a78', band: '#f4cf7d', edge: '#f4cf7d' },
  dancer: { ...FOLK.woman, top: '#7a4f9a', cloth: '#7a4f9a', shade: '#5d3b78', sash: '#f4cf7d', wrap: null, gown: 1 }, dancer2: { ...FOLK.woman2, top: '#2f8f9a', cloth: '#2f8f9a', shade: '#226e78', sash: '#f4cf7d', wrap: null },
};
/** ax 报信的人在哪；fall 伏下多少；dv 大卫 0 坐 1 站；dx 大卫在哪；offer 捧起冠；tear 撕衣服；cry 众人哭 */
const Z = { cx: 200, cy: 150, z: 1, ax: 158, fall: 0.5, dv: 1, dx: 246, offer: 0, tear: 0, cry: 0, open: 0 };
const START = {
  zikWait: { ...Z, ax: -170, fall: 0, dv: 0, dx: 262 }, zikTell: Z, zikEve: { ...Z, tear: 1, cry: 1 }, zikNight: { ...Z, tear: 1, fall: 0.45 }, zikDawn: { ...Z, tear: 1 },
  gilboa: { cx: 200, cy: 150, z: 1, near: 0, turn: 0, ask: 0 }, fallen: { cx: 200, cy: 190, z: 1.3, pick: 0 }, court: { cx: 200, cy: 150, z: 1.1 },
  crownStone: { cx: 200, cy: 190, z: 1.3 }, crownDawn: { cx: 200, cy: 190, z: 1.6 }, bundle: { cx: 200, cy: 210, z: 1.6 }, cave: { cx: 200, cy: 150, z: 0.9, reach: 0 }, asleep: { cx: 200, cy: 160, z: 0.9, reach: 0 },
  song: { cx: 200, cy: 150, z: 0.8, play: 1, look: 0, dim: 0 }, gath: { cx: 200, cy: 150, z: 0.9 }, teach: { cx: 200, cy: 150, z: 0.9 }, dry: { cx: 200, cy: 170, z: 0.8 }, arms: { cx: 200, cy: 190, z: 1.2, broke: 0 }, armsB: { cx: 200, cy: 190, z: 1.2, broke: 0 },
  swift: { cx: 200, cy: 140, z: 0.9 }, daughters: { cx: 200, cy: 150, z: 0.9 }, chase: { cx: 200, cy: 140, z: 0.9 }, field: { cx: 200, cy: 150, z: 0.9 }, road: { cx: 200, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['洗革拉是一座烧过的城', 'zikWait', 7, { cx: 236, cy: 150, z: 0.86 }],
  ['大卫回来已经两天了', 'zikWait', 6, { cx: 250, cy: 172, z: 1.75 }],
  ['扫罗追杀了大卫好几年', 'chase', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['第三天，路上来了一个人', 'zikWait', 7, { cx: 60, cy: 168, z: 1.45, ax: 54 }],
  ['他走到大卫面前', 'zikWait', 6, { cx: 190, cy: 168, z: 1.4, ax: 158, fall: 1, dv: 1, dx: 246 }],
  ['大卫往前走了一步', 'zikTell', 6, { cx: 214, cy: 160, z: 1.75, dx: 232 }],
  ['军队从战场上逃了', 'zikTell', 6, { cx: 168, cy: 182, z: 2.3, dx: 232 }],
  ['旁边修墙的人都停了手', 'zikTell', 6, { cx: 330, cy: 160, z: 1.5, dx: 232 }],
  ['你怎么知道扫罗和他儿子', 'zikTell', 6, { cx: 226, cy: 146, z: 2.3, dx: 232 }],
  ['他碰巧到了基利波山', 'gilboa', 7, { cx: 230, cy: 150, z: 1.05, near: 0.6 }],
  ['扫罗回过头，看见了他', 'gilboa', 6, { cx: 172, cy: 164, z: 1.6, near: 0.8, turn: 1 }],
  ['王对他说', 'gilboa', 7, { cx: 216, cy: 158, z: 2.3, near: 1, turn: 1, ask: 1 }],
  ['我就站在他身边', 'fallen', 7, { cx: 200, cy: 196, z: 1.6, pick: 1 }],
  ['他解开包袱', 'zikTell', 6, { cx: 186, cy: 228, z: 2.7, dx: 232, open: 1 }],
  ['他把冠捧得高高的', 'zikTell', 6, { cx: 200, cy: 164, z: 1.9, dx: 232, open: 1, offer: 1 }],
  ['从前他在扫罗面前弹琴', 'court', 8, { cx: 196, cy: 156, z: 1.35 }],
  ['他没有伸手', 'zikTell', 5, { cx: 212, cy: 158, z: 2.4, dx: 232, open: 1, offer: 1 }],
  ['大卫抓住自己的衣服', 'zikTell', 6, { cx: 232, cy: 164, z: 2.2, dx: 232, open: 1, offer: 0, tear: 1 }],
  ['一个接一个，也撕裂了衣服', 'zikTell', 6, { cx: 320, cy: 166, z: 1.4, dx: 232, open: 1, tear: 1, cry: 0.4 }],
  ['现在，他们为扫罗哭', 'zikEve', 6, { cx: 270, cy: 166, z: 1.5 }],
  ['没有人生火做饭', 'zikEve', 7, { cx: 200, cy: 144, z: 0.75 }],
  ['那顶冠放在一块石头上', 'crownStone', 6, { cx: 200, cy: 196, z: 2.2 }],
  ['那个年轻人还没有走', 'zikNight', 6, { cx: 164, cy: 176, z: 1.7 }],
  ['大卫又问他', 'zikNight', 6, { cx: 206, cy: 160, z: 1.45 }],
  ['你怎么不怕，竟伸手害死', 'zikNight', 7, { cx: 240, cy: 148, z: 2.3 }],
  ['一次在山洞里', 'cave', 7, { cx: 210, cy: 156, z: 1.25, reach: 1 }],
  ['一次在夜里的军营', 'asleep', 7, { cx: 206, cy: 176, z: 1.4, reach: 0.4 }],
  ['他叫来一个年轻人', 'zikNight', 5, { cx: 268, cy: 158, z: 1.7 }],
  ['那个亚玛力人死了', 'bundle', 7, { cx: 200, cy: 206, z: 2 }],
  ['大卫把琴抱到膝上', 'song', 7, { cx: 200, cy: 148, z: 0.95 }],
  ['这一次，听琴的人不在了', 'song', 6, { cx: 200, cy: 172, z: 1.9 }],
  ['勇士怎么倒下了！', 'song', 6, { cx: 216, cy: 168, z: 2.7 }],
  ['不要在迦特报告', 'gath', 7, { cx: 200, cy: 154, z: 1.2 }],
  ['这首歌，他吩咐人教给', 'teach', 7, { cx: 200, cy: 156, z: 1.15 }],
  ['他对着北边唱', 'song', 6, { cx: 230, cy: 128, z: 1.2, look: 1 }],
  ['扫罗的盾牌丢在那座山上', 'dry', 8, { cx: 200, cy: 190, z: 1.4 }],
  ['约拿单的弓，扫罗的剑', 'arms', 7, { cx: 200, cy: 196, z: 1.7 }],
  ['他们比鹰快', 'swift', 8, { cx: 200, cy: 142, z: 1.15 }],
  ['以色列的女儿们哪', 'daughters', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['扫罗朝大卫扔过矛', 'song', 7, { cx: 206, cy: 160, z: 1.5 }],
  ['唱到约拿单，琴声停了', 'song', 6, { cx: 212, cy: 164, z: 2.4, play: 0 }],
  ['田野里有过一块大石头', 'field', 8, { cx: 196, cy: 162, z: 1.4 }],
  ['你对我的爱奇妙', 'song', 6, { cx: 206, cy: 154, z: 2, play: 0.4 }],
  ['火快灭了', 'armsB', 7, { cx: 200, cy: 196, z: 1.8, broke: 1 }],
  ['追他的人死了', 'road', 7, { cx: 220, cy: 150, z: 0.85 }],
]);

/** 这几章共用的小道具（撒母耳记下 1–3 各带一份，不互相 import） */
const kitOf = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, put, person, lens } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 远处的一个人：长袍、头；stick 1 拿矛 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 25 * k]], '#c9a26a', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0, robe = ROBE, lean = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), robe[i % robe.length], stick && i % 2 === 0, lean); } };
  /** 矛，底在 (x, y)，长 h */
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h + 1], [0, -h - 15], [4, -h + 1]], '#dfe3e2'); limb([[-3, -h + 3], [3, -h + 3]], '#e0b060', 2); }, rot);
  /** 短剑，柄在 (x, y)，尖朝上 */
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-3.4, -6], [-3, -44], [0, -52], [3, -44], [3.4, -6]], '#dfe5e6'); poly([[0, -6], [0, -52], [3, -44], [3.4, -6]], '#b4bec2'); limb([[-8, -5], [8, -5]], '#e0b060', 3.4); limb([[0, -4], [0, 8]], '#6b3a26', 4.4); oval(0, 10, 3.4, 3.4, '#e0b060'); }, rot);
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  /** 王冠，底边中点 (x, y)，宽约 30 */
  const crown = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -9, 14, 3.6, '#8a5f22'); poly([[-15, 0], [-15, -10], [-9, -7], [-7.5, -16], [-2.5, -9], [0, -20], [2.5, -9], [7.5, -16], [9, -7], [15, -10], [15, 0]], '#f4cf7d'); g.beginPath(); g.ellipse(0, 0, 15, 4, 0, 0, Math.PI); g.fillStyle = '#f4cf7d'; g.fill(); limb([[-14, -2.5], [0, 0.6], [14, -2.5]], '#c98f34', 2); oval(0, -6, 2.4, 2.4, '#c2413c'); for (const u of [-9, 9]) oval(u, -4.6, 1.7, 1.7, '#3f8f8a'); for (const [u, v] of [[-7.5, -16], [0, -20], [7.5, -16]]) oval(u, v, 1.8, 1.8, '#fff1c0'); }, rot);
  /** 小竖琴：底在 (x, y) */
  const lyre = (x, y, k, now, play = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, -4); g.quadraticCurveTo(-22, -26, -13, -42); g.moveTo(11, -4); g.quadraticCurveTo(22, -26, 13, -42); g.strokeStyle = '#8a4f2a'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); limb([[-18, -41], [18, -41]], '#a8683c', 4); for (let n = -2; n <= 2; n++) { const w = play * Math.sin(now * 19 + n * 2) * 0.7 * (0.5 + 0.5 * Math.sin(now * 2 + n)); g.beginPath(); g.moveTo(n * 4, -40); g.quadraticCurveTo(n * 4 + w * 2, -22, n * 3.4, -8); g.strokeStyle = '#f7eccb'; g.lineWidth = 0.9; g.stroke(); } box(-14, -10, 28, 13, '#8a4f2a', 6); limb([[-10, -3], [10, -3]], '#e0b060', 1.4); });
  /** 坐在石头上弹琴的人：脚底 (x, y) */
  const harper = (who, x, y, now, { k = 1, face = 1, nod = 0.1, play = 1, seat = 24 } = {}) => { person(who, x, y, { k, face, sit: 1, seat, nod: nod + Math.sin(now * 0.9) * 0.03, lean: 0.06, breath: br(now), h2: [31, -seat - 33], h1: [18, -seat - 25] }); lyre(x + face * 26 * k, y - (seat + 11) * k, 0.92 * k, now, play); const q = play * Math.sin(now * 2.6) * 6; limb([[x + face * 9 * k, y - (seat + 18) * k], [x + face * (21 + q * 0.6) * k, y - (seat + 29 + q * 0.3) * k]], FO(who).top, 8 * k); oval(x + face * (24 + q * 0.6) * k, y - (seat + 30 + q * 0.3) * k, 4 * k, 4 * k, FO(who).skin); };
  const FO = (w) => MORE[w] ?? FOLK[w];
  /** 衣服上撕开的口子：u 0 → 1 */
  const rip = (x, y, k, u, face = 1) => { if (u <= 0.02) return; put(x, y, k, () => { poly([[1, -83], [9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u], [-3 * u, -66], [0, -72]], '#ecd9b6'); limb([[9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u]], 'rgba(40,24,30,.5)', 1.2); }, 0, face); };
  /** 俯伏在地 / 跪着：u 0 站 → 1 伏下 */
  const bowDown = (who, x, y, u, now, { k = 1, face = 1, step = null } = {}) => person(who, x, y, { k, face, step, sit: ramp(u, 0, 0.5), seat: 15, lean: 1.02 * ramp(u, 0.35, 1), nod: 0.35 * ramp(u, 0.35, 1), breath: br(now), h1: u > 0.3 ? [lerp(14, 42, u), lerp(-40, -22, u)] : null, h2: u > 0.3 ? [lerp(8, 38, u), lerp(-38, -20, u)] : null });
  /** 站着哭、双手捂脸 */
  const weep = (who, x, y, now, { k = 1, face = 1, u = 1, o = 0 } = {}) => person(who, x, y, { k, face, lean: 0.14 * u, nod: (0.36 + Math.sin(now * 3 + o) * 0.04) * u, breath: br(now, o), h1: u > 0.3 ? [15, -86] : null, h2: u > 0.3 && o % 2 ? [13, -84] : null });
  /** 鹰，展翅朝右飞 */
  const eagle = (x, y, k, now, o = 0) => put(x, y, k, () => { const f = Math.sin(now * 2.1 + o) * 9; for (const [d, c] of [[-0.8, '#4a3228'], [1, '#6b4a36']]) { g.beginPath(); g.moveTo(9, -3); g.quadraticCurveTo(-2 - d * 6, -24 - f * d, -34 - d * 8, -31 - f * 1.6 * d); g.quadraticCurveTo(-24, -14 - f * 0.5 * d, -30, -8 - f * 0.4); g.quadraticCurveTo(-18, 0, -8, 4); g.closePath(); g.fillStyle = c; g.fill(); } poly([[-16, 0], [-34, 5], [-32, 10], [-12, 6]], '#4a3228'); oval(0, 1, 18, 6.4, '#7a5640'); oval(17, -2.4, 6.6, 5.4, '#efe6d2'); poly([[22, -4], [30, -1], [22, 1.4]], '#e0a040'); });
  return { ...S, br, ov, mini, throng, spear, sword, night, crown, lyre, harper, rip, bowDown, weep, eagle, ROBE };
};

const sets = (K) => {
  const { g } = K, S = kitOf(K, MORE), { poly, limb, box, oval, glow, put, lens, person, blaze, tree, cam, flat, sky, house, bush, rock, br, ov, mini, throng, spear, sword, night, crown, lyre, harper, rip, bowDown, weep, eagle } = S;
  const GR = '#a88a6c';
  /** 烧黑的房子：塌了一角，还冒着一点烟 */
  const burnt = (x, y, k, now, o = 0) => { put(x, y, k, () => { poly([[-38, 0], [-38, -58], [-20, -62], [-8, -44], [6, -52], [14, -30], [30, -34], [36, 0]], '#4f4146'); poly([[14, -30], [30, -34], [36, 0], [14, 0]], '#3c3138'); box(-26, -32, 17, 32, '#221a20', 2); limb([[-34, -58], [-34, -70]], '#2a2026', 4); limb([[-22, -60], [-22, -66]], '#2a2026', 4); limb([[10, -46], [40, 2]], '#2a2026', 4.4); limb([[26, -36], [50, -2]], '#352a30', 4); for (let n = 0; n < 5; n++) box(-34 + RN[n + 20] * 40, -50 + RN[n + 30] * 38, 9, 3, 'rgba(20,14,20,.35)', 1); }); for (let n = 0; n < 3; n++) { const u = ov(now * 0.09 + n / 3 + o); oval(x + Math.sin(u * 5 + n) * 7, y - (56 + u * 70) * k, 6 + u * 10, 5 + u * 7, `rgba(120,104,110,${0.24 * (1 - u) * Math.min(1, u * 6)})`); } };
  const bundleAt = (x, y, open, offer) => { poly([[x - 17, y], [x - 12, y - 8], [x + 10, y - 9], [x + 17, y]], '#b98d5a'); if (open > 0.05) { poly([[x - 17 - 9 * open, y + 2], [x - 10, y - 5], [x + 12, y - 5], [x + 18 + 9 * open, y + 3], [x + 2, y + 7]], '#d0a672'); if (offer < 0.05) crown(x - 4, y - 2, 0.8 * open); g.beginPath(); g.ellipse(x + 14, y - 1, 6 * open, 3.6 * open, 0.2, 0, Math.PI * 2); g.strokeStyle = '#f4cf7d'; g.lineWidth = 2.6; g.stroke(); } else { limb([[x - 5, y - 9], [x - 9, y - 17]], '#b98d5a', 4); limb([[x + 1, y - 9], [x + 6, y - 17]], '#b98d5a', 4); limb([[x - 4, y - 9], [x + 2, y - 9]], '#7a5230', 2.4); } };
  /** 洗革拉：烧过的城，大卫和报信的人 */
  const zik = (kind, { ground = GR, road = '#bb9d7c', sun = null, hills, veil = 0 } = {}) => ({ now, p, B }) => {
    const v = cam(p, now), set = B.set, wait = set === 'zikWait', tell = set === 'zikTell', eve = set === 'zikEve', nt = set === 'zikNight'; sky(kind, v, now, { sun, hills, y: 200 });
    lens(v, 0.7, () => { for (let n = 0; n < 9; n++) burnt(-190 + n * 100, 212, 0.6 + RN[n] * 0.2, now, n * 0.2); });
    lens(v, 1, () => {
      flat(218, ground); poly([[-1500, 236], [100, 232], [330, 262], [420, 420], [-1500, 420]], road); burnt(26, 222, 1.25, now); burnt(446, 224, 1.4, now, 0.4); burnt(-160, 224, 1.3, now, 0.7);
      // 半截城墙：右边，有人在修
      for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - (r > 1 ? r - 1 : 0); n++) box(318 + n * 24 + (r % 2) * 9, 206 - r * 13, 22, 12, r % 2 ? '#8c7868' : '#7a685c', 3);
      for (let n = 0; n < 9; n++) limb([[-140 + n * 80, 262 + (n % 3) * 12], [-124 + n * 80, 259 + (n % 3) * 12]], '#4a3a3a', 4);
      const C = p.cry, M = [['band3', 306, 236], ['band2', 340, 242], ['band1', 374, 236]];
      M.forEach(([w, x, y], n) => { const face = -1; if (wait) person(w, x + 6, y - 4, { k: 0.97, face: n === 2 ? -1 : 1, lean: B.p.dv ? 0.05 : 0.3 + Math.sin(now * 2 + n) * 0.1, nod: 0.15, h1: B.p.dv ? null : [28, -46 + Math.sin(now * 2 + n) * 6], breath: br(now, n) }); else if (C > 0.7) weep(w, x, y, now, { k: 0.97, face, u: 1, o: n }); else person(w, x, y, { k: 0.97, face, breath: br(now, n), h1: C > 0.1 ? [16, -70] : null, h2: C > 0.1 ? [-8, -68] : null, nod: C * 0.4 }); if (C > 0.1 || nt) rip(x, y, 0.97, nt ? 1 : cl(C * 2.4), face); });
      if (eve) [['woman2', 60, 1], ['woman', 92, 1], ['band2', 130, 1]].forEach(([w, x, f], n) => weep(w, x, 240 + (n % 2) * 5, now, { k: 0.96, face: f, o: n + 1 }));
      if (nt) { blaze(300, 262, 30, 34, now); person('band1', 128, 238, { k: 0.97, face: 1, breath: br(now, 2), h1: [10, -46] }); }
      // 大卫
      if (wait) rock(268, 246, 1.25, '#8c7868', '#6f5e54');
      const walk = Math.abs(p.dx - B.p.dx) > 1.5 ? now * 6 : null, tr = p.tear, dav = [p.dx, 246];
      if (eve) weep('david', dav[0], dav[1], now, { face: 1, o: 0 }); else person('david', dav[0], dav[1], { face: -1, sit: 1 - p.dv, seat: 25, step: walk, breath: br(now), nod: tell || nt ? 0.16 : 0.05, lean: 0.04, h1: tr > 0.02 && !nt ? [lerp(10, 20, tr), lerp(-60, -70, tr)] : nt && B.at.startsWith('你怎么') ? [30, -56 - Math.sin(now * 2) * 3] : nt && B.at.startsWith('他叫来') ? [-30, -78] : null, h2: tr > 0.02 && !nt ? [lerp(8, -12, tr), lerp(-60, -72, tr)] : null }); rip(dav[0], dav[1], 1, tr, eve ? 1 : -1);
      // 报信的人
      if (!eve) { const x = p.ax, go = Math.abs(p.ax - B.p.ax) > 2, h = 1.04; if (wait && p.fall > 0.02 || p.fall > 0.9) bowDown('amal', x, 250, p.fall, now, { step: go ? now * 5 : null }); else { const kn = p.fall > 0.2, o = p.offer; person('amal', x, 250, { face: 1, sit: kn ? 1 : 0, seat: 14, step: go ? now * 5 : null, lean: kn ? 0.1 : 0.2, nod: kn ? -0.12 : 0.2, breath: br(now, 3) * 1.6, h1: o > 0.02 ? [lerp(24, 31, o), lerp(-20, -72, o)] : kn ? [22, -28 + (p.open > 0.1 ? 6 : 0)] : [14, -44], h2: o > 0.02 ? [lerp(18, 25, o), lerp(-20, -71, o)] : null }); if (o > 0.02) crown(x + lerp(22, 29, o), 250 + lerp(-20, -75, o), 0.95); } if (!nt) bundleAt(wait ? x + (p.fall > 0.3 ? -34 : -13) : x + 30, wait ? (p.fall > 0.3 ? 258 : 194) : 262, tell ? p.open : 0, p.offer); else bundleAt(x + 32, 262, 0, 0); }
      if (set === 'zikEve') { rock(178, 268, 0.9, '#8c7868', '#6f5e54'); crown(178, 249, 0.72); }
      if (nt) { rock(214, 272, 0.9, '#8c7868', '#6f5e54'); crown(214, 253, 0.72); }
    });
    if (veil) night(veil);
  };
  /** 石头上的冠；远处烧过的城 */
  const crownOn = (kind, { veil = 0, c = '#8c7868', d = '#6f5e54', gr = '#6a4c50' } = {}) => ({ s, now, p }) => {
    const v = cam(p, now), dawn = kind === 'dawn'; sky(kind, v, now, { sun: dawn ? [270, 150, 16] : null, hills: dawn ? ['#a87a7a', '#8a6464'] : ['#6a4458', '#54364a'], y: 204 }); lens(v, 0.6, () => { burnt(70, 212, 0.9, now); burnt(330, 214, 1, now, 0.4); burnt(560, 214, 1, now, 0.6); });
    lens(v, 1, () => { flat(222, gr); for (let n = 0; n < 7; n++) limb([[40 + n * 60, 250 + (n % 3) * 10], [56 + n * 60, 248 + (n % 3) * 10]], 'rgba(40,26,34,.5)', 3); oval(200, 254, 60, 8, 'rgba(30,16,26,.35)'); rock(200, 252, 2.3, c, d); glow(200, 190, 46, 0.4, '255,214,140'); crown(196, 205, 1.35); for (let n = 0; n < 10; n++) { const u = ov(now * 0.05 + n / 10); oval(-60 + u * 520, 150 + (n % 5) * 18 + Math.sin(now + n) * 4, 1.6, 1.2, 'rgba(60,46,52,.6)'); } if (dawn) { person('david', 300, 246, { face: -1, breath: br(now), nod: 0.24 }); rip(300, 246, 1, 1, -1); } });
    if (veil) night(veil);
  };
  const songSet = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [330, 34, 13], hills: ['#2a3158', '#20264a'], y: 206 }); lens(v, 0.6, () => { burnt(20, 214, 0.8, now); burnt(420, 214, 0.9, now, 0.3); });
    lens(v, 1, () => { flat(224, '#2f2f48'); glow(120, 232, 170, 0.35, '255,170,90'); blaze(116, 258, 28, 30, now);
      [['band2', 34, 1], ['band1', 66, 1], ['woman2', 316, -1], ['band3', 352, -1]].forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 6, { k: 0.96, face: f, sit: 1, seat: 12, legs: 'cross', nod: 0.34, lean: 0.1, breath: br(now, n) }));
      rock(196, 250, 1.35, '#5c5668', '#484356'); harper('david', 200, 254, now, { play: p.play, nod: lerp(p.play > 0.5 ? 0.12 : 0.36, -0.22, p.look) }); rip(200 - 1, 254, 1, 0, 1); });
  };
  const SKYL = ['#b58a5a', '#a8683c'];
  return {
    zikWait: zik('day', { sun: [90, 50, 14], hills: ['#a89a86', '#8f806c'] }), zikTell: zik('day', { sun: [90, 50, 14], hills: ['#a89a86', '#8f806c'] }), zikEve: zik('dusk', { sun: [70, 160, 17], hills: ['#8a5668', '#6a4458'], ground: '#8a6256', road: '#9c7262' }), zikNight: zik('night', { hills: ['#2a3158', '#20264a'], ground: '#5c5560', road: '#6d6470', veil: 0.12 }),
    crownStone: crownOn('dusk'), crownDawn: crownOn('dawn', { gr: '#a88470' }), song: songSet,
    /** 扫罗带着兵满山找大卫 */
    chase({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 34, 15], hills: ['#c0a47c', '#a98a62'], y: 178 }); lens(v, 0.7, () => { poly([[-1500, 900], [-900, 210], [-60, 178], [120, 150], [260, 160], [420, 196], [1900, 230], [1900, 900]], '#b8925f'); const q = ramp(s, 0, 7) * 60; throng(-10 + q, 190 + q, 176, 2, 13, now, { k: 0.86, stick: 1, move: 1, robe: ['#8c3a34', '#7a4a3a', '#a86a3c'] }); mini(212 + q, 172, 1.3, '#7a2f4a', 1); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 262], [40, 246], [210, 250], [1900, 240], [1900, 900]], '#96713f'); poly([[196, 256], [206, 186], [238, 158], [292, 150], [340, 176], [364, 256]], '#8a6a4a'); poly([[292, 150], [340, 176], [364, 256], [300, 256]], '#6f5239'); person('david', 172, 256, { face: -1, sit: 0.7, seat: 26, lean: 0.12, nod: 0.12 + 0.08 * Math.sin(now * 1.3), h2: [-20, -44], breath: br(now) * 1.6 }); bush(118, 260, 1.1, '#7a7f4a'); bush(390, 262, 1.2, '#7a7f4a'); });
    },
    /** 基利波山上，扫罗靠着矛 */
    gilboa({ s, now, p }) {
      const v = cam(p, now), m = p.near; sky('dusk', v, now, { sun: [310, 140, 20], hills: ['#8a4a50', '#6a3844'], y: 186 });
      lens(v, 0.75, () => { poly([[-1500, 900], [-900, 230], [80, 208], [300, 196], [700, 176], [1900, 170], [1900, 900]], '#6f4040'); for (let n = 0; n < 6; n++) { const x = 440 - m * 150 + n * 66 - s * 4, y = 192 - n * 2; put(x, y, 1, () => S.steed(0, 0, 0.5, now * 5, '#4a2a34', '#3a2029'), 0, -1); box(x + 14, y - 22, 20, 13, '#3a2029', 2); oval(x + 24, y - 4, 8, 8, '#3a2029'); oval(x + 24, y - 4, 5, 5, '#8a4a50'); limb([[x + 24, y - 21], [x + 24, y - 40]], '#3a2029', 4); oval(x + 24, y - 43, 3, 3.4, '#3a2029'); limb([[x + 28, y - 20], [x + 26, y - 56]], '#3a2029', 1.6); } S.dust(196, now, 0.16, '240,190,150'); });
      lens(v, 1, () => { poly([[-1500, 900], [-900, 262], [60, 246], [250, 232], [420, 238], [1900, 262], [1900, 900]], '#8a5a48'); for (let n = 0; n < 14; n++) limb([[-100 + n * 44, 256 + (n % 3) * 9], [-96 + n * 44, 249 + (n % 3) * 9]], '#6f7048', 2);
        const f = p.turn > 0.5 ? -1 : 1;  person('saul', 236, 246, { k: 1.14, face: f, lean: 0.34 + Math.sin(now * 2.2) * 0.02, nod: 0.12, breath: br(now) * 2.4, h1: [39, -70], h2: p.ask > 0.05 ? [lerp(38, 28, p.ask), lerp(-58, -42, p.ask)] : [38, -58] }); spear(236 + f * 48, 248, 128, f * -0.05); oval(236 + f * 44.5, 166, 5, 5, '#9a623f');
        person('amal', 116, 252, { face: 1, breath: br(now, 1), lean: p.turn * 0.06, h1: p.turn > 0.1 ? [22, -58] : null }); oval(60, 258, 20, 5, '#5a3a34'); limb([[40, 262], [84, 254]], '#8a5a34', 3); });
    },
    /** 矛倒了；一只手拿起地上的冠 */
    fallen({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 160, 18], hills: ['#8a4a50', '#6a3844'], y: 196 }); lens(v, 1, () => { flat(222, '#7f5244'); for (let n = 0; n < 22; n++) { const x = -60 + n * 26; limb([[x, 262 + (n % 4) * 7], [x + Math.sin(now + n) * 2, 252 + (n % 4) * 7]], '#6a6a44', 2.2); }
        spear(110, 264, 150, 1.44); oval(276, 256, 30, 9, '#5f3630'); oval(276, 252, 29, 8, '#a8743c'); oval(276, 251, 8, 3, '#e0b060'); const u = ramp(s, 1.4, 3.4), up = ramp(s, 3.6, 5.6); const cx = 206, cy = 246 - up * 34; crown(cx, cy, 1.05, 0.2 * (1 - up)); person('amal', 164, 250, { face: 1, sit: 0.55 - 0.2 * up, seat: 26, lean: lerp(0.75, 0.5, up), nod: 0.3, breath: br(now), h1: [lerp(24, 38, u), lerp(-34, cy - 250 + 3, u)] }); });
    },
    /** 从前：少年在王面前弹琴 */
    court({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3040', '#7a5048', '#b98a5c']); lens(v, 0.7, () => { for (let n = -5; n < 11; n++) { box(n * 88 - 30, -60, 22, 290, '#8f6248'); box(n * 88 - 36, -10, 34, 9, '#a87a58'); } box(166, 60, 54, 74, '#f0c98a', 4); limb([[193, 60], [193, 134]], '#8f6248', 4); poly([[166, 134], [220, 134], [330, 236], [220, 236]], 'rgba(255,226,170,.22)'); });
      lens(v, 1, () => { flat(226, '#8a5e48'); poly([[40, 236], [360, 236], [430, 300], [-30, 300]], '#8f3f4a'); limb([[40, 238], [360, 238]], '#e0b060', 2.4); box(272, 190, 60, 48, '#6b3a34', 4); box(316, 118, 16, 120, '#7a4438', 4); oval(324, 114, 10, 10, '#e0b060'); box(262, 236, 78, 9, '#5a302c', 2); person('saul', 296, 238, { k: 1.12, face: -1, sit: 1, seat: 44, lean: -0.04, nod: 0.26 + Math.sin(now * 0.7) * 0.03, breath: br(now), h1: [22, -58] }); spear(262, 244, 124); rock(118, 248, 1.1, '#6b4a3a', '#5a3c30'); harper('davidboy', 122, 250, now, { k: 0.94 }); S.oil(60, 236, 1.6, now); });
    },
    /** 地上剩下的包袱 */
    bundle({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#2a3158', '#20264a'], y: 200 }); lens(v, 0.7, () => { burnt(80, 212, 0.9, now); burnt(360, 214, 1, now, 0.5); }); lens(v, 1, () => { flat(220, '#554e5c'); glow(320, 236, 120, 0.4, '255,170,90'); for (let n = 0; n < 6; n++) { oval(60 + n * 23, 262 - n * 2 + (n % 2) * 7, 5, 2.4, 'rgba(30,24,36,.55)'); } put(206, 250, 1.5, () => bundleAt(0, 0, 0, 0)); limb([[256, 262], [268, 240]], '#7a5230', 0.1); }); },
    /** 山洞里：扫罗在洞口坐着，背对着他 */
    cave({ now, p }) {
      const v = cam(p, now); S.wash(['#f3e3b8', '#e6cfa0', '#c9a878']); lens(v, 0.4, () => S.ridge(200, 30, '#c0a47c', 0.012, 2));
      lens(v, 1, () => { flat(226, '#8a6a52'); person('saul', 286, 246, { k: 1.12, face: 1, sit: 1, seat: 22, nod: 0.2, breath: br(now) }); poly([[236, 252], [256, 178], [282, 176], [296, 236], [270, 256]], '#7a2f4a'); rock(286, 252, 1, '#6f5747', '#5a463a');
        g.beginPath(); g.rect(-1600, -900, 3600, 2200); g.moveTo(214, 252); g.quadraticCurveTo(210, 90, 300, 74); g.quadraticCurveTo(392, 86, 386, 252); g.closePath(); g.fillStyle = '#3a2d34'; g.fill('evenodd'); poly([[-1500, 250], [1900, 250], [1900, 900], [-1500, 900]], '#4a3a3c'); for (let n = 0; n < 9; n++) limb([[-100 + n * 40, 60 + (n % 4) * 26], [-70 + n * 40, 70 + (n % 4) * 26]], '#46373e', 5);
        glow(214, 200, 70, 0.25); const r = p.reach; person('david', 160, 258, { face: 1, sit: 0.5, seat: 28, lean: 0.35 - 0.1 * r, nod: 0.05, breath: br(now), h1: [lerp(38, 22, ramp(now % 60, 0, 60) * 0), lerp(-52, -50, r)], h2: [16, -40] }); [['band1', 100], ['band3', 64]].forEach(([w, x], n) => person(w, x, 260, { face: 1, sit: 0.5, seat: 28, lean: 0.3, breath: br(now, n + 1), h1: n ? null : [28, -62] })); });
    },
    /** 夜里的军营：王睡着，矛插在头边 */
    asleep({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 40, 12], hills: ['#2a3158', '#20264a'], y: 200 }); lens(v, 0.7, () => { for (let n = 0; n < 9; n++) { const x = -160 + n * 92; poly([[x - 30, 214], [x, 178], [x + 30, 214]], n % 2 ? '#3a3a5c' : '#444468'); } });
      lens(v, 1, () => { flat(220, '#34395a'); const lie = (w, x, y, k, c, d) => { put(x, y, k, () => person(w, 0, 0, { breath: br(now, x) }), -Math.PI / 2); poly([[x - 74 * k, y + 13], [x - 70 * k, y - 15 + br(now)], [x - 6 * k, y - 11], [x + 6 * k, y + 13]], c); limb([[x - 72 * k, y - 11], [x - 71 * k, y + 11]], d, 3); }; lie('band2', 96, 238, 0.86, '#4d5a78', '#7f8aa8'); lie('band1', 392, 238, 0.86, '#5a4d70', '#8f82a8'); lie('soldier', 420, 268, 0.95, '#4d5a78', '#7f8aa8');
        spear(120, 266, 132, 0.05); lie('saul', 238, 262, 1.1, '#7a2f4a', '#f0b451'); S.jar(330, 284, 0.7); person('david', 292, 254, { face: -1, breath: br(now), nod: 0.36, lean: 0.12, h1: [10, -44] }); });
    },
    /** 迦特的街上：点着灯，女人拍着手跳 */
    gath({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a3a5a', '#54304c'], y: 196 }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) house(-240 + n * 98, 222, 1.2 + (n % 3) * 0.2, 1, n % 2 ? '#b98a72' : '#a87a6a', '#8a5f56'); });
      lens(v, 1, () => { flat(224, '#8a5a50'); limb([[-60, 96], [200, 116], [460, 94]], '#5a3a40', 1.6); for (let n = 0; n < 8; n++) { const x = -20 + n * 62, y = 108 + 8 * Math.sin((n / 7) * Math.PI) - 4; glow(x, y + 7, 26, 0.7); oval(x, y + 6, 4, 6, '#ffd98a'); } throng(-200, 640, 226, 2, 15, now, { k: 1.1, move: 1, step: 7 }); ['dancer', 'dancer2', 'dancer', 'dancer2'].forEach((w, n) => { const j = Math.abs(Math.sin(now * 4 + n * 1.3)), x = 92 + n * 72; person(w, x, 262 - j * 9, { face: n % 2 ? -1 : 1, lean: Math.sin(now * 2 + n) * 0.1, step: now * 4 + n, h1: [15, -100 + j * 6], h2: [-14, -98 + j * 6] }); put(x + (n % 2 ? -1 : 1) * 16, 262 - j * 9 - 106 + j * 6, 1, () => { oval(0, 0, 9, 9, '#c98a4a'); oval(0, 0, 7, 7, '#f0e0c0'); }); }); });
    },
    /** 一群人跟着学这首歌 */
    teach({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 44, 14], y: 200 }); lens(v, 0.8, () => { house(-60, 218, 1, 0); house(470, 218, 1.1, 0); }); lens(v, 1, () => { flat(222, '#a9a06a'); tree(330, 236, 1.5); person('elder', 262, 246, { face: -1, breath: br(now), h1: [28 + Math.sin(now * 1.6) * 4, -78 + Math.cos(now * 1.6) * 5] }); [['child', 40, 0.72], ['man', 72, 0.94], ['child', 108, 0.7], ['band2', 142, 0.94], ['child', 178, 0.72], ['woman', 210, 0.94]].forEach(([w, x, k], n) => person(w, x, 252 + (n % 2) * 9, { k, face: 1, sit: 1, seat: 11, legs: 'cross', nod: -0.12 + Math.sin(now * 1.6) * 0.06, breath: br(now, n) })); S.bow(300, 262, 50, 0.05); });
    },
    /** 基利波：干裂的山，丢在那里的盾牌 */
    dry({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 24, 18], hills: ['#c9a06a', '#b58850'], y: 186 }); lens(v, 1, () => { poly([[-1500, 900], [-700, 250], [40, 226], [260, 214], [420, 226], [1900, 262], [1900, 900]], '#b98a54'); for (let n = 0; n < 16; n++) { const x = -160 + n * 48, y = 246 + (n % 4) * 13; limb([[x, y], [x + 13, y + 5], [x + 24, y + 1], [x + 34, y + 7]], '#8f6438', 1.8); } for (const [x, y] of [[84, 238], [330, 236], [-60, 246], [470, 246]]) for (let q = -2; q <= 2; q++) limb([[x + q * 2, y], [x + q * 7, y - 20 + Math.abs(q) * 4]], '#9a7a44', 1.8); spear(270, 262, 130, 1.2); put(192, 236, 1, () => { oval(4, 18, 46, 9, 'rgba(70,40,20,.4)'); oval(3, 3, 44, 25, '#6b4226'); oval(0, 0, 44, 25, '#96602f'); oval(0, 0, 37, 20, '#b07a42'); limb([[-30, -6], [-12, 2], [-18, 12]], '#6b4226', 1.8); limb([[14, -14], [10, -2], [26, 8]], '#6b4226', 1.8); oval(0, 0, 9, 5.4, '#e0b060'); for (let n = 0; n < 10; n++) oval(Math.cos(n * 0.628) * 40, Math.sin(n * 0.628) * 22.4, 2, 1.6, '#e8cf9a'); }, -0.12); S.dust(236, now, 0.14); });
    },
    arms: (o) => armsSet(o), armsB: (o) => armsSet(o),
    /** 两只鹰一起飞过山顶，山石上站着狮子 */
    swift({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [250, 128, 20], hills: ['#a87a86', '#8a6070'], y: 190 }); lens(v, 0.7, () => S.ridge(224, 40, '#7a5a5c', 0.014, 3)); lens(v, 1, () => { poly([[-1500, 900], [-600, 300], [100, 262], [200, 244], [330, 238], [420, 250], [1900, 320], [1900, 900]], '#5f4648'); poly([[214, 262], [236, 238], [330, 234], [372, 262]], '#75585a');
        for (const [x, k, c, d, m] of [[258, 1, '#c98f4c', '#a8713a', '#7a4526'], [318, 1.12, '#d6a05c', '#b58046', '#8a4f2a']]) put(x, 240, k, () => { for (const u of [-20, -13, 9, 16]) limb([[u, -18], [u, -1], [u - 4, -1]], u === -20 || u === 9 ? d : c, 6); poly([[-24, -30], [14, -34], [20, -16], [-22, -14]], c); oval(-22, -24, 8, 10, c); limb([[22, -28], [34, -36], [38, -28 + Math.sin(now * 1.6 + x) * 3]], d, 2.6); oval(38, -26 + Math.sin(now * 1.6 + x) * 3, 3.4, 4, m); oval(-20, -36, 15, 16, m); oval(-24, -38, 9, 9.4, c); oval(-32, -35, 5, 4, c); oval(-36, -36, 2, 1.8, '#3a2420'); oval(-19, -46, 3, 3, c); }, 0, 1);
        const x = lerp(-10, 300, ramp(s, 0, 9)); eagle(x, 96 - ramp(s, 0, 8) * 26, 1.2, now); eagle(x - 72, 124 - ramp(s, 0, 8) * 26, 1.05, now, 0.7); });
    },
    /** 穿红衣戴金饰的女人们，低头哭 */
    daughters({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a5668', '#6a4458'], y: 198 }); lens(v, 0.8, () => { for (let n = 0; n < 7; n++) house(-160 + n * 108, 220, 1.1 + (n % 2) * 0.2, 0, '#c09a7c', '#9a775e'); }); lens(v, 1, () => { flat(222, '#8f6454'); ['scarlet', 'scarlet2', 'scarlet', 'scarlet2', 'scarlet'].forEach((w, n) => { const x = 66 + n * 62, y = 252 + (n % 2) * 8, f = n < 3 ? 1 : -1; if (n % 2 === 0) weep(w, x, y, now, { face: f, o: n }); else person(w, x, y, { face: f, nod: 0.4, lean: 0.08, breath: br(now, n), h1: [20, -58], h2: [14, -56] }); for (let q = 0; q < 3; q++) oval(x + f * (1 + q * 4.6), y - 73 + Math.sin(q * 1.6) * 3, 2.4, 2.4, '#f7d77e'); limb([[x - 9, y - 56], [x + 9, y - 56]], '#f4cf7d', 1.8); }); });
    },
    /** 田野里那块石头旁边 */
    field({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 140, 17], y: 200 }); lens(v, 1, () => { flat(222, '#a3a066'); for (let n = 0; n < 40; n++) { const x = -260 + n * 24 + RN[n] * 14, y = 238 + (n % 5) * 11; limb([[x, y], [x + Math.sin(now * 1.4 + n) * 3, y - 13]], '#7f8448', 2); } rock(322, 254, 3.1, '#9c8c7c', '#7d6e62'); [[74, 0.5], [92, 0.35], [108, 0.6]].forEach(([x, r], n) => { limb([[x, 262 - n * 3], [x - 18 * r, 226 - n * 3]], '#a87a48', 2.2); poly([[x - 18 * r - 4, 230 - n * 3], [x - 18 * r - 3, 217 - n * 3], [x - 18 * r + 4, 228 - n * 3]], '#efe6d2'); }); const w = Math.sin(now * 2.4) * 0.01; person('jonathan', 190, 254, { face: 1, lean: 0.16 + w, nod: 0.22, h1: [30, -66], h2: [28, -76], breath: br(now) }); person('david', 222, 254, { face: -1, lean: 0.2 - w, nod: 0.42, h1: [31, -64], h2: [28, -74], breath: br(now, 1) * 2 }); });
    },
    /** 天亮了，大卫一个人站在路口 */
    road({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 150, 16], hills: ['#a87a7a', '#8a6464'], y: 196 }); lens(v, 0.7, () => { burnt(-60, 212, 0.9, now); burnt(30, 212, 0.8, now, 0.5); }); lens(v, 1, () => { flat(218, '#a88470'); g.beginPath(); g.moveTo(40, 420); g.bezierCurveTo(130, 290, 190, 250, 420, 232); g.lineTo(900, 219); g.lineTo(900, 226); g.bezierCurveTo(420, 246, 280, 262, 230, 420); g.closePath(); g.fillStyle = '#c9a68a'; g.fill(); burnt(40, 226, 1.3, now, 0.2); person('david', 178, 262, { face: 1, breath: br(now), nod: -0.05 }); rip(178, 262, 1, 1, 1); bush(320, 258, 0.9, '#8a8a5a'); rock(110, 270, 0.9); });
    },
  };
  /** 弓和剑放在草地上；broke 弓弦断了 */
  function armsSet({ s, now, p, B }) {
    const v = cam(p, now), late = B.set === 'armsB'; sky(late ? 'night' : 'dusk', v, now, { sun: late ? null : [300, 150, 16], hills: late ? ['#2a3158', '#20264a'] : ['#8a4a50', '#6a3844'], y: 196 });
    lens(v, 1, () => { flat(216, late ? '#34344c' : '#7f5a48'); for (let n = 0; n < 34; n++) { const x = -120 + n * 20 + RN[n] * 9, y = 232 + (n % 5) * 10; limb([[x, y], [x + Math.sin(now * 1.2 + n) * 2.4, y - 12]], late ? '#4a5062' : '#8a7f50', 2); }
      if (late) { blaze(300, 262, 24, 10 + 4 * Math.sin(now * 2), now, 0.8); glow(300, 250, 110, 0.3, '255,150,80'); }
      if (!late) S.bow(178, 236, 150, -0.08); else { limb([[104, 246], [122, 226], [160, 222], [176, 232]], '#4a2320', 8); limb([[104, 246], [122, 226], [160, 222], [176, 232]], '#e0b060', 4.4); limb([[190, 238], [214, 226], [246, 238], [256, 252]], '#4a2320', 8); limb([[190, 238], [214, 226], [246, 238], [256, 252]], '#e0b060', 4.4); g.beginPath(); g.moveTo(104, 246); g.quadraticCurveTo(130, 262, 150, 250); g.moveTo(256, 252); g.quadraticCurveTo(230, 266, 214, 256); g.strokeStyle = '#fbf5e6'; g.lineWidth = 1.3; g.stroke(); }
      sword(late ? 128 : 134, 262, 1.9, late ? 1.62 : 1.45); const gl = ov(now * 0.25); if (!late) { oval(134 + gl * 96, 256 - gl * 11, 5, 1.8, `rgba(255,255,255,${0.9 * Math.sin(Math.PI * gl)})`); } });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
