// 《士师记》第 16 章，「讲成故事」的写法：扛得走城门的人，躲不开屋里的一句话。他说了三回假的，第四回说了真的；头发没了，眼睛没了，最后他摸着两根柱子，只求这一次。
// 端正：剜眼只用一盏灭掉的灯，之后用布条蒙眼；房子倒下只画柱子、灰和天。镜头：p 里的 cx、cy、z。参孙和辫子在 samson-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SAMSON, beards, samsonStage } from './samson-stage.js';

const lord = (cloth, shade, sash, turban) => ({ skin: '#96603c', hair: '#1d1518', top: cloth, edge: '#f4cf7d', cloth, shade, sash, turban, crown: 1, gown: 1 });
const MILL = { ...SAMSON.samsonmill };
const MORE = { ...SAMSON, micahmother: { ...FOLK.woman, hair: '#d8d0c6', top: '#866592', cloth: '#866592', shade: '#674b72', sash: '#e8cf9a', wrap: '#d9c6dc', band: '#866592' }, samsonmill: MILL, lord1: lord('#6b3f7f', '#50305f', '#f0b451', '#d9b46a'), lord2: lord('#2f6f78', '#22545b', '#e0b060', '#c2563a'), lord3: lord('#8c3a4a', '#6b2b38', '#f4cf7d', '#e0c890'), philboy: { skin: '#a56b45', hair: '#1d1518', top: '#d9b46a', edge: '#e9d49a', cloth: '#d9b46a', shade: '#b5914b', sash: '#2e6e72', gown: 0 }, philwoman: { skin: '#a8714a', hair: '#1d1518', top: '#b8607a', edge: '#f4cf7d', cloth: '#b8607a', shade: '#93485f', sash: '#f0b451', gown: 1, bun: 1 } };
const ROPE = '#d9c08a', ROPE2 = '#a88c56', WET = '#a9b184', WET2 = '#7a8258', WOOD = '#7d5638', WOOD2 = '#5f3f29';

