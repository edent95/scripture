// 《撒母耳记下》第 15 章，「讲成故事」的写法：押沙龙在城门口偷走人心；大卫不肯在城里打，走着逃出去；他叫每个人回去，有人不肯回，有人替他回。
// 布景：城门、宝座厅、王宫门口、城里的屋顶在 david-stage.js，约柜在 shiloh-stage.js；最远的房子、汲沦溪、橄榄山在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';
import { shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

/** 押沙龙的长发（和 14 章同一个画法，不戴王冠）：包一层 person */
const dressed = (S) => {
  const { poly, limb, put } = S, plain = S.person;
  const person = (who, x, y, o = {}) => {
    plain(who, x, y, o); if (who !== 'absalom') return;
    const { sit = 0, seat = 14, lean = 0, nod = 0, step = null } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod, a = sh[0] + Math.sin(n) * 15, b = sh[1] - Math.cos(n) * 15;
    put(x, y, o.k ?? 1, () => {
      const w = Math.sin(step ?? 0) * 2, e = sh[1] + 42; poly([[a - 12, b - 5], [a - 5, b - 4], [a - 5, b + 9], [sh[0] - 5, sh[1] + 8], [sh[0] - 7 + w, e], [sh[0] - 12 + w, e + 4], [sh[0] - 18 + w, e - 2], [sh[0] - 17, sh[1] + 8]], '#3a1f18'); for (const u of [0, 1]) limb([[a - 9 + u * 3, b], [sh[0] - 14 + u * 5, sh[1] + 10], [sh[0] - 14 + u * 4 + w, e - 4]], '#5c3426', 1.5);
    }, 0, o.face ?? 1);
  };
  return { ...S, person };
};
const DK = { ...FOLK.davidking, crown: 0 };
const MORE = {
  ...DAVID_FOLK, absalom: { ...FOLK.absalom, crown: 0 }, davidflee: DK, davidveil: { ...DK, wrap: '#33496b', band: '#33496b' },
  levite: { ...FOLK.servant, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6f9f', gown: 1 }, levite2: { ...FOLK.man, cloth: '#e6dcc4', top: '#e6dcc4', shade: '#beb294', sash: '#3f6f9f', gown: 1 },
  ahimaaz: { ...FOLK.david, hair: '#2a1c1a', beard: 0, cloth: '#e6d9b8', top: '#e6d9b8', shade: '#c0b28c', sash: '#3f6f9f', gown: 0 }, jonathanp: { ...FOLK.david, hair: '#4a3024', beard: 0, cloth: '#b9c79a', top: '#b9c79a', shade: '#93a174', sash: '#7a5a3a', gown: 0 },
  kid2: { ...FOLK.child, cloth: '#7f9fb8', top: '#7f9fb8', shade: '#5f7f98' },
  mourner1: { ...FOLK.man2, wrap: '#5c5a6c', band: '#5c5a6c' }, mourner2: { ...FOLK.woman, wrap: '#6b4f5c', band: '#6b4f5c' }, mourner3: { ...FOLK.man, wrap: '#6a5a48', band: '#6a5a48' }, mourner4: { ...FOLK.brother2, wrap: '#4a5a62', band: '#4a5a62' },
  gittite: { ...DAVID_FOLK.ittai, cloth: '#8f6a3f', top: '#8f6a3f', shade: '#6f5030', sash: '#5c362a', turban: '#a8743c' }, gittite2: { ...DAVID_FOLK.ittai, cloth: '#6a5a4a', top: '#6a5a4a', shade: '#504336', sash: '#a83f4c', turban: '#b9834a', beard: '#5a3a26', hair: '#5a3a26' },
  hushaitorn: { ...DAVID_FOLK.hushai, wrap: undefined },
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
const GATE0 = { cx: 200, cy: 150, z: 1, mx: 96, ax: 160, up: 0, near: 0, bow: 0, hug: 0, q: 0 };
const HALL0 = { cx: 200, cy: 150, z: 1, ax: 214, give: 0, chest: 0, st: 0, bow: 0, rx: -200 };
const FARH = { cx: 200, cy: 150, z: 1, dx: 270, ix: -260, ask: 0, oath: 0, kids: 0, point: 0, march: 0 };
const KID = { cx: 200, cy: 150, z: 1, dx: 262, ark: 0, down: 0, point: 0, open: 0, tell: 0, lean: 0 };
const TOP = { cx: 190, cy: 150, z: 1, dx: 146, hx: 226, shake: 0, point: 0, hold: 0 };
const HEB = { cx: 200, cy: 150, z: 1, sit: 0, many: 0 };
const PLAIN = { cx: 200, cy: 150, z: 1 };
const START = {
  gate: { ...GATE0, mx: -300 }, gateB: { ...GATE0, mx: -40 }, gateC: { ...GATE0, near: 1 }, gateD: { ...GATE0, mx: -60, q: 1 }, kiss: { ...PLAIN, hug: 0 }, ride: PLAIN, palace: PLAIN,
  hall: { ...HALL0, ax: -70 }, scouts: PLAIN, pilgrim: PLAIN, hebron: HEB, hebronB: { ...HEB, sit: 1 },
  hallB: HALL0, walls: { ...PLAIN, open: 1 }, roofs: PLAIN, hallC: HALL0, leave: { ...PLAIN, go: 0 }, out: { ...PLAIN, go: 0 },
  far: { ...FARH, dx: 60 }, farB: { ...FARH, march: 1 }, farC: FARH, farD: { ...FARH, ix: 172 },
  kidron: { ...KID, dx: -120 }, kidronB: { ...KID, dx: 306 }, dance: PLAIN, kidronC: { ...KID, ark: 1, down: 1 }, kidronD: { ...KID, ark: 1, down: 1 },
  climb: PLAIN, feet: PLAIN, climbLong: PLAIN, climbB: { ...PLAIN, rx: -120, pray: 0 }, counsel: PLAIN, climbUp: PLAIN,
  top: { ...TOP, dx: 40 }, topB: TOP, sons: PLAIN, topC: TOP, down: { ...PLAIN, go: 0 }, both: { ...PLAIN, go: 0 },
};
export const BEATS = chain(START, [
  ['天还没有全亮', 'gate', 6, { cx: 190, cy: 138, z: 0.95 }],
  ['他为妹妹报仇', 'kiss', 7, { cx: 214, cy: 166, z: 1.6, hug: 1 }],
  ['五十个人在他前面跑', 'ride', 8, { cx: 214, cy: 162, z: 1.05 }],
  ['一个乡下人背着包袱', 'gateB', 7, { cx: 140, cy: 160, z: 1.35, mx: 100 }],
  ['那人说了自己的支派', 'gateB', 6, { cx: 128, cy: 168, z: 2, near: 0.5 }],
  ['你的事又好又正直', 'gateB', 6, { cx: 146, cy: 162, z: 2.4, near: 1 }],
  ['那人抬头望了望坡上', 'palace', 6, { cx: 190, cy: 146, z: 1.25 }],
  ['但愿有人立我作这地的审判官', 'gateC', 7, { cx: 140, cy: 150, z: 1.6, up: 1 }],
  ['那人要跪下去拜他', 'gateC', 7, { cx: 130, cy: 170, z: 1.9, up: 0, bow: 1 }],
  ['第二天早上，来了另一个人', 'gateD', 6, { cx: 140, cy: 158, z: 1.4, mx: 134, hug: 1 }],
  ['没有人喊捉贼', 'gateD', 7, { cx: 200, cy: 128, z: 0.78, hug: 0, mx: 108 }],
  ['有一天，押沙龙来见父亲', 'hall', 7, { cx: 230, cy: 152, z: 1.1, ax: 214 }],
  ['他说，躲在外国的时候', 'hall', 7, { cx: 216, cy: 166, z: 2.1, chest: 1 }],
  ['大卫点了点头', 'hall', 6, { cx: 320, cy: 146, z: 2.2, chest: 0 }],
  ['平平安安地去吧', 'hall', 6, { cx: 272, cy: 156, z: 1.6, give: 1 }],
  ['押沙龙起身走了', 'hall', 8, { cx: 190, cy: 138, z: 0.85, give: 0.4, ax: -140 }],
  ['他的探子也上了路', 'scouts', 8, { cx: 206, cy: 146, z: 1.12 }],
  ['有二百个人从耶路撒冷', 'pilgrim', 7, { cx: 204, cy: 156, z: 1.1 }],
  ['祭坛的烟升起来', 'hebron', 8, { cx: 214, cy: 152, z: 1.2 }],
  ['他坐到了押沙龙旁边', 'hebronB', 7, { cx: 292, cy: 184, z: 2.1 }],
  ['跟随押沙龙的人越来越多', 'hebronB', 7, { cx: 200, cy: 112, z: 0.72, many: 1 }],
  ['一个报信的人跑进', 'hallB', 7, { cx: 214, cy: 150, z: 1.1, rx: 176 }],
  ['大卫这才明白', 'hallB', 7, { cx: 318, cy: 150, z: 2.4 }],
  ['城墙很高，关上城门', 'walls', 7, { cx: 226, cy: 122, z: 1.1, open: 0 }],
  ['起来，我们逃吧', 'hallC', 6, { cx: 290, cy: 146, z: 1.7, st: 1 }],
  ['儿子要是在这里追上', 'roofs', 7, { cx: 214, cy: 122, z: 1.55 }],
  ['我主我王选定什么', 'hallC', 6, { cx: 200, cy: 152, z: 1.1, bow: 1 }],
  ['王留下十个妃嫔', 'leave', 8, { cx: 262, cy: 158, z: 1.15, go: 1 }],
  ['他们是走着出城的', 'out', 7, { cx: 214, cy: 156, z: 1.3, go: 1 }],
  ['走到最远的那座房子', 'far', 7, { cx: 214, cy: 148, z: 1.1, dx: 214 }],
  ['他站在路边，让大家先过去', 'farB', 7, { cx: 210, cy: 158, z: 1.15 }],
  ['后面来了六百个外族人', 'farC', 7, { cx: 150, cy: 154, z: 1.05, ix: 172 }],
  ['大卫拦住了他', 'farC', 6, { cx: 222, cy: 164, z: 1.9, ask: 1 }],
  ['跟着我们到处漂泊', 'farC', 7, { cx: 262, cy: 156, z: 2.4, ask: 0.3 }],
  ['把回城的路让出来', 'farC', 6, { cx: 190, cy: 140, z: 0.85, ask: 0, point: 1, dx: 288 }],
  ['他身后除了兵，还有孩子', 'farD', 6, { cx: 104, cy: 186, z: 2, kids: 0 }],
  ['他起了誓', 'farD', 7, { cx: 180, cy: 146, z: 2.1, oath: 1 }],
  ['大卫不再劝了', 'farD', 6, { cx: 224, cy: 162, z: 1.7, oath: 0, ask: 0.8 }],
  ['孩子们一个拉着一个', 'farD', 8, { cx: 214, cy: 180, z: 1.5, ask: 0, kids: 1, ix: 480 }],
  ['路边的人都放声大哭', 'kidron', 7, { cx: 130, cy: 154, z: 1.05, dx: 262 }],
  ['肩上抬着上帝的约柜', 'kidronB', 8, { cx: 176, cy: 154, z: 1.05, ark: 1, dx: 306 }],
  ['他们把约柜放在地上', 'kidronB', 6, { cx: 150, cy: 176, z: 1.7, down: 1 }],
  ['当年是大卫把它接进城', 'dance', 7, { cx: 210, cy: 160, z: 1.25 }],
  ['带上它走', 'kidronC', 6, { cx: 206, cy: 168, z: 1.75 }],
  ['把上帝的约柜抬回城里去', 'kidronC', 6, { cx: 246, cy: 158, z: 2.2, point: 1 }],
  ['如果耶和华喜爱我', 'kidronC', 7, { cx: 150, cy: 190, z: 2.3, point: 0 }],
  ['要是耶和华说不喜欢他呢', 'kidronC', 7, { cx: 246, cy: 142, z: 1.5, open: 1 }],
  ['他又对撒督说了一件事', 'kidronC', 7, { cx: 226, cy: 160, z: 1.85, open: 0, tell: 1 }],
  ['约柜又上了肩', 'kidronD', 8, { cx: 150, cy: 144, z: 0.9, ark: 0, down: 0 }],
  ['溪的那一边是橄榄山', 'climb', 7, { cx: 214, cy: 154, z: 1.4 }],
  ['头蒙着，赤着脚走', 'feet', 7, { cx: 200, cy: 232, z: 2.5 }],
  ['跟着他的人也都蒙上了头', 'climbLong', 7, { cx: 110, cy: 158, z: 0.72 }],
  ['有人赶上来', 'climbB', 7, { cx: 178, cy: 156, z: 1.5, rx: 142 }],
  ['大卫站住了。那个人的主意', 'counsel', 7, { cx: 270, cy: 156, z: 1.6 }],
  ['求你把亚希多弗的计谋变成愚蠢', 'climbB', 7, { cx: 214, cy: 146, z: 1.8, rx: 118, pray: 1 }],
  ['没有声音回答', 'climbUp', 6, { cx: 220, cy: 140, z: 0.8 }],
  ['到了山顶', 'top', 7, { cx: 190, cy: 148, z: 1.05, dx: 146 }],
  ['是户筛，大卫的朋友', 'top', 6, { cx: 214, cy: 156, z: 2.2 }],
  ['大卫摇了摇头', 'topB', 6, { cx: 168, cy: 156, z: 2, shake: 1 }],
  ['他叫户筛回城去', 'topB', 7, { cx: 100, cy: 146, z: 1.1, shake: 0, point: 1 }],
  ['祭司的两个儿子腿快', 'sons', 7, { cx: 206, cy: 160, z: 1.25 }],
  ['这一天，大卫叫以太回去', 'topC', 7, { cx: 186, cy: 168, z: 2.2, hold: 1 }],
  ['户筛一个人下了山', 'down', 7, { cx: 180, cy: 150, z: 1, go: 1 }],
  ['他走进城门的时候', 'both', 9, { cx: 160, cy: 156, z: 0.9, go: 1 }],
]);

const sets = (K) => {
  const S = dressed(bibleStage(K, MORE)), D = davidStage(S), { ark, carried } = shilohStage(S), { person, sky, flat, lens, cam, poly, limb, box, oval, glow, fade, put, house, bush, rock, soldier } = S, { tiny, chariot, cityFar, olive } = props(S);
  const crowd = (x0, x1, y0, dy, n, k, step, from = 0) => { for (let i = 0; i < n; i++) tiny(lerp(x0, x1, RN[i + from]), y0 + (i / n) * dy, k * (0.85 + (i / n) * 0.3), i + from, step === null ? null : step); };
  const pack = (x, y) => { oval(x - 14, y - 70, 10, 13, '#a8764a', 0.2); limb([[x - 20, y - 74], [x - 8, y - 66]], '#7a5030', 2); };
  /** 早晨的城门口 */
  const gate = ({ s, now, p, B }) => {
    const v = cam(p, now), first = B.set === 'gate', other = B.set === 'gateD'; D.gate(v, now, { time: 'dawn', open: first ? 0.12 : 1 });
    lens(v, 1, () => {
      if (first) { person('absalom', 150, 242, { face: -1, breath: br(now), h1: [18, -58], h2: [14, -55] }); return; }
      if (other) [[64, 'woman', 1], [32, 'man', 2], [2, 'elder', 3], [-30, 'brother', 4]].forEach(([x, w, n]) => person(w, x, 240, { k: 0.95, face: 1, breath: br(now, n), nod: 0.05 }));
      if (other && p.q > 0.5 && p.z < 1.2) crowd(300, 520, 246, 16, 14, 1.5, null, 20);
      const who = other ? 'man2' : 'man', w = moving(p.mx, B.p.mx), h = p.hug, n = p.near, bowing = B.at.startsWith('那人要跪') ? ramp(s, 0.5, 1.6) * (1 - ramp(s, 2.4, 3.6)) : 0, em = B.at.startsWith('那人要跪') ? ramp(s, 3.2, 4.4) : h;
      const mx = p.mx + em * (other ? 0 : 22);
      if (!other && B.set === 'gateB') pack(mx, 240);
      person(who, mx, 242, { face: w && other && B.p.mx < p.mx ? 1 : 1, step: w ? now * 5 : null, lean: bowing * 0.95 + em * 0.1, nod: bowing * 0.4 + em * 0.2, breath: br(now, 1), h1: bowing > 0.1 ? [34, -34] : em > 0.1 ? [lerp(6, 24, em), lerp(-40, -66, em)] : B.at.startsWith('那人说了') ? [26, -56 - Math.sin(now * 2.6) * 5] : null });
      person('absalom', p.ax, 242, { face: -1, breath: br(now), lean: 0.06 + n * 0.06 + em * 0.12, nod: 0.06 + em * 0.25 + (B.at.startsWith('那人说了') ? Math.max(0, Math.sin(now * 2)) * 0.12 : 0), h1: p.up > 0.02 ? [lerp(10, 20, p.up), lerp(-44, -104, p.up)] : bowing > 0.1 || em > 0.1 ? [lerp(34, 28, em), lerp(-56, -72, em)] : n > 0.02 ? [lerp(6, 37, n), lerp(-40, -72, n)] : null, h2: em > 0.1 ? [26, -60] : p.up > 0.02 ? [12, -52] : null });
    });
  };
  /** 宝座厅 */
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now), day = B.set === 'hall'; D.hall(v, now, { time: 'day' });
    lens(v, 1, () => {
      const st = p.st, look = B.at.startsWith('大卫这才') ? ramp(s, 0.6, 2.2) : 0, talk = p.give;
      person('davidking', HALL.seat - st * 26, lerp(HALL.dais, 214, st), { face: -1, sit: 1 - st, seat: HALL.sitH, breath: br(now), lean: 0.04 + talk * 0.1, nod: 0.05 + look * 0.42, h1: talk > 0.02 ? [lerp(17, 36, talk), lerp(-43, -62, talk)] : st > 0.02 ? [lerp(17, 34, st), lerp(-43, -66, st)] : null });
      if (day) {
        person('guard', 250, 238, { k: 0.96, face: -1, breath: br(now, 3) }); limb([[238, 238], [238, 120]], '#8a6a44', 3); poly([[234, 122], [238, 104], [242, 122]], '#cfd6da');
        const w = moving(p.ax, B.p.ax), out = B.p.ax < p.ax - 1; if (p.ax > -120) person('absalom', p.ax, 246, { face: w && out ? -1 : 1, step: w ? now * 5 : null, breath: br(now, 1), nod: 0.14, h1: p.chest > 0.02 ? [lerp(8, 9, p.chest), lerp(-42, -72, p.chest)] : null });
      } else {
        const b = p.bow; [['guard', 228], ['servant', 62], ['man', 30], ['elder', 100]].forEach(([w, x], n) => person(w, x, 240, { k: 0.97, face: 1, breath: br(now, n), lean: b * 0.62, nod: 0.05 + b * 0.35, h1: b > 0.1 ? [16, -52] : null }));
        if (B.set === 'hallB') { const w = moving(p.rx, B.p.rx), dn = w ? 0 : ramp(s, 2.7, 3.5) * (B.at.startsWith('一个报信') ? 1 : 0) + (B.at.startsWith('一个报信') ? 0 : 1); person('runner', p.rx, 247, { face: 1, step: w ? now * 9 : null, lean: w ? 0.22 : 0.1 + dn * 0.12, sit: dn, seat: lerp(47, 16, dn), breath: br(now) + Math.sin(now * 6) * 0.6, h1: w ? [16, -56] : [30, dn > 0.5 ? -44 : -60], h2: w ? [-10, -48] : null }); }
      }
    });
  };
  /** 最远的那座房子：左边是城，路往右走 */
  const far = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [70, 46, 16], hills: ['#a9b596', '#8c9f78'], y: 200 });
    lens(v, 0.6, () => cityFar(-10, 206, 0.95));
    lens(v, 1, () => {
      flat(212, '#a58368'); poly([[-1500, 236], [-60, 228], [500, 238], [1900, 230], [1900, 262], [420, 270], [-100, 262], [-1500, 272]], '#c9a582'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1300, 238 + RN[n + 40] * 50, 9, 2, 'rgba(110,70,60,.3)', 1);
      house(350, 232, 1.75, 0, '#c9a081', '#a37a64'); S.jar(300, 236, 0.8); olive(446, 232, 1.05, now, '#75806a', '#5c6858'); bush(-120, 236, 0.9, '#6f7a5a');
      const seen = B.set;
      if (seen === 'farB') { // 一队接着一队走过去
        for (let n = 0; n < 5; n++) { const x = mod(now * 34 + n * 96, 480) - 110; person(['guard', 'servant', 'woman', 'man', 'guard'][n], x, 236, { k: 0.92, face: 1, step: now * 5 + n, nod: 0.12, h1: n % 2 ? [14, -54] : null }); if (n % 5 === 0 || n === 4) limb([[x + 14, 236], [x + 14, 122]], '#7a5a40', 2.6); }
        person('davidflee', 276, 252, { face: -1, breath: br(now), nod: 0.12 + Math.sin(now * 0.8) * 0.05 }); return;
      }
      if (seen === 'far') { const w = moving(p.dx, B.p.dx), back = !w && s > 2 ? 1 : 0; [['michal', -58], ['child', -90], ['woman2', -122], ['servant', -156]].forEach(([q, o], n) => person(q, p.dx + o, 246, { k: q === 'child' ? 0.6 : 0.95, face: 1, step: w ? now * 5 + n : null, breath: br(now, n), nod: 0.12 })); person('davidflee', p.dx, 250, { face: back ? -1 : 1, step: w ? now * 5 : null, breath: br(now), nod: 0.06 }); return; }
      const kd = B.at.startsWith('孩子们'), w = kd ? s < 8 : moving(p.ix, B.p.ix), I = kd ? lerp(172, 660, cl(s / 8)) : p.ix;
      // 以太的兵
      for (let n = 0; n < 12; n++) { const r = Math.floor(n / 6), x = I - 122 - (n % 6) * 30 - r * 14; if (x > -420 && x < 620) { person(n % 2 ? 'gittite' : 'gittite2', x, 232 + r * 6, { k: 0.86, face: 1, step: w ? now * 5 + n : null, breath: br(now, n) }); limb([[x + 11, 232 + r * 6], [x + 11, 126 + r * 6]], '#7a5a40', 2.4); poly([[x + 8, 128 + r * 6], [x + 11, 114 + r * 6], [x + 14, 128 + r * 6]], '#cfd6da'); } }
      // 孩子
      const cx0 = kd ? lerp(74, 334, cl(s / 8)) : I - 98; [0, 1, 2, 3].forEach((n) => person(n % 2 ? 'kid2' : 'child', cx0 - n * 30, 256 - (n % 2) * 3, { k: 0.56 + (n % 3) * 0.05, face: 1, step: w || kd ? now * 6.4 + n : null, breath: br(now, n), nod: 0.04, h1: n ? [lerp(20, 24, 0.5), -52] : [10, -46], h2: n < 3 ? [-22, -50] : null }));
      if (I < 420) person('ittai', I, 248, { face: 1, step: w ? now * 5 : null, breath: br(now, 2), h1: p.oath > 0.02 ? [lerp(8, 17, p.oath), lerp(-42, -108, p.oath)] : null }); if (I < 420 && p.oath < 0.02) { limb([[I - 12, 248], [I - 12, 128]], '#7a5a40', 3); poly([[I - 16, 130], [I - 12, 112], [I - 8, 130]], '#cfd6da'); }
      const dw = moving(p.dx, B.p.dx); person('davidflee', p.dx, 250, { face: kd && s > 5 ? 1 : -1, step: dw ? now * 4 : null, breath: br(now), nod: 0.08 + (kd ? 0.22 : 0), h1: p.point > 0.02 ? [lerp(8, 38, p.point), lerp(-42, -72, p.point)] : p.ask > 0.02 ? [lerp(8, 33, p.ask), lerp(-42, -60 - Math.sin(now * 2) * 2, p.ask)] : null });
    });
  };
  /** 汲沦溪：溪在左边，过了溪是右边 */
  const kidron = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [40, 60, 16], hills: ['#a9b596', '#8c9f78'], y: 196 });
    lens(v, 0.6, () => { cityFar(10, 172, 0.9); poly([[-700, 230], [-160, 186], [170, 190], [420, 232]], '#84604f'); });
    lens(v, 0.8, () => { for (const [x, k] of [[330, 0.9], [396, 1.1], [-190, 1]]) olive(x, 220, k, now, '#74806a', '#5b6857'); });
    lens(v, 1, () => {
      flat(216, '#8f7359'); poly([[-1500, 236], [1900, 232], [1900, 1100], [-1500, 1100]], '#a3846a');
      poly([[-44, 214], [-14, 214], [20, 250], [70, 330], [130, 500], [-130, 500], [-84, 330], [-70, 250]], '#4f7f98'); for (let n = 0; n < 9; n++) { const u = mod(now * 0.22 + n / 9, 1), y = 218 + u * u * 120, w = 12 + u * 34; limb([[-30 + Math.sin(n * 2) * 8 - w * 0.4, y], [-30 + Math.sin(n * 2) * 8 + w * 0.4, y]], 'rgba(230,238,240,.42)', 1.8); }
      for (const [x, y, k] of [[-86, 246, 0.5], [32, 252, 0.45], [-66, 226, 0.35], [6, 228, 0.32], [330, 246, 0.6]]) rock(x, y, k, '#9a8474', '#7b6759');
      // 后面还在出城的人
      if (B.set !== 'kidronC') for (let n = 0; n < 12; n++) tiny(mod(n * 47 + now * 12, 620) - 180, 220 + (n % 3) * 3, 0.95, n, now * 5);
      const A = p.ark, dn = p.down, AX = 126, lx = B.set === 'kidronD' ? lerp(-330, AX, A) : lerp(-300, AX, A), go = moving(A, B.p.ark), face = B.set === 'kidronD' ? -1 : 1, C = B.set === 'kidronC';
      if (B.set !== 'kidron') {
        if (dn < 0.5 || go) carried(lx, 248, now, { k: 0.92, face, go: go ? 1 : 0, shine: 0.35, who: ['levite', 'levite2', 'levite', 'levite2'] });
        else { glow(AX, 214, 96, 0.4, '255,226,160'); [['levite', 48, 1], ['levite2', 210, -1]].forEach(([w, x, f], n) => { if (!C || x < 100) person(w, x, 240, { k: 0.92, face: f, breath: br(now, n), nod: 0.2 }); }); ark(AX, 250, 0.92, { shine: 0.35, pole: 78 }); }
        // 撒督、两个儿子
        const zx = C ? 214 : lx + (face > 0 ? 122 : -122); if (!C || p.z < 2.6) { person('zadok', zx, 250, { face: C ? 1 : go ? face : 1, step: go ? now * 5 : null, breath: br(now, 2), nod: 0.08 + p.tell * 0.12 }); }
        if (B.set === 'kidronD' || (C && p.tell > 0.2)) { fade(1, () => { person('ahimaaz', C ? 176 : lx + 150, 246, { k: 0.94, face: C ? 1 : -1, step: go ? now * 5 + 1 : null, breath: br(now, 1) }); person('jonathanp', C ? 152 : lx + 178, 248, { k: 0.94, face: C ? 1 : -1, step: go ? now * 5 + 2 : null, breath: br(now, 3) }); }); }
      }
      const w = moving(p.dx, B.p.dx); if (p.open > 0.02) S.above(262, 150, 0.3 * p.open, now);
      person('davidflee', p.dx, 252, { face: B.set === 'kidron' && w ? 1 : -1, step: w ? now * 5 : null, breath: br(now), lean: p.tell * 0.16, nod: p.open * -0.14 + 0.05, h1: p.open > 0.02 ? [lerp(8, 31, p.open), lerp(-42, -72, p.open)] : p.point > 0.02 ? [lerp(8, 38, p.point), lerp(-42, -70, p.point)] : p.tell > 0.02 ? [lerp(8, 33, p.tell), lerp(-42, -72, p.tell)] : null, h2: p.open > 0.02 ? [lerp(-5, 23, p.open), lerp(-40, -56, p.open)] : null });
      if (B.set === 'kidron') [['michal', -52], ['child', -84], ['ittai', -124], ['woman2', -160]].forEach(([q, o], n) => person(q, p.dx + o, 248, { k: q === 'child' ? 0.6 : 0.94, face: 1, step: w ? now * 5 + n : null, breath: br(now, n), nod: 0.3, h1: n % 2 ? null : [13, -84] }));
    });
  };
  const slope = (x) => 244 - (x - 200) * 0.24;
  /** 橄榄山的坡 */
  const hill = (now, v, { roll = 0, city = 1 } = {}) => {
    sky('dusk', v, now, { sun: [60, 116, 20], hills: ['#8a5a74', '#6d4a66'], y: 214 }); if (city) lens(v, 0.5, () => cityFar(-20, 226, 0.7, { w: '#b98d78', d: '#94695f', win: '#5a3a3a' }));
    lens(v, 1, () => { poly([[-1500, slope(-1500) - 14], [1900, slope(1900) - 14], [1900, 1300], [-1500, 1300]], '#7d6f55'); for (let n = 0; n < 9; n++) { const x = mod(n * 210 + RN[n] * 80 - roll * 0.9, 1900) - 700; olive(x, slope(x) - 12, 1 + RN[n + 9] * 0.3, now, '#75806a', '#5c6858'); }
      poly([[-1500, slope(-1500) - 6], [1900, slope(1900) - 6], [1900, slope(1900) + 26], [-1500, slope(-1500) + 26]], '#b9987a'); for (let n = 0; n < 60; n++) { const x = mod(RN[n] * 1900 - roll, 1900) - 700; box(x, slope(x) + 2 + RN[n + 70] * 20, 9 + RN[n] * 8, 2.4, 'rgba(96,66,54,.35)', 1); } for (let n = 0; n < 9; n++) { const x = mod(RN[n + 100] * 1900 - roll, 1900) - 700; rock(x, slope(x) + 44, 0.5 + RN[n] * 0.4, '#8f7a68', '#73604f'); } });
  };
  const veiled = (now, list, go) => list.forEach(([w, x, n]) => person(w, x, slope(x) + 12, { k: w.startsWith('kid') || w === 'child' ? 0.6 : 0.96, face: 1, step: go ? now * 4.2 + n : null, lean: 0.2, nod: 0.34, breath: br(now, n), h1: n % 2 ? [14, -80] : null }));
  const TRAIN = [['mourner1', 150, 1], ['mourner2', 112, 2], ['mourner3', 76, 3], ['mourner4', 38, 4], ['mourner2', 2, 5], ['mourner1', -34, 6]];
  const climb = ({ now, p, B }) => {
    const v = cam(p, now), long = B.set !== 'climb'; hill(now, v, { roll: now * 26 });
    lens(v, 1, () => { if (long) for (let n = 0; n < 16; n++) { const x = -60 - n * 22; tiny(x, slope(x) + 6, 2.1, n * 3 + 1, now * 4.2); } veiled(now, TRAIN, 1); const x = B.set === 'climbUp' ? 226 : 206; person('davidveil', x, slope(x) + 12, { face: 1, step: now * 4.2, lean: 0.22, nod: 0.36, breath: Math.sin(now * 5) * 0.6, h1: B.set === 'climb' ? [14, -84] : null }); });
  };
  /** 山顶 */
  const top = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [96, 88, 19], hills: ['#8a5a74', '#6d4a66'], y: 206 }); lens(v, 0.6, () => cityFar(40, 214, 0.8, { w: '#b98d78', d: '#94695f', win: '#5a3a3a' }));
    lens(v, 1, () => {
      poly([[-1500, 460], [-120, 268], [40, 238], [1900, 232], [1900, 1300], [-1500, 1300]], '#8a7a5a'); poly([[-140, 300], [20, 248], [420, 244], [1900, 250], [1900, 290], [300, 284], [60, 292]], '#b9987a'); olive(330, 238, 1.35, now, '#7f8a70', '#647058'); olive(424, 240, 1.1, now, '#75806a', '#5c6858');
      for (const [x, y, w, h, c] of [[262, 224, 22, 14, '#94806e'], [283, 226, 20, 13, '#a8937e'], [270, 213, 24, 12, '#b09b86']]) box(x, y, w, h, c, 4);
      const w = moving(p.dx, B.p.dx), sh = p.shake * Math.sin(now * 5) * 0.12 * (1 - ramp(s, 3, 4.4)), q = p.point, h = p.hold, yes = B.set === 'topC' ? Math.max(0, Math.sin(s * 3.4)) * 0.26 * ramp(s, 2.4, 3) * (1 - ramp(s, 5, 6)) : 0;
      person('davidveil', p.dx, 252, { face: q > 0.4 ? -1 : 1, step: w ? now * 4.4 : null, breath: br(now), lean: w ? 0.12 : 0.03, nod: 0.08 + sh, h1: q > 0.4 ? [lerp(10, 37, q), lerp(-44, -70, q)] : h > 0.02 ? [lerp(8, 36, h), lerp(-42, -56, h)] : p.shake > 0.02 ? [30, -52] : null });
      const X = p.hx; person('hushaitorn', X, 252, { face: -1, breath: br(now, 1), nod: 0.04 + yes, h1: h > 0.02 ? [lerp(8, 36, h), lerp(-42, -56, h)] : [16, -48], h2: h > 0.02 ? [lerp(-4, 32, h), lerp(-40, -50, h)] : null });
      poly([[X - 9, 173], [X - 1, 171], [X - 3, 186], [X - 6, 200]], '#a8714a'); limb([[X - 9, 173], [X - 6, 200], [X - 1, 171]], '#3f5239', 1.3); put(X - Math.sin(0.04 + yes) * 15, 154, 1, () => { for (const [u, y0, r] of [[4, -11, 3.6], [-1, -12, 4], [-5, -9.6, 3.2], [8, -8, 2.4]]) oval(u, y0, r, r * 0.6, '#7a5a40'); }, -yes);
    });
  };
  return {
    gate, gateB: gate, gateC: gate, gateD: gate, hall, hallB: hall, hallC: hall, far, farB: far, farC: far, farD: far, kidron, kidronB: kidron, kidronC: kidron, kidronD: kidron, climb, climbLong: climb, climbUp: climb, top, topB: top, topC: top,
    /** 两年以后，王亲了他 */
    kiss({ now, p }) { const v = cam(p, now); D.hall(v, now, { time: 'dusk', seat: 1 }); lens(v, 1, () => { const h = p.hug; person('absalom', 196, 244, { face: 1, lean: h * 0.16, nod: 0.36 + h * 0.1, breath: br(now, 1), h1: [lerp(8, 24, h), lerp(-42, -62, h)] }); person('davidking', lerp(262, 226, h), 244, { face: -1, lean: h * 0.14, nod: h * 0.3, breath: br(now), h1: [lerp(8, 26, h), lerp(-42, -74, h)], h2: [lerp(-4, 22, h), lerp(-40, -60, h)] }); }); },
    /** 战车和五十个人 */
    ride({ now, p }) {
      const v = cam(p, now), roll = now * 60; sky('day', v, now, { sun: [330, 44, 15], hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 0.6, () => D.town({ ...v, cx: v.cx + 0 }, 214, { time: 'day' }));
      lens(v, 1, () => { box(-1600, 206, 3600, 1000, '#d3b98a'); box(-1600, 206, 3600, 4, '#b0946a'); for (let n = 0; n < 11; n++) { const x = mod(n * 82 - roll, 902) - 220; if (n % 3 === 0) house(x, 214, 1, 0); else tiny(x, 218, 1.7, n); if (n % 3 === 1) tiny(x + 24, 219, 1.6, n + 4); }
        for (let n = 0; n < 26; n++) box(mod(RN[n] * 1400 - roll * 1.4, 1400) - 500, 244 + RN[n + 30] * 40, 16, 2.4, 'rgba(120,90,56,.35)', 1);
        for (let n = 0; n < 14; n++) { const c = n % 7, r = Math.floor(n / 7); person('runner', 262 + c * 34 + r * 15, 236 + r * 14, { k: 0.72, face: 1, step: now * 10 + n * 1.7, lean: 0.2, h1: [15, -58], h2: [-12, -50] }); }
        chariot(112, 254, 0.92, now, 1, () => person('absalom', 0, 0, { face: 1, breath: 0, lean: 0.05, h1: [22, -60], h2: [18, -56] })); for (let n = 0; n < 5; n++) oval(70 - n * 24, 250 - n * 3, 14 + n * 4, 6 + n * 1.6, `rgba(240,222,184,${0.5 - n * 0.09})`); });
    },
    /** 坡上的王宫，门关着 */
    palace({ now, p }) { const v = cam(p, now); D.front(v, now, { time: 'dawn', open: 0 }); lens(v, 1, () => { oval(76, 196, 10, 13, '#a8764a', 0.2); person('man', 90, 266, { face: 1, nod: -0.24, breath: br(now), h1: [20, -48] }); }); },
    /** 探子往四面去；山头上的羊角号 */
    scouts({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 24, 10], hills: ['#2b3058', '#252a4c'], y: 176 });
      lens(v, 0.8, () => { S.ridge(212, 22, '#333a5e', 0.012, 2); for (const [x, y, n, f] of [[60, 200, 4, -1]]) { const X = x + f * mod(now * 9, 160); tiny(X, y - 2, 1.5, n, now * 9); } });
      lens(v, 1, () => { flat(236, '#232a45'); poly([[-1500, 262], [100, 250], [300, 258], [1900, 246], [1900, 268], [300, 282], [100, 272], [-1500, 288]], '#4a4a68'); 
        // 山头上的人和羊角号
        poly([[206, 250], [262, 178], [300, 168], [356, 172], [430, 250]], '#2c3352'); for (let n = 0; n < 3; n++) { const x = mod(now * 40 + n * 210, 640) - 120; person('runner', x, 262, { k: 0.9, face: 1, step: now * 9 + n * 2, lean: 0.24, h1: [16, -58], h2: [-10, -50] }); } person('mourner4', 306, 172, { k: 0.86, face: -1, breath: br(now), nod: -0.16, h1: [25, -86], h2: [18, -78] }); put(294, 88, 1, () => { K.g.beginPath(); K.g.moveTo(4, 0); K.g.quadraticCurveTo(-14, 4, -26, -16); K.g.lineTo(-38, -10); K.g.quadraticCurveTo(-20, 14, 5, 5); K.g.closePath(); K.g.fillStyle = '#e3cf9f'; K.g.fill(); limb([[-26, -16], [-38, -10]], '#b99a62', 2.4); }); });
    },
    /** 二百个客人 */
    pilgrim({ now, p }) {
      const v = cam(p, now), roll = now * 22; sky('day', v, now, { sun: [320, 46, 15], hills: ['#a9b596', '#8c9f78'], y: 200 });
      lens(v, 1, () => { flat(210, '#b3b07c'); poly([[-1500, 232], [1900, 226], [1900, 268], [-1500, 274]], '#dcc594'); for (let n = 0; n < 7; n++) { const x = mod(n * 190 - roll, 1330) - 380; (n % 2 ? S.palm : olive)(x, 220, 0.9, now); }
        for (let n = 0; n < 24; n++) tiny(158 - Math.floor(n / 3) * 40 - (n % 3) * 12, 236 + (n % 3) * 6, 1.7, n, now * 5); person('woman', 176, 256, { k: 0.95, face: 1, step: now * 5, h1: [18, -56], breath: 0 }); person('brother2', 214, 254, { k: 0.95, face: 1, step: now * 5 + 2 }); S.sheep(248, 258, 0.9, now); chariot(290, 254, 0.8, now, 1, () => person('absalom', 0, 0, { face: 1, h1: [22, -60], h2: [18, -56] })); });
    },
    hebron: (a) => hebron(a), hebronB: (a) => hebron(a),
    /** 关上城门就可以守 */
    walls({ now, p }) { const v = cam(p, now); D.gate(v, now, { time: 'day', open: p.open }); lens(v, 1, () => { for (const [x, y] of [[146, 12], [166, 12], [294, 12], [314, 12]]) soldier(x, y, 1.9, '#4f5a76', '#a0653f'); for (const x of [-60, -10, 40, 84, 372, 420]) soldier(x, 88, 1.9, '#4f5a76', '#a0653f'); person('guard', 162, 242, { face: 1, breath: br(now) }); person('guard', 300, 242, { face: -1, breath: br(now, 2) }); for (const x of [150, 312]) { limb([[x, 242], [x, 122]], '#6b4a34', 3); poly([[x - 4, 124], [x, 106], [x + 4, 124]], '#cfd6da'); } }); },
    /** 傍晚的屋顶，家家有人 */
    roofs({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'day', wall: 0 }); lens(v, 0.6, () => { for (const [x, y, n] of [[214, 176, 1], [226, 177, 2], [286, 178, 4], [120, 178, 3], [168, 196, 7]]) tiny(x, y, 0.62, n); }); },
    /** 全家走出王宫 */
    leave({ s, now, p, B }) { const v = cam(p, now); D.front(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { [[178, 'woman'], [200, 'woman2'], [222, 'maid'], [244, 'woman']].forEach(([x, w], n) => person(w, x, 224, { k: 0.78, face: 1, breath: br(now, n), nod: 0.2 })); const g = p.go, w = moving(p.go, B.p.go * 1) && Math.abs(p.go - B.p.go) > 0.01; [['michal', 0], ['child', -34], ['servant', -66], ['woman2', -100]].forEach(([q, o], n) => person(q, lerp(214, 362, g) + o * 0.9, 258, { k: q === 'child' ? 0.6 : 0.95, face: 1, step: s < 3.2 ? now * 5 + n : null, breath: br(now, n), nod: 0.16, h1: n % 2 ? null : [16, -52] })); person('davidflee', lerp(250, 398, g), 260, { face: 1, step: s < 3.2 ? now * 5 : null, nod: 0.2, breath: br(now) }); }); },
    /** 走着出城 */
    out({ s, now, p }) { const v = cam(p, now); D.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const g = cl(s / 7), X = lerp(226, 300, g); for (let n = 0; n < 10; n++) tiny(222 + (n % 4) * 8, 236 - Math.floor(n / 4) * 5, 1.5, n, now * 5); [['servant', -112], ['woman2', -80], ['child', -56], ['michal', -34]].forEach(([q, o], n) => { const x = X + o, k = cl((x - 150) / 60, 0.0, 1); person(q, x, 246 + n * 2, { k: q === 'child' ? 0.6 : 0.95, face: 1, step: now * 5 + n, nod: 0.18 }); }); person('davidflee', X, 256, { face: 1, step: now * 5, nod: 0.16, lean: 0.06 }); }); },
    /** 当年：在约柜前面跳舞 */
    dance({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 44, 16], hills: ['#b3b58c', '#9aa475'], y: 190 }); lens(v, 0.7, () => cityFar(330, 214, 1.05));
      lens(v, 1, () => { flat(214, '#cfb683'); poly([[-1500, 240], [1900, 234], [1900, 1100], [-1500, 1100]], '#dcc594'); crowd(-160, 460, 222, 6, 24, 1.5, null, 40);
        carried(96, 250, now, { k: 0.9, face: 1, go: 1, shine: 0.6, who: ['levite', 'levite2', 'levite', 'levite2'] }); const j = Math.abs(Math.sin(now * 4)) * 13, t = Math.sin(now * 4); person('david', 264, 252 - j, { face: Math.sin(now * 1.3) > 0 ? 1 : -1, step: now * 4, lean: t * 0.12, nod: -0.16, h1: [18 + t * 6, -112], h2: [-20 + t * 5, -108] }); oval(264, 256, 20 - j * 0.6, 3, 'rgba(110,80,50,.28)'); person('woman', 338, 250, { face: -1, breath: br(now), h1: [20, -84 - Math.sin(now * 6) * 4], h2: [15, -84 + Math.sin(now * 6) * 4] }); });
    },
    /** 赤着的脚 */
    feet({ now, p }) { const v = cam(p, now); hill(now, v, { roll: now * 20 }); lens(v, 1, () => { person('mourner1', 134, slope(134) + 12, { face: 1, step: now * 3.4 + 1.4, lean: 0.2, nod: 0.3 }); person('davidveil', 206, slope(206) + 12, { face: 1, step: now * 3.4, lean: 0.24, nod: 0.4, h1: [15, -82] }); for (let n = 0; n < 5; n++) { const u = mod(now * 0.5 + n * 0.2, 1); oval(196 - u * 34, slope(196) + 12 - u * 9, 3 + u * 5, 2 + u * 2, `rgba(226,200,164,${0.4 * (1 - u)})`); } }); },
    /** 有人赶上来，说了一个名字 */
    climbB({ now, p, B }) { const v = cam(p, now); hill(now, v, { roll: 330 }); lens(v, 1, () => { const w = moving(p.rx, B.p.rx) && B.p.rx > p.rx, q = p.pray; veiled(now, [['mourner2', 68, 2], ['mourner3', 30, 3], ['mourner4', -8, 4]], 0); person('runner', p.rx, slope(p.rx) + 14, { face: 1, step: w ? now * 9 : null, lean: w ? 0.26 : 0.14, breath: br(now) + Math.sin(now * 6) * 0.6, h1: w ? [16, -58] : q > 0.3 ? null : [30, -60], h2: w ? [-10, -50] : null }); if (q > 0.02) S.above(212, 140, 0.22 * q, now); person('davidveil', 212, slope(212) + 12, { face: q > 0.3 ? 1 : -1, breath: br(now), nod: lerp(0.12, -0.26, q), h1: q > 0.02 ? [lerp(8, 27, q), lerp(-42, -106, q)] : null, h2: q > 0.02 ? [lerp(-4, 17, q), lerp(-40, -110, q)] : null }); }); },
    /** 从前：亚希多弗替大卫出主意 */
    counsel({ now, p }) { const v = cam(p, now); D.hall(v, now, { time: 'night' }); lens(v, 1, () => { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.16, nod: 0.1 }); person('ahithophel', 252, 244, { face: 1, breath: br(now, 1), lean: 0.1, nod: 0.06, h1: [32, -66 - Math.sin(now * 1.8) * 3] }); }); },
    /** 两个腿快的年轻人 */
    sons({ now, p }) { const v = cam(p, now), roll = now * 70; sky('night', v, now, { sun: [310, 34, 11], hills: ['#2b3058', '#252a4c'], y: 196 }); lens(v, 0.6, () => cityFar(-60, 206, 0.75, { w: '#4a4a6c', d: '#383a5a', win: '#ffcf82', lit: 1 })); lens(v, 1, () => { flat(216, '#262e49'); poly([[-1500, 244], [1900, 238], [1900, 276], [-1500, 282]], '#4d4d6c'); for (let n = 0; n < 9; n++) { const x = mod(n * 170 - roll, 1530) - 520; (n % 2 ? bush : rock)(x, 238, 0.8, '#34405a', '#2b3550'); } for (let n = 0; n < 24; n++) box(mod(RN[n] * 1400 - roll, 1400) - 500, 250 + RN[n + 30] * 24, 12, 2, 'rgba(200,205,235,.16)', 1); person('jonathanp', 160, 262, { face: 1, step: now * 10 + 1.5, lean: 0.26, h1: [18, -60], h2: [-13, -52] }); person('ahimaaz', 232, 264, { face: 1, step: now * 10, lean: 0.28, h1: [18, -60], h2: [-13, -52] }); }); },
    /** 户筛一个人往城里去 */
    down({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 104, 19], hills: ['#8a5a74', '#6d4a66'], y: 196 }); lens(v, 0.6, () => cityFar(96, 208, 1.25, { w: '#b98d78', d: '#94695f', win: '#5a3a3a', lit: 1 })); lens(v, 1, () => { poly([[-1500, 262], [40, 256], [220, 236], [420, 196], [1900, -100], [1900, 1300], [-1500, 1300]], '#7d6f55'); poly([[-60, 276], [70, 262], [230, 240], [420, 204], [440, 226], [250, 268], [110, 296]], '#b9987a'); olive(372, 214, 1.3, now, '#75806a', '#5c6858'); olive(-50, 262, 1, now, '#75806a', '#5c6858'); const u = cl(s / 7), x = lerp(292, 176, u), y = lerp(246, 270, u); person('hushaitorn', x, y, { k: lerp(1, 0.84, u), face: -1, step: now * 4.4, nod: 0.12 }); }); },
    /** 一个人从东门进，一队人从另一头进 */
    both({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [56, 100, 19], hills: ['#8a5a74', '#6d4a66'], y: 196 });
      lens(v, 1, () => { flat(222, '#8f7359'); poly([[-1500, 244], [1900, 240], [1900, 268], [-1500, 272]], '#b9987a'); put(0, 0, 1, () => cityFar(206, 236, 1.12, { w: '#c0937a', d: '#9a6d60', win: '#5a3a3a', lit: 1 })); box(320, 200, 26, 44, '#4a2f2a', 8);
        const u = ramp(s, 0, 3.4), h = lerp(392, 336, u); person('hushaitorn', h, 250, { k: 0.46, face: -1, step: u < 1 ? now * 5 : null, nod: 0.12, breath: br(now) }); box(50, 200, 26, 44, '#4a2f2a', 8);
        const q = cl((s - 2) / 7), X = lerp(-190, -8, q); for (let n = 0; n < 12; n++) { const x = X + 66 + (n % 6) * 14 + Math.floor(n / 6) * 6; if (x < 70) person('runner', x, 250 + Math.floor(n / 6) * 6, { k: 0.38, face: 1, step: now * 10 + n * 1.7, lean: 0.2, h1: [15, -58], h2: [-12, -50] }); } chariot(X, 258, 0.46, now, 1, () => person('absalom', 0, 0, { face: 1, h1: [22, -60], h2: [18, -56] })); });
    },
  };
  /** 希伯仑：祭坛、席子、越来越多的人 */
  function hebron({ s, now, p, B }) {
    const v = cam(p, now); sky('day', v, now, { sun: [70, 46, 15], hills: ['#a9b596', '#8c9f78'], y: 190 });
    lens(v, 0.8, () => { for (const [x, k] of [[-90, 1], [-20, 1.2], [420, 1.1], [490, 0.9]]) house(x, 214, k); });
    lens(v, 1, () => { flat(210, '#c2b07c'); const m = p.many; for (let n = 0; n < 70; n++) { const on = cl(m * 84 - n); if (on <= 0) continue; const r = Math.floor(n / 24); tiny(-190 + (n % 24) * 34 + (r % 2) * 16, 214 + r * 7, 1.15 * on + r * 0.12, n * 3); }
      S.altar(120, 244, 1.2, now, 28); for (let n = 0; n < 7; n++) { const u = mod(now * 0.1 + n / 7, 1); oval(120 + Math.sin(u * 5 + n) * 10 + u * 30, 168 - u * 150, 8 + u * 20, 6 + u * 12, `rgba(240,234,222,${0.42 * (1 - u)})`); }
      person('man', 62, 246, { face: 1, breath: br(now, 3), nod: 0.14 }); box(226, 244, 146, 7, '#a83f4c', 3); limb([[228, 250], [370, 250]], '#f0b451', 2);
      if (B.set === 'hebron') { person('absalom', 232, 246, { face: 1, breath: br(now), h1: [34, -62] }); const u = ramp(s, 1.6, 5.4); person('runner', lerp(286, 470, u), 252, { face: s > 1.5 ? 1 : -1, step: s > 1.6 && u < 1 ? now * 9 : null, lean: s > 1.6 ? 0.22 : 0.3, breath: br(now, 1) }); } else { box(258, 232, 30, 12, '#8f5634', 3); box(312, 232, 30, 12, '#8f5634', 3); person('absalom', 270, 248, { face: 1, sit: 1, seat: 17, lean: 0.12, breath: br(now), nod: 0.08 }); person('ahithophel', 332, 248, { face: -1, sit: 1, seat: 17, lean: 0.14, breath: br(now, 1), nod: 0.04, h1: [29, -46 - Math.sin(now * 1.8) * 3] }); } });
  }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
