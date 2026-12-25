// 《撒母耳记下》第 16 章，「讲成故事」的写法：逃亡路上，有人送来两头驴，有人扔来石头，大卫不还手；城里，户筛站到押沙龙面前喊万岁，那句话没有说是哪一个王。
// 布景：城门、宝座厅、王宫门口在 david-stage.js；山后面的路、巴户琳、山坡上的石头、夜里歇脚的地方在这里。16 章末宫顶上的事只写一句，画面只画关上的宫门。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

/** 押沙龙的长发（和 14 章同一个画法，不戴王冠），和户筛撕开的衣服：包一层 person */
const dressed = (S) => {
  const { poly, limb, put } = S, plain = S.person;
  const person = (who, x, y, o = {}) => {
    plain(who, x, y, o); if (who !== 'absalom' && who !== 'hushaitorn') return;
    const { sit = 0, seat = 14, lean = 0, nod = 0, step = null } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod, a = sh[0] + Math.sin(n) * 15, b = sh[1] - Math.cos(n) * 15;
    put(x, y, o.k ?? 1, () => {
      if (who !== 'absalom') { const [p, q] = sh; poly([[p + 9, q + 3], [p + 1, q + 1], [p + 3, q + 16], [p + 6, q + 30]], '#a8714a'); limb([[p + 9, q + 3], [p + 6, q + 30], [p + 1, q + 1]], '#3f5239', 1.3); return; }
      const w = Math.sin(step ?? 0) * 2, e = sh[1] + 42; poly([[a - 12, b - 5], [a - 5, b - 4], [a - 5, b + 9], [sh[0] - 5, sh[1] + 8], [sh[0] - 7 + w, e], [sh[0] - 12 + w, e + 4], [sh[0] - 18 + w, e - 2], [sh[0] - 17, sh[1] + 8]], '#3a1f18'); for (const u of [0, 1]) limb([[a - 9 + u * 3, b], [sh[0] - 14 + u * 5, sh[1] + 10], [sh[0] - 14 + u * 4 + w, e - 4]], '#5c3426', 1.5);
    }, 0, o.face ?? 1);
  };
  return { ...S, person };
};
const DK = { ...FOLK.davidking, crown: 0 };
const MORE = {
  ...DAVID_FOLK, absalom: { ...FOLK.absalom, crown: 0 }, davidflee: DK, davidveil: { ...DK, wrap: '#33496b', band: '#33496b' }, kid2: { ...FOLK.child, cloth: '#7f9fb8', top: '#7f9fb8', shade: '#5f7f98' },
  soldier2: { ...DAVID_FOLK.guard, cloth: '#7a6a4a', top: '#7a6a4a', shade: '#5d5037', sash: '#8c3a34', beard: '#3a2a22' }, hushaitorn: { ...DAVID_FOLK.hushai, wrap: undefined },
};
const br = (now, o = 0) => Math.sin(now * 1.6 + o * 1.3) * 0.7;
const moving = (a, b) => Math.abs(a - b) > 1.2;
const mod = (x, n) => ((x % n) + n) % n;
const props = (S) => {
  const { poly, limb, box, oval, glow, put, person } = S;
  /** 远处的一个人：袍子、头、头巾。n 换颜色 */
  const tiny = (x, y, k, n, step = null) => { const c = ['#a86a7a', '#c9b48a', '#5a8a94', '#8a9a8f', '#a08358', '#7a4a6a', '#6f8a5a', '#c98a4a'][mod(n, 8)], w = step === null ? 0 : Math.sin(step + n) * 3, b = step === null ? 0 : Math.abs(Math.cos(step + n)) * 1.2; put(x, y - b * k, k, () => { limb([[-2, -8], [-2 - w, 0]], '#7a5238', 2.4); limb([[2, -8], [2 + w, 0]], '#7a5238', 2.4); poly([[-4, -30], [4, -30], [7, -5], [-7, -5]], c); oval(0, -35, 4.6, 5, '#9a6844'); if (n % 3) { oval(-1, -37, 5.2, 4.4, n % 2 ? '#e3d6b6' : '#d3b9a0'); poly([[-6, -37], [-2, -33], [-3, -24], [-7, -25]], n % 2 ? '#e3d6b6' : '#d3b9a0'); } else oval(-1, -38, 4.8, 3.6, '#2a1c1a'); }); };
  const horse = (x, y, k, now, go = 1, c = '#8a5236', d = '#6d3f2a') => put(x, y - (go ? Math.abs(Math.sin(now * 8)) * 2.4 * k : 0), k, () => {
    const t = Math.sin(now * (go ? 7 : 0.9)) * 1.6; [[-25, d, 0], [19, d, 2.2], [-19, c, 3.1], [25, c, 5]].forEach(([u, q, ph]) => { const w = go ? Math.sin(now * 8 + ph) : 0, l = go ? Math.max(0, Math.cos(now * 8 + ph)) * 8 : 0; limb([[u, -34], [u + 2 + w * 9, -17 - l * 0.4], [u + w * 17, -2 - l]], q, 6.2); limb([[u + w * 17, -1 - l], [u + 3 + w * 17, -1 - l]], '#33241f', 4.6); });
    limb([[-31, -44], [-43, go ? -44 : -32], [-50, go ? -36 + t * 2 : -14]], '#33241f', 5.4); oval(0, -42, 34, 14, c); poly([[14, -52], [32, -78 + t], [44, -74 + t], [34, -36]], c); limb([[37, -76 + t], [54, -63 + t]], c, 11.5); poly([[33, -82 + t], [36, -92 + t], [41, -81 + t]], c); poly([[10, -53], [28, -83 + t], [35, -84 + t], [25, -58]], '#33241f'); limb([[46, -73 + t], [42, -61 + t]], '#f0b451', 2.2); limb([[8, -56], [13, -40], [8, -29]], '#a83f4c', 3.6);
  });
  /** 双马战车，朝右。(x, y) 是轮子着地处；车上的人在 rider 里画（原点是车板） */
  const chariot = (x, y, k, now, go, rider) => put(x, y, k, () => {
    horse(108, -4, 0.98, now + 0.3, go, '#6f4632', '#573525'); limb([[14, -20], [70, -36], [104, -44]], '#6b4530', 4); horse(96, 2, 1, now, go);
    put(-4, -19, 1, rider); poly([[-30, -20], [-26, -44], [18, -58], [24, -20]], '#a83f4c'); limb([[-26, -44], [18, -58], [24, -20]], '#f0b451', 3.4); poly([[-14, -26], [-4, -38], [8, -28], [-3, -23]], '#f0b451'); box(-34, -21, 62, 5, '#6b4530', 2);
    const r = 17, a = go ? now * 9 : 0.4; oval(-4, -r, r, r, '#4a3024'); oval(-4, -r, r - 4, r - 4, '#d9bd8c'); for (let n = 0; n < 3; n++) { const q = a + n * Math.PI / 3; limb([[-4 - Math.cos(q) * 14, -r - Math.sin(q) * 14], [-4 + Math.cos(q) * 14, -r + Math.sin(q) * 14]], '#4a3024', 2.6); } oval(-4, -r, 3.4, 3.4, '#f0b451');
    limb([[8, -76], [60, -58], [130, -66]], '#5a3a2a', 1.2);
  });
  /** 远处山上的耶路撒冷：城墙、一层层的房子、最高处的王宫。(x, y) 是墙脚正中 */
  const cityFar = (x, y, k, { w = '#cdb58d', d = '#a98f6a', win = '#6a4f3a', lit = 0 } = {}) => put(x, y, k, () => {
    poly([[-190, 30], [-130, -4], [140, -4], [210, 34]], d);
    for (const [u, h, b] of [[-104, 44, 34], [-70, 56, 34], [-34, 66, 36], [76, 54, 36], [108, 42, 30]]) { box(u - b / 2, -h, b, h, w); box(u + b / 2 - 9, -h, 9, h, d); box(u - b / 2 - 1, -h - 4, b + 2, 5, '#e2cfa8'); box(u - 5, -h + 11, 6, 8, lit && u % 4 ? '#ffcf82' : win); }
    box(-8, -96, 62, 96, w); box(40, -96, 14, 96, d); box(-12, -101, 70, 6, '#8f5634'); for (let n = 0; n < 3; n++) box(-2 + n * 15, -86, 7, 11, lit ? '#ffcf82' : win); if (lit) glow(20, -78, 60, 0.4);
    box(-134, -26, 272, 32, w); for (let n = 0; n < 17; n++) box(-134 + n * 16.2, -32, 9, 8, w); for (const u of [-134, -52, 52, 126]) { box(u - 9, -40, 20, 46, w); box(u + 3, -40, 8, 46, d); box(u - 11, -43, 24, 5, '#e2cfa8'); } box(-9, -17, 18, 23, '#5a3d2c', 5);
  });
  /** 橄榄树：粗而扭的树干，灰绿的叶子 */
  const olive = (x, y, k, now = 0, c = '#7f9670', d = '#647b5a') => put(x, y, k, () => { const w = Math.sin(now * 0.9 + x) * 1.4; poly([[-11, 0], [-6, -18], [-12, -36], [-4, -38], [1, -26], [8, -42], [14, -38], [7, -18], [13, 0]], '#6d5648'); for (const [u, v, r, q] of [[-22, -52, 19, d], [23, -54, 19, d], [0, -66, 23, c], [-14, -46, 15, c], [15, -47, 15, c]]) oval(u + w, v, r * 1.15, r * 0.86, q); });
  const loaf = (x, y, k = 1) => { oval(x, y, 7 * k, 3.6 * k, '#c98a48'); oval(x - 1 * k, y - 1.2 * k, 4.6 * k, 1.7 * k, '#e3b272'); };
  return { tiny, horse, chariot, cityFar, olive, loaf };
};
const PLAIN = { cx: 200, cy: 150, z: 1 };
const MEET = { ...PLAIN, zx: 262, dx: 128, ask: 0, tell: 0, bow: 0, give: 0, kids: 0 };
const VILL = { ...PLAIN, sx: 306, throw: 0, draw: 0, hold: 0, low: 0, shout: 0 };
const REST = { ...PLAIN, sit: 0, look: 0 };
const COURT = { ...PLAIN, hx: 128, hail: 0, ask: 0, vow: 0, low: 0, turn: 0, talk: 0, lamp: 0 };
const START = {
  over: PLAIN, meet: { ...MEET, zx: 470 }, meetB: MEET, supper: PLAIN, meetC: { ...MEET, tell: 0 }, vacant: PLAIN, meetD: MEET,
  vill: { ...VILL, sx: 470 }, villB: VILL, spare: { ...PLAIN, back: 0 }, fallen: PLAIN, villC: { ...VILL, throw: 1 },
  villD: { ...VILL, sx: 322 }, march: PLAIN, marchB: PLAIN, rest: REST, restB: { ...REST, sit: 1 },
  entry: PLAIN, court: { ...COURT, hx: -60 }, sent: PLAIN, courtB: COURT, courtC: { ...COURT, turn: 1 }, shut: { ...PLAIN, open: 1 }, before: PLAIN, now2: PLAIN, courtD: { ...COURT, turn: 1, lamp: 1 },
};
export const BEATS = chain(START, [
  ['大卫刚过了山顶', 'over', 7, { cx: 214, cy: 150, z: 1.15 }],
  ['有个人牵着两头驴', 'meet', 7, { cx: 232, cy: 158, z: 1.2, zx: 262 }],
  ['大卫认得他，是洗巴', 'supper', 7, { cx: 214, cy: 166, z: 1.35 }],
  ['你有这些是做什么的', 'meetB', 6, { cx: 190, cy: 160, z: 1.7, ask: 1 }],
  ['驴给王的家人骑', 'meetB', 7, { cx: 322, cy: 176, z: 1.9, ask: 0, tell: 1 }],
  ['孩子们看着那些饼', 'meetB', 6, { cx: 286, cy: 196, z: 2, tell: 0, kids: 1 }],
  ['大卫往洗巴身后看了看', 'meetC', 7, { cx: 300, cy: 140, z: 0.85, ask: 0.6, kids: 1 }],
  ['他留在耶路撒冷', 'meetC', 7, { cx: 244, cy: 156, z: 2.1, ask: 0, tell: 1 }],
  ['大卫想起自己那张桌子', 'vacant', 7, { cx: 246, cy: 186, z: 2 }],
  ['凡是米非波设的，都归你了', 'meetD', 6, { cx: 172, cy: 158, z: 1.9, give: 1, kids: 1 }],
  ['洗巴拜了下去', 'meetD', 8, { cx: 220, cy: 166, z: 1.5, give: 0, bow: 1 }],
  ['路过一个叫巴户琳的村子', 'vill', 7, { cx: 226, cy: 146, z: 0.95 }],
  ['接着一块石头落在他脚前', 'vill', 6, { cx: 158, cy: 220, z: 2.1 }],
  ['扔石头的人叫示每', 'vill', 7, { cx: 290, cy: 152, z: 1.5, sx: 306, shout: 1 }],
  ['你这流人血的人，你这无赖', 'villB', 6, { cx: 300, cy: 146, z: 2.3, shout: 1 }],
  ['王的左边是勇士', 'villB', 7, { cx: 176, cy: 150, z: 1.05, shout: 0.4 }],
  ['扫罗家所有的血都报应到你身上', 'villB', 6, { cx: 252, cy: 152, z: 1.5, shout: 1, throw: 1 }],
  ['大卫有两次可以杀了他', 'spare', 8, { cx: 206, cy: 168, z: 1.4, back: 1 }],
  ['大卫想起的是另一个名字', 'fallen', 8, { cx: 206, cy: 176, z: 1.6 }],
  ['耶和华把王国交在你儿子', 'villC', 7, { cx: 214, cy: 150, z: 1.25, low: 1, shout: 1 }],
  ['亚比筛的手已经放在剑上', 'villD', 6, { cx: 106, cy: 186, z: 2.6, draw: 0.35 }],
  ['这条死狗怎么能', 'villD', 6, { cx: 128, cy: 156, z: 1.9, draw: 1, hold: 0 }],
  ['只要王点一点头', 'villD', 6, { cx: 170, cy: 140, z: 0.88 }],
  ['我跟你们有什么相干', 'villD', 6, { cx: 134, cy: 158, z: 2, hold: 1 }],
  ['由他咒骂吧，因为是耶和华', 'villD', 7, { cx: 214, cy: 150, z: 1.2, shout: 1 }],
  ['我亲生的儿子尚且要我的命', 'villD', 7, { cx: 152, cy: 146, z: 2.6, hold: 0.4, low: 0.7 }],
  ['剑推回鞘里去了', 'villD', 5, { cx: 104, cy: 188, z: 2.7, draw: 0, hold: 0 }],
  ['也许耶和华会看我的眼睛', 'villD', 8, { cx: 158, cy: 142, z: 1.7, low: 0 }],
  ['他们沿着路往前走', 'march', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['大卫走在灰土里', 'marchB', 7, { cx: 160, cy: 184, z: 1.9 }],
  ['到了歇脚的地方', 'rest', 8, { cx: 196, cy: 172, z: 1.3, sit: 1 }],
  ['天快黑了，骂声也停了', 'restB', 8, { cx: 164, cy: 150, z: 1.1, look: 1 }],
  ['押沙龙进耶路撒冷的时候', 'entry', 8, { cx: 206, cy: 154, z: 1.1 }],
  ['一个人从人群中走了出来', 'court', 7, { cx: 190, cy: 154, z: 1.15, hx: 128 }],
  ['是大卫叫他回来的', 'sent', 7, { cx: 190, cy: 160, z: 1.6 }],
  ['愿王万岁！愿王万岁', 'courtB', 6, { cx: 150, cy: 142, z: 1.6, hail: 1 }],
  ['他没有说是哪一个王', 'courtB', 6, { cx: 128, cy: 144, z: 2.7, hail: 0 }],
  ['押沙龙上下打量他', 'courtB', 7, { cx: 306, cy: 150, z: 2, ask: 1 }],
  ['亚希多弗也在看着他', 'courtB', 6, { cx: 252, cy: 152, z: 2.3, ask: 0 }],
  ['选中了谁，我就归他', 'courtB', 7, { cx: 146, cy: 158, z: 1.9, vow: 1 }],
  ['我怎样在你父亲面前服事', 'courtB', 7, { cx: 214, cy: 150, z: 1.1, vow: 0.6 }],
  ['说完，他低下头等着', 'courtB', 7, { cx: 130, cy: 160, z: 2.4, vow: 0, low: 1 }],
  ['押沙龙不问了', 'courtB', 6, { cx: 280, cy: 154, z: 1.7, turn: 1 }],
  ['我们该怎么做', 'courtC', 6, { cx: 288, cy: 150, z: 2.1, ask: 1 }],
  ['亚希多弗早就想好了', 'courtC', 7, { cx: 262, cy: 152, z: 2.4, ask: 0, talk: 1 }],
  ['押沙龙照着做了', 'shut', 8, { cx: 210, cy: 156, z: 1.55, open: 0 }],
  ['就像一个人去求问上帝的话一样', 'before', 7, { cx: 280, cy: 154, z: 1.6 }],
  ['现在押沙龙也这样听他', 'now2', 6, { cx: 280, cy: 154, z: 1.9 }],
  ['户筛站在人群里', 'courtD', 7, { cx: 120, cy: 156, z: 1.8 }],
  ['灯都点起来了', 'courtD', 9, { cx: 190, cy: 144, z: 0.98, talk: 1 }],
]);

const sets = (K) => {
  const S = dressed(bibleStage(K, MORE)), D = davidStage(S), { person, sky, flat, lens, cam, poly, limb, box, oval, glow, fade, put, house, bush, rock, soldier, donkey } = S, { tiny, chariot, cityFar, olive, loaf } = props(S);
  const DRY = ['#b98d78', '#94695f'];
  const sword = (x, y, rot, len = 44) => put(x, y, 1, () => { poly([[0, -2.4], [len, -1.6], [len + 7, 0], [len, 1.6], [0, 2.4]], '#dfe5e6'); limb([[2, 0], [len, 0]], '#b4bfc4', 1); limb([[0, -6], [0, 6]], '#c9a04a', 3); limb([[-9, 0], [0, 0]], '#5a3a2a', 4); }, rot);
  const stoneAt = (x, y, r = 4.6) => { oval(x, y, r * 1.2, r, '#8f8074'); oval(x - r * 0.3, y - r * 0.4, r * 0.7, r * 0.45, '#b5a698'); };
  /** 驮着东西的驴，朝左；goods 1 有饼、葡萄干、果子、酒 */
  const laden = (x, y, now, go, m) => { donkey(x, y, 1.18, now, { face: -1, go }); const b = go ? Math.abs(Math.sin(now * 5)) * 1 : 0; put(x, y - 46 - b, 1.18, () => { poly([[-16, -4], [16, -4], [21, 14], [-21, 14]], '#a83f4c'); limb([[-21, 14], [21, 14]], '#f0b451', 2); if (m) { box(-20, -14, 40, 13, '#a8763f', 3); for (let n = 0; n < 5; n++) limb([[-16 + n * 8, -13], [-16 + n * 8, -2]], '#7d5530', 1.4); for (const [u, v] of [[-13, -16], [-3, -17], [8, -16], [-8, -21], [3, -22], [-2, -26]]) loaf(u, v, 1.05); } else { box(-21, -12, 18, 14, '#8f6a3f', 3); for (const [u, v] of [[-17, -14], [-11, -15], [-6, -14], [-14, -18], [-9, -19]]) oval(u, v, 3.2, 3, '#7a3f6a'); for (const [u, v] of [[-17, -10], [-8, -11]]) oval(u, v, 2.8, 2.8, '#d98a3c'); oval(9, -4, 11, 13, '#6d4530'); limb([[9, -16], [12, -23]], '#6d4530', 5); limb([[8, -18], [14, -18]], '#e0b878', 2); } }); };
  /** 山那一边：路往下通到旷野 */
  const eastRoad = (v, now) => { sky('dusk', v, now, { sun: [70, 96, 19], hills: ['#a8706a', '#8a5a5f'], y: 206 }); lens(v, 0.6, () => { poly([[-700, 160], [-140, 176], [80, 214], [80, 420], [-700, 420]], '#7d6a55'); for (const [x, y, k] of [[-120, 184, 0.9], [-60, 196, 0.8], [10, 208, 0.7]]) olive(x, y, k, now, '#75806a', '#5c6858'); }); lens(v, 1, () => { flat(214, '#a8805f'); poly([[-1500, 226], [120, 236], [1900, 228], [1900, 264], [140, 274], [-1500, 266]], '#d0aa84'); for (let n = 0; n < 44; n++) box(-500 + RN[n] * 1300, 238 + RN[n + 40] * 52, 9, 2, 'rgba(110,70,60,.3)', 1); rock(420, 236, 0.9, '#a8846c', '#8a6857'); bush(-70, 234, 0.8, '#7d7a55'); rock(-160, 240, 0.7, '#a8846c', '#8a6857'); }); };
  const meet = ({ s, now, p, B }) => {
    const v = cam(p, now); eastRoad(v, now);
    lens(v, 1, () => {
      const w = moving(p.zx, B.p.zx), Z = p.zx, late = B.set === 'meetC' || B.set === 'meetD', k = p.kids;
      [['ittai', 46, 0], ['abishai', 14, 1], ['woman2', -22, 2], ['michal', -54, 3]].forEach(([q, x, n]) => person(q, x, 244, { k: 0.96, face: 1, breath: br(now, n) }));
      if (late) { donkey(Z + 74, 246, 1.18, now, { face: -1 }); donkey(Z + 138, 240, 1.18, now, { face: -1 }); for (let n = 0; n < 7; n++) loaf(Z + 48 + (n % 4) * 12, 254 - Math.floor(n / 4) * 6, 1); box(Z + 98, 236, 30, 18, '#8f6a3f', 3); for (let n = 0; n < 6; n++) oval(Z + 102 + n * 4.6, 235 - (n % 2) * 3, 3.2, 3, n % 3 ? '#7a3f6a' : '#d98a3c'); } else { laden(Z + 138, 240, now + 0.4, w ? 1 : 0, 0); laden(Z + 74, 246, now, w ? 1 : 0, 1); limb([[Z + 14, 200], [Z + 34, 206], [Z + 36, 192]], '#e0c890', 1.6); }
      const b = p.bow, dn = b > 0.2; person('ziba', Z, 250, { face: -1, step: w ? now * 5 : null, breath: br(now, 2), sit: dn ? 1 : 0, seat: lerp(26, 11, b), lean: b * 1.25, nod: 0.06 + b * 0.25, h1: dn ? [lerp(24, 48, b), lerp(-30, -4, b)] : p.tell > 0.02 ? [lerp(8, 31, p.tell), lerp(-42, -62 - Math.sin(now * 2.2) * 3, p.tell)] : null, h2: dn ? [lerp(20, 44, b), lerp(-28, -4, b)] : [-15, -50] });
      person('davidveil', p.dx, 252, { face: 1, breath: br(now), nod: 0.06, h1: p.give > 0.02 ? [lerp(8, 36, p.give), lerp(-42, -64, p.give)] : p.ask > 0.02 ? [lerp(8, 34, p.ask), lerp(-42, -58, p.ask)] : null });
      if (k > 0.02) { if (late) [['child', 306, 1], ['kid2', 336, -1], ['child', 366, -1]].forEach(([q, x, f], n) => { person(q, x, 262, { k: 0.58, face: f, breath: br(now, n), h1: [16, -72] }); loaf(x + f * 11, 219, 0.9); }); else [['child', 196, 0], ['kid2', 170, 1], ['child', 144, 2]].forEach(([q, x, n]) => person(q, lerp(x - 210, x + 28, k), 262, { k: 0.58 + n * 0.03, face: 1, step: k < 0.97 ? now * 7 + n : null, breath: br(now, n), nod: -0.16, h1: n ? null : [20, -66] })); }
    });
  };
  /** 巴户琳：路在下面，村子在右边的坡上 */
  const village = (v, now) => { sky('dusk', v, now, { sun: [60, 100, 19], hills: ['#a8706a', '#8a5a5f'], y: 198 }); lens(v, 1, () => { flat(216, '#a8805f'); poly([[210, 236], [262, 212], [330, 196], [430, 176], [1900, 40], [1900, 1100], [210, 1100]], '#9a7558'); for (const [x, y, k] of [[356, 192, 1.05], [440, 176, 1.25], [540, 160, 1.1]]) house(x, y, k, 0, '#c9a081', '#a37a64'); olive(492, 190, 0.9, now, '#75806a', '#5c6858'); poly([[-1500, 232], [1900, 236], [1900, 268], [-1500, 270]], '#d0aa84'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1300, 240 + RN[n + 40] * 44, 9, 2, 'rgba(110,70,60,.3)', 1); for (const [x, y] of [[238, 238], [262, 232], [286, 236], [344, 222], [372, 226], [226, 262]]) stoneAt(x, y, 4 + (x % 3)); }); };
  /** 石头的一条弧线：u 0 在手里 → 1 落地 */
  const flying = (x0, y0, x1, y1, u, h = 46) => { const x = lerp(x0, x1, u), y = lerp(y0, y1, u * u) - Math.sin(Math.PI * u) * h; for (let n = 1; n < 4; n++) { const q = Math.max(0, u - n * 0.05); oval(lerp(x0, x1, q), lerp(y0, y1, q * q) - Math.sin(Math.PI * q) * h, 2.6 - n * 0.5, 2.6 - n * 0.5, 'rgba(255,240,214,.4)'); } stoneAt(x, y); };
  const vill = ({ s, now, p, B }) => {
    const v = cam(p, now); village(v, now);
    lens(v, 1, () => {
      const d = B.set === 'villD', X = 156;
      [['guard', 18, 0], ['soldier2', -16, 1], ['ittai', -50, 2], ['guard', 214, 3]].forEach(([q, x, n]) => person(q, x, 242 - (n % 2) * 4, { k: 0.97, face: 1, breath: br(now, n), nod: d && B.at.startsWith('只要王') && n < 3 ? 0 : 0.04, h1: n % 2 ? [14, -52] : null })); for (const x of [30, -38, 226]) { limb([[x, 242], [x, 124]], '#7a5a40', 3); poly([[x - 4, 126], [x, 108], [x + 4, 126]], '#cfd6da'); }
      const w = moving(p.sx, B.p.sx), sx = p.sx, sy = lerp(240, 214, cl((sx - 240) / 80)), arrive = B.at.startsWith('接着一块'), th = p.throw > 0.3 || B.at.startsWith('你这流人血');
      const cyc = mod(s, 2.6), wind = th ? (cyc < 0.7 ? ramp(cyc, 0, 0.6) : 1 - ramp(cyc, 0.75, 0.95)) : 0, u = th ? (cyc - 0.85) / 0.9 : -1;
      person('shimei', sx, sy, { face: -1, step: w ? now * 7 : null, breath: br(now, 1), lean: w ? 0.14 : 0.1 - wind * 0.3 + (th && cyc > 0.8 && cyc < 1.4 ? 0.2 : 0), nod: Math.sin(now * 7) * 0.05 * p.shout, h1: th ? (wind > 0.02 ? [lerp(30, -20, wind), lerp(-72, -104, wind)] : [33, -74]) : [30, -70 - Math.sin(now * 6) * 5 * p.shout], h2: [18, -56] }); if (th && wind > 0.3) stoneAt(sx - lerp(30, -20, wind), sy - lerp(72, 104, wind) - 3, 4);
      const low = p.low, hold = p.hold, A = 92;
      // 亚比筛和剑
      person('abishai', A, 248, { face: 1, breath: br(now, 2) + p.draw * Math.sin(now * 5) * 0.4, lean: 0.04 + p.draw * 0.12, h1: [lerp(2, 20, p.draw), lerp(-50, -66, p.draw)], h2: [-4, -46] });
      { const dr = p.draw, hx = A + lerp(2, 20, dr), hy = 248 + lerp(-50, -66, dr); limb([[A - 6, 200], [A - 27, 232]], '#5a3a2a', 7); limb([[A - 25, 229], [A - 28, 234]], '#c9a04a', 7); if (dr < 0.6) { const e = dr / 0.6; if (e > 0.05) limb([[hx - 2, hy + 3], [A - 6, 200]], '#dfe5e6', 4); limb([[hx - 4, hy + 5], [hx + 5, hy - 7]], '#5a3a2a', 4); limb([[hx - 8, hy - 1], [hx + 2, hy + 6]], '#c9a04a', 3); } else sword(hx, hy, lerp(-1.75, -1.3, (dr - 0.6) / 0.4)); }
      const facing = d && (hold > 0.3 || B.at.startsWith('我亲生')) ? -1 : 1; person('davidveil', X, 254, { face: facing, breath: br(now), nod: 0.06 + low * 0.34, h1: hold > 0.02 ? [lerp(8, 33, hold), lerp(-42, -66, hold)] : null });
      if (th && u > 0 && u < 1) flying(sx - 30, sy - 74, B.at.startsWith('你这流人血') ? 236 : 178, 258, u); if (th && u >= 1) stoneAt(B.at.startsWith('你这流人血') ? 236 : 178, 258);
      // 第一块石头，落在他脚前滚几滚
      if (arrive) { const q = cl((s - 0.5) / 0.9), r = ramp(s, 1.4, 3.4); if (s > 0.5) { if (q < 1) flying(330, 150, 214, 258, q, 40); else { stoneAt(lerp(214, 178, r), 258 - Math.abs(Math.sin(r * 9)) * 7 * (1 - r), 5); for (let n = 0; n < 4; n++) { const z = cl((s - 1.4) * 0.8 - n * 0.1); if (z > 0 && z < 1) oval(214 - n * 9 - z * 10, 256 - z * 9, 4 + z * 6, 2 + z * 3, `rgba(240,214,180,${0.5 * (1 - z)})`); } } } } else if (B.set !== 'vill' || p.sx < 400) stoneAt(178, 258, 5);
      if (B.set === 'villD') for (const [x, y] of [[196, 262], [128, 262], [222, 256]]) stoneAt(x, y, 4);
    });
  };
  /** 一路走，山坡上的人一路跟着 */
  const march = ({ now, p, B }) => {
    const v = cam(p, now), roll = now * 26, close = B.set === 'marchB'; sky('dusk', v, now, { sun: [60, 108, 19], hills: ['#a8706a', '#8a5a5f'], y: 180 });
    const hillY = (x) => 176 - Math.sin((x + roll) * 0.012) * 7;
    lens(v, 1, () => {
      const pts = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 25) pts.push([x, hillY(x)]); pts.push([1900, 1100]); poly(pts, '#9a7558'); for (let n = 0; n < 16; n++) { const x = mod(n * 97 - roll, 1552) - 560, y = hillY(x) + 14 + RN[n] * 26; (n % 3 ? rock : bush)(x, y, 0.5 + RN[n + 9] * 0.4, n % 3 ? '#a8846c' : '#7d7a55', '#8a6857'); }
      const hx = 300, hy = hillY(hx) + 6, c = mod(now, 2.8), wind = c < 0.7 ? ramp(c, 0, 0.6) : 1 - ramp(c, 0.75, 0.95), u = (c - 0.85) / 1;
      person('shimei', hx, hy, { k: 0.86, face: -1, step: -now * 4.4, lean: 0.1 - wind * 0.3, nod: Math.sin(now * 7) * 0.05, h1: wind > 0.02 ? [lerp(30, -20, wind), lerp(-72, -104, wind)] : [33, -74], h2: [18, -56] });
      poly([[-1500, 226], [1900, 226], [1900, 1100], [-1500, 1100]], '#a8805f'); poly([[-1500, 236], [1900, 236], [1900, 274], [-1500, 274]], '#d0aa84'); for (let n = 0; n < 40; n++) box(mod(RN[n] * 1500 - roll * 1.3, 1500) - 550, 240 + RN[n + 40] * 32, 9, 2, 'rgba(110,70,60,.3)', 1); for (let n = 0; n < 9; n++) stoneAt(mod(RN[n + 60] * 1500 - roll * 1.3, 1500) - 550, 262 + RN[n] * 10, 4);
      [['guard', 246, 0], ['soldier2', 212, 1], ['abishai', 116, 2], ['ziba', 78, 3], ['woman2', 42, 4], ['child', 14, 5], ['michal', -14, 6], ['ittai', -52, 7]].forEach(([q, x, n]) => person(q, x, 250 - (n % 2) * 4, { k: q === 'child' ? 0.58 : 0.95, face: 1, step: now * 4.4 + n, nod: 0.24, lean: 0.06, h1: n % 3 === 1 ? [16, -86] : null }));
      person('davidveil', 162, 258, { face: 1, step: now * 4, nod: 0.22, lean: 0.08 });
      if (u > 0 && u < 1) flying(hx - 28, hy - 66, 186, 262, u, 30);
      // 一把一把扬下来的土
      for (let n = 0; n < 16; n++) { const q = mod(now * 0.42 + n / 16, 1), sx = lerp(hx - 34, 130 + RN[n] * 70, q), y = lerp(hy - 60, 236, q * q) + (RN[n + 5] - 0.5) * 26; oval(sx, y, 5 + q * (close ? 18 : 13), 3 + q * 8, `rgba(236,208,170,${0.34 * Math.sin(Math.PI * q)})`); } S.dust(256, now, 0.2);
    });
  };
  /** 歇脚的地方。左边很远是耶路撒冷的灯 */
  const rest = ({ s, now, p, B }) => {
    const night = B.set === 'restB', v = cam(p, now); sky('dusk', v, now, { sun: night ? [70, 192, 22] : [70, 150, 20], hills: night ? ['#6d4a66', '#563a58'] : ['#a8706a', '#8a5a5f'], y: 196 });
    lens(v, 0.6, () => cityFar(40, 188, 0.42, night ? { w: '#7d5a66', d: '#5f4458', win: '#ffcf82', lit: 1 } : { w: '#b98d78', d: '#94695f', win: '#5a3a3a' }));
    lens(v, 1, () => {
      const T = night ? D.tone('dusk') : (c) => c; flat(212, T('#a8805f')); poly([[-1500, 238], [1900, 232], [1900, 1100], [-1500, 1100]], T('#b8906c')); for (const [x, y, k] of [[-90, 236, 0.9], [410, 234, 1.1], [360, 262, 0.4]]) rock(x, y, k, T('#a8846c'), T('#8a6857'));
      if (night) { glow(262, 232, 150, 0.5, '255,170,90'); S.blaze(262, 256, 30, 34, now); limb([[244, 257], [280, 252]], '#4a3024', 5); limb([[246, 252], [278, 258]], '#5a3a2a', 5); }
      const u = night ? 1 : p.sit, seatOf = (q, x, f, n, more = {}) => person(q, x, 252 + (n % 2) * 4, { face: f, sit: 1, seat: 12, breath: br(now, n), nod: 0.24, ...more });
      [['ziba', 336, -1, 1], ['abishai', 304, -1, 2], ['woman2', 214, 1, 3]].forEach(([q, x, f, n]) => seatOf(q, x, f, n, night ? {} : { h1: [26, -40] })); person(night ? 'child' : 'child', 188, 262, { k: 0.58, face: 1, sit: 1, seat: 12, nod: night ? 0.5 : 0.1, h1: night ? null : [22, -52], breath: br(now, 4) });
      if (!night) { const q = mod(now * 0.32, 1); loaf(lerp(310, 206, q), 216 - Math.sin(q * Math.PI) * 4, 1.3); loaf(203, 236, 0.9); for (let n = 0; n < 8; n++) loaf(252 + (n % 4) * 11, 260 - Math.floor(n / 4) * 6, 1); oval(352, 252, 12, 14, '#6d4530'); limb([[352, 240], [356, 232]], '#6d4530', 5); }
      const face = night ? -1 : 1; person('davidveil', 128, 254, { face, sit: u, seat: lerp(47, 13, u), step: null, breath: br(now) + (night ? 0 : Math.sin(now * 3) * 0.6), lean: night ? 0.02 : 0.2 * u, nod: night ? -0.06 : 0.28 });
    });
  };
  /** 押沙龙坐在父亲的宝座上 */
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now), lit = B.set === 'courtD'; D.hall(v, now, { time: lit ? 'dusk' : 'day', lamps: 0 });
    lens(v, 1, () => {
      [['man', 26, 0], ['elder', -6, 1], ['brother', 62, 2], ['guard', -40, 3], ['man2', 92, 4]].forEach(([q, x, n]) => person(q, x, 238, { k: 0.95, face: 1, breath: br(now, n), nod: 0.05 }));
      const t = p.turn, ask = p.ask; person('absalom', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.05 + ask * 0.1 + t * 0.12, nod: 0.05 + t * 0.12 + (B.at.startsWith('押沙龙上下') ? Math.sin(s * 1.8) * 0.12 : 0), h1: ask > 0.02 ? [lerp(17, 36, ask), lerp(-43, -62, ask)] : null });
      const tk = p.talk; person('ahithophel', 254, 244, { face: t > 0.5 ? 1 : -1, breath: br(now, 1), lean: tk * 0.12, nod: 0.05, h1: tk > 0.02 ? [lerp(8, 33, tk), lerp(-42, -68 - Math.sin(now * 1.8) * 3, tk)] : [12, -50] });
      const w = moving(p.hx, B.p.hx), h = p.hail, o = p.vow, l = p.low, X = p.hx; person('hushaitorn', X, 252, { face: 1, step: w ? now * 4.6 : null, breath: br(now, 2) + l * Math.sin(now * 4) * 0.5, lean: l * 0.12, nod: 0.03 + l * 0.42 - h * 0.14, h1: h > 0.02 ? [lerp(8, 20, h), lerp(-42, -112, h)] : o > 0.02 ? [lerp(8, 10, o), lerp(-42, -72, o)] : l > 0.02 ? [lerp(8, 15, l), -46] : null, h2: h > 0.02 ? [lerp(-4, 6, h), lerp(-40, -110, h)] : l > 0.02 ? [lerp(-4, 13, l), -44] : null });
      if (lit) for (const [x, d] of [[-20, 0.6], [172, 2.2], [214, 3.8], [404, 5.2]]) D.lampstand(x, 238, 92, now, ramp(s + (B.at.startsWith('灯') ? 0 : -9), d, d + 0.7));
    });
  };
  /** 王的饭桌：米非波设坐在桌边，拐杖靠着 */
  const supper = ({ now, p, B }) => {
    const v = cam(p, now), gone = B.set === 'vacant'; D.hall(v, now, { time: 'dusk', seat: 0 });
    lens(v, 1, () => { D.stool(120, 240); person('davidking', 116, 240, { face: 1, sit: 1, seat: 24, breath: br(now), nod: 0.06, lean: 0.06, h1: gone ? null : [36, -44] }); D.stool(296, 240); if (!gone) person('mephibosheth', 300, 240, { face: -1, sit: 1, seat: 24, breath: br(now, 1), nod: 0.1, h1: [32, -46] }); else glow(296, 206, 54, 0.4, '255,220,160'); D.table(144, 240, 128); if (!gone) for (const x of [322, 334]) { limb([[x, 240], [x - 6, 166]], '#8a5a34', 3.4); limb([[x - 14, 167], [x + 2, 165]], '#8a5a34', 4); } });
  };
  return {
    meet, meetB: meet, meetC: meet, meetD: meet, supper, vacant: supper, vill, villB: vill, villC: vill, villD: vill, march, marchB: march, rest, restB: rest, court, courtB: court, courtC: court, courtD: court,
    /** 刚过山顶 */
    over({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 92, 19], hills: ['#a8706a', '#8a5a5f'], y: 226 }); lens(v, 0.6, () => cityFar(-70, 236, 0.8, { w: DRY[0], d: DRY[1], win: '#5a3a3a' })); lens(v, 1, () => { const Y = (x) => 238 + Math.max(0, x - 160) * 0.2 + Math.max(0, 40 - x) * 0.26, roll = now * 20, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x) - 8]); q.push([1900, 1100]); poly(q, '#8f7759'); const r = []; for (let x = -1500; x <= 1900; x += 20) r.push([x, Y(x)]); for (let x = 1900; x >= -1500; x -= 20) r.push([x, Y(x) + 30]); poly(r, '#d0aa84'); olive(24, Y(24) - 6, 1.15, now, '#75806a', '#5c6858'); for (let n = 0; n < 14; n++) { const x = mod(RN[n] * 900 - roll, 900) - 300; box(x, Y(x) + 8 + RN[n + 20] * 16, 9, 2, 'rgba(110,70,60,.3)', 1); } [['abishai', 150, 1], ['michal', 112, 2], ['child', 82, 3], ['woman2', 52, 4], ['ittai', 12, 5], ['guard', -24, 6]].forEach(([w, x, n]) => person(w, x, Y(x) + 14, { k: w === 'child' ? 0.6 : 0.96, face: 1, step: now * 4.4 + n, nod: 0.2 })); person('davidveil', 206, Y(206) + 16, { face: 1, step: now * 4.2, nod: 0.18 }); }); },
    /** 两次可以动手，两次都没有：扫罗睡着，矛插在头边 */
    spare({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 34, 12], hills: ['#2b3058', '#252a4c'], y: 200 });
      lens(v, 1, () => { flat(214, '#272d48'); poly([[-1500, 238], [1900, 232], [1900, 1100], [-1500, 1100]], '#303654'); for (const [x, k] of [[-120, 0.9], [-30, 0.8], [440, 1]]) S.tent(x, 222, k, 0, '#2c2a40', '#211f33');
        poly([[222, 250], [240, 236], [300, 233], [352, 238], [360, 252]], '#5a2440'); limb([[228, 249], [354, 250]], '#b8904a', 2); oval(224, 240, 10, 9.4, '#2a1c1a'); oval(221, 238, 8, 8.4, '#7d5238'); poly([[214, 240], [221, 250], [230, 246], [224, 240]], '#2a1c1a'); limb([[214, 233], [228, 228]], '#d8b05a', 3); limb([[196, 254], [196, 150]], '#8a6a44', 3.4); poly([[190, 154], [196, 130], [202, 154]], '#cfd6da'); oval(206, 250, 9, 11, '#8f5a3a'); limb([[206, 240], [206, 236]], '#8f5a3a', 6);
        const b = p.back; person('david', lerp(166, 142, b), 254, { face: 1, breath: br(now), lean: lerp(0.16, 0, b), nod: lerp(0.3, 0.14, b), h1: [lerp(28, 8, b), lerp(-62, -42, b)], step: b > 0.05 && b < 0.95 ? now * 3 : null }); });
    },
    /** 乌利亚：城墙底下，一面盾、一顶头盔 */
    fallen({ now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#2c3440', '#242b36'], y: 200 }); lens(v, 0.8, () => { box(-1500, 96, 3400, 130, '#3d4450'); D.merlons(-1500, 1900, 98, 1.4, '#3d4450'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 108 + RN[n + 60] * 100, 34, 14, '#343a46', 3); }); lens(v, 1, () => { flat(222, '#2c2f38'); poly([[-1500, 244], [1900, 238], [1900, 1100], [-1500, 1100]], '#353842'); glow(206, 226, 110, 0.3, '200,205,225'); put(176, 244, 1, () => { oval(0, -20, 27, 24, '#6d5a40'); oval(0, -20, 22, 19, '#8a744f'); limb([[-17, -30], [17, -10]], '#b89a62', 4); limb([[-17, -10], [17, -30]], '#b89a62', 4); }, -0.35); put(236, 246, 1, () => { K.g.beginPath(); K.g.moveTo(-15, 0); K.g.lineTo(-14, -12); K.g.quadraticCurveTo(-10, -28, 0, -32); K.g.quadraticCurveTo(10, -28, 14, -12); K.g.lineTo(15, 0); K.g.closePath(); K.g.fillStyle = '#a8843f'; K.g.fill(); limb([[-15, -3], [15, -3]], '#cfae66', 3.4); }, 0.7); limb([[262, 252], [352, 240]], '#6d5238', 3.4); poly([[350, 236], [372, 238], [351, 245]], '#9aa4ac'); limb([[126, 250], [98, 254]], '#6d5238', 3.4); for (let n = 0; n < 6; n++) { const x = mod(now * 10 + n * 130, 780) - 200; oval(x, 252 + (n % 3) * 5, 46, 5, 'rgba(180,186,200,.09)'); } }); },
    /** 押沙龙进城 */
    entry({ s, now, p }) { const v = cam(p, now); D.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { for (let n = 0; n < 26; n++) { const l = n % 2, x = l ? 300 + (n >> 1) * 22 : 120 - (n >> 1) * 22; tiny(x, 242 + (n % 3) * 3, 1.9, n, null); if (n % 4 < 2) limb([[x + (l ? -5 : 5), 206], [x + (l ? -9 : 9), 190 - Math.abs(Math.sin(now * 4 + n)) * 5]], '#9a6844', 3.4); } const u = cl(s / 8), X = lerp(-60, 96, u); chariot(X, 262, 0.98, now, u < 1 ? 1 : 0, () => person('absalom', 0, 0, { face: 1, h1: [22, -60], h2: [18, -56] })); person('ahithophel', X + 34, 274, { face: 1, step: u < 1 ? now * 5 : null, breath: br(now), nod: 0.04 }); }); },
    /** 山顶上，大卫叫他回来 */
    sent({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [96, 88, 19], hills: ['#8a5a74', '#6d4a66'], y: 206 }); lens(v, 0.6, () => cityFar(40, 214, 0.8, { w: DRY[0], d: DRY[1], win: '#5a3a3a' })); lens(v, 1, () => { poly([[-1500, 460], [-120, 268], [40, 238], [1900, 232], [1900, 1300], [-1500, 1300]], '#8a7a5a'); poly([[-140, 300], [20, 248], [420, 244], [1900, 250], [1900, 290], [300, 284], [60, 292]], '#b9987a'); olive(330, 238, 1.35, now, '#7f8a70', '#647058'); person('davidveil', 150, 252, { face: 1, breath: br(now), nod: 0.08, h1: [35, -56], h2: [30, -50] }); person('hushaitorn', 222, 252, { face: -1, breath: br(now, 1), nod: 0.1 + Math.max(0, Math.sin(now * 2)) * 0.12, h1: [35, -56], h2: [30, -50] }); }); },
    /** 宫门关上了 */
    shut({ now, p }) { const v = cam(p, now); D.front(v, now, { time: 'night', open: p.open }); lens(v, 1, () => { for (const x of [-20, 6, 372, 400]) tiny(x, 250 + (x % 3), 1.9, Math.abs(x), null); }); },
    before(a) { oracle(a, 'davidking', 'night'); }, now2(a) { oracle(a, 'absalom', 'dusk'); },
  };
  function oracle({ now, p }, who, time) { const v = cam(p, now); D.hall(v, now, { time }); lens(v, 1, () => { person(who, HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.18, nod: 0.12 }); person('ahithophel', 254, 244, { face: 1, breath: br(now, 1), lean: 0.1, nod: 0.06, h1: [32, -66 - Math.sin(now * 1.8) * 3] }); }); }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
