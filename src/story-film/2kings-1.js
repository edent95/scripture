// 《列王纪下》第 1 章，「讲成故事」的写法：摔伤的王想知道自己能不能活，派人去问外国的神；以利亚坐在山顶上，三队兵上来叫他下去，只有第三个队长跪下来。
// 人物长相在 bible-stage.js / kings-stage.js；p 里的 cx、cy、z 是镜头，B.p.m 是这个布景正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { IVORY, KINGS_FOLK, WALL, kingsStage } from './kings-stage.js';

const BED = { cx: 220, cy: 150, z: 1.05, m: 0 }, SLOPE = { cx: 200, cy: 140, z: 0.95, m: 0 }, TOP = { cx: 200, cy: 160, z: 1.15, m: 0 };
const START = {
  throne: { cx: 230, cy: 140, z: 0.95, m: 0 }, throneNext: { cx: 230, cy: 140, z: 0.95, m: 1 },
  moab: { cx: 200, cy: 150, z: 0.95 },
  lattice: { cx: 150, cy: 150, z: 1.1 },
  fall: { cx: 330, cy: 70, z: 1.5 },
  bed: BED, bedBack: { ...BED, m: 2, cx: 170 }, bedNight: { ...BED, m: 5 }, bedLast: { ...BED, m: 6 }, bedEmpty: { ...BED, m: 9, cx: 260, z: 1.3 },
  road: { cx: 180, cy: 150, z: 1.05, m: 0 }, meet: { cx: 190, cy: 150, z: 0.95, m: 1 }, leave: { cx: 220, cy: 150, z: 1.05, m: 0 },
  call: { cx: 200, cy: 150, z: 1.0, m: 0 }, man: { cx: 200, cy: 170, z: 1.4, m: 3 },
  slope: { ...SLOPE, m: 0 }, slope2: { ...SLOPE, m: 3 }, slope3: { ...SLOPE, m: 5 }, slopeDown: { ...SLOPE, m: 6, z: 1.1 },
  top: TOP, topAlone: { ...TOP, m: 2 }, top2: { ...TOP, m: 3 }, top3: { ...TOP, m: 4 },
  path: { cx: 180, cy: 160, z: 1.05, m: 0 },
  book: { cx: 200, cy: 150, z: 1.3 },
};
export const BEATS = chain(START, [
  ['亚哈死了，王位传给', 'throne', 7, { cx: 280, cy: 156, z: 1.45 }],
  ['死海东边的摩押', 'moab', 7, { cx: 226, cy: 160, z: 1.25 }],
  ['亚哈谢住在都城撒玛利亚', 'lattice', 7, { cx: 126, cy: 138, z: 1.7 }],
  ['有一天，他从窗格里', 'fall', 6, { cx: 330, cy: 190, z: 1.25 }],
  ['他没有摔死，可是', 'bed', 7, { cx: 230, cy: 152, z: 1.3 }],
  ['他叫来使者', 'bed', 7, { m: 1, cx: 196, cy: 158, z: 1.2 }],
  ['使者们上了路', 'road', 7, { cx: 216, cy: 148, z: 0.95 }],
  ['以色列有一个人，专门替', 'call', 7, { cx: 210, cy: 160, z: 1.35 }],
  ['耶和华的使者对他说：「起来', 'call', 7, { m: 1, cx: 206, cy: 116, z: 0.95 }],
  ['要带去的，先是一句', 'call', 7, { m: 1, cx: 216, cy: 172, z: 1.9 }],
  ['以利亚系紧腰上的皮带', 'call', 6, { m: 2, cx: 214, cy: 172, z: 1.55 }],
  ['王的使者走到半路', 'meet', 7, { cx: 206, cy: 158, z: 1.2 }],
  ['他把话说完，就走开了', 'meet', 7, { m: 2, cx: 170, cy: 170, z: 1.5 }],
  ['王听见楼梯上有脚步声', 'bedBack', 6, { cx: 250, cy: 160, z: 1.35 }],
  ['有一个人上来迎着我们', 'bedBack', 6, { m: 3, cx: 180, cy: 156, z: 1.15 }],
  ['他们把那句问话说了一遍', 'bedBack', 6, { m: 3, cx: 96, cy: 164, z: 1.9 }],
  ['「你不会从上面下来了', 'bedBack', 6, { m: 3, cx: 306, cy: 176, z: 2.1 }],
  ['屋里很静。王没有问', 'bedBack', 6, { m: 4, cx: 220, cy: 150, z: 1.05 }],
  ['是个多毛的人', 'man', 6, { cx: 204, cy: 186, z: 2.0 }],
  ['王闭上了眼睛', 'bedBack', 7, { m: 7, cx: 300, cy: 172, z: 1.7 }],
  ['要叫一个人来', 'slope', 8, { cx: 170, cy: 150, z: 1.05 }],
  ['以利亚正坐在山顶上', 'slope', 6, { m: 1, cx: 262, cy: 92, z: 2.2 }],
  ['五十夫长走上去，站在', 'top', 7, { cx: 196, cy: 162, z: 1.3 }],
  ['以利亚没有站起来', 'top', 6, { cx: 252, cy: 182, z: 2.1 }],
  ['火从天上降了下来', 'slope', 7, { m: 2, cx: 190, cy: 118, z: 0.95 }],
  ['五十一个人都没有了', 'slope', 7, { m: 7, cx: 150, cy: 168, z: 2.0 }],
  ['以利亚还坐在那里', 'topAlone', 6, { cx: 214, cy: 146, z: 0.95 }],
  ['王又派了五十个兵', 'slope2', 7, { cx: 140, cy: 176, z: 1.35 }],
  ['他带来的话跟上一次', 'top2', 6, { cx: 176, cy: 168, z: 1.6 }],
  ['上帝的火又从天上降下来', 'slope2', 7, { m: 4, cx: 180, cy: 130, z: 1.05 }],
  ['王躺在楼上，听着', 'bedNight', 7, { cx: 214, cy: 146, z: 1.05 }],
  ['王第三次派人', 'slope3', 7, { cx: 130, cy: 170, z: 1.2 }],
  ['这个五十夫长走到半山腰', 'path', 7, { cx: 206, cy: 160, z: 1.15 }],
  ['王的命令就在他嘴边', 'path', 7, { m: 1, cx: 130, cy: 164, z: 1.4 }],
  ['他把长矛放在地上', 'path', 7, { m: 2, cx: 226, cy: 186, z: 1.7 }],
  ['愿我的性命和你这五十个', 'top3', 7, { cx: 214, cy: 172, z: 1.5 }],
  ['他知道前面两队人', 'top3', 8, { cx: 196, cy: 196, z: 2.2 }],
  ['山上静静的', 'top3', 6, { cx: 180, cy: 146, z: 0.92 }],
  ['耶和华的使者对以利亚说', 'top3', 7, { m: 5, cx: 230, cy: 120, z: 1.05 }],
  ['以利亚站了起来', 'top3', 6, { m: 6, cx: 226, cy: 166, z: 1.5 }],
  ['五十夫长听见脚步声', 'slopeDown', 8, { cx: 170, cy: 160, z: 1.35 }],
  ['这一回，楼梯上有了', 'bedLast', 6, { cx: 150, cy: 154, z: 1.25 }],
  ['以利亚把话当面说了', 'bedLast', 7, { m: 8, cx: 216, cy: 158, z: 1.4 }],
  ['然后是使者带回来过的', 'bedLast', 8, { m: 8, cx: 296, cy: 176, z: 2.1 }],
  ['亚哈谢死了，正如', 'bedEmpty', 7, { cx: 300, cy: 170, z: 1.7 }],
  ['他没有儿子，王位', 'throneNext', 6, { cx: 280, cy: 150, z: 1.35 }],
  ['他做过的别的事', 'book', 6, { cx: 200, cy: 176, z: 2.0 }],
  ['以利亚出了城', 'leave', 9, { m: 3, cx: 196, cy: 142, z: 0.92 }],
]);

