// 《士师记》第 9 章，「讲成故事」的写法：亚比米勒踩着七十个兄弟作了王；逃掉的那一个在山顶上讲了一个荆棘作王的故事，后来火真的从两边烧起来。
// 杀戮不画：只画一扇扇暗下去的窗、一块石头、落在地上的火把和冠。树会走路、会弯腰，不画五官。人物长相在 bible-stage.js 的 FOLK，这里加约坦、迦勒、西布勒、舅舅们。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  abiyoung: { ...FOLK.abimelech, crown: 0 },
  jotham: { ...FOLK.gideon, beard: 0, top: '#d9c48a', cloth: '#d9c48a', shade: '#b59f66', sash: '#4f6f7f' },
  uncle: { ...FOLK.man, top: '#7a6a9a', cloth: '#7a6a9a', shade: '#5c4f78', sash: '#e0b060', beard: '#8a8078', hair: '#8a8078' }, uncle2: { ...FOLK.man2, top: '#4f8078', cloth: '#4f8078', shade: '#3a625c', sash: '#d9b060', beard: '#2a1c1a' },
  gaal: { ...FOLK.man, skin: '#a56b45', hair: '#7a3a1e', beard: '#7a3a1e', top: '#d88a2c', cloth: '#d88a2c', shade: '#ab6a1e', sash: '#5f2f5a' }, gaal2: { ...FOLK.man, hair: '#7a3a1e', beard: 0, top: '#c9a24a', cloth: '#c9a24a', shade: '#a08036', sash: '#5f2f5a' },
  zebul: { ...FOLK.man, top: '#3f5a7a', cloth: '#3f5a7a', shade: '#2d435c', sash: '#c9c2b0', beard: '#4a4440', hair: '#4a4440', wrap: '#b9c4d0', band: '#2d435c' },
  thug1: { ...FOLK.soldier, top: '#4a3540', cloth: '#5a4048', shade: '#3f2c34', sash: '#8a2f2f', turban: '#5a2530' }, thug2: { ...FOLK.soldier, top: '#5a4a34', cloth: '#6a573c', shade: '#4a3c28', sash: '#8a2f2f', turban: 0, beard: '#1d1518' },
  bearer: { ...FOLK.servant, top: '#a89a7a', sash: '#8a2f2f' },
};
const ROOM = { cx: 200, cy: 150, z: 1, hand: 0, close: 0 };
const FEAST = { cx: 200, cy: 150, z: 1, silver: 1, party: 0, cup: 0, cheer: 0, shout: 0, zeb: 0 };
const HOME = { cx: 200, cy: 140, z: 1, out: 0, night: 0, come: 0 };
const MOUNT = { cx: 200, cy: 130, z: 0.8, x: 40, arm: 0, fire: 0, run: 0 };
const BELOW = { cx: 200, cy: 150, z: 1, up: 1, look: 0 };
const TREES = { cx: 60, cy: 120, z: 0.8, tx: -80, bow: 0, dusk: 0, fire: 0, ol: 0, fi: 0, vi: 0, br: 0 };
const HALL = { cx: 200, cy: 150, z: 1, turn: 0, msg: 0, up: 0, night: 0 };
const GATE = { cx: 200, cy: 130, z: 0.8, night: 0, dawn: 0, men: 0, gaal: 0, zeb: 0, turn: 0, point: 0, rout: 0, leave: 0, work: 0, mess: 0, hide: 0 };
const RUIN = { cx: 200, cy: 140, z: 0.8, salt: 0, ash: 0, man: 0 };
const HOLD = { cx: 200, cy: 130, z: 0.9, flee: 0, pile: 0, fire: 0 };
const TOW = { cx: 200, cy: 110, z: 0.7, flee: 0, x: 60, torch: 1, fall: 0, hurt: 0, end: 0, leave: 0 };
const START = {
  room: ROOM, street: { cx: 200, cy: 150, z: 1 }, silver: FEAST, feast: { ...FEAST, silver: 0, party: 1 }, thugs: { cx: 160, cy: 150, z: 1, x: 100 }, home: HOME, homeS: { ...HOME, out: 1, night: 1, z: 1.4, cy: 180 }, hide: { cx: 200, cy: 160, z: 1.2 }, oak: { cx: 200, cy: 120, z: 0.8 },
  mount: MOUNT, mountB: { ...MOUNT, x: 172, z: 1.1 }, below: BELOW, belowB: { ...BELOW, up: 0.6 }, trees: TREES, beer: { cx: 200, cy: 150, z: 1, far: 0 },
  hall: HALL, hallN: { ...HALL, night: 1 }, ambush: { cx: 200, cy: 130, z: 0.8 }, press: { cx: 200, cy: 150, z: 1.1 },
  gate: GATE, gateN: { ...GATE, night: 1, mess: 0.01 }, gateH: { ...GATE, night: 1, hide: 1 }, gateD: { ...GATE, dawn: 1, gaal: 1, zeb: 1, cx: 260, z: 1 }, gateM: { ...GATE, work: 1 },
  ruin: RUIN, ruinE: { ...RUIN, ash: 1 }, hold: HOLD, holdF: { ...HOLD, pile: 1, flee: 1 }, zalmon: { cx: 200, cy: 130, z: 1, cut: 0 }, walk: { cx: 200, cy: 120, z: 0.8 },
  tow: TOW, towB: { ...TOW, flee: 1, x: 220, z: 1.1 }, tell: { cx: 200, cy: 160, z: 1.2 },
};
export const BEATS = chain(START, [
  ['亚比米勒到了示剑，去见', 'room', 7, { cx: 210, cy: 144, z: 1.05 }],
  ['舅舅们还在想', 'room', 7, { cx: 214, cy: 146, z: 2, close: 1, hand: 1 }],
  ['这话在示剑一家一家传开', 'street', 7, { cx: 210, cy: 150, z: 1.3 }],
  ['七十个兄弟，七十份银子', 'silver', 8, { cx: 204, cy: 190, z: 2.1 }],
  ['亚比米勒用这些银子雇了一帮人', 'thugs', 7, { cx: 230, cy: 150, z: 1.2, x: 260 }],
  ['他们到了俄弗拉，他父亲的家', 'home', 9, { cx: 200, cy: 150, z: 0.95, night: 1, out: 1, come: 1 }],
  ['只少了一个', 'hide', 7, { cx: 236, cy: 186, z: 2.1 }],
  ['示剑有一棵橡树', 'oak', 8, { cx: 204, cy: 142, z: 1.15 }],
  ['他爬上了示剑旁边的基利心山', 'mount', 7, { cx: 180, cy: 116, z: 0.85, x: 172 }],
  ['山顶上只有他一个人', 'mount', 7, { cx: 188, cy: 74, z: 1.8, arm: 1 }],
  ['下面的人停下了脚步', 'below', 6, { cx: 200, cy: 146, z: 1.35 }],
  ['有一回，树木出了门', 'trees', 7, { cx: 90, cy: 122, z: 0.82, tx: 40 }],
  ['它们走到橄榄树跟前', 'trees', 6, { cx: 215, cy: 132, z: 1, tx: 130, bow: 0.5 }],
  ['橄榄树的枝子上挂满了果子', 'trees', 8, { cx: 292, cy: 128, z: 1.6, ol: 1 }],
  ['它们又去问无花果树', 'trees', 8, { cx: 600, cy: 132, z: 1.2, tx: 510, ol: 0, fi: 1, bow: 0.4, dusk: 0.2 }],
  ['它们又去问葡萄树', 'trees', 8, { cx: 960, cy: 140, z: 1.3, tx: 870, fi: 0, vi: 1, dusk: 0.45 }],
  ['树木站在路上，天快黑了', 'trees', 6, { cx: 1090, cy: 112, z: 0.72, tx: 1110, vi: 0, bow: 0, dusk: 0.9 }],
  ['路边有一丛荆棘', 'trees', 7, { cx: 1240, cy: 150, z: 1.1, tx: 1200, bow: 1, dusk: 1 }],
  ['荆棘答应了', 'trees', 6, { cx: 1300, cy: 194, z: 2.3, br: 1 }],
  ['荆棘还有话说', 'trees', 8, { cx: 1345, cy: 148, z: 1.05, bow: 0.15, br: 1, fire: 1 }],
  ['故事讲完了', 'mountB', 7, { cx: 186, cy: 72, z: 2, arm: 0.6 }],
  ['他们却杀了他的七十个儿子', 'homeS', 7, { cx: 200, cy: 196, z: 1.9 }],
  ['愿火从亚比米勒出来，烧掉示剑人', 'mountB', 9, { cx: 210, cy: 124, z: 0.85, x: 172, arm: 1, fire: 1 }],
  ['约坦转身就跑', 'mountB', 5, { cx: 130, cy: 90, z: 1.3, run: 1, x: 40, arm: 0, fire: 0 }],
  ['他一直跑到比珥', 'beer', 7, { cx: 190, cy: 160, z: 1.4 }],
  ['开始背着他做事', 'hall', 7, { cx: 226, cy: 146, z: 1.4, turn: 1 }],
  ['示剑人派人埋伏在山顶上', 'ambush', 7, { cx: 200, cy: 140, z: 1 }],
  ['来了一个叫迦勒的人', 'gate', 7, { cx: 250, cy: 146, z: 1.15, gaal: 1 }],
  ['葡萄熟了', 'press', 7, { cx: 206, cy: 154, z: 1.35 }],
  ['迦勒举着杯子站起来', 'feast', 7, { cx: 214, cy: 142, z: 1.5, cup: 1 }],
  ['他就冲着门外喊', 'feast', 6, { cx: 250, cy: 140, z: 1.7, shout: 1, cheer: 1 }],
  ['有一个人没有笑', 'feast', 6, { cx: 60, cy: 152, z: 2.1, zeb: 1 }],
  ['西布勒派了一个人悄悄出城', 'gateN', 7, { cx: 220, cy: 150, z: 1.1, mess: 1 }],
  ['分成四队，伏在示剑旁边', 'gateH', 7, { cx: 150, cy: 166, z: 1.15 }],
  ['迦勒走到城门口站着', 'gateD', 6, { cx: 270, cy: 146, z: 1.35, men: 0.1 }],
  ['迦勒眯起眼睛', 'gateD', 6, { cx: 130, cy: 112, z: 1.05, men: 0.35 }],
  ['你看见的是山的影子', 'gateD', 6, { cx: 292, cy: 150, z: 2.1, men: 0.5 }],
  ['那些影子在走', 'gateD', 7, { cx: 90, cy: 140, z: 1.3, men: 1, point: 0.6 }],
  ['这不就是你看不起的那些人吗', 'gateD', 6, { cx: 272, cy: 146, z: 2, point: 1, turn: 1 }],
  ['不多久，他就跑了回来', 'gateD', 7, { cx: 220, cy: 150, z: 1, rout: 1, point: 0, men: 1 }],
  ['西布勒把迦勒和他的兄弟们赶了出去', 'gate', 6, { cx: 220, cy: 150, z: 1.15, gaal: 1, zeb: 1, leave: 1, point: 1 }],
  ['像平常一样出城下田', 'gateM', 6, { cx: 180, cy: 154, z: 1.1 }],
  ['他打了一整天', 'ruin', 7, { cx: 200, cy: 130, z: 0.8 }],
  ['在上面撒了盐', 'ruin', 7, { cx: 196, cy: 180, z: 1.9, salt: 1, man: 1 }],
  ['剩下的人逃进了神庙的堡垒', 'hold', 7, { cx: 220, cy: 140, z: 1.05, flee: 1 }],
  ['亚比米勒上了撒们山', 'zalmon', 8, { cx: 196, cy: 140, z: 1.35, cut: 1 }],
  ['像是一片树林走下山来', 'walk', 8, { cx: 200, cy: 124, z: 0.95 }],
  ['他们把树枝堆在堡垒上', 'holdF', 8, { cx: 220, cy: 130, z: 0.85, fire: 1 }],
  ['亚比米勒又去打提备斯', 'tow', 6, { cx: 190, cy: 110, z: 0.72 }],
  ['男人和女人都逃了进去', 'tow', 6, { cx: 270, cy: 158, z: 1.15, flee: 1 }],
  ['亚比米勒举着火把走到塔门', 'tow', 7, { cx: 220, cy: 160, z: 1.6, x: 246 }],
  ['塔顶上有一个女人', 'tow', 7, { cx: 280, cy: -30, z: 2 }],
  ['她把石头扔了下去', 'tow', 5, { cx: 262, cy: 150, z: 1.2, fall: 1 }],
  ['他还有一口气', 'towB', 8, { cx: 206, cy: 180, z: 1.75, hurt: 1, x: 246, fall: 1 }],
  ['少年人照他说的做了', 'towB', 5, { cx: 214, cy: 236, z: 2.6, end: 1 }],
  ['可是他最怕人说的那句话', 'tell', 7, { cx: 204, cy: 172, z: 1.6 }],
  ['就各回自己的地方去了', 'towB', 7, { cx: 180, cy: 120, z: 0.75, leave: 1, end: 1, hurt: 1 }],
  ['示剑人的恶，也报应', 'beer', 7, { cx: 230, cy: 134, z: 1.1, far: 1 }],
  ['火灭了，地上是一层灰', 'ruinE', 8, { cx: 220, cy: 156, z: 1.35 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, sky, flat, ridge, stars, house, rock, bush, jar, donkey, tree } = S, cam = S.cam;
  const br = (now, k = 0) => Math.sin(now * 1.2 + k) * 0.6, mod = (x) => ((x % 1) + 1) % 1;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const CL = ['#a08358', '#8a9a8f', '#b98a4a', '#7a5a4a', '#c9b48a', '#6f7f5a'], AC = ['#4a3540', '#6a4038', '#5a4a34', '#7a2f36'];
  const mini = (x, y, k, c, go = null, spear = 0, bow = 0, arm = 0) => put(x, y, k, () => { const q = go === null ? 0 : Math.sin(go) * 4; limb([[-1.5, -11], [-2 - q, -0.5]], '#6b4430', 2.6); limb([[1.5, -11], [2 + q, -0.5]], '#7d5036', 2.6); poly([[-4, -26], [4, -26], [5, -8], [-5, -8]], c); if (arm) limb([[4, -24], [8, -36]], '#94603d', 2.4); oval(1, -30, 3.8, 4.2, '#94603d'); oval(-0.4, -31.6, 4, 3.6, '#2a1c1a'); if (spear) limb([[7, -2], [7, -40]], '#c9a26a', 1.4); }, bow);
  const inside = (cs, floor = '#6f4c3a') => { wash(cs); lens({ cx: 200, cy: 138, z: 1 }, 1, () => {}); return () => { box(-1600, 230, 3600, 700, floor); for (let k = 0; k < 40; k++) box(-600 + RN[k] * 1600, -60 + RN[k + 40] * 270, 24, 4, 'rgba(60,34,30,.18)', 2); box(-1600, 34, 3600, 14, 'rgba(60,34,28,.6)'); }; };
  const torch = (x, y, k, now, r = 0, on = 1) => { put(x, y, k, () => { limb([[0, 14], [0, -12]], '#6b4430', 4); if (on > 0.03 && Math.abs(r) < 1) blaze(0, -11, 14, 24 * on, now); }, r); if (on > 0.03 && Math.abs(r) >= 1) blaze(x + Math.sin(r) * 12 * k, y - Math.cos(r) * 12 * k + 2, 18 * k, 26 * on * k, now); };
  /** 一片火里的一条火舌：不带光晕，火多的时候用，光晕另外画一个 */
  const flame = (x, y, w, h, now) => { if (h < 1) return; for (const [q, c] of [[1, '#e8602c'], [0.7, '#f59a3a'], [0.38, '#ffe19a']]) { const sway = Math.sin(now * 5 + x) * w * 0.12, t = h * q * (0.86 + 0.14 * Math.sin(now * 7 + x * 2)); g.beginPath(); g.moveTo(x - (w / 2) * q, y); g.bezierCurveTo(x - (w / 2) * q, y - t * 0.45, x - w * 0.08 + sway, y - t * 0.55, x + sway, y - t); g.bezierCurveTo(x + w * 0.12 + sway, y - t * 0.55, x + (w / 2) * q, y - t * 0.45, x + (w / 2) * q, y); g.closePath(); g.fillStyle = c; g.fill(); } };
  const crown = (x, y, k, r = 0) => put(x, y, k, () => { poly([[-10, 0], [10, 0], [11, -6], [5, -3], [0, -10], [-5, -3], [-11, -6]], '#f4cf7d'); oval(0, -4, 1.6, 1.6, '#c2413c'); }, r);
  const branch = (x, y, k, r = 0, c = '#4f7a48') => put(x, y, k, () => { limb([[0, 0], [2, -30], [0, -58]], '#5d3d33', 4); for (const [u, v, q] of [[-12, -34, 12], [13, -40, 12], [-8, -52, 13], [9, -58, 13], [0, -70, 12]]) oval(u, v, q, q * 0.8, (u + v) % 2 ? c : '#3d6239'); }, r);
  const pillar = (x, y, k) => put(x, y, k, () => { box(-26, -12, 52, 12, '#7d6652', 2); poly([[-16, -12], [-13, -92], [0, -106], [13, -92], [16, -12]], '#b89a78'); poly([[3, -103], [13, -92], [16, -12], [3, -12]], '#94785a'); for (const v of [-76, -30]) limb([[-14, v], [14, v]], '#c2413c', 3.4); });
  const vat = (x, y, w, h) => { box(x - w / 2, y - h, w, h, '#a08870', 5); box(x - w / 2 - 5, y - h, w + 10, 8, '#867058', 3); for (let n = 0; n < 6; n++) box(x - w / 2 + 8 + (n % 3) * w * 0.31, y - h + 15 + Math.floor(n / 3) * 13, w * 0.25, 9, 'rgba(70,50,36,.22)', 2); };
  const wall = (x0, top, gx, c = '#cfae7c', d = '#a88559') => { box(x0, top, 1900 - x0, 234 - top, c); box(x0, top, 1900 - x0, 8, d); for (let x = x0; x < 900; x += 30) { box(x, top - 14, 18, 15, c); for (let r = 0; r < 4; r++) box(x + (r % 2) * 13, top + 18 + r * 27, 20, 9, 'rgba(110,76,46,.17)', 2); } box(gx - 46, top - 22, 92, 256 - top, d); box(gx - 52, top - 30, 104, 11, '#8f6d47'); g.beginPath(); g.moveTo(gx - 32, 234); g.lineTo(gx - 32, top + 32); g.quadraticCurveTo(gx, top + 4, gx + 32, top + 32); g.lineTo(gx + 32, 234); g.closePath(); g.fillStyle = '#5a4030'; g.fill(); };
  const hump = (a, b, h, y, c) => { g.beginPath(); g.moveTo(a, y); g.quadraticCurveTo((a + b) / 2, y - h * 2, b, y); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 会走路的树：两条根当脚，bow 弯腰，wave 枝子动 */
  const walker = (kind, x, y, k, now, { step = null, bow = 0, wave = 0 } = {}) => put(x, y + (step === null ? 0 : -Math.abs(Math.cos(step)) * 3), k, () => {
    const q = step === null ? 0 : Math.sin(step) * 9, w = Math.sin(now * 1.4 + x * 0.05) * (1.4 + wave * 3), B = ['#6b4a36', '#57392b'];
    for (const [o, d, c] of [[-6, -q, B[1]], [6, q, B[0]]]) { limb([[o * 0.6, -20], [o + d, -2]], c, 7); limb([[o + d - 6, 0], [o + d, -3], [o + d + 8, 0]], c, 4); }
    g.save(); g.translate(0, -16); g.rotate(bow * 0.42); g.translate(0, 16);
    if (kind === 'cedar') { limb([[0, -14], [0, -150]], B[0], 9); for (let n = 0; n < 6; n++) { const v = -46 - n * 20, r = 52 - n * 7.4; oval(w * n * 0.25, v, r, 9, n % 2 ? '#2f5f52' : '#3a7060'); } }
    else if (kind === 'cypress') { limb([[0, -14], [0, -40]], B[0], 9); g.beginPath(); g.moveTo(-15, -34); g.quadraticCurveTo(-24, -86, w, -152); g.quadraticCurveTo(24, -86, 15, -34); g.closePath(); g.fillStyle = '#3f6b4a'; g.fill(); g.beginPath(); g.moveTo(3, -34); g.quadraticCurveTo(14, -86, w, -150); g.quadraticCurveTo(24, -86, 15, -34); g.closePath(); g.fillStyle = '#315639'; g.fill(); }
    else if (kind === 'oak') { limb([[0, -14], [0, -70]], B[0], 14); limb([[0, -52], [-30, -80 + w]], B[0], 6); limb([[0, -52], [32, -76 - w]], B[0], 6); for (const [u, v, r, c] of [[-30, -92, 24, '#5a7f42'], [31, -90, 24, '#4b6c37'], [0, -112, 32, '#6a9150'], [-16, -96, 24, '#6a9150'], [18, -98, 23, '#5a7f42']]) oval(u + w, v, r, r * 0.86, c); }
    else if (kind === 'poplar') { limb([[0, -14], [0, -60]], '#a89a86', 8); for (const [u, v, r] of [[0, -62, 18], [-6, -84, 18], [7, -98, 17], [0, -118, 15], [1, -134, 10]]) oval(u + w * 0.6, v, r, r, (v % 4) ? '#8fae5a' : '#7a9a4a'); }
    else if (kind === 'olive') { limb([[-4, -12], [-12, -36], [4, -56], [-2, -74]], '#8a7a68', 17); limb([[6, -12], [12, -34], [0, -58]], '#74654f', 9); limb([[0, -62], [-38, -80 + w]], '#8a7a68', 7); limb([[0, -62], [42, -76 - w]], '#8a7a68', 7); for (const [u, v, r, c] of [[-42, -92, 25, '#8fa081'], [44, -88, 25, '#7b8d6e'], [-18, -110, 28, '#9caf8c'], [20, -110, 28, '#8fa081'], [0, -92, 26, '#7b8d6e']]) oval(u + w, v, r, r * 0.8, c); for (let n = 0; n < 34; n++) { const t = n * 2.4, r = Math.sqrt(RN[n]) * 1; oval(Math.cos(t) * 60 * r + w, -96 + Math.sin(t) * 28 * r, 2.8, 3.8, n % 3 ? '#3b3a52' : '#5c6b34', 0.3); } }
    else if (kind === 'fig') { limb([[0, -12], [-4, -60]], '#9a8c7a', 13); limb([[-2, -46], [-34, -70 + w]], '#9a8c7a', 6); limb([[-2, -46], [34, -66 - w]], '#9a8c7a', 6); for (let n = 0; n < 24; n++) { const t = n * 2.4, r = Math.sqrt((n + 1) / 24), lx = Math.cos(t) * 54 * r + w, ly = -88 + Math.sin(t) * 32 * r, c = n % 2 ? '#4f8f4c' : '#3f763f'; for (const a of [-0.8, 0, 0.8]) oval(lx + Math.sin(a) * 6, ly + Math.cos(a) * 5, 5, 9, c, -a); } for (let n = 0; n < 11; n++) { const t = n * 2.1, lx = Math.cos(t) * 44 * RN[n + 3] + w, ly = -78 + Math.sin(t) * 24; put(lx, ly, 1.1, () => { poly([[-1.4, -8], [1.4, -8], [4, -1], [-4, -1]], '#6a3560'); oval(0, 1, 4.6, 5, '#7a3f6a'); oval(-1.4, 0, 1.2, 2.4, '#a0688f'); }); } }
    g.restore();
  });
  const vine = (x, y, now, w) => put(x, y, 1, () => { limb([[-44, 0], [-44, -84]], '#7a5a3a', 5); limb([[46, 0], [46, -84]], '#7a5a3a', 5); limb([[-56, -82], [58, -82]], '#7a5a3a', 4); limb([[0, 0], [-7, -22], [6, -46], [-4, -66], [6, -82]], '#5d4030', 9); const t = Math.sin(now * 1.5) * (1 + 2 * w); for (let n = 0; n < 15; n++) oval(-58 + n * 8.4 + t * 0.4, -86 - RN[n] * 14, 10, 9, n % 2 ? '#5f8a4a' : '#79a55c'); limb([[52, -84], [66, -98 + t], [72, -90 + t], [68, -86 + t]], '#79a55c', 2); for (const [u, v] of [[-34, -72], [-14, -70], [22, -72], [40, -70]]) for (let r = 0; r < 4; r++) for (let n = 0; n < 4 - r; n++) oval(u + (n - (3 - r) / 2) * 6 + t * 0.4, v + r * 6, 3.7, 3.7, (n + r) % 2 ? '#7a3f7f' : '#5f2e68'); });
  /** 荆棘：矮矮一丛，全是刺 */
  const bramble = (x, y, k, now, wave = 0, hot = 0) => put(x, y, k, () => { const c = hot > 0.05 ? '#8a4a2a' : '#6f5c3e'; for (let n = 0; n < 9; n++) { const a = -1.15 + n * 0.29, l = 34 + RN[n] * 12, w = Math.sin(now * 2 + n) * (0.6 + 3 * wave), ex = Math.sin(a) * l + w, ey = -Math.cos(a) * l * 0.85; g.beginPath(); g.moveTo(n - 4, 0); g.quadraticCurveTo(Math.sin(a) * l * 0.3, ey * 0.95, ex, ey); g.strokeStyle = n % 2 ? c : '#574630'; g.lineWidth = 2.6; g.stroke(); for (let m = 2; m < 6; m++) { const u = m / 6, px = lerp(lerp(n - 4, Math.sin(a) * l * 0.3, u), lerp(Math.sin(a) * l * 0.3, ex, u), u), py = lerp(lerp(0, ey * 0.95, u), lerp(ey * 0.95, ey, u), u); limb([[px, py], [px + (m % 2 ? 3.4 : -3.4), py - 2.6]], '#b9a67c', 0.9); } if (n % 2) oval(ex, ey, 3.6, 2.6, '#7d8a4a', a); } });
  const all = {
    room({ now, p }) {
      const v = cam(p, now), base = inside(['#7a5348', '#a87a5c', '#c4976e']); lens(v, 1, () => { base(); box(60, 90, 62, 140, '#4a3226', 5); box(66, 96, 50, 134, '#e6c890', 4); glow(90, 160, 120, 0.3, '255,226,160'); box(210, 230, 210, 8, '#7a3a4a', 3); jar(420, 234, 1.2); box(300, 92, 74, 6, '#5a3d2e', 1); for (const x of [312, 334, 358]) jar(x, 92, 0.5, '#b0653a');
        const c = p.close, h = p.hand; [['uncle', 254, 0], ['uncle2', 304, 1], ['elder', 352, 2]].forEach(([w, x, n]) => { box(x - 14, 222, 34, 14, '#5a3d2e', 2); person(w, x, 240, { face: -1, sit: 1, seat: 20, lean: 0.06 + (n === 0 ? 0.12 * c : 0), nod: 0.05, breath: br(now, n), h1: n === 1 ? [14, -60] : null }); });
        person('abiyoung', lerp(140, 176, c), 242, { breath: br(now), lean: 0.12 * c, h1: h > 0.05 ? [lerp(28, 9, h), lerp(-60, -64, h)] : [28, -58 + Math.sin(now * 2) * 3], h2: h > 0.05 ? null : c > 0.1 ? [22, -50] : null }); });
    },
    street({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.8, () => { for (let n = -4; n < 9; n++) house(n * 82, 214 - (n % 2) * 6, 1.6, n % 2 ? 0.8 : 0, '#a87c68', '#875f50'); }); lens(v, 1, () => { flat(216, '#8f6c58'); poly([[-1500, 230], [1900, 230], [1900, 262], [-1500, 268]], '#a9836a'); for (const [x, l] of [[90, 1], [330, 1], [-120, 1]]) house(x, 228, 2, l, '#c49a78', '#a27a5c');
        const nd = (n) => 0.1 + 0.14 * Math.max(0, Math.sin(now * 2.6 + n)); person('uncle2', 136, 244, { h1: [30, -62 + Math.sin(now * 2.4) * 3], breath: br(now) }); person('woman', 184, 244, { face: -1, nod: nd(0) }); person('man', 236, 248, { nod: nd(2), h1: [16, -48] }); person('elder', 286, 246, { face: -1, h1: [28, -60 + Math.sin(now * 2) * 3] }); person('woman2', 350, 242, { face: -1, nod: nd(4) }); person('man2', 44, 242, { nod: nd(1) }); });
    },
    /** 神庙里：先是银子，后来是宴席 */
    silver({ s, now, p }) {
      const v = cam(p, now), t = p.party, base = inside(['#3f2a3c', '#6a4648', '#946650'], '#5a3f3c'); lens(v, 1, () => { base();
        for (const x of [-60, 40, 380, 470]) { box(x, 40, 24, 192, '#8a6858'); box(x + 15, 40, 9, 192, '#6b4f45'); box(x - 5, 40, 34, 9, '#a5806a'); }
        if (t > 0.5) { box(300, 96, 62, 136, '#2a1c2c', 4); box(306, 102, 50, 130, '#1f2a52', 3); for (let n = 0; n < 8; n++) oval(312 + RN[n] * 40, 110 + RN[n + 8] * 60, 1, 1, '#f0ecff'); } else pillar(300, 232, 1.35); oil(110, 100, 1.2, now); box(98, 100, 26, 5, '#4a3226', 1); oil(430, 104, 1.2, now); glow(200, 150, 260, 0.35, '255,180,100');
        if (t < 0.5) {
          person('elder', 262, 238, { face: -1, h1: [30, -46 + Math.sin(now * 1.4) * 2], h2: [22, -44], nod: 0.25, breath: br(now) }); person('uncle', 320, 240, { face: -1, breath: br(now, 2), nod: 0.15 }); person('abiyoung', 132, 240, { h1: [30, -44], h2: [26, -40], nod: 0.25, breath: br(now, 1) }); box(150, 210, 102, 9, '#6b4430', 2); limb([[158, 218], [158, 246]], '#5a3828', 6); limb([[244, 218], [244, 246]], '#5a3828', 6);
          const m = Math.round(ramp(s, 0.2, 5) * 70); for (let n = 0; n < m; n++) { const c = n % 14, r = Math.floor(n / 14); oval(164 + c * 5.7, 209 - r * 3.4, 3, 1.9, n % 2 ? '#dfe4ea' : '#b9c2cc'); limb([[162.4 + c * 5.7, 208.4 - r * 3.4], [164.4 + c * 5.7, 207.8 - r * 3.4]], '#ffffff', 0.8); }
        } else {
          const c = p.cheer, u = p.cup, sh = p.shout; for (let n = 0; n < 26; n++) mini(-150 + RN[n] * 640, 230 + (n % 3) * 3, 1.2, CL[n % 6], c > 0.2 ? now * 5 + n : null, 0, 0, c > 0.2 && n % 2);
          const z = p.zeb; person('zebul', 60, 246, { breath: br(now, 5) * (1 + z), nod: 0.1 * z, h1: [15, -52] }); put(77, 190, 1, () => { poly([[-5, -5], [5, -5], [3, 6], [-3, 6]], '#b98a3a'); });
          box(148, 214, 190, 9, '#6b4430', 2); for (const x of [156, 330]) limb([[x, 220], [x, 250]], '#5a3828', 6); for (const [x, q] of [[166, 0], [310, 1], [276, 0]]) { if (q) jar(x, 215, 0.7); else { oval(x, 212, 14, 4, '#c9a26a'); for (let n = 0; n < 5; n++) oval(x - 8 + n * 4, 207 - (n % 2) * 4, 3.4, 3.4, '#7a3f7f'); } }
          const cup = (x, y, f = 1) => put(x, y, 1, () => { poly([[-6, -7], [6, -7], [4, 5], [-4, 5]], '#d9a94a'); oval(0, -7, 6, 1.8, '#7a2f4a'); }, 0, f); const lift = (n) => Math.sin(now * 5 + n) * 4 * c;
          [['gaal2', 150, 1], ['uncle2', 326, -1], ['man', 376, -1], ['gaal2', 108, 1]].forEach(([w, x, f], n) => { const hy = lerp(-52, -98, c) + lift(n); person(w, x, 254 + (n > 1 ? 4 : 0), { face: f, breath: br(now, n), h1: [lerp(24, 20, c), hy], lean: -0.05 * c }); cup(x + f * lerp(27, 23, c), 254 + (n > 1 ? 4 : 0) + hy - 4); });
          const hx = lerp(lerp(24, 16, u), 34, sh), hy = lerp(lerp(-50, -112, u), -88, sh); person('gaal', 222, 252, { k: 1.04, h1: [hx, hy + Math.sin(now * 3) * 2], h2: sh > 0.1 ? [lerp(-6, 30, sh), lerp(-42, -72, sh)] : [-22, -52], lean: 0.12 * sh - 0.04, breath: br(now) * 1.4 }); if (sh < 0.5) cup(222 + hx * 1.04 + 2, 252 + (hy - 5) * 1.04 + Math.sin(now * 3) * 2);
        }
        dim(0.08); });
    },
    thugs({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 140, 17], hills: ['#7a4a68', '#5f3d5c'], y: 200 }); lens(v, 1, () => { flat(218, '#7a5a4c'); poly([[-1500, 232], [1900, 226], [1900, 262], [-1500, 268]], '#a07c62'); for (const [x, k] of [[60, 0.8], [350, 1.1], [500, 0.8]]) bush(x, 224, k, '#5a5a3e'); for (let n = 0; n < 26; n++) mini(p.x - 250 - n * 11, 228 + (n % 3) * 4, 1, AC[n % 4], now * 6 + n, n % 2 === 0);
        ['thug1', 'thug2', 'man2', 'thug2', 'thug1'].forEach((w, n) => { const x = p.x - 52 - n * 38; person(w, x, 248 + (n % 2) * 7, { step: now * 5.4 + n * 1.7, lean: 0.1, h1: n % 2 ? [16, -50] : null }); if (n % 2) S.staff(x + 16, 238, 74); }); person('abiyoung', p.x, 250, { step: now * 5.4, lean: 0.08 }); });
    },
    /** 俄弗拉：窗里的灯一盏一盏灭了，院子中间一块石头 */
    home({ s, now, p, B }) {
      const v = cam(p, now), late = B.set === 'homeS', o = late ? 99 : s; sky('night', v, now, { sun: [330, 20, 13], hills: ['#2f3158', '#262748'], y: 190 });
      lens(v, 1, () => { flat(206, '#4c4560'); box(-1500, 104, 3400, 112, '#665a78'); box(-1500, 98, 3400, 9, '#51476a'); for (let n = -6; n < 12; n++) { const x = n * 58, on = 1 - ramp(o, 3.4 + (((n * 5) % 12) + 12) % 12 * 0.28, 3.9 + (((n * 5) % 12) + 12) % 12 * 0.28), c = `rgb(${Math.round(lerp(40, 255, on))},${Math.round(lerp(32, 207, on))},${Math.round(lerp(54, 130, on))})`; box(x, 144, 22, 68, c, 3); box(x + 31, 134, 16, 18, c, 2); if (on > 0.05 && n % 2 === 0) glow(x + 11, 178, 46, 0.4 * on); }
        poly([[146, 236], [168, 224], [246, 222], [266, 234], [258, 250], [156, 252]], '#8f88a4'); poly([[146, 236], [156, 252], [258, 250], [266, 234], [250, 240], [162, 242]], '#6f6888'); glow(206, 226, 110, late ? 0.3 : 0.12, '190,205,255');
        if (!late) { const c = p.come * (1 - ramp(s, 2.6, 4)); for (let n = 0; n < 14; n++) { const u = ramp(s, 0.2 + RN[n], 3 + RN[n]); mini(lerp(-260, 60 + n * 24, u), 214 + (n % 3) * 2, 1.05, '#2c2540', u < 0.98 ? now * 7 + n : null, n % 2); } if (s < 9) person('abiyoung', lerp(-160, 96, ramp(s, 0.2, 3)), 250, { step: s < 2.8 ? now * 6 : null, breath: br(now) }); dim(0.16 + 0.12 * (1 - c)); } else { for (let n = 0; n < 7; n++) { const u = mod(now * 0.06 + n / 7); oval(-160 + u * 720, 236 - Math.sin(u * 9 + n) * 12 - n * 5, 3.6, 1.8, '#8a8f5a', u * 12); } dim(0.12); } });
    },
    hide({ now, p }) {
      const v = cam(p, now); wash(['#141226', '#221d38', '#2d2744']); lens(v, 1, () => { flat(230, '#332c48'); for (let n = 0; n < 24; n++) box(-400 + (n % 12) * 90, 40 + Math.floor(n / 12) * 70, 80, 58, 'rgba(90,80,130,.12)', 6); poly([[40, 60], [58, 60], [58, 232], [40, 232]], '#e0954a'); poly([[40, 232], [58, 232], [210, 300], [110, 300]], 'rgba(224,149,74,.35)'); const q = mod(now * 0.12); if (q < 0.5) box(40 + q * 24, 60, 9, 172, '#1a1428'); glow(50, 160, 110, 0.35, '255,160,80');
        person('jotham', 262, 244, { face: -1, sit: 1, seat: 12, lean: 0.5, nod: 0.25, breath: Math.sin(now * 3.4) * 1.1, h1: [16, -44], h2: [22, -30] }); for (const [x, k] of [[196, 1.35], [340, 1.7], [300, 1.1]]) jar(x, 252, k, x === 340 ? '#7a4a3c' : '#8f563e'); jar(226, 256, 1, '#a0644a'); dim(0.24); });
    },
    oak({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a5b08a', '#8b9a70'], y: 196 }); lens(v, 0.6, () => { for (let n = 0; n < 8; n++) house(330 + n * 34, 210, 0.8); }); lens(v, 1, () => { flat(212, '#b9a368'); put(214, 232, 2.1, () => tree(0, 0, 1, '#5a7f42', '#46672f')); oval(214, 244, 190, 18, 'rgba(70,64,30,.25)'); pillar(268, 240, 0.95);
        for (let n = 0; n < 60; n++) { const L = n % 2; mini(L ? -300 + RN[n] * 380 : 330 + RN[n] * 330, 222 + RN[n + 60] * 8, 0.95, CL[n % 6], null, 0, 0, Math.sin(now * 3 + n) > 0.2); }
        box(176, 232, 62, 14, '#a08870', 3); const c = ramp(s, 1.4, 3.2); person(c > 0.98 ? 'abimelech' : 'abiyoung', 206, 234, { breath: br(now) }); if (c <= 0.98) crown(207, lerp(96, 134, c), 1); person('uncle', 168, 246, { h1: [lerp(24, 26, c), c < 1 ? -96 : -60], h2: c < 1 ? [20, -92] : null, breath: br(now, 1) }); [['uncle2', 306, -1], ['man', 348, -1], ['woman', 116, 1], ['thug1', 74, 1], ['thug2', 392, -1]].forEach(([w, x, f], n) => person(w, x, 250 + (n % 2) * 4, { face: f, breath: br(now, n), h1: c > 0.9 ? [18, -104 + Math.sin(now * 5 + n) * 5] : [14, -50] })); });
    },
    /** 基利心山：约坦在山顶，城在下面 */
    mount({ s, now, p, B }) {
      const v = cam(p, now), f = p.fire, sy = (x) => 128 + 0.0042 * (x - 180) ** 2 * (x > 180 ? 2.4 : 0.55); sky(f > 0.5 ? 'dusk' : 'day', v, now, { sun: [330, 24, 14], hills: ['#a5b08a', '#8b9a70'], y: 196 }); if (f > 0.01 && f <= 0.5) fade(f * 2, () => sky('dusk', v, now, { sun: [330, 24, 14], y: 196 }));
      lens(v, 0.85, () => { flat(222, '#a8975e'); for (const [x, y, k] of [[300, 236, 0.75], [340, 232, 0.8], [386, 238, 0.85], [430, 234, 0.8], [324, 250, 0.8], [366, 254, 0.9], [410, 252, 0.8], [456, 250, 0.9], [500, 240, 0.8]]) house(x, y, k); for (let n = 0; n < 46; n++) mini(290 + RN[n] * 230, 262 + RN[n + 50] * 16, 0.55, CL[n % 6]); if (f > 0.02) { for (let n = 0; n < 9; n++) { flame(286 + n * 13 * f, 268 - (n % 3) * 5, 20, 40 * f * (0.7 + RN[n] * 0.5), now + n); flame(530 - n * 13 * f, 268 - (n % 3) * 5, 20, 40 * f * (0.7 + RN[n + 9] * 0.5), now + n * 2); } } });
      lens(v, 1, () => { const q = [[-1500, 1200], [-1500, 420]]; for (let x = -260; x <= 330; x += 10) q.push([x, sy(x)]); q.push([420, 900], [420, 1200]); poly(q, '#8f8a5a'); poly([[186, 128], [216, 140], [262, 170], [330, sy(330)], [420, 900], [250, 900], [226, 190]], '#76704a'); rock(120, sy(120) + 6, 1); rock(228, 152, 0.7); bush(60, sy(60) + 6, 0.9); bush(-60, sy(-60) + 6, 1.1);
        const x = p.x, mv = Math.abs(B.p.x - x) > 3, a = p.arm; person('jotham', x, sy(x) + 3, { face: p.run > 0.02 ? -1 : 1, k: 0.95, step: mv ? now * (p.run > 0.02 ? 11 : 5) : null, lean: p.run > 0.02 ? 0.35 : mv ? 0.2 : 0.02, breath: br(now) * 1.4, h1: a > 0.05 ? [lerp(8, 24, a), lerp(-42, -100, a) + Math.sin(now * 2.2) * 3] : null, h2: a > 0.05 ? [lerp(-6, 6, a), lerp(-42, -62, a)] : null }); });
    },
    below({ now, p }) {
      const v = cam(p, now), u = p.up, k = p.look; sky('day', v, now, { sun: null, hills: null }); lens(v, 0.5, () => { hump(-160, 330, 210, 230, '#8f8a5a'); hump(200, 760, 90, 230, '#a5a070'); box(-1600, 229, 3600, 300, '#a5a070'); mini(86, 22, 0.55, '#d9c48a', null, 0, 0, 1); }); lens(v, 0.8, () => { for (const [x, q] of [[330, 1.6], [430, 1.9], [540, 1.6]]) house(x, 224, q); });
      lens(v, 1, () => { flat(218, '#c4ab78'); for (let n = 0; n < 30; n++) mini(-200 + RN[n] * 640, 224 + RN[n + 30] * 6, 1.05, CL[n % 6]); [['uncle', 250, -1], ['woman', 296, -1], ['uncle2', 206, -1], ['man', 160, -1], ['elder', 344, -1], ['woman2', 112, -1]].forEach(([w, x, f], n) => { const turn = k > 0.4 && n % 2 ? 1 : f; person(w, x, 246 + (n % 2) * 6, { face: turn, nod: -0.5 * u + 0.38 * k, lean: -0.08 * u, breath: br(now, n), h1: n === 0 && u > 0.5 ? [20, -88] : n === 2 && k > 0.4 ? [10, -50] : null }); }); });
    },
    trees({ now, p, B }) {
      const v = cam(p, now), d = p.dusk, y = 232; sky('day', v, now, { sun: [330, 30, 15], hills: ['#a5b98a', '#86a070'], y: 196 }); if (d > 0.01) fade(d, () => sky('dusk', v, now, { sun: [300, 130, 17], hills: ['#7a4a68', '#5f3d5c'], y: 196 }));
      lens(v, 1, () => { flat(214, d > 0.6 ? '#6f5c48' : '#a8a068'); poly([[-1500, 226], [2300, 226], [2300, 252], [-1500, 256]], d > 0.6 ? '#94785c' : '#d0bb86'); for (let n = 0; n < 24; n++) bush(-400 + n * 96, 270 + (n % 3) * 9, 0.6, d > 0.6 ? '#4d5238' : '#7f9a5a');
        if (p.fire > 0.02) { const f = p.fire; for (let n = 0; n < 5; n++) { const x = 1392 + n * 46; walker('cedar', x, 222 - (n % 2) * 5, 0.9 + (n % 2) * 0.15, now); flame(x - 8, 222, 34, (60 + (n % 2) * 40) * ramp(f, 0.2 + n * 0.1, 0.6 + n * 0.1), now + n); } for (let n = 0; n < 9; n++) flame(1376 + n * 25, 226, 26, (26 + RN[n] * 24) * ramp(f, 0.1 + n * 0.08, 0.5 + n * 0.06), now + n * 2); glow(1470, 170, 230, 0.45 * f, '255,130,60'); }
        walker('olive', 306, y, 1.05, now, { wave: p.ol }); walker('fig', 690, y, 1.12, now, { wave: p.fi }); vine(1040, y, now, p.vi);
        // 荆棘和它那一小块荫
        oval(1326, 240, 30, 5, 'rgba(30,20,30,.4)'); if (p.fire > 0.02) blaze(1318, 236, 44, 46 * p.fire, now); bramble(1318, 238, 0.95, now, p.br, p.fire);
        const mv = Math.abs(B.p.tx - p.tx) > 4; ['cypress', 'oak', 'cedar', 'poplar', 'oak', 'cypress', 'poplar'].forEach((k, n) => walker(k, p.tx - n * 54 - (n % 2) * 6, y + 6 + (n % 2) * 9, [0.86, 0.9, 1, 0.92, 0.8, 1, 0.8][n], now, { step: mv ? now * 6 + n * 1.3 : null, bow: p.bow * (1 - n * 0.09) })); });
    },
    /** 比珥：一口井；far 时远处天边有火光 */
    beer({ s, now, p }) {
      const v = cam(p, now), f = p.far; sky('night', v, now, { sun: f ? null : [320, 20, 13], hills: ['#2f3158', '#262748'], y: 200 }); if (f > 0.02) lens(v, 0.45, () => { glow(330, 184, 130, 0.7 * f, '255,130,60'); for (let n = 0; n < 7; n++) { const u = mod(now * 0.05 + n / 7); oval(330 + u * 50, 176 - u * 110, 10 + u * 24, 8 + u * 14, `rgba(150,110,120,${0.35 * f * (1 - u)})`); } ridge(204, 12, '#262748', 0.017, 4); });
      lens(v, 1, () => { flat(218, '#454063'); house(60, 226, 1.4, 1, '#7d7288', '#62586e'); house(-40, 224, 1.2, 0, '#6f657c', '#574e66'); S.palm(400, 230, 1.1, now); S.well(256, 244, 1.1); if (f > 0.02) person('jotham', 176, 246, { breath: br(now), nod: 0.06, h1: [14, -46] }); else { const u = ramp(s, 0.2, 3), si = ramp(s, 3, 4); person('jotham', lerp(20, 196, u), 248, { step: u < 0.98 ? now * 8 : null, lean: lerp(0.25, 0.3, si), sit: si, seat: 14, nod: 0.3 * si, breath: Math.sin(now * 3) * 1 }); } dim(0.14); });
    },
    hall({ now, p, B }) {
      const v = cam(p, now), n = p.night, t = p.turn, base = inside(n > 0.5 ? ['#2a2036', '#463248', '#614353'] : ['#6f4048', '#a0675a', '#c49070'], n > 0.5 ? '#3f2e3c' : '#6f4c3a'); lens(v, 1, () => { base(); for (const x of [-120, 24, 330, 470]) { box(x, 48, 26, 184, n > 0.5 ? '#7a5c62' : '#c9a27c'); box(x + 17, 48, 9, 184, n > 0.5 ? '#5d454e' : '#a37f5f'); } poly([[70, 48], [210, 48], [196, 92], [140, 70], [84, 92]], '#8c2f3a'); limb([[84, 92], [140, 70], [196, 92]], '#f0b451', 2.4);
        box(88, 236, 108, 12, '#8a6a54', 2); box(100, 226, 84, 11, '#a5846a', 2); box(116, 158, 10, 70, '#6b4430', 3); box(116, 200, 46, 10, '#6b4430', 2); box(152, 208, 8, 20, '#5a3828'); limb([[121, 158], [121, 148]], '#f0b451', 5); if (n > 0.5) { oil(230, 150, 1.1, now); box(218, 150, 26, 5, '#4a3226', 1); glow(200, 170, 200, 0.35, '255,180,100'); }
        const u = p.up; person('abimelech', lerp(136, 150, u), 227, { sit: 1 - u, seat: 26, breath: br(now) * (1 + u), lean: u * 0.12, h1: u > 0.5 ? [16, -46 + Math.sin(now * 13) * 0.4] : [24, -40] });
        if (n < 0.5) { const face = t > 0.5 ? 1 : -1; [['uncle', 262, 0], ['uncle2', 304, 1], ['man', 350, 2]].forEach(([w, x, k]) => person(w, x + 10 * t, 246 + (k % 2) * 5, { face: t > 0.5 && k === 2 ? -1 : t > 0.5 && k === 1 ? 1 : face, nod: t > 0.5 ? 0.25 : 0.18, lean: t > 0.5 ? 0.14 : 0.1, breath: br(now, k), h1: t > 0.5 && k !== 0 ? [16, -74] : null })); } 
        const m = p.msg; if (m > 0.02) person('bearer', lerp(330, 216, m), 250, { face: -1, step: m < 0.95 ? now * 7 : null, lean: 0.3 * m, nod: 0.2 * m, h1: [26, -60], h2: [18, -58] }); if (n > 0.5) { person('thug2', 300, 248, { face: -1, breath: br(now, 3) }); dim(0.12); } });
    },
    ambush({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 110, 17], hills: ['#8a5068', '#6b3f5a'], y: 180 }); lens(v, 1, () => { flat(214, '#8f6a52'); poly([[-1500, 236], [1900, 230], [1900, 260], [-1500, 266]], '#b98f6a'); hump(-260, 190, 74, 226, '#6b4a48'); hump(230, 660, 80, 226, '#6b4a48');
        [['thug2', 26, 152, 1], ['thug1', -16, 153, 1], ['thug1', 372, 158, -1], ['thug2', 414, 150, -1]].forEach(([w, x, y, f], n) => { person(w, x, y + 8, { k: 0.8, face: f, sit: 1, seat: 12, lean: 0.7, nod: -0.4, h1: [30, -22], breath: br(now, n) }); S.staff(x + f * 26, y - 4, 34); rock(x + f * 34, y + 10, 0.9, '#8a6456', '#6d4d44'); });
        const u = mod(now * 0.045 + 0.3), x = lerp(-120, 520, u); donkey(x, 254, 0.95, now, { load: 1, go: 1 }); person('man2', x - 44, 256, { k: 0.92, step: now * 5, h1: [28, -46] }); });
    },
    press({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a5b98a', '#86a070'], y: 200 }); lens(v, 1, () => { flat(220, '#a89058'); for (let x = -420; x < 900; x += 62) { limb([[x, 222], [x + 4, 158]], '#6b4a30', 5); for (let n = 0; n < 6; n++) oval(x - 30 + n * 12, 156 + RN[Math.abs(x + n) % 200] * 14, 11, 9, n % 2 ? '#5f8a4a' : '#79a55c'); }
        ['gaal', 'man', 'gaal2'].forEach((w, n) => { const t = now * 5 + n * 1.4; person(w, 158 + n * 46, 230 - Math.abs(Math.sin(t)) * 5, { face: n === 2 ? -1 : 1, step: t, h1: n === 0 ? [24, -98] : [22, -78], h2: [-18, -70], breath: br(now, n) }); }); vat(206, 252, 172, 46); oval(206, 208, 84, 4, '#6a2f5a'); for (let n = 0; n < 9; n++) { const u = mod(now * 1.3 + n / 9); oval(146 + n * 15, 206 - Math.sin(u * Math.PI) * 16, 2.2, 2.2, '#8f3f7a'); } limb([[292, 234], [306, 236], [308, 250]], '#7a2f5a', 5); jar(312, 262, 0.8); person('woman', 366, 250, { face: -1, h1: [28, -52], h2: [22, -48], breath: br(now) }); oval(333, 196, 16, 5, '#a8743f'); for (let n = 0; n < 6; n++) oval(323 + n * 4, 192 - (n % 2) * 4, 3.6, 3.6, '#7a3f7f'); });
    },
    /** 示剑城门。左边两座山，men 是山上下来的人：先像影子，后来看得清 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), n = p.night > 0.5, d = p.dawn > 0.5, D = B.set === 'gateD'; sky(n ? 'night' : d ? 'dawn' : 'day', v, now, { sun: n ? [60, 20, 13] : d ? [40, 140, 17] : [80, 26, 15], hills: null });
      const m = p.men, C = n ? ['#2f3158', '#282a4c'] : d ? ['#8a6478', '#745068'] : ['#8b9a70', '#7a8860']; lens(v, 0.55, () => { hump(-330, 190, 120, 226, C[0]); hump(20, 470, 84, 226, C[1]); box(-1600, 225, 3600, 300, C[1]);
        if (m > 0.02) for (let k = 0; k < 40; k++) { const u = mod(RN[k] * 0.9 + now * 0.012), x = k % 2 ? lerp(-70, 150, u) : lerp(-70, -260, u), t = (x + 330) / 520, y = 226 - 480 * t * (1 - t) + 3; fade(ramp(m, 0.02, 0.3), () => { if (m < 0.7) { poly([[x - 5, y + 9], [x + 5, y + 9], [x + 2, y - 16], [x - 2, y - 16]], '#533a52'); } else { mini(x, y + 4, 0.8, AC[k % 4], now * 6 + k, k % 2); } }); } });
      lens(v, 1, () => { flat(216, n ? '#484464' : d ? '#a8865e' : '#b9a368'); for (const [x, k] of [[420, 1.2], [510, 1], [600, 1.3]]) house(x, 140, k, n ? 0.7 : 0, n ? '#7d7288' : undefined, n ? '#62586e' : undefined); wall(300, 120, 356, n ? '#746a84' : undefined, n ? '#5b526c' : undefined); poly([[322, 234], [390, 234], [300, 300], [120, 300]], n ? '#5c5674' : d ? '#cbab7c' : '#dcc698');
        for (let x = -420; x < 230; x += 10) { const i = Math.abs(x) % 200; limb([[x, 236 + RN[i] * 8], [x + Math.sin(now * 1.3 + x) * 2, 214 + RN[i] * 8]], n ? '#5f6a72' : '#c9a84a', 2.6); }
        if (m > 0.7) { const w = ramp(m, 0.7, 1), rt = p.rout; for (let k = 0; k < 26; k++) { const x = lerp(-420, -150 + k * 9 + rt * 190, w); mini(x, 234 + (k % 3) * 6, 1.1, AC[k % 4], now * 7 + k, k % 2); } }
        if (p.hide > 0.02) { for (let k = 0; k < 30; k++) mini(-240 + k * 17 + (Math.floor(k / 8) * 14), 252 + (k % 3) * 8, 0.8, '#2c2a48', null, 0, 1.1); [['thug2', 60, 0], ['abimelech', 118, 1], ['thug1', 176, 0]].forEach(([w, x], k) => person(w, x, 256, { sit: 1, seat: 12, lean: 0.62, nod: -0.4, h1: [30, -20], breath: br(now, k) })); for (let x = -200; x < 260; x += 8) limb([[x, 272], [x + Math.sin(now * 1.3 + x) * 2, 246 + RN[Math.abs(x) % 90] * 6]], '#5f6a72', 2.8); }
        if (p.mess > 0) { const u = ramp(s, 0.8, 6.5); person('bearer', lerp(350, 60, u), 250, { face: -1, step: now * 9, lean: 0.4 }); if (s > 0.2) person('zebul', 372, 244, { face: -1, breath: br(now) }); }
        if (p.work > 0.02) { [['man', 60], ['woman2', 122], ['servant', 188]].forEach(([w, x], k) => person(w, x, 250 + k * 3, { lean: 0.6 + 0.08 * Math.sin(now * 2 + k), h1: [36, -24 + Math.sin(now * 2 + k) * 5], h2: [28, -26] })); for (let k = 0; k < 10; k++) { const u = mod(now * 0.02 + k / 10); mini(lerp(350, -120, u), 238 + (k % 3) * 5, 1, CL[k % 6], now * 5 + k); } }
        const L = p.leave, G = p.gaal, Z = p.zeb, rt = p.rout;
        if (Z > 0.02) person('zebul', rt > 0.02 ? 366 : 322 + 22 * (p.turn > 0.5 ? p.point : 0), 244, { face: D && p.turn < 0.5 || p.leave > 0 || rt > 0.02 ? -1 : -1, breath: br(now, 3), nod: 0.06, h1: p.point > 0.5 && (p.turn > 0.5 || L > 0) ? [36, -82] : [12, -46] });
        if (rt > 0.02) { const u = ramp(s, 1.2, 5), x = lerp(40, 300, u); person('gaal', x, 252, { step: now * 11, lean: 0.38, h1: [30, -62], h2: [-20, -52] }); for (let k = 0; k < 9; k++) { mini(x - 26 - k * 15, 244 + (k % 3) * 7, 1.1, CL[k % 6], now * 11 + k); } for (const [x, r] of [[120, 1.5], [186, 1.7], [246, 1.4]]) put(x, 262, 1, () => { limb([[0, 0], [0, -44]], '#8a5a34', 2.6); poly([[-3, -44], [3, -44], [0, -54]], '#c9d0d6'); }, r); }
        else if (L > 0.02) { const u = ramp(s, 0.2, 6); [['gaal', 230], ['gaal2', 270], ['man', 190]].forEach(([w, x], k) => person(w, x - u * 150, 252 + (k % 2) * 5, { face: -1, step: now * 5 + k, nod: 0.35, lean: 0.14 })); }
        else if (G > 0.02) { if (D) { const sh = p.point > 0.05 && p.turn < 0.5; person('gaal', 270, 250, { face: p.turn > 0.5 && p.point < 0.5 ? 1 : -1, breath: br(now), lean: 0.05 + (p.turn > 0.5 ? -0.08 : 0), h1: sh ? [36, -78] : p.turn > 0.5 ? [12, -48] : [15, -92] }); } else { const u = ramp(s, 0.2, 4.5); [['gaal', 0], ['gaal2', -44], ['gaal2', -84]].forEach(([w, o], k) => person(w, lerp(60, 262, u) + o, 252 + (k % 2) * 5, { step: u < 0.98 ? now * 5 + k : null, h1: k === 0 && u > 0.9 ? [22, -98] : null, breath: br(now, k) })); person('uncle', 330, 244, { face: -1, h1: [28, -66] }); person('woman', 366, 246, { face: -1, h1: [18, -88 + Math.sin(now * 5) * 4] }); } }
        if (n) dim(0.12); });
    },
    ruin({ s, now, p, B }) {
      const e = p.ash > 0.5, v = cam(p, now); sky(e ? 'dawn' : 'fire', v, now, { sun: e ? [300, 130, 16] : null, hills: e ? ['#a87a86', '#8a6478'] : ['#5f2f38', '#4a2430'], y: 200 });
      lens(v, 1, () => { flat(214, e ? '#8f8078' : '#7a5644'); const c = e ? ['#a59488', '#85756c'] : ['#a8785a', '#855c46']; for (const [x, w, h] of [[-240, 90, 70], [-90, 60, 104], [20, 44, 54], [300, 70, 92], [410, 96, 60], [560, 80, 110]]) { poly([[x, 226], [x, 226 - h], [x + w * 0.3, 226 - h * 0.86], [x + w * 0.45, 226 - h * 0.5], [x + w * 0.8, 226 - h * 0.62], [x + w, 226]], c[0]); poly([[x + w * 0.45, 226 - h * 0.5], [x + w * 0.8, 226 - h * 0.62], [x + w, 226], [x + w * 0.5, 226]], c[1]); box(x + w * 0.1, 226 - h * 0.5, w * 0.16, h * 0.24, '#3a2622', 2); }
        for (let n = 0; n < 44; n++) put(-300 + RN[n] * 960, 228 + RN[n + 44] * 34, 1, () => box(-9, -12, 18 + RN[n] * 8, 12, c[n % 2], 2), RN[n + 9] - 0.5);
        if (!e) { for (let n = 0; n < 14; n++) { const u = mod(now * 0.07 + n / 14); oval(-200 + n * 62 + u * 40, 210 - u * 190, 20 + u * 40, 14 + u * 24, `rgba(60,34,38,${0.4 * (1 - u)})`); } for (const x of [-60, 330, 450]) blaze(x, 226, 26, 30, now + x);
          const a = p.man, t = p.salt; if (a > 0.02 || t > 0.02) { person('abimelech', 176, 250, { breath: br(now), nod: 0.2 + 0.12 * t, h1: t > 0.05 ? [30 + Math.sin(now * 2.2) * 8, -56] : null, h2: t > 0.05 ? [14, -44] : null, lean: 0.12 * t }); } else { person('abimelech', 176, 250, { breath: br(now) }); for (let n = 0; n < 16; n++) mini(-60 + n * 13, 236 + (n % 3) * 4, 1, AC[n % 4], null, n % 2); }
          if (t > 0.05) { put(190, 208, 1, () => { oval(0, 2, 10, 9, '#d8c79a'); oval(0, -5, 7, 2.6, '#ffffff'); }); for (let n = 0; n < 34; n++) { const u = mod(now * 0.9 + RN[n]); oval(206 + Math.sin(now * 2.2) * 8 * (1 - u) + (RN[n + 34] - 0.2) * 70 * u, 196 + u * 62, 1.5, 1.5, '#ffffff'); } for (let n = 0; n < 150; n++) oval(120 + RN[n] * 220, 248 + RN[n + 150] * 24, 2.4, 1.2, `rgba(255,255,255,${0.9 * t})`); } }
        else { for (let n = 0; n < 60; n++) oval(-300 + RN[n] * 960, 242 + RN[n + 60] * 34, 22, 4, 'rgba(210,202,200,.35)'); for (let n = 0; n < 20; n++) { const u = mod(now * 0.04 + RN[n]); oval(-160 + RN[n + 20] * 740 + Math.sin(u * 8 + n) * 14, 60 + u * 200, 1.8, 1.4, `rgba(230,224,222,${0.8 * (1 - u)})`); } bramble(236, 254, 1, now); person('man', 128, 252, { nod: 0.2, breath: br(now), h1: [14, -46] }); S.staff(144, 254, 74); } });
    },
    /** 神庙的堡垒 */
    hold({ s, now, p }) {
      const f = p.fire, F = Math.max(f, 0), v = cam(p, now); sky(f > 0.02 ? 'night' : 'dusk', v, now, { hills: f > 0.02 ? ['#2f3158', '#262748'] : ['#7a4a68', '#5f3d5c'], y: 200 }); glow(290, 150, 330, 0.55 * F, '255,110,50');
      lens(v, 1, () => { flat(216, f > 0.02 ? '#5a4048' : '#8a6a52'); const c = f > 0.02 ? ['#8a5a50', '#68424a'] : ['#b8946e', '#957350']; box(214, 70, 160, 164, c[0]); box(326, 70, 48, 164, c[1]); box(206, 62, 176, 12, c[1], 2); for (let n = 0; n < 6; n++) box(208 + n * 29, 46, 19, 17, c[0], 2); for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) box(222 + n * 30 + (r % 2) * 9, 84 + r * 23, 20, 10, 'rgba(70,40,34,.2)', 2); for (const x of [240, 318]) box(x, 100, 9, 26, '#3a2430', 4);
        const cd = p.pile > 0.5 ? 1 : ramp(s, 4.6, 6); box(262, 160, 54, 74, '#2a1a22', 4); box(262, 160, 54 * cd, 74, '#6b4430', 3); if (cd > 0.4) limb([[266, 196], [262 + 50 * cd, 196]], '#c9a26a', 3);
        if (p.pile < 0.5) { const run = [['woman', 0], ['man', 0.12], ['child', 0.17], ['elder', 0.3], ['woman2', 0.42]]; for (let n = 0; n < 16; n++) { const u = ramp(s, n * 0.12, 2.6 + n * 0.14); if (u < 0.99) mini(lerp(-120 - n * 10, 288, u), 238, 1.05, CL[n % 6], now * 10 + n); } run.forEach(([w, o], n) => { const u = ramp(s, o * 4, 3 + o * 4); if (u < 0.99) person(w, lerp(-20 - n * 34, 290, u), 246, { k: w === 'child' ? 0.6 : 1, step: now * 10 + n, lean: 0.28, h1: [24, -56] }); }); }
        else { for (let n = 0; n < 16; n++) branch(196 + n * 13, 250 + (n % 3) * 4, 0.8, (RN[n] - 0.5) * 1.3, n % 2 ? '#4a5f3a' : '#5a6f40'); if (F > 0.02) { for (let n = 0; n < 8; n++) flame(204 + n * 25, 252, 44, (70 + RN[n] * 80) * F, now + n * 1.3); for (let n = 0; n < 24; n++) { const u = mod(now * 0.3 + RN[n]); oval(210 + RN[n + 24] * 180 + Math.sin(u * 7 + n) * 12, 200 - u * 230, 1.8, 1.8, `rgba(255,190,100,${F * (1 - u)})`); } }
          for (let n = 0; n < 26; n++) mini(-190 + n * 10, 236 + (n % 3) * 4, 1, f > 0.02 ? '#3a2430' : AC[n % 4], null, n % 3 === 0); person('thug2', 66, 250, { breath: br(now, 1) }); person('abimelech', 122, 252, { breath: br(now), h1: [26, -66] }); torch(149, 178, 1, now, 0.15); glow(180, 200, 120, 0.25 * F, '255,150,80'); } });
    },
    zalmon({ s, now, p }) {
      const v = cam(p, now), c = p.cut, k = ramp(s, 3.2, 4.2); sky('dusk', v, now, { sun: [90, 120, 17], hills: ['#7a4a68', '#5f3d5c'], y: 196 }); lens(v, 0.75, () => { for (let n = 0; n < 12; n++) tree(-260 + n * 70, 226, 1.1 + RN[n] * 0.4, '#3f5f48', '#334d3b'); }); lens(v, 1, () => { flat(220, '#6a5a44'); for (const [x, q] of [[-90, 1.6], [420, 1.7], [530, 1.4]]) tree(x, 238, q, '#4f7a48', '#3d6239'); put(262, 240, 1.6, () => { limb([[0, 0], [0, -92]], '#5d3d33', 14); if (k < 0.5) limb([[0, -52], [-22, -62]], '#5d3d33', 6); else limb([[0, -52], [-7, -55]], '#c9a27a', 6); for (const [u, w, r, q] of [[-22, -104, 26, '#3d6239'], [26, -100, 26, '#3d6239'], [0, -122, 32, '#4f7a48']]) oval(u, w, r, r * 0.86, q); });
        if (k < 0.5) branch(226, 142, 0.75, -1); const sw = Math.sin(now * 5) * 0.5 + 0.5, x = 192;
        if (k < 0.5) { const hx = lerp(20, 28, sw), hy = lerp(-100, -84, sw); person('abimelech', x, 250, { h1: [hx, hy], h2: [hx - 8, hy + 8], lean: 0.08 * sw }); put(x + hx, 250 + hy, 1, () => { limb([[-9, 9], [13, -13]], '#8a5a34', 3.6); poly([[7, -17], [20, -8], [23, -17], [14, -25]], '#c9d0d6'); }, lerp(-0.5, 0.25, sw)); }
        else { person('abimelech', x, 250, { face: -1, h1: [14, -80], h2: [-14, -84], breath: br(now) }); branch(x - 22, 176, 1.15, 1.25); }
        [['thug1', 108], ['thug2', 62], ['man2', 22], ['servant', -20]].forEach(([w, u], n) => person(w, u, 252 + (n % 2) * 4, { breath: br(now, n), h1: k > 0.6 && n < 2 ? [18, -98] : null })); if (k > 0.6) [0, 1].forEach((n) => { const X = [108, 62][n]; put(X + 19, 152 + n * 4, 0.8, () => { limb([[-7, 10], [8, -12]], '#8a5a34', 3.6); poly([[3, -16], [16, -9], [19, -17], [10, -24]], '#c9d0d6'); }); }); });
    },
    /** 一片树枝走下山来，下面是人的脚 */
    walk({ now, p }) {
      const v = cam(p, now), y = (x) => 84 + (x + 60) * 0.34; sky('dusk', v, now, { sun: [330, 130, 18], hills: ['#7a4a68', '#5f3d5c'], y: 206 }); lens(v, 1, () => { poly([[-1500, 60], [-400, 40], [-60, 70], [520, 262], [1900, 280], [1900, 1200], [-1500, 1200]], '#6b4d4c'); box(400, 170, 60, 78, '#a57a6a'); box(440, 170, 20, 78, '#855e54'); box(394, 162, 72, 10, '#7d5a54'); for (const x of [480, 530, 590]) house(x, 262, 0.9, 1, '#a57a6a', '#7d5a54');
        for (let r = 0; r < 2; r++) for (let n = 0; n < 24; n++) { const u = mod(n / 24 + now * 0.012 + r * 0.02), x = lerp(-330, 350, u), Y = y(Math.max(x, -200)) + 16 + r * 24, st = now * 6 + n * 1.7; mini(x, Y, 0.95, ['#3a2430', '#4a3038'][r], st); branch(x - 3, Y - 16 - Math.abs(Math.sin(st)) * 2, 0.62 + RN[n] * 0.16, -0.3 + Math.sin(st * 0.5) * 0.08, n % 2 ? '#4f7a48' : '#5f8a50'); } });
    },
    /** 提备斯的塔。塔顶在 y=0，塔门在 x 282–320 */
    tow({ s, now, p, B }) {
      const v = cam(p, now), late = B.set === 'towB', lv = p.leave; sky(lv > 0.02 ? 'dusk' : 'day', v, now, { sun: lv > 0.02 ? [80, 130, 17] : [90, 6, 15], hills: lv > 0.02 ? ['#7a4a68', '#5f3d5c'] : ['#a5b08a', '#8b9a70'], y: 200 });
      lens(v, 1, () => { flat(214, lv > 0.02 ? '#8a6a52' : '#b9a06c'); for (const [x, k] of [[430, 1.3], [520, 1.1], [610, 1.4], [400, 0.9]]) house(x, 224, k);
        const up = p.flee > 0.6 && lv < 0.02; if (up) { person('man', 322, 46, { face: -1, breath: br(now, 1), nod: 0.2 }); person('elder', 352, 48, { face: -1, breath: br(now, 2), nod: 0.2 }); const c = p.fall > 0.02 || late; const lk = ramp(s, 0.2, 2); person('woman', 292, 44, { face: -1, breath: br(now), lean: B.at.startsWith('她往') ? 0.3 * lk : c ? 0.35 : 0.08, nod: B.at.startsWith('她往') || c ? 0.3 : 0.1, h1: c ? [28, -48] : [24, -54], h2: c ? [20, -46] : [20, -52] }); }
        box(236, 0, 128, 236, '#c4a076'); box(320, 0, 44, 236, '#a28058'); box(228, -4, 144, 12, '#94724f', 2); for (let n = 0; n < 5; n++) if (n !== 1) box(230 + n * 29, -20, 19, 18, '#b18e64', 2); for (let r = 0; r < 9; r++) for (let n = 0; n < 4; n++) box(244 + n * 30 + (r % 2) * 9, 20 + r * 23, 20, 10, 'rgba(90,56,36,.18)', 2); for (const y of [40, 96]) box(292, y, 10, 26, '#4a3228', 5);
        const cd = p.flee < 0.02 ? 0 : late || B.p.x > 100 || B.p.fall ? 1 : ramp(s, 4, 5.4); box(280, 160, 44, 76, '#3a2622', 4); box(280, 160, 44 * cd, 76, '#6b4430', 3); if (cd > 0.5) { limb([[284, 180], [320, 180]], '#c9a26a', 3); limb([[284, 214], [320, 214]], '#c9a26a', 3); }
        const fl = late ? 1 : p.fall, sy = B.at.startsWith('石头') ? lerp(-12, 146, ramp(s, 0.5, 1.4) ** 2) : -12, hit = late || (B.at.startsWith('石头') && s > 1.35);
        const stone = (x, y, r) => put(x, y, 1, () => { oval(0, 5, 17, 8, '#5f5a5c'); box(-17, -1, 34, 6, '#5f5a5c'); oval(0, -1, 17, 8, '#8d8788'); oval(0, -1, 4.4, 2.2, '#3a3436'); for (let n = 0; n < 6; n++) oval(-11 + n * 4.4, -4 + (n % 2) * 6, 1, 0.8, '#6f696a'); }, r);
        if (up && !hit) stone(262, fl > 0.02 ? sy : -10, 0);
        if (p.flee > 0.02 && !late && cd < 1 && B.p.x < 100) [['woman2', 0], ['man2', 0.5], ['child', 0.7], ['servant', 1.1]].forEach(([w, o], n) => { const u = ramp(s, o, 3 + o); if (u < 0.99) person(w, lerp(480 + n * 30, 304, u), 246, { face: -1, k: w === 'child' ? 0.6 : 1, step: now * 10 + n, lean: 0.25 }); });
        const go = lv > 0.02 ? ramp(s, 0.2, 8) : 0; for (let n = 0; n < 34; n++) { const f = n % 2 ? 1 : -1, x = -260 + RN[n] * 420; mini(x + (lv > 0.02 ? (f > 0 ? -1 : 1) * go * 190 - 60 * go : 0), 228 + RN[n + 34] * 14, 1, lv > 0.02 ? CL[n % 6] : AC[n % 4], lv > 0.02 ? now * 5 + n : null, n % 2); }
        if (!hit) { const mv = Math.abs(B.p.x - p.x) > 3; person('thug2', p.x - 86, 248, { breath: br(now, 1) }); person('bearer', p.x - 48, 246, { step: mv ? now * 5 : null, breath: br(now, 2), h1: [16, -50] }); S.staff(p.x - 32, 242, 78); person('abimelech', p.x, 250, { step: mv ? now * 5 : null, breath: br(now), h1: [30, -62] }); torch(p.x + 32, 184, 1, now, 0.35); }
        else { stone(270, 256, 0.12); crown(236, 262, 1, 0.5); const on = p.end > 0.02 ? 1 - ramp(p.end, 0.2, 0.9) : 1; torch(212, 262, 1, now, 1.35, lv > 0.02 ? 0 : on);
          if (lv < 0.02 && p.end < 0.98) fade(1 - ramp(p.end, 0, 0.5), () => { if (!late) person('abiyoung', 238, 252, { sit: ramp(s, 1.4, 2), seat: 13, lean: -0.2, nod: 0.3 }); else { person('abiyoung', 196, 252, { sit: 1, seat: 13, lean: -0.22, nod: 0.25, face: -1, breath: Math.sin(now * 3) * 1.2, h1: [30, -48], h2: [-16, -14] }); person('bearer', 142, 250, { nod: 0.3, lean: 0.12, breath: br(now, 2), h1: [12, -44] }); } }); } });
    },
    /** 后来：女人们一边磨粮食，一边讲 */
    tell({ now, p }) {
      const v = cam(p, now), t = now * 1.6, hx = 200 + Math.cos(t) * 13, hy = 219 + Math.sin(t) * 3, base = inside(['#6b4a48', '#94694f', '#b08460']); lens(v, 1, () => { base(); oil(330, 158, 1, now); box(318, 158, 28, 5, '#4a3226', 1); glow(330, 150, 200, 0.45, '255,190,110'); box(90, 232, 240, 7, '#7a3a4a', 3); jar(60, 238, 1.2); oval(200, 246, 44, 9, '#d8c79a'); box(166, 230, 68, 13, '#6f696a', 4); oval(200, 230, 34, 9, '#7d7778'); box(168, 221, 64, 8, '#6a6466', 3); oval(200, 221, 32, 9, '#98918f'); oval(200, 221, 6, 2.2, '#3a3436'); limb([[hx, hy], [hx, hy - 14]], '#8a5a34', 4); for (let n = 0; n < 12; n++) oval(168 + RN[n] * 66, 246 + RN[n + 12] * 5, 2, 1.2, '#f3e6c0');
        person('woman2', 148, 242, { sit: 1, seat: 13, legs: 'cross', lean: 0.3, nod: 0.1, h1: [(hx - 148), hy - 12 - 242], breath: br(now) }); person('woman', 262, 242, { face: -1, sit: 1, seat: 13, legs: 'cross', lean: 0.1, h1: [26, -56 + Math.sin(now * 2.2) * 4], breath: br(now, 1) }); person('child', 312, 244, { face: -1, k: 0.62, sit: 1, seat: 12, nod: -0.1 }); person('child', 104, 246, { k: 0.66, sit: 1, seat: 12, nod: -0.1 }); });
    },
  };
  return { ...all, feast: all.silver, homeS: all.home, mountB: all.mount, belowB: all.below, hallN: all.hall, gateN: all.gate, gateH: all.gate, gateD: all.gate, gateM: all.gate, ruinE: all.ruin, holdF: all.hold, towB: all.tow };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