const GATE = { cx: 200, cy: 110, z: 0.7, x: 520, lift: 0, dawn: 0, hide: 1, grip: 0 };
const HOME = { cx: 200, cy: 140, z: 1, night: 0, sx: 900, sf: -1, ss: 0, dx: 150, df: 1, ds: 0, bind: 0, wet: 1, burst: 0, talk: 0, st: 0, men: 0, lords: 0, trail: 0, nod: 0, dn: 0, shorn: 0, grab: 0, out: 0 };
const TEMPLE = { cx: 200, cy: 60, z: 0.55, sx: 200, boy: 1, touch: 0, bow: 0, push: 0, fall: 0, talk: 0, nod: 0.25, calm: 0, here: 1 };
const START = {
  town: { cx: 160, cy: 120, z: 0.8, x: 40 }, gate: GATE, gateD: { ...GATE, x: 900, dawn: 1, hide: 0, lift: 2 },
  climb: { cx: 120, cy: 150, z: 1, x: 40, set: 0 }, valley: { cx: 200, cy: 120, z: 0.8 },
  home: { ...HOME, lords: 1 }, homeE: { ...HOME, night: 0.6, sx: 372 }, homeA: { ...HOME, sx: 236, night: 0.3 }, homeB: { ...HOME, sx: 236, wet: 0, night: 0.5 },
  homeL: { ...HOME, sx: 244, ss: 1, dx: 170, night: 0.6, wet: 0 }, homeT: { ...HOME, sx: 236, night: 0.6, trail: 1 }, homeN: { ...HOME, sx: 244, ss: 1, dx: 168, ds: 1, night: 0.9 }, homeC: { ...HOME, sx: 900, dx: 170, df: 1 },
  loom: { cx: 200, cy: 140, z: 1, weave: 0, peg: 0 }, feast: { cx: 200, cy: 150, z: 1.2 },
  lap: { cx: 200, cy: 150, z: 1.1, cut: 0, man: 0, wake: 0 }, homeW: { ...HOME, shorn: 1, sx: 216, dx: 120, night: 0.9, men: 1 },
  down: { cx: 200, cy: 130, z: 0.8, x: 300 }, mill: { cx: 200, cy: 130, z: 0.9, day: 0, grow: 0 },
  temple: { ...TEMPLE, here: 0 }, templeS: { ...TEMPLE, sx: 420, cx: 330, cy: 140, z: 1 }, templeP: { ...TEMPLE, boy: 0, cx: 200, cy: 140, z: 1.2, calm: 1 },
  lehi: { cx: 200, cy: 130, z: 1 }, ruin: { cx: 200, cy: 100, z: 0.8, clear: 0 }, bring: { cx: 200, cy: 130, z: 0.9 }, tomb: { cx: 200, cy: 130, z: 0.9 }, judge: { cx: 200, cy: 130, z: 1 }, chest: { cx: 200, cy: 140, z: 1.1 },
};
export const BEATS = chain(START, [
  ['参孙到了迦萨，非利士人海边的', 'town', 7, { cx: 230, cy: 130, z: 1, x: 170 }],
  ['城里的人围上来，整夜埋伏', 'gate', 7, { cx: 220, cy: 126, z: 0.85 }],
  ['城门关得死死的', 'gate', 5, { cx: 200, cy: 124, z: 1.35 }],
  ['参孙没有等到天亮', 'gate', 7, { cx: 224, cy: 156, z: 1.5, x: 236, grip: 1 }],
  ['木头响了一声', 'gate', 6, { cx: 206, cy: 130, z: 1.05, lift: 1 }],
  ['他往肩上一扛，一直扛到', 'climb', 8, { cx: 250, cy: 112, z: 0.9, x: 290 }],
  ['天亮的时候，迦萨的城门那里', 'gateD', 7, { cx: 200, cy: 126, z: 0.95 }],
  ['门关不住他，绳子也捆不住他', 'valley', 8, { cx: 220, cy: 146, z: 1.35 }],
  ['有一天，几个人趁参孙不在', 'home', 7, { cx: 230, cy: 146, z: 1.15, lords: 1 }],
  ['去诱哄他，看他的大力气', 'home', 7, { cx: 246, cy: 146, z: 1.8, talk: -1 }],
  ['我们每人给你一千一百银子', 'home', 7, { cx: 152, cy: 146, z: 2, talk: 0, dn: 0.15 }],
  ['他们走了。傍晚，参孙推门进来', 'homeE', 7, { cx: 250, cy: 140, z: 1.2, sx: 310, dx: 190, night: 0.75 }],
  ['你的力气靠什么才这么大，」大利拉说', 'homeA', 6, { cx: 210, cy: 146, z: 1.6, talk: 1, dx: 180 }],
  ['参孙笑了', 'homeA', 6, { cx: 236, cy: 140, z: 2.2, talk: 0, nod: -0.18, st: 1 }],
  ['首领们就送来了七条湿绳子', 'homeA', 8, { cx: 190, cy: 152, z: 1.4, bind: 1, men: 0.6, nod: 0, st: 0, dx: 196 }],
  ['他一使劲，绳子断了', 'homeA', 6, { cx: 226, cy: 150, z: 1.7, burst: 1, bind: 0, dx: 158, men: 0.3 }],
  ['大利拉把断绳子扔到他脚边', 'homeA', 7, { cx: 200, cy: 158, z: 1.35, talk: 1, dx: 170, men: 0 }],
  ['犹大人捆他那一回', 'homeB', 6, { cx: 230, cy: 172, z: 2.6, st: 0, bind: 1, dx: 196 }],
  ['她捆好了，又喊那一句', 'homeB', 7, { cx: 206, cy: 146, z: 1.25, bind: 0, burst: 1, dx: 154 }],
  ['这是第三回了', 'homeL', 6, { cx: 206, cy: 156, z: 1.7, talk: 1, dx: 176 }],
  ['墙边立着一架织布机', 'homeL', 6, { cx: 316, cy: 150, z: 1.3, talk: 0, st: 1, sf: 1 }],
  ['他的头发编成七绺', 'homeL', 6, { cx: 236, cy: 166, z: 2.8, st: 0 }],
  ['他睡着了。大利拉坐到织布机前', 'loom', 9, { cx: 206, cy: 146, z: 1.35, weave: 1, peg: 1 }],
  ['他从睡梦中醒来，头一抬', 'homeT', 6, { cx: 240, cy: 140, z: 1.5, trail: 1, nod: -0.1 }],
  ['他站在屋子中间，头发上拖着', 'homeT', 7, { cx: 216, cy: 146, z: 1.15, dx: 130, nod: 0.12 }],
  ['你心不在我这里', 'homeN', 6, { cx: 196, cy: 160, z: 1.6, talk: 1 }],
  ['第二天，她又问', 'homeC', 7, { cx: 210, cy: 150, z: 1.3, sx: 244, ss: 1, dx: 184, talk: 1, night: 0, nod: 0.3 }],
  ['大利拉天天用话逼他', 'homeC', 7, { cx: 230, cy: 160, z: 1.9, night: 0.8, dx: 194, nod: 0.6, st: -1 }],
  ['婚宴那七天，他的妻子', 'feast', 7, { cx: 206, cy: 162, z: 1.7 }],
  ['这天晚上，他坐在灯前', 'homeN', 9, { cx: 240, cy: 156, z: 2.1, talk: 0, st: 1, nod: 0.05, sf: -1 }],
  ['要是我被剃了头', 'homeN', 7, { cx: 232, cy: 168, z: 2.8, st: 0, nod: 0.3 }],
  ['大利拉看着他。这一回', 'homeN', 5, { cx: 168, cy: 158, z: 2.5, dn: 0 }],
  ['她派人去叫首领们', 'home', 7, { cx: 262, cy: 160, z: 1.7, lords: 1, talk: 0, st: 2, night: 0.4 }],
  ['她让他睡在自己的膝上', 'lap', 7, { cx: 200, cy: 166, z: 1.6 }],
  ['她叫了一个人进来', 'lap', 9, { cx: 182, cy: 186, z: 2, man: 1, cut: 7 }],
  ['还是那一句。他醒来说', 'homeW', 6, { cx: 214, cy: 142, z: 2.1, nod: 0.05 }],
  ['他却不知道耶和华已经', 'homeW', 6, { cx: 220, cy: 116, z: 0.85, st: 3 }],
  ['非利士人抓住他，剜了', 'homeW', 5, { cx: 220, cy: 146, z: 1.3, grab: 1, out: 1 }],
  ['他们把他带下迦萨', 'down', 8, { cx: 220, cy: 138, z: 1.1, x: 190 }],
  ['监狱里要磨粮食', 'mill', 8, { cx: 206, cy: 162, z: 1.35, day: 1 }],
  ['谁也不留意他的头', 'mill', 8, { cx: 196, cy: 158, z: 2.6, grow: 1 }],
  ['给他们的神大衮献大祭', 'temple', 7, { cx: 200, cy: 118, z: 0.8 }],
  ['那座大房子里坐满了', 'temple', 7, { cx: 200, cy: 26, z: 0.72 }],
  ['门开了。一个少年牵着他的手', 'templeS', 8, { sx: 320, cx: 310, cy: 158, z: 1.4 }],
  ['笑声从四面八方落下来', 'templeS', 6, { cx: 280, cy: 90, z: 0.8, nod: -0.3, sx: 290 }],
  ['他们让他站在柱子中间', 'templeS', 6, { cx: 200, cy: 130, z: 0.95, sx: 200, nod: 0.2 }],
  ['参孙低下头，对那个少年说', 'templeS', 7, { cx: 214, cy: 164, z: 2.1, nod: 0.5, talk: 1 }],
  ['少年松开了手', 'templeS', 5, { cx: 224, cy: 186, z: 2.4, boy: 0, talk: 0, nod: 0.3 }],
  ['参孙站在黑暗里，又开了口', 'templeP', 6, { cx: 200, cy: 146, z: 1.7, nod: 0.2, calm: 0.8 }],
  ['上一回他这样呼求', 'lehi', 7, { cx: 200, cy: 160, z: 1.6 }],
  ['主耶和华啊，求你记得我', 'templeP', 7, { cx: 200, cy: 146, z: 2.4, nod: -0.25, calm: 1 }],
  ['他伸出右手，摸到一根柱子', 'templeP', 7, { cx: 200, cy: 150, z: 1.8, nod: 0.1, touch: 1 }],
  ['让我和非利士人一同死吧', 'templeP', 5, { cx: 200, cy: 150, z: 2, calm: 0.6, bow: 0.3 }],
  ['他使足力气，弯下身子', 'templeP', 6, { cx: 200, cy: 130, z: 1.2, bow: 1, push: 1 }],
  ['房子倒了下来', 'templeP', 6, { cx: 200, cy: 100, z: 0.8, fall: 1 }],
  ['等灰落定，才看得见天', 'ruin', 8, { cx: 200, cy: 116, z: 0.95, clear: 1 }],
  ['他的兄弟和他父亲的全家', 'bring', 8, { cx: 230, cy: 130, z: 1.1 }],
  ['他们把他葬在琐拉和以实陶中间', 'tomb', 8, { cx: 200, cy: 136, z: 1.05 }],
  ['他做以色列的士师，一共二十年', 'judge', 6, { cx: 200, cy: 146, z: 1.3 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, stars, ridge, flat, sky, house, palm, bush, rock, wheat, jar } = S, { samson, braid } = samsonStage(S);
  const mod = (x) => ((x % 1) + 1) % 1;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const CO = ['#3f8f93', '#d9b46a', '#a8485a', '#6b3f7f', '#c2563a', '#7a8a5a'];
  const crowd = (x0, y0, cols, rows, dx, dy, k, now, mood = 0) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = (r * 31 + c * 7) % 300, x = x0 + c * dx + (r % 2) * dx * 0.5 + RN[i] * dx * 0.3, y = y0 + r * dy - Math.abs(Math.sin(now * 6 + i)) * 3 * mood, q = CO[i % 6]; box(x - 3.6 * k, y - 19 * k, 7.2 * k, 19 * k, q, 3 * k); oval(x, y - 22.4 * k, 3.3 * k, 3.6 * k, '#96603c'); oval(x, y - 25 * k, 3.7 * k, 2 * k, CO[(i + 2) % 6]); if (mood > 0.2 && i % 3 === 0) limb([[x + 3 * k, y - 16 * k], [x + 7 * k, y - 27 * k]], '#96603c', 2 * k); } };
  /** 城门：两扇门、两根柱子、一根闩。底边中点在原点 */
  const doors = () => { for (const d of [-1, 1]) { box(d < 0 ? -58 : 0, -132, 58, 126, d < 0 ? '#8a6040' : '#7d5638'); for (let n = 1; n < 5; n++) limb([[d * n * 11.6, -130], [d * n * 11.6, -8]], WOOD2, 1.6); for (const y of [-112, -34]) { limb([[d * 3, y], [d * 56, y]], '#5a4a44', 6); for (let n = 0; n < 4; n++) oval(d * (10 + n * 13), y, 2, 2, '#c9a873'); } box(d < 0 ? -72 : 58, -142, 14, 150, d < 0 ? '#6d4a30' : '#5f3f29', 2); } box(-68, -82, 136, 11, '#a8743f', 3); limb([[-66, -80], [66, -80]], '#c9935a', 2); };
  /** 参孙身上的绳子 */
  const wrapped = (x, y, f, n0, wet) => put(x, y, 1.1, () => { for (let n = 0; n < 7; n++) { const u = cl(n0 * 7 - n); if (u <= 0) continue; const yy = -44 - n * 4.8; limb([[-13, yy + 1.4], [lerp(-13, 14, u), yy - 1.4]], wet ? WET2 : ROPE2, 3.8); limb([[-13, yy + 0.6], [lerp(-13, 14, u), yy - 2.2]], wet ? WET : ROPE, 2.4); } }, 0, f);
  const silver = (x, y, k) => put(x, y, k, () => { oval(0, -9, 12, 11, '#8a6a4a'); poly([[-6, -17], [6, -17], [8, -25], [-8, -25]], '#8a6a4a'); limb([[-6, -17], [6, -17]], '#e8cf9a', 2.4); for (const [u, v] of [[12, -2], [17, -3], [-13, -2]]) oval(u, v, 4, 2.4, '#dfe5ea'); });
  /** 牢里的参孙：头发从贴着头皮长到短短一层。gr 0–1 长出来多少 */
  const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
  const captive = (x, y, gr, q) => {
    MILL.hair = mix([151, 99, 63], [44, 25, 21], cl(gr)); samson(x, y, { ...q, who: 'samsonmill', cut: 7, grow: gr, tuft: MILL.hair, blind: 1 });
  };
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#c9a873', 3); poly([[x - 4, y - h + 2], [x + 4, y - h + 2], [x, y - h - 16]], '#dfe3e6'); };
  const loomFrame = (x, y, k) => put(x, y, k, () => { limb([[-38, 0], [-30, -118]], WOOD, 6); limb([[38, 0], [30, -118]], WOOD, 6); limb([[-42, -114], [42, -114]], '#93693f', 7); for (let n = 0; n < 13; n++) limb([[-27 + n * 4.5, -110], [-27 + n * 4.5, -18]], '#e6d8b8', 1.2); box(-29, -110, 58, 38, '#c9566a'); for (let n = 0; n < 4; n++) limb([[-29, -103 + n * 10], [29, -103 + n * 10]], n % 2 ? '#f0c46a' : '#8f3f6f', 3); limb([[-36, -50], [36, -50]], '#93693f', 4); for (let n = 0; n < 7; n++) oval(-27 + n * 9, -14, 3.6, 4.6, '#a89078'); });
  /** 大利拉的屋子。floor 在 236 */
  const room = (v, now, night, men, lampOn) => {
    wash(['#a86f5a', '#b98468', '#c99a78']);
    lens(v, 1, () => {
      flat(232, '#7d4f42'); limb([[-1600, 232], [1900, 232]], '#673f36', 3); for (let k = 0; k < 30; k++) box(-600 + RN[k] * 1500, -40 + RN[k + 40] * 250, 24, 4, 'rgba(90,46,38,.16)', 2); for (let k = -5; k < 9; k++) box(k * 150 - 10, -400, 18, 460, '#7a4a3c'); box(-1600, 50, 3600, 13, '#6b3f34');
      // 窗
      box(196, 88, 58, 56, '#6b3f34', 4); box(201, 93, 48, 46, '#8fc0d4', 3); fade(night, () => { box(201, 93, 48, 46, '#1a2350', 3); for (let k = 0; k < 7; k++) oval(205 + RN[k] * 40, 97 + RN[k + 9] * 30, 1, 1, '#f0ecff'); }); limb([[225, 93], [225, 139]], '#6b3f34', 3);
      // 内室：帘子后面
      box(-6, 108, 84, 126, '#5a332c', 4); box(0, 114, 72, 120, '#1d1218', 2); if (men > 0.02) { for (const [x, w] of [[24, 'phil1'], [50, 'phil3']]) person(w, x, 232, { face: 1, k: 0.86, sit: 1, seat: 24, h1: [16, -48] }); spear(66, 230, 92); dim(0); box(0, 114, 72, 120, 'rgba(20,10,20,.45)', 2); }
      const op = lerp(74, 30, cl(men)); for (let n = 0; n < 6; n++) { const w = op / 6; box(-1 + n * w, 112, w + 1, 120 + Math.sin(now + n) * 1.5, n % 2 ? '#8f3f5a' : '#a84c68', 2); } limb([[-8, 111], [80, 111]], '#d9b060', 4);
      loomFrame(372, 238, 0.95); box(112, 227, 190, 8, '#8f3f3a', 3); for (let k = 0; k < 9; k++) limb([[120 + k * 21, 229], [120 + k * 21, 233]], '#f0c46a', 2);
      jar(100, 236, 0.7, '#b0653a');
    });
  };
  const couch = (x0, x1, y) => { box(x0 + 6, y + 10, 8, 30, WOOD2); box(x1 - 14, y + 10, 8, 30, WOOD2); box(x0, y + 4, x1 - x0, 10, WOOD, 3); box(x0 + 2, y - 3, x1 - x0 - 4, 10, '#c98a4a', 5); for (let k = x0 + 14; k < x1 - 6; k += 18) limb([[k, y - 2], [k + 5, y + 5]], '#e9b478', 2); };
  const lampStand = (now, on) => { limb([[312, 236], [312, 176]], '#8a6442', 4); limb([[302, 236], [322, 236]], '#8a6442', 4); box(300, 173, 25, 4, '#a87c48', 1); oil(312, 172, 0.9, now, on); };
  const all = {
    /** 迦萨，傍晚 */
    town({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 17], hills: ['#7a5a80', '#5d4668'], y: 200 }); lens(v, 0.4, () => { box(-1600, 178, 3600, 60, '#3f5f86'); for (let n = 0; n < 9; n++) limb([[-200 + n * 80, 184 + (n % 3) * 4], [-160 + n * 80, 184 + (n % 3) * 4]], 'rgba(255,214,150,.5)', 2); });
      lens(v, 1, () => { flat(222, '#8a6a64'); poly([[-1500, 240], [1900, 236], [1900, 290], [-1500, 300]], '#a5827a'); for (const [x, k, l] of [[-150, 1.1, 1], [-60, 1.3, 0], [70, 1.2, 1], [250, 1.7, 1], [370, 1.3, 0], [460, 1.5, 1], [570, 1.2, 0]]) house(x, 228, k, l, '#b98f80', '#96705f'); palm(330, 236, 1.2, now); person('philwoman', 252, 238, { face: -1, h1: [14, -52], breath: Math.sin(now) * 0.5 }); samson(p.x, 246, { now, face: 1, step: Math.sin(now * 0.4) > 2 ? null : p.x < 169 ? now * 5 : null }); person('phil1', 344, 246, { face: -1, k: 0.95, h1: [12, -80], h2: [10, -50] }); person('phil2', 372, 244, { face: 1, k: 0.95, lean: 0.1 }); });
    },
    /** 迦萨的城门。夜里埋伏；半夜连根拔起；天亮剩一个洞 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), d = p.dawn, L = p.lift, gone = L > 1.5; sky('night', v, now, { sun: [70, 0, 13], hills: ['#3d3a66', '#332f58'], y: 200 }); if (d > 0.01) fade(d, () => sky('dawn', v, now, { sun: [200, 172, 18], hills: ['#a87a86', '#8a6478'], y: 206 }));
      const W1 = d > 0.5 ? '#c9a679' : '#6a6080', W2 = d > 0.5 ? '#a88559' : '#554c6c', W3 = d > 0.5 ? '#b99468' : '#5d5474';
      lens(v, 1, () => {
        flat(230, d > 0.5 ? '#b9966a' : '#474264'); poly([[136, 230], [264, 230], [340, 330], [60, 330]], d > 0.5 ? '#d9bb88' : '#5c5678');
        for (const [x0, x1] of [[-1400, 132], [268, 1800]]) { box(x0, 82, x1 - x0, 150, W1); box(x0, 72, x1 - x0, 12, W2); for (let x = Math.max(x0, -420); x < Math.min(x1, 820); x += 34) { box(x, 56, 20, 17, W1); for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 96 + r * 33, 24, 11, 'rgba(50,34,50,.16)', 2); } }
        for (const x of [62, 268]) { box(x, 20, 70, 212, W3); box(x - 5, 10, 80, 12, W2); for (let n = 0; n < 3; n++) box(x + 4 + n * 24, -2, 14, 13, W3); box(x + 28, 60, 14, 26, d > 0.5 ? '#6d5038' : '#ffcf82', 6); } 
        const up = Math.min(1, L), shake = L > 0.02 && L < 0.98 ? Math.sin(now * 34) * 1.2 : 0;
        if (gone) { for (const x of [134, 266]) { poly([[x - 16, 234], [x - 8, 226], [x + 10, 227], [x + 17, 234]], '#8a6442'); oval(x, 236, 13, 5, '#5a3f2c'); for (let n = 0; n < 5; n++) rock(x - 26 + n * 13, 246 + (n % 2) * 6, 0.22 + RN[n] * 0.2, W1, W2); } for (const [y, w] of [[98, 9], [150, 6], [196, 11]]) { poly([[132, y], [132 + w, y + 8], [132, y + 20]], sky ? W2 : W2); poly([[268, y + 14], [268 - w, y + 24], [268, y + 34]], W3); } for (const [w, x, f] of [['phil1', 106, 1], ['phil3', 78, 1], ['phil2', 300, -1], ['lord2', 334, -1]]) person(w, x, 248, { face: f, k: 0.95, breath: Math.sin(now * 1.3) * 0.5, h1: x === 300 || x === 106 ? [24, -58] : [10, -78], h2: [8, -46] }); glow(200, 180, 130, 0.35, '255,226,160'); }
        else {
          box(132, 88, 136, 146, d > 0.5 ? '#8a6478' : '#141a3a'); put(200 + shake, 236 - up * 34, 1, () => { doors(); if (up > 0.03) for (const x of [-65, 65]) poly([[x - 8, 6], [x + 8, 6], [x + 5, 22], [x - 3, 24]], '#7a5a44'); }, -0.05 * up);
          if (L > 0.03) for (let n = 0; n < 16; n++) { const u = mod(now * 0.9 + n / 16), a = n % 2 ? 1 : -1; oval(200 + a * 66 + (RN[n] - 0.5) * 60 * u, 238 - Math.sin(Math.PI * u) * 34, 2.6, 2, `rgba(150,110,80,${1 - u})`); }
          dim(0.24);
          if (p.hide > 0.5) for (const [w, x, f] of [['phil1', 60, 1], ['phil3', 24, 1], ['phil2', 352, -1], ['phil1', 390, -1], ['phil3', 428, -1]]) { person(w, x, 250, { face: f, sit: 1, seat: 18, k: 0.95, h1: [20, -40], nod: 0.1 }); spear(x + f * 19, 250, 74); }
          if (p.x < 500) { const G = p.grip; samson(p.x, 252 - up * 1, { now, face: -1, breath: Math.sin(now * 1.5) * 0.6, lean: 0.08 * G - 0.2 * up, step: Math.abs(p.x - B.p.x) > 4 ? now * 5 : null, h1: G > 0.05 ? [lerp(8, 32, G), lerp(-40, -72 - up * 16, G)] : null, h2: G > 0.05 ? [lerp(0, 28, G), lerp(-40, -46 - up * 20, G)] : null }); }
        }
      });
    },
    /** 扛着城门上山 */
    climb({ s, now, p }) {
      const v = cam(p, now), x = p.x, Y = (u) => 236 - (u - 40) * 0.3; sky('night', v, now, { sun: [330, 10, 15], hills: ['#3d3a66', '#332f58'], y: 214 });
      lens(v, 1, () => { poly([[-1500, 330], [-300, 300], [40, Y(40)], [330, Y(330)], [470, Y(330) - 6], [1900, 260], [1900, 1000], [-1500, 1000]], '#433d62'); poly([[-300, 306], [40, Y(40) + 14], [330, Y(330) + 12], [430, Y(330) + 10], [430, Y(330) + 24], [330, Y(330) + 32], [40, Y(40) + 40], [-300, 340]], '#5a5279'); for (const [q, k] of [[100, 0.8], [230, 0.6], [400, 1]]) rock(q, Y(Math.min(q, 330)) + 6, k, '#5f5a78', '#4c4766'); bush(170, Y(170) + 4, 0.9, '#3b4a5e'); const y = Y(x) + 18; put(x - 14, y - 76, 0.95, () => { g.translate(0, 58); doors(); }, -0.42); samson(x, y, { now, face: 1, lean: 0.34, step: x < 288 ? now * 4 : null, h1: [26, -76], h2: [-14, -84] }); dim(0.12); });
    },
    /** 梭烈谷 */
    valley({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; sky('dusk', v, now, { sun: [120, 130, 17], hills: ['#8a5a78', '#6d4868'], y: 196 });
      lens(v, 0.6, () => { ridge(214, 26, '#6d6048', 0.01, 3); });
      lens(v, 1, () => { flat(226, '#8a7450'); for (let r = 0; r < 3; r++) for (let n = 0; n < 16; n++) { const x = -330 + n * 54 + r * 20, y = 226 + r * 5 - (x < 60 ? 0 : 0); if (x > 90 && x < 420) continue; limb([[x, y + 4], [x, y - 14]], '#5f4030', 3); oval(x, y - 17, 12, 7, r % 2 ? '#5f7a48' : '#4f6a40'); oval(x + 4, y - 12, 3, 4, '#5a3a6a'); } house(330, 234, 1.9, 1, '#d8b08a', '#b48a68'); palm(420, 238, 1.2, now); poly([[-1500, 250], [1900, 246], [1900, 290], [-1500, 300]], '#a58c62'); samson(196, 250, { now, face: 1, breath: br, h1: [22, -52] }); person('delilah', 246, 250, { face: -1, breath: br, h1: [16, -50], nod: 0.08 }); });
    },
    /** 大利拉屋里 */
    home({ s, now, p, B }) {
      const v = cam(p, now), n0 = p.night, br = Math.sin(now * 1.3) * 0.5, sf = p.sf < 0 ? -1 : 1, w = p.wet > 0.5, st = Math.round(B.p.st ?? 0), here = p.sx < 800;
      room(v, now, n0, p.men, 1);
      lens(v, 1, () => {
        couch(196, 296, 208);
        dim(0.34 * n0, '40,14,40'); glow(312, 160, 230, 0.6 * n0 * (1 - p.out), '255,180,100'); lampStand(now, Math.max(0, 1 - p.out * 1.4));
        if (p.shorn > 0.5) { person('phil2', 292, 238, { face: -1, breath: br, h1: [20, -56] }); spear(272, 238, 104); }
        if (p.lords > 0.5) for (const [q, x, d] of [['lord1', 248, 1], ['lord3', 296, 0], ['lord2', 342, 0]]) { const t = d ? Math.max(0, -p.talk) : 0; person(q, x, 240, { face: -1, breath: br, lean: 0.08 * t, h1: st === 2 ? [22, -48] : t > 0.02 ? [lerp(12, 28, t), lerp(-48, -62 + Math.sin(now * 2) * 3, t)] : [12, -50], h2: [10, -46] }); if (st === 2) silver(x - 24, 200, 0.8); }
        const t = Math.max(0, p.talk), tie = p.bind > 0.03 && p.bind < 0.97, ds = p.ds, dm = Math.abs(p.dx - B.p.dx) > 4 && ds < 0.3;
        // 参孙
        if (here) {
          const mv = Math.abs(p.sx - B.p.sx) > 4 && p.ss < 0.3, b = p.bind > 0.5, bu = p.burst, spread = B.p.burst > 0.5 ? ramp(s, 0.2, 0.9) * (1 - ramp(s, 2.2, 3.6)) : 0;
          const G = p.grab, sh = p.shorn > 0.5;
          samson(p.sx, 240, { now, who: sh ? 'samsonshorn' : 'samson', cut: sh ? 7 : 0, face: sh ? 1 : sf, sit: p.ss, seat: 28, nod: p.nod + 0.4 * G, lean: 0.03 + (p.ss > 0.5 ? 0.12 : 0) + (st === -1 ? 0.24 : 0) + 0.3 * G, breath: br, step: mv ? now * 5 : null, sway: 1 + spread * 3,
            h1: b ? [9, -42] : spread > 0.05 ? [lerp(9, 38, spread), lerp(-42, -72, spread)] : st === 3 ? [20 + Math.sin(now * 9) * 3, -58] : st === -1 ? [22, -74] : st === 1 ? [26, (p.ss > 0.5 ? -52 : -58) + Math.sin(now * 2) * 2.4] : p.trail > 0.5 ? [8, -40] : null, h2: b ? [5, -42] : spread > 0.05 ? [lerp(5, -34, spread), lerp(-42, -72, spread)] : st === 3 ? [-18 + Math.sin(now * 9) * 3, -56] : null });
          if (p.trail > 0.5) { const hx = p.sx + (sf < 0 ? 1 : -1) * 16, dir = sf < 0 ? 1 : -1; poly([[hx - 3, 166], [hx + dir * 20, 160], [hx + dir * 44, 200], [hx + dir * 78, 236], [hx + dir * 40, 243], [hx + dir * 16, 214]], '#c9566a'); for (const [a, b2] of [[[hx + dir * 4, 184], [hx + dir * 34, 184]], [[hx + dir * 12, 206], [hx + dir * 48, 204]], [[hx + dir * 28, 228], [hx + dir * 68, 224]]]) limb([a, b2], '#f0c46a', 3); limb([[hx + dir * 40, 244], [hx + dir * 80, 236]], '#8f3f6f', 4); limb([[hx + dir * 74, 240], [hx + dir * 108, 230]], '#93693f', 6); limb([[hx + dir * 84, 246], [hx + dir * 92, 224]], '#7a5636', 5); }
          if (p.bind > 0.01 && bu < 0.05) { wrapped(p.sx, 240, sf, p.bind, w); if (tie) limb([[p.sx - 12, 180], [p.dx + 28, 186]], w ? WET : ROPE, 2.6); }
          if (bu > 0.02) { const u = B.p.burst > 0.5 && B.at !== '大利拉把断绳子扔到他脚边' ? ramp(s, 0.3, 1.8) : 1; for (let n = 0; n < 12; n++) { const a = (n / 12) * Math.PI, x = p.sx + Math.cos(a) * (12 + 46 * u), y = lerp(180 - Math.sin(a) * 30 * Math.sin(Math.PI * u), 240 + (n % 3) * 3, u * u); put(x, y, 1, () => { limb([[-8, 1], [0, -2], [8, 1]], w ? WET2 : ROPE2, 3.6); limb([[-8, 0.4], [0, -2.6], [8, 0.4]], w ? WET : ROPE, 2); }, RN[n] * 3 * u); } }
        }
        // 大利拉
        const dh = tie ? [30, -52 + Math.sin(now * 5) * 8] : t > 0.02 ? [lerp(12, 27, t), lerp(ds > 0.5 ? -40 : -44, (ds > 0.5 ? -62 : -60) + Math.sin(now * 2) * 2.4, t)] : ds > 0.5 ? null : [12, -46];
        if (ds > 0.5) couch(120, 188, 214);
        person('delilah', p.dx, 240, { face: p.df < 0 ? -1 : 1, sit: ds, seat: 26, breath: br, nod: p.dn, lean: 0.04 + 0.06 * t, step: dm ? now * 5 : null, h1: dh, h2: tie ? [26, -46 - Math.sin(now * 5) * 8] : ds > 0.5 ? null : [9, -43] });
        if (p.grab > 0.02) { const G = p.grab; for (const [q, x, f] of [['phil1', lerp(60, 176, G), 1], ['phil3', lerp(400, 262, G), -1], ['phil1', lerp(440, 296, G), -1]]) person(q, x, 242, { face: f, step: G < 0.95 ? now * 8 : null, lean: 0.18, h1: [32, -64], h2: [28, -52] }); }
        dim(0.86 * ramp(p.out, 0.3, 1), '10,7,16'); if (p.out > 0.5) { oval(320, 158, 1.8, 1.8, `rgba(255,120,60,${0.5 + 0.4 * Math.sin(now * 3)})`); for (let n = 0; n < 8; n++) { const u = mod(now * 0.12 + n / 8); oval(320 + Math.sin(now + n * 2) * 8 * u, 154 - u * 80, 3 + u * 7, 4 + u * 6, `rgba(170,160,176,${0.22 * (1 - u)})`); } }
      });
    },
    /** 织布机：他睡着，头发织进布里 */
    loom({ s, now, p }) {
      const v = cam(p, now), wv = ramp(s, 0.6, 6), pg = ramp(s, 6.4, 7.2); wash(['#4a2a3c', '#6d3f48', '#8a5450']);
      lens(v, 1, () => {
        flat(232, '#5a3638'); limb([[-1600, 232], [1900, 232]], '#472a30', 3); for (let k = -5; k < 9; k++) box(k * 150 - 10, -400, 18, 460, '#40242e'); box(-1600, 40, 3600, 13, '#38202a'); glow(110, 130, 240, 0.55, '255,180,100');
        box(170, 230, 230, 9, '#8f3f3a', 4); limb([[52, 236], [52, 150]], '#8a6442', 4); box(38, 147, 28, 4, '#a87c48', 1); oil(52, 146, 1, now);
        // 架子
        limb([[166, 238], [172, 62]], WOOD, 8); limb([[266, 238], [260, 62]], WOOD, 8); limb([[158, 68], [274, 68]], '#93693f', 9); for (let n = 0; n < 17; n++) limb([[178 + n * 4.7, 72], [178 + n * 4.7, 168]], '#e6d8b8', 1.3);
        const y1 = lerp(98, 150, wv); box(177, 74, 78, y1 - 74, '#c9566a'); for (let y = 82, n = 0; y < y1 - 2; y += 9, n++) limb([[178, y], [254, y]], n % 2 ? '#f0c46a' : '#8f3f6f', 3);
        // 七绺头发从下面织上去
        for (let n = 0; n < 7; n++) { const u = cl(wv * 7.6 - n), x = 186 + n * 10; braid([210 + n * 1.5, 212 + (n % 3)], [lerp(204 + n * 5, x, u), lerp(236, y1 - 26, u)], { bow: (n - 3) * 2, w: 5, tie: n }); if (u > 0.9) for (let y = y1 - 24, m = 0; y < y1 - 2; y += 8, m++) if ((m + n) % 2) limb([[x - 5, y], [x + 5, y]], '#f0c46a', 3); }
        limb([[166, 158], [268, 158]], '#93693f', 5); const sh = Math.sin(now * 2.2); if (wv < 0.98) put(216 + sh * 28, y1 + 3, 1, () => { oval(0, 0, 13, 4, '#e0b060'); oval(0, 0, 7, 2, '#8a5a34'); });
        if (pg > 0.01) { limb([[256, lerp(100, 140, pg)], [276, lerp(118, 158, pg)]], '#e0b060', 7); }
        // 睡着的参孙：头在架子下面，脸朝上
        put(318, 222, 1, () => person('samson', 0, 0, { k: 1.1, breath: Math.sin(now * 0.9) * 1.2, h1: [8, -56], h2: [2, -40] }), -Math.PI / 2); poly([[238, 238], [246, 210], [300, 206], [332, 220], [336, 238]], '#5f7f86'); limb([[240, 236], [246, 211], [300, 207]], '#e0c890', 2.4);
        const hx = wv < 0.98 ? 216 + sh * 28 : 256, hy = wv < 0.98 ? y1 + 4 : 138; person('delilah', 146, 240, { face: 1, sit: 1, seat: 22, lean: 0.24, nod: 0.05, h1: [Math.min(60, (hx - 146) * 0.62), hy - 240], h2: [40, y1 - 246] });
      });
    },
    /** 婚宴那七天 */
    feast({ now, p }) {
      const v = cam(p, now), sob = Math.abs(Math.sin(now * 2.4)) * 1.4; wash(['#2c1a2c', '#4a2a38', '#6d3f3c']);
      lens(v, 1, () => { flat(228, '#4a2f30'); for (let k = -4; k < 8; k++) box(k * 130 - 20, -300, 16, 530, '#3a2228'); for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(-160 + k * 120, 58); g.quadraticCurveTo(-100 + k * 120, 92, -40 + k * 120, 58); g.strokeStyle = '#8a4a4a'; g.lineWidth = 7; g.stroke(); } box(60, 230, 280, 8, '#7a3a44', 3); glow(200, 130, 190, 0.5, '255,170,90'); oil(330, 236, 1, now); person('timnahwife', 172, 240, { face: 1, sit: 1, seat: 16, lean: 0.22, nod: 0.5, breath: sob, h1: [20, -62], h2: [17, -58] }); samson(246, 240, { now, face: 1, sit: 1, seat: 16, nod: 0.4, lean: 0.1, h1: [24, -30] }); });
    },
    /** 睡在她膝上 */
    lap({ s, now, p, B }) {
      const v = cam(p, now), going = B.at.startsWith('她叫了一个人'), cut = going ? 7 * ramp(s, 2.4, 8) : 0, m = going ? ramp(s, 0, 1.8) : 0, br = Math.sin(now * 0.9) * 1.1; room(v, now, 0.9, going ? 0.6 : 0, 1);
      lens(v, 1, () => {
        dim(0.3, '40,14,40'); glow(312, 160, 230, 0.6, '255,180,100'); lampStand(now, 1);
        if (going) { const x = lerp(330, 214, m); person('phil2', x, 226, { face: -1, step: m < 0.97 ? now * 5 : null, lean: 0.3 * m, nod: 0.2, h1: [lerp(14, 34, m), lerp(-46, -40 + Math.sin(now * 3) * 2, m)], h2: [lerp(8, 27, m), -44] }); if (m > 0.9) { limb([[x - 34, 186 + Math.sin(now * 3) * 2], [x - 48, 191 + Math.sin(now * 3) * 2]], '#dfe5ea', 4); } }
        couch(116, 320, 212);
        person('delilah', 146, 242, { face: 1, sit: 1, seat: 32, nod: 0.3, lean: 0.06, breath: br * 0.4, h2: [30, -46] });
        const full = cut >= 6.6; put(284, 200, 1, () => samson(0, 0, { now, who: full ? 'samsonshorn' : 'samson', cut: Math.floor(cut + 0.4), hang: Math.PI / 2, sway: 0.3, breath: br * 0.5, h1: [9, -58], h2: [3, -42] }), -Math.PI / 2);
        poly([[208, 212], [216, 190], [262, 186], [296, 196], [306, 214], [296, 226], [216, 226]], '#5f7f86'); limb([[209, 212], [216, 191], [262, 187], [296, 197]], '#e0c890', 2.4);
        for (let n = 0; n < Math.floor(cut + 0.4); n++) { const u = cl(cut + 0.4 - n - 0.02); const x = 150 + n * 13, y = lerp(214, 246 + (n % 3) * 3, u); braid([x - 14, y + 2], [x + 20, y - 1], { bow: 4 - n, w: 5, tie: n }); }
        person('delilah', 146, 242, { face: 1, sit: 1, seat: 32, nod: 0.3, lean: 0.06, breath: br * 0.4, h2: [30, -46], a: 0 });
      });
    },
    /** 带下迦萨：城门换了新的 */
    down({ now, p }) {
      const v = cam(p, now), x = p.x, go = x > 191; sky('noon', v, now, { sun: [60, 10, 14], hills: ['#c2a888', '#a98d68'], y: 200 });
      lens(v, 1, () => { flat(228, '#c9a270'); for (let q = -420; q < 60; q += 34) { box(q, 74, 20, 17, '#c9a679'); } box(-1400, 90, 1440, 142, '#c9a679'); box(-1400, 82, 1440, 10, '#a88559'); for (const q of [-124, 40]) { box(q, 40, 50, 194, '#b99468'); box(q - 5, 32, 60, 11, '#8f6d47'); } box(-74, 96, 114, 136, '#e0b888'); put(-17, 234, 0.98, doors); poly([[-1500, 246], [1900, 242], [1900, 280], [-1500, 290]], '#dcbd8a');
        person('phil1', x - 56, 250, { face: -1, step: go ? now * 5 : null, h1: [-14, -46] }); samson(x, 252, { now, who: 'samsonshorn', cut: 7, blind: 1, face: -1, nod: 0.35, lean: 0.14, step: go ? now * 5 : null, h1: [21, -44], h2: [17, -41] }); for (let n = 0; n < 5; n++) oval(x - 25 - n * 5, 206 + Math.sin(n * 0.8) * 3, 3.2, 2.2, n % 2 ? '#d98f4a' : '#a8642c'); limb([[x - 28, 201], [x - 19, 209]], '#d98f4a', 5); person('phil3', x + 52, 250, { face: -1, step: go ? now * 5 + 2 : null, h1: [16, -56] }); spear(x + 34, 250, 102); person('phil2', x + 96, 248, { face: -1, step: go ? now * 5 + 1 : null, h1: [16, -56] }); spear(x + 78, 248, 102); });
    },
    /** 监狱里：跪着推磨石 */
    mill({ s, now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 1.5), day = 0.5 + 0.5 * Math.sin(now * 0.5), gr = B.at.startsWith('没有人留意') ? 0.15 + 0.85 * ramp(s, 1.5, 6) : 0.05; wash(['#17131f', '#251f2c', '#352c36']);
      lens(v, 1, () => { flat(230, '#2f2830'); for (let r = 0; r < 7; r++) for (let n = -8; n < 14; n++) box(n * 58 + (r % 2) * 29, 12 + r * 31, 54, 27, r % 2 ? '#3a323c' : '#40374a', 3); box(290, 64, 38, 34, '#141018', 3); box(294, 68, 30, 26, `rgb(${Math.round(lerp(28, 170, day))},${Math.round(lerp(34, 200, day))},${Math.round(lerp(70, 214, day))})`, 2); for (const x of [303, 314]) limb([[x, 66], [x, 96]], '#141018', 3); fade(0.05 + 0.22 * day, () => poly([[294, 94], [324, 94], [260, 250], [150, 250]], '#ffe9b8')); glow(190, 190, 150, 0.2, '200,190,220');
        // 磨石：长石板，上面一块手推的石头
        poly([[214, 226], [300, 214], [312, 222], [306, 240], [220, 244]], '#8c8088'); poly([[214, 226], [300, 214], [304, 220], [220, 233]], '#a89ca2'); const hx = 250 + t * 16, hy = 214 - t * 2.4; oval(hx, hy, 17, 6.4, '#6f646c', -0.14); oval(hx, hy - 2, 15, 4.4, '#bdb2b6', -0.14); oval(318, 244, 26, 6, '#e6d2a0'); oval(322, 241, 15, 5, '#f3e6c0'); for (let n = 0; n < 8; n++) { const u = mod(now * 0.8 + n / 8); oval(300 + u * 14, 216 + u * 26, 1.4, 1.8, '#f3e6c0'); } jar(354, 246, 0.9, '#7d5a48'); for (let n = 0; n < 9; n++) oval(120 + RN[n] * 60, 250 + RN[n + 9] * 8, 2, 1.2, '#c9a45c');
        captive(190, 246, gr, { now, sit: 1, seat: 18, legs: 'cross', lean: 0.42 + t * 0.12, nod: 0.12, h1: [(hx - 190 - 4) / 1.1, (hy - 246 - 3) / 1.1], h2: [(hx - 190 - 12) / 1.1, (hy - 246 - 2) / 1.1] });
        // 铜链
        for (let n = 0; n < 12; n++) oval(182 - n * 7, 248 + Math.sin(n * 0.9) * 3, 4, 2.6, n % 2 ? '#d98f4a' : '#a8642c'); oval(96, 232, 7, 9, '#a8642c'); oval(96, 232, 4, 6, '#2f2830'); });
    },
    /** 大衮的大房子：中间两根柱子托着房顶 */
    temple({ s, now, p, B }) {
      const v = cam(p, now), X = p.sx, br = Math.sin(now * 1.2) * 0.6, q = p.push, f = p.fall, loud = (1 - p.calm) * (1 - q), jit = q > 0.03 && f < 0.9 ? Math.sin(now * 40) * 1.6 * q : 0, drop = f * f * 170, first = B.p.here < 0.5;
      sky('day', v, now, { sun: [360, -60, 14], hills: ['#a8b0a0', '#949878'], y: 200 });
      lens(v, 1, () => {
        flat(236, '#8a5a48'); box(-330, 34, 1060, 204, '#6d3f4a'); for (let n = 0; n < 18; n++) box(-330 + n * 60, 34, 4, 204, '#5f3642'); for (let n = 0; n < 18; n++) { const x = -312 + n * 60; poly([[x, 60], [x + 34, 60], [x + 17, 82]], n % 2 ? '#d9a24a' : '#3f8f93'); }
        flat(228, '#a3705a'); for (let n = -9; n < 16; n++) poly([[n * 60, 228], [n * 60 + 30, 228], [n * 72 + 24, 330], [n * 72 - 12, 330]], '#96634f');
        glow(-20, 130, 150, 0.45, '255,180,90'); glow(430, 130, 150, 0.45, '255,180,90');
        // 祭坛在左边
        crowd(-300, 222, 14, 3, 17, 7, 1.7, now, loud); crowd(290, 222, 17, 3, 17, 7, 1.7, now, loud);
        box(-26, 206, 60, 34, '#c9b49a', 3); box(-32, 200, 72, 9, '#e0cdb0', 2); blaze(4, 201, 40, 44, now, 1);
        // 首领们坐的台子
        box(62, 214, 76, 26, '#7a4a5a', 3); for (const [w, x] of [['lord1', 84], ['lord3', 116]]) person(w, x, 238, { face: 1, sit: 1, seat: 26, breath: br, h1: loud > 0.3 ? [20, -70 + Math.sin(now * 5 + x) * 4] : [18, -40] });
        // 旁边的柱子和房顶
        const pillar = (x, w, rot) => put(x, 238, 1, () => { box(-w / 2, -206, w, 204, '#d8bd9a'); box(w / 2 - w * 0.3, -206, w * 0.3, 204, '#b8997a'); box(-w / 2 - 5, -8, w + 10, 9, '#c2a07c', 2); box(-w / 2 - 6, -210, w + 12, 12, '#c2563a', 2); limb([[-w / 2, -186], [w / 2, -186]], '#d9a24a', 4); if (q > 0.2) limb([[-4, -150], [3, -132], [-5, -112], [4, -92]], '#6d4a3c', 2.4 * q); }, rot);
        for (const x of [-180, 510, -330, 660]) pillar(x, 24, 0);
        if (p.here > 0.5) {
          const T = p.touch, bw = p.bow, t = p.talk; pillar(152 - 6 * q, 25, -0.1 * q); pillar(248 + 6 * q, 25, 0.1 * q);
          const mv = Math.abs(X - B.p.sx) > 3, off = p.boy < 0.5 ? ramp(1 - p.boy * 2, 0, 1) : 0, fc = -1;
          if (B.set !== 'templeP') { const bx = X - 40 + (X < 205 ? 82 : 0) + off * 14; person('philboy', bx, 246, { k: 0.74, face: X < 205 ? -1 : -1, step: mv ? now * 6 : null, breath: br, nod: -0.12, h1: X < 205 ? [lerp(26, 9, off), lerp(-44, -40, off)] : null, h2: X < 205 ? null : [-24, -46] }); }
          const chain0 = [X + 20, 247]; for (let n = 0; n < 9; n++) oval(chain0[0] + n * 7 - (mv ? 0 : 6), chain0[1] + Math.sin(n * 0.9) * 2.4, 4, 2.4, n % 2 ? '#d98f4a' : '#a8642c');
          captive(X, 246, 1, { now, face: B.set === 'templeP' ? 1 : fc, nod: p.nod + 0.5 * bw, lean: 0.03 + 0.5 * bw * (T > 0.5 ? 1 : 0), breath: br, step: mv ? now * 4.4 : null, sway: 0.4,
            h1: T > 0.02 ? [lerp(8, 33 + bw * 2, T), lerp(-40, -72 + bw * 16, T)] : B.set !== 'templeP' && p.boy > 0.5 && X > 205 ? [22, -36] : t > 0.02 ? [lerp(8, 24, t), lerp(-40, -56, t)] : [15, -44],
            h2: T > 0.02 ? [lerp(-6, -33 - bw * 2, T), lerp(-40, -76 + bw * 16, T)] : B.set !== 'templeP' && p.boy > 0.3 && X < 205 ? [-18, -34] : [-15, -42] });
          if (T > 0.6) for (const x of [161, 239]) oval(x, 246 - 1.1 * (72 - bw * 16) - (x < 200 ? 4 : 0), 5, 5.4, '#a2653d');
        } else { pillar(152, 25, 0); pillar(248, 25, 0); person('philwoman', 182, 246, { face: 1, breath: br, h1: [20, -84 + Math.sin(now * 5) * 4], h2: [-14, -80] }); person('phil1', 222, 246, { face: -1, breath: br, h1: [20, -86 + Math.sin(now * 5 + 1) * 4], h2: [-14, -78] }); }
        // 房顶和上面的三千人
        g.save(); g.translate(jit, drop); crowd(-320, 12, 52, 3, 20, 7, 1.35, now, loud); poly([[-360, 26], [760, 26], [760, 44], [-360, 44]], '#c9a679'); box(-360, 20, 1120, 9, '#e0c398', 2); for (let n = 0; n < 28; n++) box(-350 + n * 40, 32, 22, 6, '#a88559', 1); g.restore();
        if (q > 0.02) for (let n = 0; n < 30; n++) { const u = mod(now * 0.8 + n / 30); const x = 60 + RN[n] * 290; if (n % 3) oval(x, 44 + u * 200, 2.4, 3.6, `rgba(214,190,160,${q})`); else rock(x, 50 + u * 190, 0.26, '#d8bd9a', '#b8997a'); }
        if (f > 0.02) for (let n = 0; n < 22; n++) { const u = cl(f * 1.6 - RN[n] * 0.4); oval(-200 + n * 38, 250 - u * 150 * RN[n + 30], 70 * u + 10, 60 * u + 8, `rgba(206,182,154,${0.9 * u})`); }
        dim(cl(f * 1.6 - 0.55), '196,172,146'); if (f > 0.4) for (let n = 0; n < 26; n++) { const a = cl((f - 0.4) * 2), w = now * 0.25 + n * 2.4; oval(-240 + n * 36 + Math.sin(w) * 26, 60 + RN[n + 50] * 190 + Math.cos(w) * 12, 60 + RN[n] * 60, 40 + RN[n + 9] * 40, n % 2 ? `rgba(168,142,116,${0.34 * a})` : `rgba(226,206,178,${0.34 * a})`); } if (f > 0.4) for (let n = 0; n < 12; n++) { const u = mod(now * 0.5 + n / 12); rock(20 + RN[n + 12] * 360, 20 + u * 240, 0.3 + RN[n] * 0.4, '#a88c70', '#8c7258'); }
      });
      if (p.calm > 0.02 && f < 0.05) { const G = g.createRadialGradient(200, 130, 60, 200, 130, 330); G.addColorStop(0, 'rgba(16,10,26,0)'); G.addColorStop(1, `rgba(16,10,26,${0.85 * p.calm})`); g.fillStyle = G; g.fillRect(-1600, -900, 3800, 2400); }
    },
    /** 想起利希：渴得跪在地上 */
    lehi({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 160, 19], hills: ['#8a4a58', '#6d3a4c'], y: 200 }); lens(v, 1, () => { flat(224, '#8a5c48'); for (const [x, k] of [[70, 0.8], [330, 0.6], [460, 1]]) rock(x, 250, k, '#a07c5e', '#7f6048'); limb([[300, 250], [308, 200]], '#c9a873', 2.6); poly([[305, 202], [312, 202], [310, 188]], '#cfd2d4'); samson(196, 246, { now, face: 1, sit: 1, seat: 15, legs: 'cross', nod: -0.2, breath: Math.sin(now * 1.8) * 0.8, h1: [25, -62], h2: [21, -58] }); }); const G = g.createRadialGradient(200, 130, 90, 200, 130, 300); G.addColorStop(0, 'rgba(16,10,26,0)'); G.addColorStop(1, 'rgba(16,10,26,.7)'); g.fillStyle = G; g.fillRect(-1600, -900, 3800, 2400);
    },
    /** 灰散开，看得见天 */
    ruin({ s, now, p }) {
      const v = cam(p, now), c = p.clear; sky('dawn', v, now, { sun: [260, 60, 17], hills: ['#a88a80', '#8f7468'], y: 200 });
      lens(v, 1, () => { flat(226, '#a88a6d'); poly([[-240, 240], [-160, 206], [-60, 196], [10, 176], [90, 186], [170, 164], [250, 180], [330, 170], [420, 200], [520, 212], [620, 240]], '#8f745f'); for (const [x, y, w, h, r] of [[-120, 214, 80, 18, -0.2], [30, 196, 90, 18, 0.16], [150, 184, 100, 20, -0.12], [280, 190, 90, 18, 0.22], [420, 214, 90, 18, -0.1], [90, 224, 120, 20, 0.05], [330, 228, 110, 20, -0.06]]) put(x, y, 1, () => { box(-w / 2, -h / 2, w, h, '#c9a679', 2); box(-w / 2, h / 6, w, h / 3, '#a88559', 2); }, r); put(196, 214, 1, () => { box(-14, -92, 28, 92, '#d8bd9a'); box(6, -92, 8, 92, '#b8997a'); poly([[-14, -92], [-4, -102], [4, -94], [14, -98], [14, -88]], '#d8bd9a'); }, 0.2); put(264, 226, 1, () => { box(-60, -13, 120, 26, '#d8bd9a', 2); box(-60, 4, 120, 9, '#b8997a', 2); }, -0.12); for (let n = 0; n < 14; n++) rock(-180 + n * 54, 246 + (n % 3) * 5, 0.4 + RN[n] * 0.5, '#c2a07c', '#a07f60');
        for (let n = 0; n < 44; n++) { const u = mod(now * 0.07 + RN[n]); oval(-260 + RN[n + 30] * 940, -60 + u * 310, 1.8, 1.8, `rgba(236,214,180,${0.7 * Math.sin(Math.PI * u)})`); } });
      dim(0.96 * (1 - ramp(c, 0, 1)), '196,172,146');
    },
    /** 家里人带他回山上去。远远的一行灯 */
    bring({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 15], hills: ['#7a5a80', '#5d4668'], y: 206 }); const Y = (x) => 246 - (x - 0) * 0.24;
      lens(v, 1, () => { poly([[-1500, 300], [-200, 280], [0, 246], [420, Y(420)], [1900, 90], [1900, 1000], [-1500, 1000]], '#4a3a5a'); poly([[-200, 290], [0, 256], [420, Y(420) + 8], [420, Y(420) + 24], [0, 278], [-200, 310]], '#5f4c70'); for (const [x, k] of [[400, 0.7], [440, 0.9], [482, 0.7]]) house(x + 20, Y(x) + 2, k, 1, '#8a7080', '#6d5668'); bush(70, Y(70) + 2, 0.9, '#3f3f58'); bush(250, Y(250) + 2, 0.7, '#3f3f58'); for (const [n, w] of [[0, 'manoahwife'], [1, 'brother'], [2, 'brother2'], [3, 'man'], [4, 'judah'], [5, 'man2'], [6, 'woman2'], [7, 'servant']]) { const x = 306 - n * 27 + s * 5, y = Y(x) + 14; if (n === 3) { const x0 = 306 - 4 * 27 + s * 5 - 6, x1 = 306 - 27 + s * 5 + 6, a = Y(x0) + 14 - 31, b = Y(x1) + 14 - 31; limb([[x0 - 8, a + 2], [x1 + 8, b - 2]], '#6b4a34', 3.4); poly([[x0 + 4, a], [x0 + 10, a - 9], [lerp(x0, x1, 0.4), lerp(a, b, 0.4) - 11], [lerp(x0, x1, 0.8), lerp(a, b, 0.8) - 13], [x1 - 6, b - 10], [x1 - 3, b], [lerp(x0, x1, 0.7), lerp(a, b, 0.7) + 9], [lerp(x0, x1, 0.3), lerp(a, b, 0.3) + 9]], '#d8cbb4'); limb([[x0 + 14, a - 5], [lerp(x0, x1, 0.5), lerp(a, b, 0.5) - 6], [x1 - 12, b - 6]], '#b7a78e', 1.4); } const bear = n >= 1 && n <= 4; if (bear && (n === 2 || n === 3)) continue; person(w, x, y, { k: 0.62, face: 1, step: now * 3.6 + n, nod: 0.25, lean: 0.14, h1: bear ? [12, -50] : n % 3 === 0 ? [22, -56] : [12, -46], ...(bear ? { h2: [-8, -50] } : {}) }); if (n % 5 === 0) oil(x + 15, y - 34, 0.6, now, 1); } });
    },
    /** 父亲的坟：两座村子中间的山坡 */
    tomb({ now, p }) {
      const v = cam(p, now), br = Math.sin(now) * 0.4; sky('dawn', v, now, { sun: [200, 120, 18], hills: ['#a88a90', '#8a7078'], y: 200 });
      lens(v, 0.7, () => { for (const [x, k] of [[-60, 0.7], [-20, 0.55], [10, 0.65], [380, 0.7], [420, 0.55], [456, 0.68]]) house(x, 212, k, 0, '#d8bd92', '#b99b70'); });
      lens(v, 1, () => { flat(226, '#a59468'); poly([[90, 240], [112, 180], [150, 148], [206, 138], [262, 152], [296, 186], [316, 240]], '#b39878'); poly([[206, 138], [262, 152], [296, 186], [316, 240], [240, 240]], '#94795c'); box(176, 188, 52, 52, '#3a2a30', 20); oval(232, 214, 25, 26, '#c9b092'); oval(235, 214, 20, 21, '#b59a7c'); for (const [x, k] of [[96, 0.7], [312, 0.8]]) rock(x, 246, k, '#a89078', '#8a7460'); wheat(-420, 40, 240, 24, now); wheat(360, 900, 240, 24, now); person('manoahwife', 118, 252, { face: 1, nod: 0.45, breath: br, h1: [16, -56], h2: [14, -52] }); person('brother2', 82, 250, { face: 1, nod: 0.4, breath: br }); person('brother', 294, 252, { face: -1, nod: 0.4, breath: br }); person('man', 330, 250, { face: -1, nod: 0.4, breath: br }); glow(200, 150, 130, 0.35, '255,226,170'); });
    },
    /** 树下那个空了的石座 */
    judge({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 150, 17], hills: ['#8a6478', '#6d5068'], y: 200 }); lens(v, 0.7, () => { for (const [x, k, l] of [[-160, 1, 1], [-90, 1.2, 0], [360, 1.1, 1], [440, 0.9, 0], [520, 1.2, 1]]) house(x, 218, k, l, '#b08a80', '#8f6c64'); });
      lens(v, 1, () => { flat(222, '#8f7460'); palm(150, 238, 1.55, now); box(164, 222, 56, 20, '#a88d7e', 5); box(164, 220, 56, 6, '#c9b0a0', 3); for (let n = 0; n < 6; n++) { const u = mod(now * 0.1 + n / 6); put(150 + n * 24 + Math.sin(now + n) * 10, 130 + u * 112, 1, () => oval(0, 0, 6, 1.8, '#6f8a5a'), Math.sin(now * 1.5 + n)); } });
    },
  };
  return { ...all, gateD: all.gate, homeE: all.home, homeA: all.home, homeB: all.home, homeL: all.home, homeT: all.home, homeN: all.home, homeC: all.home, homeW: all.home, templeS: all.temple, templeP: all.temple };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
