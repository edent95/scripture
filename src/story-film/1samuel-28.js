// 《撒母耳记上》第 28 章，「讲成故事」的写法：扫罗怎么求问都没有回答，夜里改了装去见招魂的女人；听到的还是从前那句话。
// 夜里那间屋子（room…）反复回来，一盏小灯、安静、压低。撒母耳只画一道灰白的光和袍子的轮廓，没有脸。人物长相在 bible-stage.js 的 FOLK，这里加亚吉、非利士兵、女人、改了装的扫罗。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN } from './people.js';

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = {
  achish: { ...FOLK.man, skin: '#a0653f', hair: '#3a2a22', beard: '#3a2a22', top: '#2f7a74', cloth: '#2f7a74', shade: '#225c58', sash: '#e0a040', edge: '#f4cf7d', crown: 1 },
  phil: { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' },
  endor: { ...FOLK.woman, skin: '#a26a44', hair: '#5a4a48', cloth: '#5a6488', top: '#5a6488', shade: '#444d6e', sash: '#c98a4a', wrap: '#98a0bd', band: '#c98a4a' },
  saulbare: { ...FOLK.saul, crown: 0 },
  sauldis: { ...FOLK.saul, crown: 0, cloth: '#8a7256', top: '#8a7256', shade: '#6b5842', sash: '#4a3a30', edge: '#b59a6e', wrap: '#75624c', band: '#4a3a30' },
  saulplain: { ...FOLK.saul, crown: 0, cloth: '#8a7256', top: '#8a7256', shade: '#6b5842', sash: '#4a3a30', edge: '#b59a6e' },
};
const ROOM = { cx: 200, cy: 140, z: 1, wx: 262, sx: 140, lamp: 1, sm: 0, nod: 0, fire: 0 };
const START = {
  camp: { cx: 200, cy: 130, z: 0.8, dx: 470, pat: 0, nod: 0 },
  jon: { cx: 200, cy: 140, z: 1.05 },
  whet: { cx: 160, cy: 140, z: 1, x: 90 },
  gil: { cx: 220, cy: 130, z: 1.3, eve: 0, hand: 0, nod: 0 },
  tomb: { cx: 200, cy: 140, z: 0.9 },
  decree: { cx: 200, cy: 140, z: 1, x: 170 },
  bed: { cx: 200, cy: 140, z: 1, sx: 210 },
  alone: { cx: 200, cy: 170, z: 1.5 },
  walk: { cx: 150, cy: 130, z: 0.85, x: 40 },
  far: { cx: 200, cy: 120, z: 0.9, near: 0 },
  door: { cx: 200, cy: 140, z: 0.9, open: 0, sx: 90, hand: 0, nod: 0 },
  doorOut: { cx: 210, cy: 150, z: 1.15, open: 1, sx: 200, hand: 0, nod: 0 },
  roomA: { ...ROOM }, roomB: { ...ROOM, lamp: 0.35, sm: 0.1 }, roomC: { ...ROOM, wx: 156, sm: 1, lamp: 0.35, sx: 216 }, roomD: { ...ROOM, wx: 116, lamp: 0.6, sx: 150 }, roomE: { ...ROOM, wx: 330, lamp: 0.9, fire: 1 }, roomF: { ...ROOM, wx: 300, lamp: 1, fire: 0.7 },
  lampup: { cx: 200, cy: 140, z: 1, low: 0 },
  robe: { cx: 200, cy: 140, z: 1, pull: 0 },
  crown: { cx: 200, cy: 140, z: 1.2 },
  spoil: { cx: 200, cy: 140, z: 1 },
  hillend: { cx: 200, cy: 140, z: 1.2 },
  dough: { cx: 200, cy: 140, z: 1 },
  fires: { cx: 230, cy: 160, z: 1.7 },
};
for (const id of ['urim', 'seers', 'hush', 'strip']) START[id] = { ...START.bed, z: 1.1 };
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['矛头打好了', 'camp', 7, { cx: 230, cy: 140, z: 0.95 }],
  ['迦特王亚吉把大卫叫来', 'camp', 7, { dx: 252, cx: 210, cy: 150, z: 1.2 }],
  ['你和你的人要跟我一起', 'camp', 6, { cx: 160, cy: 162, z: 2.1, point: 1 }],
  ['大卫没有马上回答', 'jon', 7, { cx: 210, cy: 150, z: 1.4 }],
  ['你就知道你的仆人要做什么', 'camp', 6, { cx: 254, cy: 160, z: 2.4, nod: 0.24, point: 0 }],
  ['亚吉听着，觉得他答应了', 'camp', 6, { pat: 1, cx: 204, cy: 156, z: 1.6, nod: 0.12 }],
  ['大卫走出帐篷', 'whet', 7, { x: 250, cx: 230, cy: 150, z: 1.2 }],
  ['在北边的山上', 'gil', 7, { cx: 190, cy: 140, z: 1.05 }],
  ['从前他还有撒母耳可以问', 'tomb', 9, { cx: 210, cy: 156, z: 1.2 }],
  ['扫罗还下过一道命令', 'decree', 9, { x: 90, cx: 180, cy: 150, z: 1.15 }],
  ['非利士人在书念扎了营', 'gil', 7, { cx: 130, cy: 130, z: 0.8, eve: 0.45 }],
  ['傍晚，他走到山边往下看', 'gil', 7, { cx: 176, cy: 150, z: 1.2, eve: 1 }],
  ['他的心大大发抖', 'gil', 5, { cx: 262, cy: 164, z: 2.6, hand: 1, nod: 0.2 }],
  ['他躺下，等一个梦', 'bed', 8, { cx: 150, cy: 180, z: 1.6, mode: 'dream' }],
  ['他叫祭司拿出乌陵', 'urim', 7, { cx: 214, cy: 162, z: 1.8, mode: 'urim' }],
  ['先知们低着头', 'seers', 7, { cx: 216, cy: 146, z: 1.15, mode: 'seers', sx: 150 }],
  ['扫罗站在黑地里', 'alone', 9, { cx: 200, cy: 110, z: 0.75 }],
  ['扫罗把仆人叫到跟前', 'hush', 7, { cx: 214, cy: 160, z: 1.75, mode: 'hush' }],
  ['仆人们互相看了一眼', 'hush', 5, { cx: 264, cy: 158, z: 2.4, look: 1 }],
  ['在隐多珥有一个能招亡灵的女人', 'far', 7, { cx: 250, cy: 124, z: 1.25, near: 1 }],
  ['扫罗摘下王冠', 'strip', 8, { cx: 160, cy: 180, z: 1.75, mode: 'strip' }],
  ['他只带了两个人', 'walk', 9, { x: 230, cx: 210, cy: 156, z: 1.25 }],
  ['门缝里透出一点光', 'door', 7, { sx: 240, cx: 226, cy: 150, z: 1.15, knock: 1 }],
  ['他对开门的女人说', 'door', 7, { open: 1, cx: 240, cy: 158, z: 1.6, talk: 1, knock: 0 }],
  ['女人没有让开', 'door', 5, { cx: 282, cy: 164, z: 2.3, talk: 0 }],
  ['为什么给我的性命设下罗网', 'door', 6, { cx: 250, cy: 150, z: 1.35, plead: 1 }],
  ['扫罗站在门外的黑影里', 'door', 6, { cx: 226, cy: 160, z: 2.6, nod: 0.2, plead: 0 }],
  ['他举起手。「我指着活着的', 'door', 6, { hand: 1, nod: 0, cx: 262, cy: 146, z: 1.8 }],
  ['闩上了门', 'roomA', 7, { wx: 262, sx: 140, cx: 180, cy: 150, z: 1.1, st: 'dis' }],
  ['屋里只有一盏小灯', 'roomA', 6, { cx: 250, cy: 176, z: 2, kneel: 1 }],
  ['「给我招撒母耳上来。」', 'roomA', 5, { cx: 144, cy: 160, z: 2.5 }],
  ['灯火矮了下去', 'lampup', 8, { low: 1, z: 1.25 }],
  ['忽然她大声喊叫', 'roomB', 6, { wx: 214, sm: 0.45, cx: 240, cy: 154, z: 1.35, scare: 1, st: 'dis', sx: 140 }],
  ['她转过脸来看着扫罗', 'roomB', 6, { cx: 178, cy: 160, z: 2.1, turn: 1, st: 'plain', scare: 0 }],
  ['这是王说话的口气', 'roomB', 6, { cx: 144, cy: 158, z: 2.6, turn: 1, st: 'plain', ask: 1 }],
  ['我看见神灵从地里上来', 'roomB', 7, { sm: 0.65, cx: 262, cy: 150, z: 1.4, turn: 0, scare: 1, ask: 0 }],
  ['有一个老人上来，披着外袍', 'roomB', 8, { sm: 1, cx: 316, cy: 156, z: 1.9 }],
  ['外袍。扫罗想起一件外袍', 'robe', 8, { pull: 1, cx: 204, cy: 160, z: 1.5 }],
  ['他知道是谁来了', 'roomC', 7, { cx: 250, cy: 156, z: 1.3, st: 'bow' }],
  ['你为什么惊扰我', 'roomC', 6, { cx: 300, cy: 140, z: 1.7 }],
  ['「我很窘迫：', 'roomC', 7, { cx: 224, cy: 204, z: 2.5 }],
  ['成了你的敌人', 'roomC', 7, { cx: 230, cy: 128, z: 0.95 }],
  ['衣角撕破的那一天', 'robe', 7, { cx: 214, cy: 196, z: 3, pull: 1 }],
  ['耶和华把王国从你手里撕去', 'crown', 7, { cx: 200, cy: 150, z: 1.7 }],
  ['他说的是亚玛力人那件事', 'spoil', 8, { cx: 200, cy: 150, z: 1.2 }],
  ['扫罗趴在地上等着', 'roomC', 6, { cx: 250, cy: 214, z: 3 }],
  ['明天你和你的儿子们', 'roomC', 7, { cx: 336, cy: 132, z: 2.2 }],
  ['也要把以色列的营交在非利士人手里', 'hillend', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['和一个已经死了的人在一起', 'roomC', 7, { sm: 0, cx: 240, cy: 160, z: 1.25 }],
  ['扫罗整个人直挺挺地倒在地上', 'roomD', 7, { cx: 190, cy: 190, z: 1.75, st: 'lie' }],
  ['女人站在墙边。门就在旁边', 'roomD', 6, { cx: 110, cy: 150, z: 1.6 }],
  ['她来到扫罗身边', 'roomD', 7, { wx: 206, cx: 206, cy: 196, z: 2, kneel: 1, plead: 1 }],
  ['「我不吃。」', 'roomD', 5, { cx: 244, cy: 224, z: 3.1, plead: 0 }],
  ['两个仆人也过来劝', 'roomE', 7, { cx: 180, cy: 168, z: 1.5, st: 'bed', urge: 1, wx: 272 }],
  ['女人家里有一头肥牛犊', 'dough', 8, { z: 1.15 }],
  ['炉火照亮了半间屋子', 'roomE', 7, { wx: 330, cx: 260, cy: 150, z: 1.15, st: 'bed', urge: 0, bake: 1 }],
  ['给他做饭的，就是其中的一个', 'roomF', 7, { wx: 250, cx: 226, cy: 160, z: 1.9, st: 'bed', dish: 1 }],
  ['她把肉和饼摆到他们面前', 'roomF', 7, { wx: 262, cx: 180, cy: 184, z: 2, st: 'bed', eat: 1, dish: 0 }],
  ['那一夜，他们就起来走了', 'doorOut', 8, { sx: 40, cx: 170, cy: 146, z: 0.95 }],
  ['山那边，非利士人的营火', 'fires', 9, { cx: 200, cy: 140, z: 0.95 }],
]);