const Q = (b, m) => ({ ...FOLK[b], ...m }), NG = { ...KINGS_FOLK.northguard, crown: 0 };
const MORE = {
  ...KINGS_FOLK,
  ahaziah: Q('ahab', { skin: '#a56b45', beard: undefined, cloth: '#8f3f6a', top: '#8f3f6a', shade: '#6d2e50' }), // 和 1kings-22.js 同一个长相
  ahaziahbed: Q('ahab', { skin: '#a56b45', beard: undefined, cloth: '#e9dcc4', top: '#e9dcc4', shade: '#c9b99a', sash: '#8f3f6a', crown: 1 }), // 在床上：同一个人，穿里衣、还戴着冠
  joram: { ...FOLK.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, // 以色列王约兰，和本书第 6–8 章的 king 同一个长相
  mesha: Q('man', { skin: '#94603d', hair: '#4a3a30', beard: '#4a3a30', cloth: '#a8622f', top: '#a8622f', shade: '#7f4820', sash: '#efe0bd', wrap: '#efe0bd', band: '#7a2f2a' }),
  mess1: Q('servant', { cloth: '#cfa964', top: '#cfa964', shade: '#a78446', sash: '#6f3a5a', beard: '#1d1518' }), mess2: Q('servant', { cloth: '#7f93a4', top: '#7f93a4', shade: '#60727f', sash: '#6f3a5a' }),
  cap1: { ...NG, turban: '#d8b054', sash: '#c2413c', armour: 1 }, cap2: { ...NG, skin: '#a26a44', cloth: '#7f4a3a', top: '#7f4a3a', shade: '#5f362a', turban: '#d8b054', sash: '#e0c07a', beard: '#5a3a2a', armour: 1 }, cap3: { ...NG, skin: '#a56b45', cloth: '#4f6a5a', top: '#4f6a5a', shade: '#3a5044', turban: '#d8b054', sash: '#e9dcc0', beard: '#4a3a34', armour: 1 },
};
// 以利亚的外衣照抄 1kings-19.js
const CLOAK = '#54402e', CLOAK2 = '#3d2d20', WOOD = '#8a5a34';

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, sky, flat, ridge, rock, bush, sheep, donkey, soldier, above } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, wrap = (x) => ((x % 1) + 1) % 1;
  /** 以利亚的毛外衣：披在背后（先画它，再画人） */
  const cape = (x, y, f = 1, k = 1, sway = 0) => put(x, y, k, () => { poly([[8, -88], [-11, -88], [-17, -66], [-20 - sway, -18], [-6 - sway * 0.6, -14], [4, -40]], CLOAK); poly([[-11, -88], [-17, -66], [-20 - sway, -18], [-14 - sway, -16], [-10, -64]], CLOAK2); for (let n = 0; n < 5; n++) limb([[-16 - sway + n * 3, -16], [-16.5 - sway + n * 3, -11]], CLOAK2, 1.6); }, 0, f);
  const elijah = (x, y, { k = 1, face = 1, step = null, ...o } = {}) => { cape(x, y, face, k, step === null ? 0 : 5 + Math.sin(step) * 3); person('elijah', x, y, { k, face, step, ...o }); put(x, y, k, () => limb([[-11, -84], [0, -78], [11, -83]], CLOAK, 6), 0, face); };
  /** 坐着的以利亚，朝左；外衣披着垂到石头上 */
  const seated = (x, y, k, o = {}) => { put(x, y, k, () => { poly([[-9, -58], [12, -60], [22, -38], [26, -8], [2, -6], [-4, -24]], CLOAK); poly([[12, -60], [22, -38], [26, -8], [18, -7], [14, -36]], CLOAK2); }); person('elijah', x, y, { k, face: -1, sit: 1, seat: 24, ...o }); };
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#d8b777', 2.4); poly([[x - 3.4, y - h], [x, y - h - 12], [x + 3.4, y - h]], '#cfd6da'); };
  const lattice = (x, y, w, h, gone) => { for (let n = 0; n <= 6; n++) { const px = x + (w * n) / 6; if (gone && n > 1 && n < 5) { limb([[px, y], [px + (n - 3) * 2, y + 9 + RN[n] * 8]], WOOD, 3); limb([[px, y + h], [px + 2, y + h - 6 - RN[n + 4] * 9]], WOOD, 3); } else limb([[px, y], [px, y + h]], WOOD, 3); } for (let n = 0; n <= 5; n++) { const py = y + (h * n) / 5; if (gone && n > 0 && n < 5) { limb([[x, py], [x + 11 + RN[n + 9] * 6, py + 3]], WOOD, 3); limb([[x + w, py], [x + w - 11 - RN[n + 19] * 6, py + 2]], WOOD, 3); } else limb([[x, py], [x + w, py]], WOOD, 3); } };

  const seatedKing = (who, now, o = {}) => person(who, IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, breath: br(now), ...o });
  /** 王躺靠在床上，朝左；dead 1 = 床空了。床从 226 到 386，枕头在右 */
  const inBed = (now, { lean = -0.42, nod = 0.24, h1 = [22, -12], h2 = [14, -10] } = {}) => { person('ahaziahbed', 330, 208, { face: -1, sit: 1, seat: 14, lean, nod, breath: br(now), h1, h2 }); poly([[232, 206], [238, 192], [262, 186], [300, 184], [336, 188], [344, 200], [342, 224], [230, 224]], '#2f6b6a'); poly([[262, 186], [300, 184], [290, 224], [262, 224]], '#275a59'); limb([[232, 222], [341, 222]], '#f0b451', 2.4); };
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, time = m === 5 || m === 6 || m === 8 ? 'night' : m === 9 ? 'dawn' : 'dusk'; G.ivory(v, now, { time, seat: 'bed' });
    lens(v, 1, () => {
      lattice(82, 68, 60, 64, 1); limb([[70, 238], [88, 234]], WOOD, 3); limb([[96, 243], [110, 240]], WOOD, 3);
      if (m === 9) { G.crown(290, 197, 0.95, -0.06); return; }
      inBed(now, m === 1 ? { lean: -0.12, nod: 0.1, h1: [34, -50] } : m === 2 ? { lean: lerp(-0.42, -0.1, ramp(s, 0.5, 2)), nod: 0 } : m === 3 ? { lean: -0.2, nod: 0.05 } : m === 4 ? { lean: -0.08, nod: 0.05, h1: [32, -44] } : m === 7 ? { lean: -0.46, nod: 0.5 } : m === 5 ? { lean: -0.45, nod: 0.05 } : m >= 6 ? { lean: -0.3, nod: 0.05 } : {});
      if (m === 1) { person('mess1', 146, 242, { lean: 0.22, nod: 0.14, breath: br(now) }); person('mess2', 104, 244, { lean: 0.18, nod: 0.12, breath: br(now, 2) }); person('mess2', 62, 243, { lean: 0.2, nod: 0.12, k: 0.97 }); }
      if (m === 2) { const u = ramp(s, 1.4, 5); person('mess1', lerp(-40, 116, u), 242, { step: u < 1 ? now * 6 : null }); person('mess2', lerp(-84, 72, u), 244, { step: u < 1 ? now * 6 + 1 : null }); }
      if (m === 3 || m === 4 || m === 7) { person('mess1', 116, 242, { nod: m === 3 ? 0.26 : 0.14, breath: br(now), h1: m === 4 ? undefined : [16, -58] }); person('mess2', 72, 244, { nod: 0.34, breath: br(now, 2) }); }
      if (m === 6) { const u = ramp(s, 0.4, 4.4); elijah(lerp(-60, 150, u), 243, { step: u < 1 ? now * 5 : null }); person('cap3', lerp(-130, 50, u), 244, { step: u < 1 ? now * 5 + 2 : null, nod: 0.2 }); }
      if (m === 8) { elijah(168, 243, { breath: br(now), h1: [30, -58 + Math.sin(now * 1.7) * 2] }); person('cap3', 50, 244, { nod: 0.3 }); }
    });
  };
  const roadSet = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, time = m === 3 ? 'dusk' : 'day'; G.hills(v, now, { time, village: m === 0 || m === 3 ? 1 : 0, dry: 0.35 });
    lens(v, 1, () => {
      poly([[-1600, 252], [1900, 244], [1900, 262], [-1600, 278]], time === 'dusk' ? '#a8745c' : '#dcc58e');
      if (m === 0) { const x = lerp(330, 60, cl(s / 7)); donkey(x + 64, 258, 0.9, now, { face: -1, load: 1, go: 1 }); person('mess1', x, 260, { face: -1, step: now * 6, h1: [18, -50] }); person('mess2', x - 38, 259, { face: -1, step: now * 6 + 1 }); person('mess2', x + 116, 261, { face: -1, step: now * 6 + 2, k: 0.97 }); }
      if (m === 1) { const u = ramp(s, 0, 2.4), st = u < 1 ? now * 6 : null; elijah(112, 258, { breath: br(now), h1: [10, -44] }); person('mess1', lerp(330, 216, u), 259, { face: -1, step: st, lean: -0.06 * u }); person('mess2', lerp(372, 258, u), 260, { face: -1, step: st }); donkey(lerp(430, 316, u), 258, 0.9, now, { face: -1, load: 1, go: u < 1 ? 1 : 0 }); }
      if (m === 2) { const x = lerp(112, -40, cl(s / 6)); elijah(x, 258, { face: -1, step: now * 5 }); const t = s > 2.2; person('mess1', 206, 259, { face: t ? 1 : -1, nod: 0.12, h1: [18, -54] }); person('mess2', 250, 260, { face: -1, nod: 0.08, h1: [16, -56] }); donkey(316, 258, 0.9, now, { face: -1, load: 1 }); }
      if (m === 3) { const x = lerp(250, 90, cl(s / 9)); elijah(x, 258, { face: -1, step: now * 4.6 }); limb([[x - 18, 204], [x - 18, 260]], WOOD, 3); for (let n = 0; n < 9; n++) { const a = now * 3 + n * 0.7, y = 252 - n * 8, w = 4 + n * 2.6; limb([[x - 116 + Math.cos(a) * w, y], [x - 116 + Math.cos(a + 0.9) * w, y - 2], [x - 116 + Math.cos(a + 1.8) * w, y]], 'rgba(244,214,170,.55)', 2); } }
    });
  };
  const callSet = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: m === 3 ? 'dusk' : 'dawn', village: 0, dry: 0.5 });
    lens(v, 1, () => {
      if (m === 1) above(214, 236, 1, now); rock(224, 250, 1.25, '#a88d78', '#8a7060');
      if (m === 0) seated(216, 250, 1, { nod: 0.16, breath: br(now), h1: [22, -36] });
      if (m === 1) seated(216, 250, 1, { nod: -0.28, lean: -0.05, breath: br(now), h1: [18, -36] });
      if (m === 2) { const u = ramp(s, 0, 1), w = ramp(s, 3.4, 6); elijah(lerp(214, 250, w), 252, { step: w > 0 ? now * 5 : null, nod: 0.28 * (1 - w), h1: w > 0 ? undefined : [lerp(14, 9, u), -50], h2: w > 0 ? undefined : [lerp(-8, 3, u), -50] }); }
      if (m === 3) { elijah(204, 252, { breath: br(now), h1: [18, -58] }); limb([[222, 254], [222, 150]], WOOD, 3.4); }
    });
  };

  // ── 山 ──
  const RIDGE = [[-1500, 420], [-160, 262], [-40, 240], [60, 186], [150, 128], [214, 94], [300, 90], [352, 126], [430, 196], [560, 250], [1900, 420]];
  const TROOP = [[162, 156], [104, 206], [40, 246]]; // 三队人停下的地方
  /** 烧黑的一片地：边上淡，中间深，还有几根歪着的长矛 */
  const burnt = (x, y, k, now, n0) => { for (const [q, c] of [[1, 'rgba(58,42,44,.34)'], [0.78, 'rgba(48,34,38,.5)'], [0.5, 'rgba(38,27,32,.6)']]) for (const [a, b, r] of [[-30, 3, 26], [-8, -5, 30], [20, -2, 30], [38, 6, 20], [4, 9, 34]]) oval(x + a * k * q, y + b * k * q, r * k * q, r * 0.36 * k * q, c); for (let n = 0; n < 9; n++) limb([[x + (RN[n] - 0.5) * 66 * k, y + (RN[n + 9] - 0.5) * 24 * k], [x + (RN[n] - 0.5) * 66 * k + 5 * k, y + (RN[n + 9] - 0.5) * 24 * k - 2]], 'rgba(30,20,26,.6)', 2 * k); for (let n = 0; n < 4; n++) { const u = wrap(now * 0.09 + n / 4 + n0); oval(x + (n - 1.5) * 18 * k + Math.sin(now * 0.6 + n) * 4 + u * 14, y - 6 - u * 58 * k, (4 + u * 9) * k, (4 + u * 7) * k, `rgba(196,186,184,${0.36 * (1 - u)})`); } for (const [a, b, r] of [[-26, 4, 0.4], [6, -3, -0.7], [30, 8, 1.1]]) put(x + a * k, y + b * k, k, () => { limb([[0, 0], [0, -26]], '#4a3a34', 2); poly([[-2.4, -26], [0, -34], [2.4, -26]], '#7a7a80'); }, r); };
  const troop = (x, y, now, go, cap, capAt = [34, -16]) => { for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) { const i = r * 10 + c; soldier(x - 52 + c * 10.6 + (r % 2) * 5, y - 14 + r * 8 + (go ? Math.abs(Math.sin(now * 5 + i)) * -1.6 : 0) - c * 1.4, 1.35, i % 3 ? '#6f3a5a' : '#83476b', '#b08a44'); } if (cap) person(cap, x + capAt[0] + 34, y + capAt[1], { k: 0.4, step: go ? now * 6 : null }); };
  /** 从天上降下来的火：落在 (x, y)，宽 w */
  const firefall = (x, y, w, a, now) => { if (a <= 0.02) return; glow(x, y - 60, 230, 0.7 * a, '255,170,80'); for (const [q, c] of [[1, 'rgba(232,96,44,.9)'], [0.68, '#f59a3a'], [0.34, '#ffe9b8']]) { const L = [], R = []; for (let n = 0; n <= 16; n++) { const u = n / 16, yy = lerp(-420, y, u), ww = w * q * a * (0.55 + 0.45 * u) * (1 + 0.16 * Math.sin(now * 13 + n * 1.3)); L.push([x - ww + Math.sin(now * 9 + n) * 4, yy]); R.unshift([x + ww + Math.sin(now * 8 + n * 1.2) * 4, yy]); } poly([...L, ...R], c); } for (let n = 0; n < 5; n++) blaze(x + (n - 2) * w * 0.55, y + 14, w * 0.8, 60 * a, now + n, a); };
  const slope = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, burn = m === 2 || m === 4, down = m === 6, late = m === 5 || m === 6, hot = burn ? ramp(s, 0.3, 1.1) * (1 - ramp(s, 4.2, 6)) : 0;
    sky(late ? 'dusk' : 'day', v, now, { sun: late ? [70, 118, 18] : [340, 30, 14], hills: late ? ['#7f4d68', '#64405f'] : ['#a9b596', '#8c9f78'], y: 216 }); if (hot > 0.01) fade(hot * 0.75, () => S.wash(['#4a1520', '#b84a2a', '#f7a850'], -140, 200));
    lens(v, 1, () => {
      const c = late ? ['#8f6a58', '#a87c62', '#7a5a50'] : ['#a99a68', '#bcab76', '#92855a']; poly([...RIDGE, [1900, 1300], [-1500, 1300]], c[0]); poly([[-1500, 430], [-160, 272], [-40, 250], [70, 200], [160, 146], [230, 118], [262, 150], [250, 210], [280, 300], [300, 1300], [-1500, 1300]], c[1]);
      for (let n = 0; n < 24; n++) rock(-120 + RN[n] * 600, 200 + RN[n + 30] * 80, 0.2 + RN[n + 60] * 0.24, c[2], '#6f5f50'); for (let n = 0; n < 30; n++) { const x = -100 + RN[n + 90] * 540, y = 210 + RN[n + 120] * 90; limb([[x, y], [x + 2, y - 6]], c[2], 1.6); } bush(330, 134, 0.5, c[2]);
      // 上山的路
      limb([[-160, 292], [20, 250], [110, 226], [60, 196], [140, 168], [214, 120], [250, 98]], late ? '#c09a7a' : '#d8c794', 7);
      const b1 = m >= 3 || m === 7 || (m === 2 && s > 3), b2 = m >= 5 || (m === 4 && s > 3); if (b1) burnt(...TROOP[0], 0.92, now, 0); if (b2 && m !== 7) burnt(...TROOP[1], 0.92, now, 0.4);
      if (!down) { rock(276, 95, 0.52, '#8f8070', '#75675a'); seated(272, 95, 0.44, { breath: br(now) }); }
      if (m === 0 || m === 1) { const u = m === 0 ? cl(s / 7.5) : 1; troop(lerp(-60, TROOP[0][0], u), lerp(262, TROOP[0][1], u), now, m === 0, 'cap1'); }
      if (m === 2 && s < 1.5) troop(...TROOP[0], now, 0, 'cap1'); if (m === 2) firefall(TROOP[0][0] + 8, TROOP[0][1], 50, hot, now);
      if (m === 3) { const u = cl(s / 7); troop(lerp(-90, TROOP[1][0], u), lerp(272, TROOP[1][1], u), now, 1, 'cap2'); }
      if (m === 4 && s < 1.5) troop(...TROOP[1], now, 0, 'cap2'); if (m === 4) firefall(TROOP[1][0] + 8, TROOP[1][1], 50, hot, now);
      if (m === 5) { const u = cl(s / 7); troop(lerp(-110, TROOP[2][0], u), lerp(276, TROOP[2][1], u), now, 1, 'cap3'); }
      if (down) { const u = cl(s / 8), x = lerp(170, 70, u), y = lerp(160, 226, u); for (let r = 0; r < 5; r++) for (let c2 = 0; c2 < 10; c2++) { const i = r * 10 + c2; soldier(x - 84 + c2 * 10.6 + (r % 2) * 5, y + 6 + r * 8 - Math.abs(Math.sin(now * 5 + i)) * 1.6 - c2 * 2.4 + 12, 1.35, i % 3 ? '#6f3a5a' : '#83476b', '#b08a44'); } person('cap3', x + 48, y - 4, { k: 0.44, face: -1, step: now * 5 }); elijah(x + 74, y - 18, { k: 0.44, face: -1, step: now * 5 + 1 }); }
    });
  };
  /** 山顶，近看 */
  const top = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, late = m >= 4; sky(late ? 'dusk' : 'day', v, now, { sun: late ? [70, 118, 18] : [340, 30, 14], hills: late ? ['#7f4d68', '#64405f'] : ['#a9b596', '#8c9f78'], y: 214 });
    const c = late ? ['#a87c62', '#8f6a58', '#7a5a50'] : ['#bcab76', '#a99a68', '#8a7d55'];
    lens(v, 0.82, () => { ridge(228, 8, late ? '#75505a' : '#93a06c', 0.02, 1); if (m >= 2) for (let k = 0; k < (late ? 2 : 1); k++) for (let n = 0; n < 5; n++) { const u = wrap(now * 0.07 + n / 5 + k * 0.3); oval(-24 + k * 84 + u * 26 + Math.sin(now * 0.5 + n) * 4, 232 - u * 130, 8 + u * 16, 7 + u * 12, `rgba(${late ? '120,96,104' : '150,140,136'},${0.5 * (1 - u)})`); } });
    lens(v, 1, () => {
      if (m !== 2) for (let r = 0; r < 3; r++) for (let n = 0; n < 17; n++) soldier(-150 + n * 13 + (r % 2) * 6, 222 + r * 9 + n * 0.5, 2.1, n % 3 ? '#6f3a5a' : '#83476b', '#b08a44');
      poly([[-1500, 1300], [-1500, 330], [-120, 268], [20, 246], [100, 238], [360, 238], [470, 256], [1900, 350], [1900, 1300]], c[0]); poly([[-1500, 1300], [-1500, 360], [-60, 290], [140, 266], [400, 268], [1900, 380], [1900, 1300]], c[1]); for (let n = 0; n < 18; n++) rock(20 + RN[n] * 420, 252 + RN[n + 30] * 40, 0.16 + RN[n + 60] * 0.2, c[2], '#6f5f50'); for (let n = 0; n < 20; n++) { const x = 40 + RN[n + 90] * 380, y = 246 + RN[n + 120] * 50; for (const q of [-3, 0, 3]) limb([[x, y], [x + q + Math.sin(now + n), y - 7]], c[2], 1.5); }
      if (m === 5) above(286, 236, 0.95, now);
      rock(292, 248, 1.3, '#a08c7a', '#837060');
      if (m === 6) { const u = ramp(s, 0.6, 2.2); if (u < 0.5) seated(284, 248, 1, { lean: 0.3 * u, h1: [20, -34] }); else { const w = ramp(s, 3, 6); elijah(lerp(276, 246, w), 247, { face: -1, step: w > 0 && w < 1 ? now * 5 : null }); } } else seated(284, 248, 1, { breath: br(now), nod: m === 5 ? -0.28 : m >= 4 ? 0.16 : m === 2 ? 0.1 : 0.04, h1: [20, -34], h2: [16, -32] });
      const cap = m >= 4 ? 'cap3' : m === 3 ? 'cap2' : 'cap1';
      if (m === 0) { const u = ramp(s, 0, 2.2); person(cap, lerp(40, 168, u), 248, { step: u < 1 ? now * 6 : null, breath: br(now), h1: u < 1 ? undefined : [14, -44], h2: [-10, -58] }); spear(lerp(40, 168, u) - 12, 250, 116); }
      if (m === 3) { person(cap, 176, 248, { lean: 0.1, breath: br(now), h1: [36, -72 + Math.sin(now * 4) * 3] }); spear(160, 250, 116); }
      if (m >= 4) { const h = m === 4 ? [30, -34 + Math.sin(now * 1.6) * 1.4] : [22, -26]; person(cap, 188, 251, { sit: 1, seat: 13, legs: 'cross', lean: m === 4 ? 0.34 : 0.62, nod: m === 4 ? 0.1 : 0.6, h1: h, h2: [h[0] - 4, h[1] + 3], breath: br(now) }); }
    });
  };
  /** 半山腰：第三个五十夫长停下来 */
  const path = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; sky('dusk', v, now, { sun: [60, 120, 18], hills: ['#7f4d68', '#64405f'], y: 220 }); const Y = (x) => 250 - (x - 180) * 0.16;
    lens(v, 1, () => {
      poly([[-1500, 1300], [-1500, Y(-1500)], [150, Y(150) - 6], [330, 176], [440, 96], [560, 60], [1900, 40], [1900, 1300]], '#94705c'); poly([[-1500, 1300], [-1500, Y(-1500)], [1900, Y(1900)], [1900, 1300]], '#a87c62'); poly([[-1500, 1300], [-1500, Y(-1500) + 14], [1900, Y(1900) + 14], [1900, 1300]], '#9a705a');
      rock(436, 97, 0.5, '#8f8070', '#75675a'); seated(432, 97, 0.42, {}); burnt(322, 208, 0.62, now, 0.2); burnt(276, 250, 0.95, now, 0);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) soldier(-150 + n * 13 + (r % 2) * 6, Y(-150 + n * 13) - 10 + r * 6, 2.5, n % 3 ? '#6f3a5a' : '#83476b', '#b08a44');
      for (let n = 0; n < 5; n++) { const x = -96 + n * 40, y = Y(x) + 10; person('northguard', x, y, { nod: 0.06 * (n % 3), breath: br(now, n), h1: [14, -54] }); spear(x + 15, y, 112); }
      const u = m === 0 ? ramp(s, 0, 2.4) : 1, x = lerp(110, 186, u), y = Y(x) + 8;
      if (m === 0) { person('cap3', x, y, { step: u < 1 ? now * 5 : null, nod: 0.3 * u, breath: br(now), h1: [16, -56] }); spear(x + 17, y, 116); }
      if (m === 1) { person('cap3', x, y, { face: -1, breath: br(now), nod: 0.08, h1: [10, -42], h2: [-15, -56] }); spear(x + 16, y, 116); }
      if (m === 2) { const d = ramp(s, 0.3, 1.8), w = ramp(s, 2.8, 6.4), gone = s > 1.9; put(gone ? 192 : lerp(204, 192, d), lerp(y - 40, y + 8, d), 1, () => { limb([[0, 52], [0, -58]], '#d8b777', 2.6); poly([[-3.4, -58], [0, -71], [3.4, -58]], '#cfd6da'); }, lerp(0, 1.42, d)); const e = ramp(s, 1.8, 2.8), xx = lerp(x, 268, w); person('cap3', xx, Y(xx) + 8, { step: w > 0 && w < 1 ? now * 5 : null, lean: 0.95 * d * (1 - e), nod: 0.2, h1: w > 0 ? undefined : [22, lerp(-54, -12, d * (1 - e))] }); }
    });
  };
  const wrapSet = {
    throne: ({ s, now, p, B }) => { const v = cam(p, now), m = B.p.m; G.ivory(v, now, { time: 'day' }); lens(v, 1, () => { for (const [x, f] of [[232, 1], [398, -1]]) { person('northguard', x, 241, { face: f, h1: [16, -56] }); spear(x + 16 * f, 241, 112); } if (m === 0) { seatedKing('ahaziah', now); const a = ramp(s, 0.6, 2.4); person('courtier', 150, 243, { lean: 0.45 * a, nod: 0.2 * a }); person('courtier2', 98, 245, { lean: 0.4 * a, nod: 0.2 * a }); } else { seatedKing('joram', now, { h1: [20, -44] }); person('courtier2', 150, 243, { lean: 0.4, nod: 0.2 }); } }); },
    moab: ({ now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.75, village: 0 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) sheep(20 + n * 46 + RN[n] * 14, 240 + (n % 3) * 9, 0.9, now + n, n % 4 === 2 ? '#cbb89a' : '#f2ead9', n % 2 ? 1 : -1, n % 3 === 0 ? 1 : 0); person('mesha', 236, 262, { face: 1, breath: br(now), h1: [15, -62], h2: [12, -58], nod: -0.06 }); person('servant', 300, 266, { face: 1, h1: [16, -56], k: 0.95 }); limb([[316, 268], [316, 176]], WOOD, 3); sheep(180, 272, 1.05, now); sheep(352, 276, 1.05, now + 2, '#f2ead9', -1, 1); }); },
    lattice: ({ now, p }) => { const v = cam(p, now); G.ivory(v, now, { time: 'day', seat: 'bed' }); lens(v, 1, () => { lattice(82, 68, 60, 64, 0); poly([[84, 134], [140, 134], [210, 262], [104, 262]], 'rgba(255,240,190,.13)'); person('ahaziah', 164, 242, { face: -1, breath: br(now), lean: 0.1, h1: [36, -88], h2: [14, -44] }); }); },
    fall: ({ s, now, p }) => { const v = cam(p, now); G.wall(v, now, { time: 'day', vines: 0.6 }); lens(v, 1, () => { const [ux, uy] = WALL.window; lattice(ux - 26, uy - 37, 52, 58, 1); for (let n = 0; n < 11; n++) { const t = cl((s - n * 0.07) / 1.3), y = lerp(uy, 244 + (n % 3) * 7, t * t), x = ux - 40 + n * 7.5 + (RN[n] - 0.5) * 30 * t; put(x, y, 1, () => limb([[-9 - RN[n] * 7, 0], [9 + RN[n] * 7, 0]], WOOD, 3), RN[n + 9] * 3 + (1 - t) * 6); } const q = cl(s / 1.5); G.crown(lerp(ux, ux - 34, q), lerp(uy, 240, q * q), 0.8, q * 6.6); if (s > 1.3) for (let n = 0; n < 6; n++) { const e = ramp(s, 1.3, 3.4); oval(ux - 50 + n * 19, 244 - e * 10, 10 + e * 12, 4 + e * 5, `rgba(226,204,166,${0.5 * (1 - e)})`); }}); },
    book: ({ now, p }) => { const v = cam(p, now); G.ivory(v, now, { time: 'dusk', seat: 'none' }); lens(v, 1, () => { G.table(130, 242, 150, { food: 0, cloth: 0 }); G.scroll(200, 190, 0.86, 1); G.lampstand(258, 204, 26, now); person('courtier2', 104, 244, { lean: 0.26, nod: 0.3, h1: [36, -48] }); }); },
  };
  return { ...wrapSet, throneNext: wrapSet.throne, bed: room, bedBack: room, bedNight: room, bedLast: room, bedEmpty: room, road: roadSet, meet: roadSet, leave: roadSet, call: callSet, man: callSet, slope, slope2: slope, slope3: slope, slopeDown: slope, top, topAlone: top, top2: top, top3: top, path };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