const base = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, MORE), ['phil'])), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, soldier, banner, cam, flat, sky, tent, sheep, jar, rock, bush, ridge } = S;
  const breath = (now, o = 0) => Math.sin(now * 1.2 + o) * 0.5;
  const dim = (a, c = '10,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  const pebbles = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 44; n++) oval(-700 + RN[n] * 1800, y + RN[n + 50] * 70, 8, 1.6, c); };
  const spear = (x, y, h = 112, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4.5, -h], [0, -h - 17], [4.5, -h]], '#dfe6ea'); limb([[-3, -h + 1], [3, -h + 1]], '#e0b060', 3); }, rot);
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  const crownAt = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-10, 0], [10, 0], [11, -5], [-11, -5]], '#f4cf7d'); poly([[-11, -5], [-11, -11], [-6, -5]], '#f4cf7d'); poly([[-5, -5], [0, -13], [5, -5]], '#f4cf7d'); poly([[11, -5], [11, -11], [6, -5]], '#f4cf7d'); oval(0, -3, 1.7, 1.7, '#c2413c'); }, rot);
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 16, 5, '#c98a4a'); oval(0, -1.6, 14, 3.8, '#e5b272'); for (const u of [-6, 1, 7]) oval(u, -2 + (u % 2), 2, 0.9, '#a86c34'); });
  const cloth = (x, y, k) => put(x, y, k, () => { poly([[-10, -4], [9, -6], [13, 3], [4, 8], [-1, 4], [-7, 9], [-13, 3]], '#e9e2d0'); limb([[-12, 4], [-7, 9], [-1, 4], [4, 8], [12, 3]], '#c4bca6', 1.6); });
  /** 撒母耳：地上一道灰白的光，里面一件袍子的轮廓。a 出来多少；没有脸 */
  const shade = (x, y, a, now) => {
    if (a <= 0.02) return; const c = '222,228,240', up = lerp(74, 0, cl(a * 1.05)), w = Math.sin(now * 0.8) * 1.2;
    g.save(); g.translate(x, y - 66); g.scale(0.5, 1.25); glow(0, 0, 122, 0.46 * a, c); g.restore(); g.save(); g.translate(x, y); g.scale(1, 0.16); glow(0, 0, 90, 0.55 * a, c); g.restore();
    if (a > 0.3) fade((a - 0.3) / 0.7, () => { g.save(); g.beginPath(); g.rect(x - 90, y - 260, 180, 262); g.clip(); g.translate(x, y + up); g.scale(1.16, 1.16);
      // 头只是一团更亮的光，袍子从肩往下才看得清
      g.save(); g.translate(0, -96); g.scale(1, 1.25); glow(0, 0, 20, 0.7, c); glow(0, 0, 12, 0.4, c); g.restore();
      const robe = () => { g.beginPath(); g.moveTo(-7, -84); g.quadraticCurveTo(-19, -82, -21, -70); g.lineTo(-31, -34); g.lineTo(-20, -29); g.quadraticCurveTo(-21, -14, -25 + w, 2); g.lineTo(26 + w, 2); g.quadraticCurveTo(21, -14, 20, -29); g.lineTo(31, -34); g.lineTo(21, -70); g.quadraticCurveTo(19, -82, 7, -84); g.quadraticCurveTo(0, -78, -7, -84); g.closePath(); };
      robe(); const q = g.createLinearGradient(0, -90, 0, 4); q.addColorStop(0, `rgba(${c},.6)`); q.addColorStop(0.6, `rgba(${c},.36)`); q.addColorStop(1, `rgba(${c},.05)`); g.fillStyle = q; g.fill();
      const e = g.createLinearGradient(0, -90, 0, 4); e.addColorStop(0, 'rgba(240,243,250,.75)'); e.addColorStop(1, 'rgba(240,243,250,.2)'); robe(); g.strokeStyle = e; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
      for (const l of [[[-7, -84], [-3, -46], [-7 + w, -4]], [[7, -84], [4, -46], [8 + w, -4]], [[-20, -29], [-14, -58]], [[20, -29], [14, -58]]]) limb(l, 'rgba(240,243,250,.34)', 1.3); limb([[-23 + w, -4], [24 + w, -4]], 'rgba(150,180,212,.4)', 3); limb([[-29, -36], [-21, -32]], 'rgba(150,180,212,.5)', 2.6); limb([[29, -36], [21, -32]], 'rgba(150,180,212,.5)', 2.6); g.restore(); });
    for (let n = 0; n < 12; n++) { const u = (((RN[n] + now * 0.06) % 1) + 1) % 1; oval(x + (n % 2 ? 1 : -1) * (38 + RN[n + 20] * 24), y - u * 150, 1.2, 1.2, `rgba(${c},${0.7 * a * Math.sin(Math.PI * u)})`); }
  };
  const BOW = { sit: 1, seat: 14, lean: 1.28, nod: 0.36, h1: [60, -5], h2: [54, -4] };

  // ── 非利士人的营 ──
  function campSet({ now, p, B }) {
    const v = cam(p, now), q = B.p; sky('day', v, now, { sun: [330, 26, 14], hills: ['#b7a98a', '#9f8f6c'], y: 196 });
    lens(v, 0.7, () => { flat(208, '#c4a878'); for (const [x, k] of [[-40, 0.5], [60, 0.42], [300, 0.46], [400, 0.55], [500, 0.5]]) tent(x, 214, k, 0, '#8c5a4a', '#6f453a'); for (let n = 0; n < 30; n++) soldier(-120 + n * 21, 224 + (n % 3) * 4, 1.25, '#5f7590', '#c4573f'); for (let n = 0; n < 5; n++) banner(-60 + n * 130, 222, 46, '#c4573f', now + n); });
    lens(v, 1, () => { flat(232, '#c9a874'); pebbles(248); tent(66, 240, 1.75, 0, '#a5503c', '#833c2e'); box(-1, 238, 180, 5, '#7a2f3f', 2); person('phil', 12, 246, { h1: [15, -58], breath: breath(now, 3) }); spear(27, 246, 104); person('phil', 372, 246, { face: -1, h1: [15, -58], breath: breath(now, 1) }); spear(357, 246, 104);
      const go = Math.abs(p.dx - q.dx) > 3; person('david', p.dx, 252, { face: -1, step: go ? now * 5.5 : null, nod: p.nod, breath: breath(now, 2) }); person('achish', lerp(150, 206, p.pat), 252, { step: Math.abs(p.pat - (q.pat ?? 0)) > 0.06 ? now * 5 : null, h1: p.pat > 0.4 ? [38, -80] : q.point ? [30, -72 - Math.sin(now * 2) * 3] : [16, -56], breath: breath(now) }); });
  }
  // ── 扫罗的帐篷 ──
  function bedSet({ s, now, p, B }) {
    const v = cam(p, now), m = B.p.mode ?? 'dream', dawn = m === 'dream' ? ramp(s, 3.6, 6.4) : 0, day = m === 'urim' || m === 'seers';
    lens(v, 1, () => {
      wash(day ? ['#4a3238', '#7a5348', '#9c7258'] : ['#1d1828', '#38283a', '#523a42'], -100, 240); for (let k = -9; k < 16; k++) { g.beginPath(); g.moveTo(k * 90 + 40, -500); g.quadraticCurveTo(k * 90 + 52, 60, k * 90 + 34, 232); g.strokeStyle = k % 2 ? 'rgba(20,12,24,.3)' : 'rgba(214,170,130,.08)'; g.lineWidth = k % 2 ? 20 : 8; g.stroke(); }
      for (const x of [-300, 26, 350, 640]) box(x - 3.5, -300, 7, 540, '#7a523a'); g.beginPath(); g.moveTo(-1600, -60); for (let x = -1600; x < 1900; x += 245) g.quadraticCurveTo(x + 122, 74, x + 245, 14); g.lineTo(1900, -900); g.lineTo(-1600, -900); g.closePath(); g.fillStyle = '#2a1e2a'; g.fill();
      poly([[366, 236], [374, 110], [392, 98], [430, 98], [446, 112], [452, 236]], day ? '#dcc49a' : '#1b2450'); fade(dawn, () => { poly([[366, 236], [374, 110], [392, 98], [430, 98], [446, 112], [452, 236]], '#f0b890'); }); box(-1600, 232, 3600, 900, day ? '#6d4a3e' : '#3f2d36'); box(40, 233, 300, 7, '#7a2f3f', 3);
      box(52, 214, 142, 20, '#6b4530', 3); box(54, 204, 138, 13, '#8a7488', 6); box(56, 194, 34, 13, '#c9b48a', 6); if (!day) { limb([[214, 20], [214, 116]], '#7a523a', 1.4); oil(214, 128, 0.95, now, m === 'dream' ? 0.45 : 1); }
      const br = breath(now);
      if (m === 'dream') { put(150, 203, 1, () => person('saulbare', 0, 0, { h1: [12, -50], breath: br }), -Math.PI / 2); poly([[90, 210], [98, 188], [146, 186], [182, 196], [192, 212]], '#5c2137'); limb([[98, 191], [146, 189]], '#a8586e', 3); crownAt(236, 224, 1); box(222, 224, 28, 12, '#6b4530', 2); fade(dawn * 0.16, () => { g.fillStyle = '#ffcf9a'; g.fillRect(-1600, -900, 3600, 2200); }); }
      if (m === 'urim') { person('saul', 176, 248, { h1: [18, -54], h2: [14, -48], lean: 0.08, breath: br }); person('aaron', 264, 248, { face: -1, h1: [30, -66], h2: [27, -62], nod: 0.24, breath: breath(now, 2) }); box(229, 182, 15, 7, '#7f9fb8', 2); oval(233, 180, 3.8, 3, '#f1ead8'); oval(241, 180, 3.8, 3, '#3a3444'); }
      if (m === 'seers') { person('saul', p.sx, 250, { h1: [26, -66], lean: 0.12, breath: br }); for (const [x, w, o] of [[232, 'elder', 0], [276, 'nathan', 1], [320, 'man2', 2]]) person(w, x, 248, { face: -1, nod: 0.36, lean: 0.06, h1: [9, -46], h2: [11, -44], breath: breath(now, o) }); }
      if (m === 'hush') { person('saul', 180, 250, { lean: 0.22, h1: [27, -72], breath: br }); person('servant', 244, 250, { face: B.p.look ? 1 : -1, lean: B.p.look ? 0.02 : 0.14, nod: 0.1, breath: breath(now, 1) }); person('brother2', 290, 250, { face: -1, lean: B.p.look ? 0.02 : 0.18, nod: 0.08, breath: breath(now, 2) }); }
      if (m === 'strip') { const u = ramp(s, 0.4, 2.2), on = s > 4; crownAt(lerp(200, 150, u), lerp(150, 203, u), 1); person(on ? 'saulplain' : 'saulbare', 206, 250, { face: -1, lean: on ? 0.05 : 0.2 * u, h1: on ? [14, -54] : [lerp(8, 50, u), lerp(-96, -50, u)], breath: br }); if (on) { poly([[76, 206], [92, 194], [134, 192], [140, 206], [134, 226], [122, 208], [104, 224], [92, 208]], '#7a2f4a'); limb([[92, 195], [134, 193]], '#f4cf7d', 2); } else box(268, 224, 34, 12, '#8a7256', 5); }
    });
  }
  // ── 隐多珥那间屋子外面 ──
  function doorSet({ s, now, p, B }) {
    const v = cam(p, now), out = B.set.startsWith('doorOut'), q = B.p, go = Math.abs(p.sx - q.sx) > 3; sky('dark', v, now, { sun: out ? [70, 60, 9] : null, hills: ['#221f3a', '#1b1830'], y: 198 });
    lens(v, 1, () => { flat(228, '#2c2740'); pebbles(246, 'rgba(6,4,20,.35)'); box(256, 92, 250, 142, '#544862'); box(250, 84, 262, 12, '#403650', 2); box(256, 92, 10, 142, '#463b54'); for (let n = 0; n < 14; n++) box(272 + RN[n] * 200, 106 + RN[n + 20] * 110, 20, 2.4, 'rgba(24,16,40,.3)', 1); box(400, 134, 22, 24, '#2a2136', 2); bush(560, 236, 1.2, '#2b2f44'); jar(476, 240, 1, '#5d3f48'); bush(30, 236, 0.9, '#2b2f44');
      const o = p.open; box(286, 134, 50, 100, '#2a1f2c', 2); if (o > 0.02) { g.fillStyle = `rgba(236,170,96,${0.85 * o})`; g.fillRect(286, 134, 50, 100); glow(311, 190, 120, 0.4 * o, '255,180,100'); poly([[286, 234], [336, 234], [300, 300], [150, 300]], `rgba(255,190,110,${0.15 * o})`); }
      if (o < 0.98) { box(286 + 50 * o * 0.8, 134, 50 * (1 - o * 0.8), 100, '#5a3f36'); for (let n = 1; n < 4; n++) limb([[288 + 48 * o * 0.8, 134 + n * 25], [334, 134 + n * 25]], '#40291f', 2.6); } if (o < 0.5) { limb([[286, 136], [286, 232]], 'rgba(255,196,110,.9)', 1.6); limb([[287, 234], [335, 234]], 'rgba(255,196,110,.7)', 1.6); glow(286, 190, 40, 0.3); }
      box(280, 126, 62, 8, '#403650', 2);
      if (o > 0.35) { const wy = 244; person('endor', 314, wy, { face: -1, nod: out ? 0.06 : 0, h1: out ? [20, -66] : q.plead ? [28, -64 - Math.sin(now * 2) * 3] : [24, -58], h2: q.plead ? [22, -72] : [12, -52], breath: breath(now, 2) }); if (out) oil(293, 178, 0.9, now, 1); }
      const F = out ? -1 : 1, H = out || q.hand || !o ? null : null; void H;
      for (const [u, w] of [[out ? 46 : -46, 'servant'], [out ? 84 : -84, 'brother2']]) person(w, p.sx + u, 250, { k: 0.97, face: F, step: go ? now * 5 + u : null, lean: 0.08, breath: breath(now, u) });
      person('sauldis', p.sx, 252, { face: F, step: go ? now * 5 : null, nod: p.nod, lean: out ? 0.16 : 0.04, h1: p.hand > 0.05 ? [lerp(12, 20, p.hand), lerp(-48, -108, p.hand)] : q.knock && !go ? [34, -74 + Math.max(0, Math.sin(now * 8)) * 3] : q.talk ? [24, -64 - Math.sin(now * 2) * 2] : null, breath: breath(now) });
      if (!out) dim(0.1); });
  }
  // ── 隐多珥那间屋子里面 ──
  function roomSet({ s, now, p, B }) {
    const v = cam(p, now), q = B.p, L = p.lamp, st = q.st ?? 'dis', SX = 338;
    lens(v, 1, () => {
      wash(['#17142a', '#2a2238', '#40303f'], -80, 240); for (let n = 0; n < 34; n++) box(-600 + RN[n] * 1600, 40 + RN[n + 40] * 170, 26, 2.4, 'rgba(255,220,180,.05)', 1); for (let x = -1500; x < 1900; x += 70) box(x, 26, 44, 8, '#1b1626'); box(-1600, 12, 3600, 15, '#33262f'); box(-1600, 232, 3600, 900, '#362a36'); limb([[-1600, 232], [2000, 232]], 'rgba(255,220,170,.1)', 2);
      box(16, 124, 52, 110, '#4a3430', 2); box(20, 128, 44, 106, '#5f4238'); for (let n = 1; n < 4; n++) limb([[20, 128 + n * 26], [64, 128 + n * 26]], '#432c26', 3); box(12, 176, 60, 7, '#7d5a44', 2);
      box(120, 220, 96, 15, '#5a3f36', 3); box(122, 212, 92, 11, '#75607c', 5); box(124, 204, 26, 11, '#9a86a0', 5); for (const x of [126, 206]) box(x, 234, 6, 9, '#4a332c');
      box(228, 118, 44, 5, '#5a3f36'); jar(238, 118, 0.5, '#8a5a4a'); jar(256, 118, 0.42, '#6a5a72'); for (const u of [86, 96, 107]) limb([[u, 60], [u + 2, 60 + 20 + (u % 7) * 2]], '#5a6a4e', 4); limb([[78, 60], [116, 60]], '#5a3f36', 2.4);
      // 炉子
      const F = p.fire; g.beginPath(); g.moveTo(372, 236); g.lineTo(372, 196); g.quadraticCurveTo(376, 162, 408, 160); g.quadraticCurveTo(440, 162, 444, 196); g.lineTo(444, 236); g.closePath(); g.fillStyle = '#6d4c48'; g.fill(); oval(402, 214, 19, 17, F > 0.02 ? '#7a2f22' : '#231a24'); if (F > 0.02) { glow(396, 206, 200, 0.55 * F, '255,150,70'); blaze(402, 230, 28, 25 * F, now); }
      // 灯
      box(284, 226, 26, 5, '#5a3f36', 1); limb([[297, 231], [297, 240]], '#5a3f36', 4); oil(296, 226, 0.95, now, L); if (L > 0.1) glow(296, 212, 170, 0.3 * L, '255,186,110');
      const br = breath(now), bake = q.bake, go = Math.abs(p.wx - q.wx) > 3, lie = st === 'lie';
      const woman = () => { const kn = q.kneel && !go, f = go ? (q.wx > p.wx ? 1 : -1) : bake ? 1 : q.turn || q.dish || q.eat || st === 'bed' ? -1 : 1; let h1 = null, h2 = null; if (q.scare && !go) { h1 = [20, -84]; h2 = [14, -90]; } else if (q.plead) { h1 = [30, -40 - Math.sin(now * 2) * 2]; h2 = [22, -36]; } else if (q.dish) { h1 = [30, -58]; h2 = [27, -56]; } else if (bake) { h1 = [36, -44 + Math.sin(now * 1.8) * 3]; h2 = [28, -46]; } else if (q.urge) { h1 = [28, -60 - Math.sin(now * 2) * 3]; h2 = [22, -50]; } else if (q.turn) h1 = [30, -76]; else if (kn) { h1 = [26, -34]; h2 = [22, -30]; }
        person('endor', p.wx, lie ? 246 : 248, { face: q.scare && go ? 1 : f, step: go ? now * 4.5 : null, sit: kn ? 1 : 0, seat: 16, lean: kn ? 0.24 : q.scare ? -0.12 : bake ? 0.2 : q.dish ? 0.06 : 0.02, nod: kn ? 0.2 : 0.04, h1, h2, breath: breath(now, 2) }); if (q.dish) { oval(p.wx - 33, 189, 21, 4, '#8a5a34'); bread(p.wx - 33, 186, 0.95); } };
      const aides = () => { const near = q.urge; person('servant', near ? 106 : lie ? 74 : 84, 246, { face: 1, lean: near ? 0.26 : 0.04, nod: 0.12, h1: near ? [30, -56 - Math.sin(now * 2.2) * 3] : q.eat ? [14, -72] : null, breath: breath(now, 4) }); person('brother2', near ? 218 : lie ? 36 : 50, near ? 244 : 248, { face: near ? -1 : 1, lean: near ? 0.2 : 0.02, nod: 0.12, h1: near ? [26, -54] : null, breath: breath(now, 5) }); };
      const saul = () => {
        if (st === 'dis' || st === 'plain') { const a = st === 'plain' && q.turn && !q.ask ? ramp(s, 0.6, 1.6) : 0; person(st === 'dis' || (q.turn && !q.ask && s < 0.8) ? 'sauldis' : 'saulplain', p.sx, 252, { h1: a > 0.05 && a < 0.97 ? [12, -96] : q.ask ? [30, -62] : [12, -50], h2: [12, -48], lean: q.ask ? 0.1 : 0.03, nod: p.nod, breath: br }); }
        if (st === 'bow') person('saulplain', p.sx, 256, { ...BOW, breath: br * 0.6 });
        if (lie) { put(150, 252, 1, () => person('saulplain', 0, 0, { h1: [10, -96], h2: [6, -92], breath: br * 0.4 }), Math.PI / 2); }
        if (st === 'bed') person('saulplain', 172, 244, { sit: 1, seat: 28, lean: q.eat ? 0.2 : 0.26, nod: q.eat ? 0.16 : 0.34, h1: q.eat ? [20, -76 + Math.max(0, Math.sin(now * 0.9)) * 18] : [22, -34], h2: q.eat ? [30, -38] : [18, -32], breath: br });
      };
      if (st !== 'bow') aides(); woman(); saul(); if (st === 'bow') person('servant', 60, 246, { sit: 1, seat: 14, lean: 0.7, nod: 0.4, h1: [30, -10], breath: breath(now, 4) });
      if (q.eat) { const bite = Math.max(0, Math.sin(now * 0.9)); oval(210, 238, 22, 4, '#8a5a34'); box(206, 238, 8, 10, '#6b4530'); bread(212, 234, 0.9); bread(194, 170 + 0 + bite * 18, 0.34); }
      dim(cl(0.34 * (1 - L) - 0.1 * p.fire + 0.04)); shade(SX, 250, p.sm, now); if (p.sm > 0.3) { fade(p.sm * 0.5, () => { poly([[SX - 30, 252], [SX - 26, 246], [150, 262], [170, 274]], 'rgba(214,222,240,.22)'); }); }
    });
  }

  return {
    camp: campSet, bed: bedSet, urim: bedSet, seers: bedSet, hush: bedSet, strip: bedSet, door: doorSet, doorOut: doorSet, roomA: roomSet, roomB: roomSet, roomC: roomSet, roomD: roomSet, roomE: roomSet, roomF: roomSet,
    /** 以色列的营：约拿单 */
    jon({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 146, 15], y: 194 }); lens(v, 0.7, () => { flat(206, '#8a6258'); for (const x of [20, 110, 330, 420]) tent(x, 214, 0.55, 0.5, '#5a4448', '#443338'); }); lens(v, 1, () => { flat(232, '#94705a'); pebbles(248); tent(86, 240, 1.4, 0.5, '#5a4448', '#443338'); person('jonathan', 214, 252, { nod: 0.06, h1: [15, -56], breath: breath(now) }); limb([[229, 252], [229, 170]], '#6b4530', 0.1); g.beginPath(); g.moveTo(224, 152); g.quadraticCurveTo(246, 194, 224, 238); g.strokeStyle = '#8a5a34'; g.lineWidth = 3.6; g.stroke(); limb([[224, 152], [224, 238]], '#f2ead9', 1); person('soldier', 300, 250, { face: -1, breath: breath(now, 2) }); person('man', 338, 250, { face: -1, breath: breath(now, 3) }); person('brother', 140, 250, { breath: breath(now, 4) }); }); },
    /** 磨矛的人 */
    whet({ now, p, B }) { const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 3; sky('dusk', v, now, { sun: [60, 150, 15], y: 194 }); lens(v, 0.7, () => { flat(206, '#8a5a50'); for (const x of [-30, 70, 170, 280, 380, 480]) tent(x, 214, 0.5, 0.4, '#8c4a3e', '#6d382f'); }); lens(v, 1, () => { flat(232, '#93674f'); pebbles(248); for (const [x, f] of [[40, 1], [150, 1], [360, -1], [460, -1]]) { const t = Math.sin(now * 6 + x) * 4; box(x + f * 26 - 9, 226, 18, 12, '#8c8a98', 3); person('phil', x, 246, { face: f, sit: 1, seat: 20, lean: 0.24, nod: 0.12, h1: [30 + t, -26], h2: [16 + t, -30], breath: breath(now, x) }); put(x + f * (22 + t), 220, 1, () => { limb([[-44, 8], [18, -1]], '#8a5a34', 3); poly([[17, -5], [34, -3], [18, 3]], '#e6ecf0'); }, 0, f); } person('david', p.x, 256, { step: go ? now * 5 : null, nod: 0.2, breath: breath(now) }); }); },
    /** 基利波山上 */
    gil({ now, p }) { const v = cam(p, now), e = p.eve; sky('day', v, now, { sun: e < 0.2 ? [60, 40, 14] : null, hills: null }); fade(e * 1.6, () => sky('dusk', v, now, { hills: null })); fade((e - 0.5) * 2, () => sky('night', v, now, { hills: null }));
      lens(v, 0.4, () => ridge(176, 26, e > 0.6 ? '#2f3056' : e > 0.2 ? '#7d5a72' : '#a59a86', 0.012, 1));
      lens(v, 0.65, () => { flat(180, e > 0.6 ? '#383354' : e > 0.2 ? '#a07a68' : '#bfa878'); for (let n = 0; n < 14; n++) tent(-190 + n * 32, 196 + (n % 3) * 9, 0.22, 0, e > 0.6 ? '#4a3a50' : '#8c5a4a', '#5f3f40'); if (e > 0.3) fade((e - 0.3) * 1.6, () => { for (let n = 0; n < 16; n++) { const x = -190 + n * 27, y = 196 + (n * 7) % 26; blaze(x, y, 4, 7, now + n); } for (let n = 0; n < 90; n++) oval(-300 + RN[n] * 560, 182 + RN[n + 90] * 40, 1.3, 1.1, `rgba(255,190,110,${0.6 + 0.3 * Math.sin(now * 3 + n)})`); }); });
      lens(v, 1, () => { const c = e > 0.6 ? '#2d2744' : e > 0.2 ? '#6f5054' : '#9a8060'; poly([[170, 700], [196, 270], [232, 252], [330, 246], [1900, 200], [1900, 700]], c); tent(420, 246, 0.9, e * 0.8, '#5a4448', '#443338'); tent(530, 240, 0.8, e * 0.8, '#5a4448', '#443338'); const t = p.hand * Math.sin(now * 26) * 0.9; person('saul', 268 + t * 0.6, 254, { face: -1, nod: p.nod, h1: [lerp(14, 11, p.hand) + t, lerp(-54, -76, p.hand)], h2: [lerp(10, 9, p.hand), lerp(-46, -68, p.hand) + t], breath: breath(now) + t * 0.4 }); if (p.hand < 0.5) kspear(336, 250, 108); person('servant', 372, 252, { face: -1, breath: breath(now, 2) }); }); },
    /** 撒母耳的坟 */
    tomb({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 140, 14], hills: ['#7a6a86', '#685a74'], y: 196 }); lens(v, 1, () => { flat(228, '#8f7466'); pebbles(246); poly([[210, 232], [222, 130], [270, 96], [350, 90], [430, 120], [560, 232]], '#a58f7c'); poly([[350, 90], [430, 120], [560, 232], [390, 232]], '#8a7565'); g.beginPath(); g.moveTo(262, 232); g.lineTo(262, 178); g.arc(290, 178, 28, Math.PI, 0); g.lineTo(318, 232); g.closePath(); g.fillStyle = '#4a3c44'; g.fill(); oval(296, 204, 30, 30, '#c2ad96'); oval(296, 204, 23, 23, '#b39d86'); for (const [x, w, o] of [[70, 'man', 0], [112, 'woman2', 1], [152, 'man2', 2], [30, 'woman', 3]]) person(w, x, 250, { nod: 0.42, lean: 0.14, h1: [13, -78], h2: [11, -72], breath: breath(now, o) }); person('elder', 206, 254, { sit: 1, seat: 14, lean: 0.5, nod: 0.4, h1: [30, -14], h2: [24, -12], breath: breath(now, 4) }); S.palm(-20, 236, 1, now); oval(250, 246, 9, 3, '#7f9a5a'); limb([[240, 246], [262, 243]], '#5f7a44', 2.4); }); },
    /** 被赶出去的人 */
    decree({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: ['#c9b48a', '#ae9668'], y: 196 }); lens(v, 1, () => { flat(228, '#cbab78'); pebbles(246); for (const [x, k] of [[330, 1.5], [430, 1.3], [250, 1.1]]) S.house(x, 230, k); person('saul', 346, 252, { face: -1, h1: [32, -84], breath: breath(now) }); person('soldier', 296, 250, { face: -1, h1: [15, -58], breath: breath(now, 1) }); spear(281, 250, 104); person('soldier', 392, 250, { face: -1, h1: [15, -58] }); spear(377, 250, 104); for (const [u, w, i] of [[0, 'elder', 0], [44, 'woman2', 1], [86, 'man2', 2], [-46, 'woman', 3]]) { const x = p.x + u; person(w, x, 254, { face: -1, step: now * 4 + i, nod: 0.24, lean: 0.16, h1: [14, -52] }); oval(x + 13, 192, 12, 10, ['#8c4a5a', '#7a6a4a', '#4f6f7f', '#a5703a'][i]); } }); },
    /** 天很大，人很小 */
    alone({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#2f3056', '#282848'], y: 210 }); lens(v, 0.12, () => { for (let n = 0; n < 60; n++) oval(-100 + RN[n + 200] * 620, -60 + RN[n + 260] * 220, 0.9, 0.9, `rgba(240,236,255,${0.4 + 0.3 * Math.sin(now + n)})`); }); lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 300); g.quadraticCurveTo(40, 280, 200, 238); g.quadraticCurveTo(380, 280, 1900, 300); g.lineTo(1900, 900); g.lineTo(-1500, 900); g.closePath(); g.fillStyle = '#231f3a'; g.fill(); person('saul', 200, 242, { k: 0.72, nod: -0.32, lean: -0.05, h1: [16, -42], h2: [-12, -42], breath: breath(now) }); }); },
    /** 营火那一边，远远一盏灯 */
    far({ now, p }) { const v = cam(p, now); sky('dark', v, now, { hills: ['#221f3a', '#1d1a32'], y: 180 }); lens(v, 0.7, () => { flat(186, '#28233c'); for (let n = 0; n < 12; n++) { blaze(20 + n * 15, 214 + (n * 11) % 24, 5, 8, now + n); tent(26 + n * 15, 210 + (n * 11) % 24, 0.16, 0, '#4a3a50', '#3a2d42'); } g.beginPath(); g.moveTo(40, 300); g.bezierCurveTo(180, 262, 330, 262, 300, 196); g.strokeStyle = 'rgba(190,180,210,.24)'; g.lineWidth = 4; g.stroke(); for (const [x, k, l] of [[300, 0.4, 1], [322, 0.34, 0], [282, 0.3, 0], [342, 0.3, 0]]) S.house(x, 196, k, 0, '#4a4060', '#3a3250'); const a = 0.35 + 0.65 * p.near; fade(a, () => { box(297, 185, 5, 9, '#ffcf82'); glow(299, 190, 34, 0.8); }); }); },
    /** 三个人弯着腰，从敌人的营火旁边过去 */
    walk({ now, p }) { const v = cam(p, now); sky('dark', v, now, { hills: ['#221f3a', '#1d1a32'], y: 190 }); lens(v, 0.6, () => { flat(196, '#2a2440'); for (let n = 0; n < 9; n++) { const x = -40 + n * 56, y = 212 + (n % 2) * 10; tent(x + 20, y - 2, 0.32, 0, '#4a3a50', '#382c42'); blaze(x, y, 7, 12, now + n); if (n % 2) { soldier(x - 9, y + 2, 1, '#3f4d68', '#8c4a40'); soldier(x + 10, y + 2, 1, '#3f4d68', '#8c4a40'); } } }); lens(v, 1, () => { flat(240, '#211c34'); for (let n = 0; n < 9; n++) bush(-120 + n * 78, 246, 0.9 + RN[n] * 0.5, '#2a2c42'); for (const [u, w, i] of [[-48, 'servant', 1], [-94, 'brother2', 2], [0, 'sauldis', 0]]) person(w, p.x + u, 262, { step: now * 4 + i * 1.4, lean: 0.52, nod: -0.1, h1: [26, -46], h2: [8, -40] }); for (let n = 0; n < 6; n++) rock(-60 + n * 110, 276, 0.9, '#2f2946', '#262038'); dim(0.12); }); },
    /** 灯的近景 */
    lampup({ s, now, p }) { const v = cam(p, now), on = lerp(1, 0.5, p.low); wash(['#120f20', '#1f192c', '#2c212e']); lens(v, 1, () => { glow(212, 150, 230, 0.42 * on, '255,186,110'); box(-1600, 196, 3600, 900, '#33262f'); limb([[-1600, 196], [2000, 196]], 'rgba(255,220,170,.12)', 2); oil(196, 190, 4.2, now * 0.6, on); const h = (x, f, r) => put(x, 176, 1, () => { limb([[-170, 40], [-54, 12]], '#5a6488', 34); limb([[-62, 14], [-42, 8]], '#c98a4a', 30); limb([[-34, 5], [-6, 0]], '#a26a44', 20); for (let i = 0; i < 4; i++) limb([[-6, -7 + i * 5], [12, -10 + i * 6], [26 - Math.abs(i - 1.5) * 4, -7 + i * 6]], '#a26a44', 6.4); limb([[-16, -6], [-2, -18], [10, -20]], '#a26a44', 6.6); }, r, f); h(116, 1, -0.1); h(300, -1, 0.1); }); },
    /** 从前：衣襟在手里撕破 */
    robe({ s, now, p }) { const v = cam(p, now), u = p.pull; sky('dawn', v, now, { sun: [330, 110, 14], hills: ['#a98598', '#8f7080'], y: 194 }); lens(v, 1, () => { flat(228, '#b08c68'); pebbles(246); const x = lerp(256, 290, u); person('samuel', x, 252, { step: u < 0.95 ? now * 3 : null, nod: 0.14, h1: [20, -56], breath: breath(now) }); if (u < 0.55) poly([[x - 12, 206], [x - 12, 230], [208, 200], [212, 190]], '#e9e2d0'); person('saul', 168, 252, { sit: 0.62, seat: 22, lean: 0.36, h1: [44, -56], h2: [30, -40], breath: breath(now, 1) }); if (u >= 0.55) cloth(214, 200 + Math.sin(now * 2) * 0.8, 0.9); }); },
    /** 空帐篷里，床上的王冠 */
    crown({ now, p }) { const v = cam(p, now); wash(['#1d1828', '#38283a', '#523a42'], -100, 240); lens(v, 1, () => { for (let k = -9; k < 16; k++) limb([[k * 90 + 40, -400], [k * 90 + 34, 226]], 'rgba(20,12,24,.28)', 20); box(-1600, 226, 3600, 900, '#3f2d36'); box(40, 200, 320, 30, '#6b4530', 4); box(44, 176, 312, 28, '#8a7488', 10); box(52, 158, 70, 26, '#c9b48a', 10); glow(214, 150, 110, 0.4, '255,214,140'); poly([[250, 178], [262, 160], [330, 158], [348, 178], [338, 214], [318, 184], [290, 210], [270, 182]], '#7a2f4a'); limb([[262, 161], [330, 159]], '#f4cf7d', 3); oval(204, 178, 30, 4, 'rgba(40,24,50,.35)'); crownAt(204, 176, 2.6, -0.05); limb([[384, 0], [384, 110]], '#7a523a', 2); oil(384, 122, 1.3, now, 0.6); }); },
    /** 从前：留下来的牛羊 */
    spoil({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [330, 26, 15], hills: ['#c9a878', '#b39060'], y: 196 }); lens(v, 1, () => { flat(228, '#d0ad78'); pebbles(246); person('samuel', 120, 250, { h1: [32, -72], breath: breath(now) }); person('saul', 204, 250, { face: -1, h1: [20, -62], h2: [15, -58], breath: breath(now, 1) }); person('man2', 300, 246, { face: -1, nod: 0.24, h1: [10, -50], h2: [8, -48], breath: breath(now, 2) }); limb([[288, 197], [294, 200], [310, 197]], '#d8c79a', 4); person('soldier', 340, 246, { face: -1, h1: [15, -58] }); spear(325, 246, 104); for (let n = 0; n < 12; n++) sheep(232 + (n % 7) * 32, 262 + Math.floor(n / 7) * 14, 0.95, now, '#f2ead9', n % 2 ? 1 : -1); }); },
    /** 明天的山：倒下的矛 */
    hillend({ now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#3a4250', '#2f3642'], y: 190 }); lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 330); g.quadraticCurveTo(60, 280, 220, 216); g.quadraticCurveTo(420, 250, 1900, 300); g.lineTo(1900, 900); g.lineTo(-1500, 900); g.closePath(); g.fillStyle = '#4a4a50'; g.fill(); for (const [x, y, r] of [[96, 262, 1.35], [160, 246, -1.3], [270, 238, 1.42], [330, 252, -1.45], [230, 266, 1.25], [60, 280, -1.4]]) spear(x, y, 84, r); spear(214, 232, 100, 0.2); banner(252, 236, 96, '#7a2f4a', now * 0.7, 0.35); tent(380, 256, 0.9, 0, '#33303a', '#28252f'); S.dust(262, now, 0.12, '170,176,190'); }); },
    /** 揉面 */
    dough({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2.6) * 6; wash(['#231a2a', '#4a3236', '#6d4a40']); lens(v, 1, () => { glow(360, 120, 260, 0.5, '255,150,70'); box(-1600, 206, 3600, 900, '#5a3f36'); limb([[-1600, 206], [2000, 206]], '#8a6248', 4); oval(204, 206, 92, 13, '#8a5a34'); oval(204, 203, 84, 10, '#a56f42'); oval(204 + t * 0.3, 190, 44 + t * 0.6, 17 - t * 0.35, '#efdcb4'); oval(198, 184, 26, 7, '#f8ebcc'); const h = (x, f, r) => put(x, 172, 1, () => { limb([[-190, -70], [-62, -20]], '#5a6488', 40); limb([[-68, -23], [-54, -17]], '#c98a4a', 36); limb([[-48, -14], [-8, 0]], '#a26a44', 24); for (let i = 0; i < 4; i++) limb([[-8, -6 + i * 5], [12, -3 + i * 5], [24 - Math.abs(i - 1.5) * 4, 5 + i * 4]], '#a26a44', 7.4); }, r, f); h(166 + t, 1, 0.06); h(248 - t, -1, 0.06); for (const [x, y] of [[72, 198], [330, 196], [352, 199]]) bread(x, y, 1.5); for (let n = 0; n < 14; n++) oval(100 + RN[n] * 220, 214 + RN[n + 9] * 22, 1.8, 1, 'rgba(250,240,214,.7)'); }); },
    /** 非利士人的营，大卫那一堆火 */
    fires({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 40, 10], hills: ['#2f3158', '#28294c'], y: 192 }); lens(v, 0.7, () => { flat(204, '#33304f'); for (let n = 0; n < 13; n++) { const x = -120 + n * 52, y = 212 + (n % 3) * 7; tent(x + 20, y - 2, 0.34, 0, '#5a3f4a', '#45303c'); blaze(x, y, 6, 10, now + n); } }); lens(v, 1, () => { flat(236, '#3a3048'); pebbles(250, 'rgba(10,8,30,.3)'); glow(232, 244, 110, 0.4, '255,140,70'); for (const [u, r] of [[-10, 0.3], [2, -0.2], [12, -0.5]]) put(232 + u, 253, 1, () => limb([[-13, 0], [13, 0]], '#4a2f26', 5), r); blaze(232, 251, 24, 28, now); rock(172, 254, 1, '#5d4f5e', '#4a3f50'); person('phil', 176, 254, { sit: 1, seat: 18, lean: 0.2, nod: 0.16, h1: [24, -40], breath: breath(now) }); person('phil', 306, 254, { sit: 1, seat: 18, face: -1, lean: 0.24, nod: 0.2, h1: [24, -36], breath: breath(now, 2) }); rock(310, 256, 0.9, '#5d4f5e', '#4a3f50'); person('phil', 360, 256, { sit: 1, seat: 14, face: -1, lean: 0.3, nod: 0.24, breath: breath(now, 3) }); }); },
  };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
