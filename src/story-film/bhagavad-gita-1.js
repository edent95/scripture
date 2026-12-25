// 《薄伽梵歌》第 1 章，「讲成故事」的写法：阿周那意气风发，叫黑天把车开到两军中间，要看看敌人；看见的全是亲人，弓从手里滑下来。
// 人、战车、宫殿和别的章共用（people.js、gita-stage.js）。这一章的战车会跑，所以站着的那半章用本章自己的 ride，扔下弓坐倒以后回到共用的 field。
import { L, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { COURT, FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  court: COURT, field: FIELD,
  // 战车在 x0→x1 之间跑（0 = 两军正中）；up 举弓、weak 手没力气、shake 发抖、slip 弓往下滑、drop 弓掉到车板上、conch 吹海螺、back 回头、point 往前指
  ride: { cx: 205, cy: 150, z: 1.35, up: 0, weak: 0, shake: 0, slip: 0, drop: 0, conch: 0, back: 0, point: 0, sit: 0, lean: 0.02, nod: 0, kstand: 0, turn: 0, tell: 0, dusk: 0, spin: 0 },
  camp: { cx: 300, cy: 150, z: 1.3, walk: 0, back: 0, point: 0, blow: 0, call: 0, fear: 0 },
  drums: { cx: 200, cy: 150, z: 1 },
  brothers: { cx: 215, cy: 150, z: 1.2, blow: 0 },
  faces: { cx: 90, cy: 150, z: 1.6, warm: 0 },
  dice: { cx: 200, cy: 160, z: 1, lose: 0 },
  lap: { climb: 0 }, lesson: { draw: 0 },
  hall: { cx: 330, cy: 130, z: 2, guests: 1 },
  home: { cx: 170, cy: 160, z: 1.35, folk: 1, dark: 0, anc: 0 },
};
const D = Math.PI / 2;
export const BEATS = chain(START, [
  ['宫殿里点着灯', 'court', 6, { cx: 196, cy: 146, z: 0.9 }],
  ['他叫持国，双目失明', 'court', 6, { cx: 100, cy: 142, z: 1.9 }],
  ['他身边站着全胜', 'court', 6, { cx: 268, cy: 156, z: 1.6, see: 0.35 }],
  ['老国王问，', 'court', 6, { cx: 178, cy: 150, z: 1.25, bend: 1, see: 0.35 }],
  ['全胜往远处看', 'ride', 8, { x0: -330, x1: -330, cx: 478, cy: 142, z: 0.56 }],
  ['大儿子叫难敌', 'camp', 6, { walk: 1, back: 1, cx: 296, cy: 138, z: 2 }],
  ['十三年前，他请堂兄弟们来掷骰子', 'dice', 9, { cx: 200, cy: 176, z: 1.12, lose: 1 }],
  ['期满了，难敌一寸地也不肯给', 'dice', 6, { cx: 300, cy: 184, z: 1.9 }],
  ['就快步去找德罗纳', 'camp', 7, { walk: 1, enter: 1, cx: 268, cy: 154, z: 1.35 }],
  ['排阵的正是您那位聪明的弟子', 'camp', 6, { enter: 0, point: 1, cx: 170, cy: 146, z: 1.0 }],
  ['他一个一个数对面的英雄', 'brothers', 7, { cx: 205, cy: 146, z: 1.45 }],
  ['个个都是大车士', 'brothers', 7, { cx: 330, cy: 150, z: 0.95 }],
  ['然后他转过身，数自己的人', 'camp', 7, { back: 1, point: 1, cx: 440, cy: 148, z: 1.05 }],
  ['数到最后，他反而心虚了', 'camp', 6, { back: 0, point: 0, fear: 1, cx: 290, cy: 132, z: 2.2 }],
  ['德罗纳看着对面', 'camp', 6, { cx: 222, cy: 138, z: 2.1 }],
  ['难敌转身对所有人喊', 'camp', 6, { back: 1, call: 1, fear: 0, cx: 400, cy: 140, z: 0.8 }],
  ['毗湿摩是替难敌带兵的老将', 'camp', 6, { call: 0, cx: 500, cy: 134, z: 2 }],
  ['为了让难敌高兴', 'camp', 6, { blow: 1, cx: 470, cy: 142, z: 1.45 }],
  ['一齐响起，声音震天动地', 'drums', 7, { cx: 215, cy: 146, z: 1.25 }],
  ['声音滚过那块空地', 'ride', 7, { x0: -330, x1: -330, cx: 260, cy: 150, z: 0.95 }],
  ['拿弓的是阿周那', 'ride', 6, { cx: 220, cy: 146, z: 1.75 }],
  ['两个人对看了一眼', 'ride', 7, { cx: 232, cy: 134, z: 2.05, conch: 1, kstand: 1 }],
  ['怖军跟着吹', 'brothers', 7, { blow: 1, cx: 250, cy: 144, z: 1.2 }],
  ['那喧天巨响撕裂了', 'camp', 7, { blow: 0, fear: 1, back: 0, cx: 318, cy: 150, z: 1.5, hit: 1 }],
  ['宫殿里很安静', 'court', 7, { cx: 112, cy: 150, z: 2.1, bend: 0.4, see: 0 }],
  ['阿周那举起了弓', 'ride', 6, { x0: -330, x1: -330, up: 1, conch: 0, cx: 190, cy: 134, z: 1.8 }],
  ['请把我的战车停在两军之间', 'ride', 6, { up: 0.2, point: 1, turn: 1, cx: 222, cy: 146, z: 1.7 }],
  ['在他嘴里，对面那些人', 'ride', 6, { point: 1, turn: 0, cx: 345, cy: 142, z: 0.86 }],
  ['黑天抖了抖缰绳', 'ride', 6, { x0: -330, x1: -215, point: 0, up: 0.2, cx: 290, cy: 168, z: 1.45, tell: 1 }],
  ['轮子碾过那块', 'ride', 8, { x0: -215, x1: -30, cx: 215, cy: 150, z: 1.05, tell: 0 }],
  ['车停了', 'ride', 6, { x0: -30, x1: 0, cx: 262, cy: 146, z: 0.78 }],
  ['黑天只说了一句', 'ride', 7, { x0: 0, x1: 0, turn: 1, tell: 1, cx: 226, cy: 148, z: 1.7 }],
  ['第一眼看见的，是一把白胡子', 'faces', 6, { cx: 96, cy: 136, z: 2.5 }],
  ['叔祖毗湿摩。小时候', 'lap', 7, { climb: 1 }],
  ['旁边是德罗纳', 'lesson', 7, { draw: 1 }],
  ['再看过去，舅舅', 'faces', 8, { cx: 420, cy: 142, z: 1.55, warm: 0.5 }],
  ['他一张脸一张脸地看', 'faces', 7, { cx: 290, cy: 146, z: 0.82, warm: 1 }],
  ['看见自己的亲人在这里列阵求战', 'ride', 7, { x0: 0, x1: 0, turn: 0, tell: 0, up: 0, weak: 0.5, shake: 1, nod: 0.25, lean: 0.12, cx: 178, cy: 146, z: 2.1 }],
  ['弓在他手里往下滑', 'ride', 6, { slip: 1, weak: 1, cx: 196, cy: 172, z: 3 }],
  ['皮肤像火烧一样', 'ride', 6, { spin: 1, nod: 0.45, lean: 0.2, cx: 182, cy: 134, z: 2.2 }],
  ['种种不祥的征兆', 'ride', 7, { spin: 0, dusk: 1, cx: 214, cy: 110, z: 0.95 }],
  ['下面摆着长长一排座位', 'hall', 7, { cx: 200, cy: 146, z: 1.0 }],
  ['座位全是空的', 'hall', 7, { guests: 0, cx: 170, cy: 146, z: 0.9 }],
  ['我不想要胜利', 'ride', 6, { x0: 0, x1: 0, low: 1, turn: 1, dusk: 0.35, shake: 0.5, weak: 1, slip: 1, nod: 0.15, lean: 0.08, spin: 0, cx: 214, cy: 146, z: 1.6 }],
  ['准备舍弃性命和财富', 'faces', 7, { cx: 250, cy: 148, z: 1.2, warm: 1 }],
  ['即使他们要杀我', 'ride', 6, { low: 1, shake: 0.4, nod: 0, lean: 0.05, cx: 186, cy: 138, z: 2.3, turn: 1, dusk: 0.35, weak: 1, slip: 1 }],
  ['行凶作恶的人', 'hall', 6, { guests: 0, empty: 1, cx: 322, cy: 134, z: 2.3 }],
  ['天黑了，老人带着孩子到水边', 'home', 8, { cx: 200, cy: 170, z: 1.6 }],
  ['仗打完了，教的人没了', 'home', 7, { folk: 0, cx: 190, cy: 160, z: 1.3 }],
  ['无法无天就会笼罩', 'home', 6, { dark: 1, cx: 90, cy: 150, z: 1.2 }],
  ['他一件接一件往下想', 'ride', 6, { x0: 0, x1: 0, low: 1, turn: 1, dusk: 0.7, weak: 1, slip: 1, shake: 0.6, nod: 0.5, lean: 0.25, cx: 206, cy: 152, z: 1.9 }],
  ['连死去的人也躲不过', 'home', 8, { folk: 0, dark: 1, anc: 1, gone: 1, cx: 235, cy: 112, z: 1.05 }],
  ['水边那只碗', 'home', 6, { cx: 236, cy: 214, z: 3 }],
  ['怎么会不懂得避开', 'ride', 6, { low: 1, turn: 1, dusk: 0.6, weak: 1, slip: 1, point: 0, nod: -0.05, lean: 0.1, cx: 226, cy: 150, z: 1.55 }],
  ['阿周那停住了', 'ride', 6, { dusk: 0.4, nod: 0.6, lean: 0.2, shake: 0.3, cx: 188, cy: 166, z: 2.7 }],
  ['我们竟决心要犯下大罪', 'ride', 6, { dusk: 0.5, nod: 0.3, cx: 246, cy: 142, z: 0.9 }],
  ['不还手、不带武器的我', 'ride', 6, { dusk: 0.3, nod: -0.08, lean: -0.04, shake: 0, cx: 186, cy: 142, z: 2 }],
  ['说完，他松开了手', 'ride', 6, { drop: 1, nod: 0.4, lean: 0.12, cx: 206, cy: 186, z: 2.4 }],
  ['坐倒在战车上', 'ride', 6, { drop: 1, sit: 1, nod: 0.5, lean: 0.35, dusk: 0.2, cx: 184, cy: 164, z: 1.8 }],
  ['海螺不响了', 'field', 7, { cx: 200, cy: 140, z: 0.66, turn: 0, lean: 0.35, nod: 0.5, wind: 0.35 }],
  ['他是来看敌人的', 'field', 6, { cx: 178, cy: 164, z: 2.4 }],
  ['黑天放下缰绳', 'field', 7, { cx: 216, cy: 158, z: 1.6, turn: 1 }],
]);

/** 本章的配角；同一个人在别章再出现时照这里的样子 */
const CAST = {
  nakula: { skin: '#b67a50', hair: '#1d1722', top: '#2f7f74', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#8ecbab', crown: 1, armour: 1 },
  sahadeva: { skin: '#b67a50', hair: '#1d1722', top: '#6a5aa0', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b9a7e0', crown: 1, armour: 1 },
  karna: { skin: '#a2653d', hair: '#1d1722', top: '#d9a23a', edge: '#ffe6a0', cloth: '#a8402f', shade: '#83301f', sash: '#f0b451', crown: 1, armour: 1 },
  kripa: { skin: '#a8714a', hair: '#8f8a86', top: '#7a6a5c', edge: '#e8d3a0', cloth: '#e8dcc2', shade: '#c9ba98', sash: '#8a4a34', beard: '#8f8a86', bun: 1, armour: 1 },
  uncle: { skin: '#a56b45', hair: '#4a4048', top: '#8a5a2c', edge: '#f4cf7d', cloth: '#d8b98a', shade: '#b8976a', sash: '#a8402f', turban: '#e0a040', beard: '#4a4048' },
  cousin: { skin: '#9a623f', hair: '#1a151c', top: '#a5503f', edge: '#f4cf7d', cloth: '#d08a5a', shade: '#ab6b42', sash: '#5a2a3a', crown: 1, armour: 1 },
  friend: { skin: '#94603d', hair: '#241b20', top: '#4f7a5e', edge: '#e8d3a0', cloth: '#e7d6ae', shade: '#c4b083', sash: '#c25b3a', turban: '#7fa27a' },
  youth: { skin: '#b67a50', hair: '#1d1722', top: '#5b86c4', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#e0a040', armour: 1 },
  grandpa: { skin: '#a56b45', hair: '#d9d4cb', top: null, edge: '#e6edf6', cloth: '#f5f1e8', shade: '#d3cdbf', sash: '#8fa3bd', beard: '#d9d4cb', crown: 1 },
  boy: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#f4cf7d', cloth: '#f0c060', shade: '#cf9f45', sash: '#b8433a' },
  drummer: { skin: '#a0653f', hair: '#1d1722', top: null, edge: '#e8d3a0', cloth: '#b8433a', shade: '#8f322d', sash: '#f0b451', turban: '#e0a040' },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, CAST), { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, bow, oil, tree, hut, soldier, banner, tusker, cam, stars, ridge, flat, armies } = S;
  /** 海螺：尖的一头（吹口）在 (x, y)，往前上方张开 */
  const conch = (x, y, k, f = 1, rot = -0.45) => put(x, y, k, () => {
    g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(7, -11, 19, -11); g.quadraticCurveTo(31, -9, 32, 1); g.quadraticCurveTo(27, 11, 15, 8); g.quadraticCurveTo(6, 6, -1, 0); g.closePath(); g.fillStyle = '#fbf3e4'; g.fill(); g.strokeStyle = '#a98a6a'; g.lineWidth = 1.2; g.stroke();
    oval(27, 1, 3.4, 7, '#e2a08e', -0.15); for (const u of [6, 11, 16]) limb([[u, -5 - u * 0.24], [u + 2.5, 3 + u * 0.12]], '#cbb294', 1.3); limb([[1, -1.5], [2.5, 2]], '#f0b451', 3);
  }, rot * f, f);
  /** 声音：从 (x, y) 往一个方向冲出去的一阵尘和风，长短不齐 */
  const blast = (x, y, t0, now, a = 1, far = 130, wide = 0.55) => { if (a <= 0.01) return; for (let n = 0; n < 26; n++) { const u = (now * (0.5 + RN[n + 11] * 0.5) + RN[n + 40]) % 1, t = t0 + (RN[n + 70] - 0.5) * 2 * wide, r = 8 + u * far, l = 7 + RN[n + 90] * 15; limb([[x + Math.cos(t) * r, y + Math.sin(t) * r], [x + Math.cos(t) * (r + l), y + Math.sin(t) * (r + l)]], `rgba(255,232,180,${a * 0.75 * Math.sin(Math.PI * u)})`, 1 + RN[n + 5] * 1.6); } };
  /** 一个站着吹海螺的人；吹口跟着嘴 */
  const blower = (who, x, y, f, k, a, now, o = {}) => { person(who, x, y, { k, face: f, lean: -0.1 * a, nod: -0.14 * a, h1: [lerp(8, 16, a), lerp(-42, -83, a)], h2: [lerp(-4, 23, a), lerp(-40, -88, a)], breath: Math.sin(now * 1.4 + x) * 0.5, ...o }); if (a > 0.35) fade((a - 0.35) * 2.5, () => conch(x + 5 * k * f, y - 90 * k, 0.78 * k, f)); blast(x + 34 * k * f, y - 110 * k, f > 0 ? -0.35 : Math.PI + 0.35, now, ramp(a, 0.8, 1)); };
  const spear = (x, y, h, c = '#c9975a') => { limb([[x, y], [x, y - h]], c, 2.6); poly([[x - 4, y - h], [x, y - h - 15], [x + 4, y - h]], '#e6e2dc'); };
  const crows = (x, y, now, a, m = 9) => { for (let n = 0; n < m; n++) { const t = now * (0.35 + RN[n] * 0.2) + n * 2.1, r = 46 + RN[n + 20] * 70, px = x + Math.cos(t) * r * 1.5, py = y + Math.sin(t) * r * 0.42, w = 5 + Math.sin(now * 7 + n * 2) * 3.4; limb([[px - 9, py - w], [px - 3, py - 1], [px, py], [px + 3, py - 1], [px + 9, py - w]], `rgba(30,16,34,${a})`, 2.6); } };
  const dusky = (a) => { if (a <= 0.01) return; const q = g.createRadialGradient(200, 140, 60, 200, 140, 330); q.addColorStop(0, `rgba(24,12,44,${0.25 * a})`); q.addColorStop(1, `rgba(16,8,32,${0.86 * a})`); g.fillStyle = q; g.fillRect(L - 900, -700, R - L + 1800, 1700); };
  /** 早晨的天和远山，和 field 一样 */
  const morning = (v, now) => {
    wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']);
    lens(v, 0.12, () => { glow(300, 138, 190, 0.75, '255,220,150'); oval(300, 138, 25, 25, '#ffe9b4'); for (const [x, y, w] of [[60, 70, 60], [170, 96, 44], [430, 62, 70], [-60, 104, 50]]) { oval(x + Math.sin(now * 0.05 + x) * 12, y, w, 5, 'rgba(255,190,150,.35)'); oval(x + 20 + Math.sin(now * 0.05 + x) * 12, y + 6, w * 0.6, 3.6, 'rgba(255,214,170,.35)'); } });
    lens(v, 0.3, () => { ridge(182, 26, '#8d4c68', 0.011, 1); ridge(188, 14, '#6d3b5c', 0.017, 4); });
  };
  const pebbles = (x0 = -900, w = 2200) => { for (let n = 0; n < 90; n++) { const x = x0 + RN[n] * w; limb([[x, 247 + RN[n + 90] * 60], [x + 9 + RN[n + 20] * 16, 247 + RN[n + 90] * 60]], n % 2 ? '#875049' : '#643937', 2); } };
  /** 一排排的兵，side 1 红 -1 蓝，站在 x0 到 x1 之间 */
  const ranks = (x0, x1, y, side, k = 1.5, rows = 2) => { const [a, b, d] = side > 0 ? ['#7d3340', '#652836', '#b98768'] : ['#35507f', '#2a406a', '#c69a74'], w = 15 * k, m = Math.floor((x1 - x0) / w); for (let r = 0; r < rows; r++) for (let n = 0; n < m; n++) soldier(x0 + n * w + RN[(n + r * 31) % 200] * 6 + r * 7, y + r * 9, k, r % 2 ? a : b, d); };

  /** 会跑的马：t 步子的相位，a 跑得多开（0 站着） */
  const runner = (x, y, k, t, a, c, d) => put(x, y - Math.abs(Math.sin(t)) * 4 * a, k, () => {
    for (const [u, q, o] of [[-25, d, 0.5], [19, d, 3.4], [-19, c, 0], [25, c, 2.8]]) { const w = Math.sin(t + o) * a, up = Math.max(0, Math.cos(t + o)) * a, kx = u + w * 10 + 1.5, ky = -17 - up * 4, hx = u + w * 19 - up * 5, hy = -2 - up * 9; limb([[u, -34], [kx, ky], [hx, hy]], q, 6.4); limb([[hx, hy + 1], [hx + 3, hy + 1]], '#4a3a3a', 5); }
    const n = Math.sin(t) * 3 * a; limb([[-31, -44], [-41 - 5 * a, -36 - 6 * a], [-42 - 15 * a, -16 - 16 * a + n]], d, 6); oval(0, -42, 34, 14.5, c); poly([[14, -52], [32, -78 + n], [44, -74 + n], [34, -36]], c); limb([[37, -76 + n], [54, -63 + n]], c, 12); poly([[33, -82 + n], [36, -92 + n], [41, -81 + n]], c);
    poly([[12, -53], [29 - 6 * a, -81 + n], [34, -83 + n], [25, -58]], '#c9b79f'); limb([[46, -73 + n], [42, -61 + n]], '#b8433a', 2); limb([[8, -56], [13, -40], [8, -29]], '#b8433a', 3.4);
  });
  /** 战车，样子和 gita-stage 的一样，只是轮子会转、马会跑 */
  const wagon = (now, X, go, over) => {
    const t = X * 0.085, wind = 1;
    runner(397, 243, 0.98, t + 0.5, go, '#ddd5c8', '#bfb4a4'); runner(377, 245, 1.01, t + 1.4, go, '#e3dbce', '#c5baa9'); runner(357, 247.5, 1.04, t + 0.9, go, '#ebe4d7', '#cec3b1'); runner(338, 250, 1.08, t, go, '#f4efe6', '#d8cfc0'); limb([[286, 222], [330, 214]], '#8a4b2a', 5);
    limb([[128, 214], [128, 34]], '#d8a045', 4); { const w = lerp(62, -66, go * 0.9 > 0.45 ? ramp(go, 0.45, 0.9) : 0), y = 38, q = Math.sin(now * (5 + go * 4)) * 5 * wind; g.beginPath(); g.moveTo(130, y); g.bezierCurveTo(130 + w * 0.35, y - 6 + q, 130 + w * 0.7, y + 10 - q, 130 + w, y + 4 + q); g.lineTo(130 + w * 0.8, y + 18 + q * 0.6); g.bezierCurveTo(130 + w * 0.6, y + 30 - q, 130 + w * 0.3, y + 24 + q, 130, y + 30); g.closePath(); g.fillStyle = '#2f62ad'; g.fill(); limb([[130, y + 26], [130 + w * 0.5, y + 23 - q * 0.4]], '#f4cf7d', 2); }
    poly([[112, 214], [112, 176], [124, 170], [136, 180], [140, 214]], '#8f3b38'); limb([[112, 176], [124, 170], [136, 180]], '#f4cf7d', 3); poly([[276, 214], [280, 184], [292, 178], [298, 214]], '#8f3b38'); limb([[280, 184], [292, 178]], '#f4cf7d', 3);
    over();
    poly([[106, 213], [302, 213], [292, 229], [116, 229]], '#a5463c'); limb([[106, 213], [302, 213]], '#f4cf7d', 3.4); for (let n = 0; n < 9; n++) oval(126 + n * 19.6, 221, 3.2, 3.2, '#f0b451');
    for (const x of [154, 250]) { oval(x, 225, 25, 25, '#5a2f28'); oval(x, 225, 20, 20, '#c9843f'); oval(x, 225, 16.4, 16.4, '#6a382e'); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.2 + X / 25; limb([[x, 225], [x + Math.cos(a) * 18, 225 + Math.sin(a) * 18]], '#d8a045', 2.6); } oval(x, 225, 5, 5, '#f4cf7d'); }
  };

  return {
    court: S.court,
    field: (o) => S.field(o, { under: () => arrows(1) }),
    /** 十三年前那张掷骰子的席子（和第 10 章同一张）：lose 金子和王冠滑到难敌那边，迦尔纳在后面笑 */
    dice({ now, p }) {
      const v = cam(p, now), k = p.lose; wash(['#140a1c', '#321a34', '#5a2c38']); lens(v, 0.45, () => { for (let n = -5; n < 9; n++) { const x = n * 92 - 20; box(x, -200, 26, 420, '#2b1830'); box(x - 6, -60, 38, 9, '#43283f'); } });
      lens(v, 1, () => {
        flat(222, '#3a2230'); glow(200, 190, 210, 0.45, '255,180,100');
        // 后面站着的四个兄弟，和对面的人
        fade(0.8, () => { person('bhima', 22, 226, { k: 0.94, nod: 0.1 + k * 0.2 }); person('arjuna', 58, 224, { k: 0.88, nod: 0.05 + k * 0.4 }); person('nakula', 90, 224, { k: 0.82, nod: k * 0.4 }); person('cousin', 332, 224, { k: 0.88, face: -1 }); person('karna', 370, 224, { k: 0.94, face: -1, lean: -0.16 * k, nod: -0.24 * k + Math.sin(now * 7) * 0.05 * k, h1: [lerp(10, 24, k), lerp(-44, -66, k) + Math.sin(now * 7) * 3 * k] }); });
        poly([[70, 232], [330, 232], [372, 290], [28, 290]], '#8f3b38'); poly([[84, 236], [316, 236], [350, 283], [50, 283]], '#b8543f'); for (let n = 1; n < 6; n++) limb([[84 + n * 39, 236], [50 + n * 50, 283]], '#d98a5a', 1.4); limb([[72, 252], [328, 252]], '#d98a5a', 1.4); limb([[60, 268], [340, 268]], '#d98a5a', 1.4);
        person('yudhishthira', 84, 248, { sit: 1, seat: 12, legs: 'cross', nod: 0.08 + k * 0.5, lean: 0.1 + k * 0.16, h1: [lerp(32, 18, k), lerp(-36, -20, k)] }); person('duryodhana', 318, 248, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.2 - k * 0.24, nod: -k * 0.12, h1: [lerp(24, 42, k), -26] });
        // 一堆金子和王冠
        const gx = lerp(134, 262, ramp(k, 0.45, 1)); glow(gx, 246, 46, 0.6, '255,214,120'); for (let n = 0; n < 15; n++) oval(gx - 18 + (n % 6) * 7 + Math.floor(n / 6) * 3.4, 256 - Math.floor(n / 6) * 5, 5, 3.2, n % 2 ? '#f0b451' : '#ffd777'); put(gx, 243, 1.35, () => { poly([[-13, 0], [-15, -13], [-7, -6], [0, -17], [7, -6], [15, -13], [13, 0]], '#f4cf7d'); limb([[-13, 0], [13, 0]], '#c98a3c', 3); oval(0, -5, 2.2, 2.2, '#c2413c'); });
        // 骰子
        const r = ramp(k, 0, 0.5); for (let n = 0; n < 3; n++) { const x = lerp(286, 176 + n * 25, r), y = 266 - Math.abs(Math.sin(r * Math.PI * 2.5)) * 34 * (1 - r) + n * 3; put(x, y, 1, () => { box(-7, -7, 14, 14, '#f8f0dc', 3); box(-7, 3, 14, 4, '#d8cbb0', 2); for (const [a, b] of [[[0, 0]], [[-3, -3], [3, 3]], [[-3, -3], [0, 0], [3, 3]]][n]) oval(a, b - 0.6, 1.5, 1.5, '#7a2430'); }, (1 - r) * (7 + n * 2)); }
        for (const x of [2, 398]) { limb([[x, 236], [x, 172]], '#c98a3c', 3.4); oil(x - 1, 172, 1.2, now); }
      });
    },
    /** 站在车上的阿周那。车能从自己这边开到两军中间 */
    ride({ s, now, p: q0, B }) {
      const p = B.p.low ? { ...q0, weak: 1, slip: 1, turn: B.p.turn } : q0;
      const u = cl(s / B.dur), [a0, a1] = [B.p.x0 ?? 0, B.p.x1 ?? 0], X = lerp(a0, a1, 1 - (1 - u) ** 1.7), go = a0 === a1 ? 0 : ramp(s, 0, 0.5) * (1 - ramp(s, B.dur - 1.3, B.dur));
      const v0 = cam(p, now), v = { ...v0, cx: v0.cx + X, cy: v0.cy + go * Math.sin(X * 0.17) * 1.2 };
      g.save(); if (p.spin > 0.02) { g.translate(200, 138); g.rotate(Math.sin(now * 1.1) * 0.09 * p.spin); g.scale(1 + 0.09 * p.spin, 1 + 0.09 * p.spin); g.translate(-200, -138); }
      morning(v, now);
      lens(v, 0.62, () => { flat(186, '#a8684f'); flat(200, '#935847'); armies(now, 1, 0); for (let n = 0; n < 7; n++) oval(-160 + ((n * 131 + now * 14) % 760), 226 + (n % 3) * 7, 70, 8, 'rgba(235,180,130,.13)'); });
      if (p.dusk > 0.02) lens(v, 0.4, () => crows(230, 34, now, p.dusk * 0.9 * cl((1.75 - p.z) / 0.5)));
      lens(v, 1, () => {
        flat(240, '#74433f'); pebbles();
        g.save(); g.translate(X, 0); oval(210, 249, 150, 7, 'rgba(40,18,30,.4)');
        if (go > 0.02) for (let n = 0; n < 16; n++) { const q = (now * 0.9 + RN[n]) % 1; oval(150 - q * 150 + RN[n + 20] * 90, 246 - q * 26 * RN[n + 40], 6 + q * 17, 4 + q * 11, `rgba(226,176,136,${0.34 * go * (1 - q)})`); }
        g.translate(0, -Math.abs(Math.sin(X * 0.11)) * 1.6 * go);
        wagon(now, X, go, () => {
          const turn = B.p.turn === 0 ? 0 : p.turn, kf = turn > 0.5 ? -1 : 1, whip = go * Math.sin(now * 9) * 3, ks = p.kstand, kc = p.conch;
          box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2);
          if (kc < 0.5) limb([[turn > 0.5 ? 258 : 284, turn > 0.5 ? 196 : 186 + whip], [306, 190 + whip], [368, 176 + Math.sin(now) * 1.4 - whip]], '#c2413c', 1.6);
          const lead = !turn && p.tell ? p.tell * 8 : 0;
          person('krishna', 264, 214, { k: 0.84, face: kf, sit: 1 - ks, seat: 21, lean: 0.06 + 0.1 * p.tell + go * 0.12 - kc * 0.1, nod: 0.06 - kc * 0.16, breath: Math.sin(now * 1.5) * 0.5, h1: kc > 0.02 ? [lerp(22, 17, kc), lerp(-36, -83, kc)] : kf < 0 ? [lerp(17, 36, p.tell), lerp(-33, -52 - Math.sin(now * 1.7) * 2, p.tell)] : [22 + lead, -36 + whip - lead], h2: kc > 0.02 ? [lerp(14, 24, kc), lerp(-30, -88, kc)] : [14 + lead, -30 + whip - lead] });
          if (kc > 0.5) { conch(264 + 5 * 0.84, 214 - 90 * 0.84, 0.68); blast(294, 214 - 110 * 0.84, -0.3, now, ramp(kc, 0.8, 1), 110); }
          // 阿周那
          const tr = Math.sin(now * 24) * 0.9 * p.shake, tr2 = Math.sin(now * 19 + 1) * 1.1 * p.shake, st = 1 - p.sit, ax = 166 + st * 8 + tr * 0.5, k = 0.92, sx = Math.sin(p.lean) * 35;
          const mix = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)], d1 = ramp(p.drop, 0, 0.25);
          let one = mix([30, -62], [36, -86], p.up); one = mix(one, [21, -45], p.weak); one = mix(one, [lerp(17, 12, st), lerp(-25, -42, st)], ramp(p.drop, 0.3, 1)); one = [one[0] + tr, one[1] + tr2];
          one = mix(one, [-24, -54], p.point); let two = mix([lerp(12, -5, st), lerp(-21, -40, st)], [40, -82], p.point); two = mix(two, [18, -84], p.conch); two = [two[0] + tr2, two[1] - tr];
          const lowered = () => { // 弓：拿着 → 往下滑 → 掉在车板上
            const f = ramp(p.drop, 0.1, 0.75), hx = ax + one[0] * k + 2, hy = 214 + one[1] * k + p.slip * 7, fall = f * f;
            bow(lerp(hx, 217, f), lerp(hy, 210, fall), lerp(92, 76, f), lerp(D + 0.32 * p.slip + tr * 0.03, 0, f));
          };
          if (d1 > 0.5) { lowered(); arrows(ramp(p.drop, 0.4, 0.95)); }
          person('arjuna', ax, 214, { k, sit: p.sit, seat: 13, lean: p.lean - kc * 0.08 + go * 0.05, nod: p.nod - kc * 0.14, breath: Math.sin(now * (1.4 + p.shake * 2)) * (0.6 + p.shake * 0.8), h1: one, h2: two });
          if (kc > 0.5) { conch(ax + 6 * k, 214 - 91 * k, 0.72); blast(ax + 32 * k, 214 - 112 * k, -0.35, now, ramp(kc, 0.8, 1), 70); }
          if (d1 <= 0.5) lowered();
          if (p.spin > 0.02) glow(ax + sx + 4, 146, 74, 0.5 * p.spin * (0.8 + 0.2 * Math.sin(now * 5)), '255,120,80');
        });
        g.restore();
        for (let n = 0; n < 12; n++) { const q = (RN[n] + now * (0.05 + RN[n + 9] * 0.05)) % 1; oval(X - 40 + q * 520, 120 + RN[n + 30] * 120 + Math.sin(now + n) * 6, 1.3, 1.3, `rgba(255,226,170,${0.6 * Math.sin(Math.PI * q)})`); }
      });
      dusky(p.dusk); g.restore();
    },
    /** 难敌的阵地：德罗纳站着看对面，难敌走过来；右边是毗湿摩和他的人 */
    camp({ s, now, p, B }) {
      const v = cam(p, now), hit = B.p.hit && B.at.startsWith('那喧天') ? ramp(s, 0.3, 1) : 0, jolt = hit * Math.sin(now * 21) * 1.3; morning(v, now);
      lens(v, 0.5, () => { flat(190, '#a8684f'); for (const x of [-120, 0]) tusker(x - 20, 200, 0.8, '#4a5674', 1); ranks(-520, 96, 200, -1, 1.05, 3); for (let n = 0; n < 6; n++) banner(-250 + n * 58, 198, 58, '#7fa6dc', now); });
      lens(v, 0.8, () => { flat(210, '#8f5145'); ranks(400, 1300, 218, 1, 1.7, 3); });
      lens(v, 1, () => {
        flat(228, '#83493f'); pebbles();
        for (const [x, k, c] of [[356, 1, '#8c2a34'], [690, 1.15, '#7a2a3a'], [860, 1, '#8c2a34']]) put(x, 230, k, () => { poly([[-62, 0], [-48, -58], [0, -104], [48, -58], [62, 0]], c); poly([[-12, 0], [0, -98], [14, 0]], '#4a1f2a'); poly([[-48, -58], [0, -104], [48, -58], [36, -48], [24, -58], [12, -48], [0, -58], [-12, -48], [-24, -58], [-36, -48]], '#e0a040'); limb([[0, -104], [0, -122]], '#d8b777', 2.4); });
        for (let n = 0; n < 7; n++) banner(424 + n * 74, 228, 104 + RN[n] * 22, '#e07a62', now, 1);
        for (const [w, x, k] of [['karna', 566, 1.04], ['kripa', 612, 0.98], ['cousin', 660, 1], ['king2', 712, 1.02]]) { person(w, x + jolt, 233, { k, face: -1, h1: [15, -50], breath: Math.sin(now * 1.3 + x) * 0.5, lean: -0.1 * hit }); spear(x - 15 * k, 234, 122 * k); }
        // 毗湿摩站在土台上
        poly([[458, 236], [474, 222], [544, 222], [560, 236]], '#6b3a36'); limb([[474, 222], [544, 222]], '#a8684f', 2.4); blower('bhishma', 508 + jolt, 222, -1, 1.1, p.blow, now);
        // 德罗纳看着对面
        person('drona', 214 + jolt, 232, { face: -1, k: 1.03, h1: [17, -52], nod: 0.02, breath: Math.sin(now * 1.2) * 0.5, lean: -0.08 * hit }); limb([[214 - 17.5, 233], [214 - 17.5, 150]], '#8a5a34', 3.4);
        const w = B.p.enter ? p.walk : 1, x = lerp(400, 282, w), back = p.back > 0.5, f = back ? 1 : -1, walking = w > 0.02 && w < 0.98;
        person('duryodhana', x + jolt + hit * 9, 233, { k: 1.06, face: f, step: walking ? now * 7 : null, lean: walking ? 0.1 : 0.05 * p.point - 0.2 * hit, nod: p.fear * 0.2 * (1 - hit), h1: walking ? null : [lerp(lerp(8, 37, p.point), 25, Math.max(p.call, hit)), lerp(lerp(-41, -72, p.point), -102 + hit * 30, Math.max(p.call, hit))], h2: hit ? [21, -80] : p.call > 0.1 ? [-20, -92] : null, breath: Math.sin(now * (1.5 + p.fear)) * (0.5 + p.fear * 0.6) });
        if (hit) { for (let n = 0; n < 30; n++) { const q = (now * (0.7 + RN[n] * 0.5) + RN[n + 40]) % 1, y = 60 + RN[n + 80] * 170, l = 16 + RN[n + 9] * 30; limb([[40 + q * 620, y], [40 + q * 620 + l, y - 2]], `rgba(255,232,180,${0.6 * Math.sin(Math.PI * q)})`, 1 + RN[n] * 1.7); } }
      });
      if (hit) lens(v, 0.6, () => { for (let n = 0; n < 8; n++) { const q = (now * 0.22 + n / 8) % 1, x = 120 + q * 420, y = 44 - q * 50 + RN[n] * 40, w = 5 + Math.sin(now * 12 + n) * 4; limb([[x - 8, y - w], [x, y], [x + 8, y - w]], 'rgba(48,24,44,.85)', 2.4); } });
    },
    /** 大鼓、小鼓、铜鼓、牛角号 */
    drums({ now, p }) {
      const v = cam(p, now), hitA = Math.abs(Math.sin(now * 4.4)), hitB = Math.abs(Math.cos(now * 4.4)); morning(v, now);
      lens(v, 0.55, () => { flat(196, '#935847'); ranks(-500, 960, 208, 1, 1.3, 2); for (let n = 0; n < 12; n++) banner(-330 + n * 84, 204, 88, '#e07a62', now, 1); });
      lens(v, 1, () => {
        flat(226, '#74433f'); pebbles();
        const drum = (x, r, h, q) => { poly([[x - r, 226 - h], [x + r, 226 - h], [x + r * 0.62, 230], [x - r * 0.62, 230]], '#8f3b38'); for (let n = -2; n <= 2; n++) limb([[x + n * r * 0.42, 226 - h + 4], [x + n * r * 0.3 + 3, 228]], '#f0b451', 1.8); oval(x, 226 - h, r, r * 0.24, '#f0b451'); oval(x, 226 - h, r - 4, r * 0.24 - 2.6, '#f3e2c0'); for (let n = 0; n < 9; n++) { const u = (now * 1.4 + RN[n + x % 50 | 0]) % 1; oval(x + (RN[n + 60] - 0.5) * r * 1.5, 226 - h - Math.sin(Math.PI * u) * 34 * q, 1.8, 1.8, `rgba(255,232,190,${0.85 * (1 - u)})`); } };
        const beat = (x, y, k, f, rx, top) => { const a = hitA, b = hitB; person('drummer', x, y, { k, face: f, lean: 0.16, h1: [28, -72 - a * 24], h2: [22, -70 - b * 24] }); limb([[x + 28 * k * f, y - (72 + a * 24) * k], [x + rx * f, top - 2 - a * 40]], '#e8d3a0', 3.4); limb([[x + 22 * k * f, y - (70 + b * 24) * k], [x + (rx - 9) * f, top - 2 - b * 40]], '#e8d3a0', 3.4); };
        beat(150, 226, 1.12, 1, 62, 172); drum(212, 46, 54, 1);
        beat(16, 228, 0.98, 1, 46, 196); drum(66, 27, 32, 0.7);
        // 牛角号
        for (const [x, w, k] of [[302, 'cousin', 1.08], [356, 'friend', 1], [-60, 'friend', 1]]) { person(w, x, 230, { k, face: 1, lean: -0.14, nod: -0.2, h1: [24, -98], h2: [17, -90] }); put(x + 9 * k, 230 - 97 * k, k, () => { g.beginPath(); g.moveTo(0, 1); g.bezierCurveTo(20, 2, 34, -8, 40, -32); g.lineTo(54, -26); g.bezierCurveTo(46, 2, 22, 12, 0, 5); g.closePath(); g.fillStyle = '#e8d3a0'; g.fill(); limb([[40, -32], [54, -26]], '#f0b451', 4); limb([[19, 1], [22, 9]], '#8a5a34', 3); }); blast(x + 58 * k, 230 - 132 * k, -1.0, now, 0.9, 80, 0.4); }
      });
    },
    /** 般度五兄弟这一边（阿周那在自己的车上）：大哥坚战、怖军、双胞胎、年轻的儿子辈 */
    brothers({ now, p }) {
      const v = cam(p, now), b = p.blow; morning(v, now);
      lens(v, 0.55, () => { flat(192, '#935847'); tusker(40, 206, 1.25, '#4a5674', 1); tusker(330, 206, 1.2, '#4a5674', 1); ranks(-560, 1040, 208, -1, 1.3, 2); for (let n = 0; n < 13; n++) banner(-360 + n * 82, 204, 92 + RN[n] * 14, '#7fa6dc', now, 1); });
      lens(v, 1, () => {
        flat(226, '#6d4449'); pebbles();
        const at = (i) => ramp(b, 0.1 + i * 0.14, 0.35 + i * 0.14);
        blower('yudhishthira', 104, 230, 1, 1.05, at(1), now);
        for (const [w, x, i] of [['nakula', 312, 2], ['sahadeva', 372, 3]]) blower(w, x, 230, 1, 1, at(i), now);
        blower('youth', 440, 230, 1, 0.94, at(4), now); blower('king2', 508, 230, 1, 1.04, at(5), now); blower('king', 34, 230, 1, 1, at(5), now);
        if (b < 0.4) for (const [x, k] of [[312, 1], [372, 1], [440, 0.94], [508, 1.04]]) fade(1 - b * 2.5, () => spear(x + 9 * k, 231, 124 * k));
        // 怖军最大，手里一根大锤
        const f = at(0); limb([[186, 232], [186, lerp(136, 176, f)]], '#8a5a34', 6); oval(186, lerp(122, 164, f), 17, 19, '#c98a3c'); for (let n = -1; n <= 1; n++) limb([[186 + n * 10, lerp(106, 148, f)], [186 + n * 13, lerp(138, 180, f)]], '#f0b451', 2);
        blower('bhima', 218, 232, 1, 1.32, f, now, f < 0.1 ? { h2: [-22, -68] } : {}); 
      });
    },
    /** 从他的眼睛看出去：一张脸一张脸，都是自己人 */
    faces({ now, p }) {
      const v = cam(p, now); morning(v, now);
      lens(v, 0.55, () => { flat(192, '#a8684f'); ranks(-560, 1100, 208, 1, 1.35, 2); for (let n = 0; n < 13; n++) banner(-360 + n * 86, 204, 96 + RN[n] * 14, '#e07a62', now, 1); });
      lens(v, 1, () => {
        flat(226, '#83493f'); pebbles(); const m = p.warm;
        [['bhishma', 104, 1.08], ['drona', 172, 1.02], ['uncle', 244, 1.03], ['cousin', 314, 1], ['duryodhana', 380, 1.04], ['friend', 452, 1], ['youth', 516, 0.9], ['kripa', 580, 1], ['cousin', -4, 1], ['karna', 40, 1.03]].forEach(([w, x, k], i) => { const far = x < 60; if (m > 0.02) glow(x, 160, 62, 0.42 * m, '255,226,170'); person(w, x, 230, { k, face: -1, h1: [15, -50], breath: Math.sin(now * 1.2 + i) * 0.6, nod: 0.03 * Math.sin(now * 0.6 + i * 2), a: far ? 0.96 : 1 }); if (w !== 'drona') spear(x - 15 * k, 231, 126 * k); else limb([[x - 15.5, 231], [x - 15.5, 150]], '#8a5a34', 3.4); });
      });
      if (p.warm > 0.02) { g.fillStyle = `rgba(255,214,150,${0.1 * p.warm})`; g.fillRect(-900, -700, 2400, 1700); }
    },
    /** 小时候：一身土的孩子往叔祖膝上爬 */
    lap({ s, now }) {
      const run = ramp(s, 0.1, 2.2), up = ramp(s, 2.1, 3.6), v = { cx: lerp(180, 214, up), cy: 156, z: lerp(1.2, 1.75, ramp(s, 0.6, 4.4)) }; wash(['#f0b765', '#f7d796', '#fbe9bf']);
      lens(v, 0.4, () => { ridge(200, 22, '#e3a95f', 0.012, 3); }); lens(v, 0.8, () => { for (const x of [-90, 330, 440]) { box(x, -60, 26, 290, '#d8935a'); box(x - 7, 216, 40, 14, '#c67f4a'); box(x - 6, 30, 38, 9, '#e8ab6c'); } });
      lens(v, 1, () => {
        flat(228, '#c98a52'); limb([[-900, 229], [1300, 229]], '#e8b277', 2); tree(20, 230, 1.5, '#8fa152', '#768a45');
        box(212, 204, 84, 26, '#a5623a', 3); box(206, 199, 96, 8, '#d8935a', 3);
        const kx = lerp(70, 206, run), top = lerp(230, 187, up);
        person('grandpa', 256, 230, { face: -1, k: 1.12, sit: 1, seat: 27, lean: 0.12 + up * 0.06, nod: 0.24, h1: [lerp(31, 28, up), lerp(-44, -52, up)], h2: [lerp(24, 20, up), lerp(-40, -58, up)], breath: Math.sin(now * 1.2) * 0.5 });
        person('boy', lerp(kx, 219, up), top, { k: 0.62, face: 1, sit: up, seat: 6, step: run > 0.02 && run < 0.98 ? now * 9 : null, lean: 0.12, nod: -0.25, h1: [lerp(24, 26, up), lerp(-66, -52, up)], h2: [20, -44] });
        for (let n = 0; n < 12; n++) { const q = (now * 0.8 + RN[n]) % 1; oval(lerp(kx, 219, up) - 8 + (RN[n + 9] - 0.6) * 26 - q * 12 * (1 - up), top - 4 - q * 22 - RN[n + 30] * 30 * up, 2 + q * 3.4, 2 + q * 2.6, `rgba(196,140,86,${0.5 * (1 - q)})`); }
        for (const [a, b] of [[-6, -20], [3, -31], [-3, -40]]) oval(lerp(kx, 219, up) + a * 0.7, top + b * 0.62, 1.8, 1.3, '#9a6238');
      });
    },
    /** 小时候：德罗纳在后面扶着他的手，教他拉第一次弓 */
    lesson({ s, now }) {
      const d = ramp(s, 0.6, 3.4), v = { cx: lerp(225, 196, ramp(s, 0.2, 3.4)), cy: 158, z: lerp(1.05, 1.5, ramp(s, 0.2, 3.4)) }; wash(['#f0b765', '#f7d796', '#fbe9bf']);
      lens(v, 0.4, () => ridge(200, 26, '#dba75c', 0.012, 6)); lens(v, 0.7, () => { tree(-60, 226, 1.3, '#a9b35e', '#8fa152'); tree(480, 226, 1.4, '#a9b35e', '#8fa152'); });
      lens(v, 1, () => {
        flat(228, '#b9974f'); for (let n = 0; n < 40; n++) limb([[-500 + n * 35, 236 + RN[n] * 40], [-497 + n * 35, 229 + RN[n] * 40]], '#a08040', 2); tree(330, 230, 1.35, '#8fa152', '#768a45'); put(288, 128, 1, () => { oval(0, 0, 9, 6, '#d9583b', -0.3); oval(8, -5, 4.4, 4.2, '#d9583b'); poly([[12, -6], [17, -4], [12, -3]], '#f0b451'); poly([[-6, 1], [-19, 7], [-5, 5]], '#2f7f74'); }); limb([[270, 138], [318, 136]], '#5d3d33', 4);
        // 孩子在前，老师弯腰在后，两只手叠在孩子手上
        const bx = 176, by = 230, hx = bx + 25, hy = by - 53, px = lerp(bx + 17, bx + 2, d), py = by - 53;
        person('drona', 140, 230, { k: 1.03, lean: 0.52, nod: 0.02, h2: [lerp(50, 38, d), -53], h1: [58, -54], breath: Math.sin(now) * 0.4 });
        person('boy', bx, by, { k: 0.74, face: 1, h1: [34, -72], h2: [lerp(22, 5, d), -72], nod: 0.02 });
        g.beginPath(); g.moveTo(hx - 9, hy - 33); g.quadraticCurveTo(hx + 14, hy, hx - 9, hy + 33); g.strokeStyle = '#7a4526'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); limb([[hx - 9, hy - 33], [px, py], [hx - 9, hy + 33]], '#fbf5e6', 1.2); limb([[px, py], [hx + 20, hy]], '#8a5a34', 2); poly([[hx + 19, hy - 3.4], [hx + 28, hy], [hx + 19, hy + 3.4]], '#e6e2dc');
        oval(140 + 57 * 1.03, 230 - 54 * 1.03, 4.2, 4.2, '#a8714a');
      });
    },
    /** 他想象里赢了以后的大殿：王座上一个人，座位一个个空下去 */
    hall({ now, p, B }) {
      const v = cam(p, now), G = B.p.empty ? 0 : p.guests; wash(['#1a1230', '#3a2348', '#5a3454']);
      lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const x = n * 84; box(x, -200, 24, 440, '#44294f'); box(x - 6, -52, 36, 9, '#6a4260'); box(x - 7, 206, 38, 14, '#6a4260'); poly([[x + 24, -200], [x + 84, -200], [x + 84, -44], [x + 54, -82], [x + 24, -44]], '#2c1b3c'); } });
      lens(v, 1, () => {
        flat(230, '#4a2c42'); poly([[-900, 234], [300, 234], [320, 262], [-920, 262]], '#8f3b38'); limb([[-900, 234], [300, 234]], '#e0a040', 2); limb([[-920, 262], [320, 262]], '#e0a040', 2);
        // 王座
        box(292, 216, 110, 16, '#6e4860'); box(304, 202, 88, 15, '#8a5a70'); poly([[382, 202], [382, 100], [360, 76], [338, 100], [338, 202]], '#c98a3c'); poly([[376, 198], [376, 104], [360, 87], [344, 104], [344, 198]], '#8f2f3a'); for (const x of [340, 380]) oval(x, 98, 5, 5, '#ffe19a'); glow(356, 140, 110, 0.35);
        person('arjuna', 352, 202, { face: -1, k: 1, sit: 1, seat: 22, nod: lerp(0.05, 0.42, 1 - G), lean: lerp(0.02, 0.16, 1 - G), breath: Math.sin(now * 1.1) * 0.5 });
        // 长长一排座位
        [['bhishma', 1.02], ['drona', 0.98], ['uncle', 0.98], ['cousin', 0.96], ['friend', 0.96], ['youth', 0.88], ['cousin', 0.96], ['friend', 0.96]].forEach(([w, k], i) => {
          const x = 246 - i * 58; poly([[x - 21, 214], [x - 21, 166], [x - 2, 152], [x + 17, 166], [x + 17, 214]], '#7a4a34'); limb([[x - 21, 166], [x - 2, 152], [x + 17, 166]], '#c98a3c', 2.6); box(x - 24, 208, 46, 8, '#c98a3c', 3); box(x - 21, 201, 40, 8, '#b8433a', 4); limb([[x - 19, 216], [x - 19, 232]], '#7a4a34', 4); limb([[x + 17, 216], [x + 17, 232]], '#7a4a34', 4);
          const here = cl(G * 2.4 - (i * 0.17)); fade(here * 0.92, () => person(w, x - 6, 230, { k, sit: 1, seat: 29, nod: 0.03, breath: Math.sin(now + i) * 0.5 }));
          // 面前一张小几，一只杯子
          box(x + 24, 221, 11, 11, '#7a4a34', 2); poly([[x + 26, 213], [x + 33, 213], [x + 31, 221], [x + 28, 221]], '#f0b451');
        });
        for (const x of [300, 404, -40, -300]) { limb([[x, 232], [x, 172]], '#c98a3c', 3); oil(x - 1, 172, 1.1, now, lerp(0.75, 1, G)); }
      });
      if (G < 1) { g.fillStyle = `rgba(12,8,28,${0.32 * (1 - G)})`; g.fillRect(-900, -700, 2400, 1700); }
    },
    /** 水边的一个家：老人教孩子供饭团和水；人没了，灯灭了，祖先在上面伸着手 */
    home({ now, p, B }) {
      const v = cam(p, now), F = B.p.gone ? 0 : p.folk, dk = B.p.gone ? 1 : p.dark; wash([`rgb(${lerp(38, 16, dk)},${lerp(34, 14, dk)},${lerp(84, 36, dk)})`, `rgb(${lerp(104, 36, dk)},${lerp(66, 28, dk)},${lerp(122, 62, dk)})`, `rgb(${lerp(226, 74, dk)},${lerp(140, 48, dk)},${lerp(112, 82, dk)})`]);
      lens(v, 0.2, () => stars(0.35 + 0.6 * dk, now)); lens(v, 0.4, () => ridge(196, 24, dk > 0.5 ? '#2a2044' : '#5a4070', 0.012, 2));
      // 祖先：没有腿的淡影子，坐在云上，手往下伸
      if (p.anc > 0.02) lens(v, 0.7, () => { for (const [i, w, x, y] of [[0, 'elder', 160, 62], [1, 'grandpa', 232, 40], [2, 'priest', 306, 62]]) { const yy = y + Math.sin(now * 0.7 + i * 2) * 3; glow(x + 6, yy - 6, 58, 0.34 * p.anc, '170,196,255'); fade(p.anc * 0.62, () => { person(w, x, yy + 34, { k: 0.86, face: x > 240 ? -1 : 1, sit: 1, seat: 10, legs: 'cross', lean: 0.3, nod: 0.26, h1: [34, -14 + Math.sin(now * 1.1 + i) * 2], h2: [28, -10] }); for (const [a, b, r] of [[-24, 38, 20], [0, 42, 26], [26, 38, 20]]) oval(x + a, yy + b, r, r * 0.4, '#8f9acb'); }); } });
      lens(v, 1, () => {
        flat(228, dk > 0.5 ? '#2c2438' : '#5a4450');
        hut(54, 230, 1.75, F); poly([[40, 230], [40, 192], [40 + 20 * lerp(0.15, 1, dk), 196], [40 + 20 * lerp(0.15, 1, dk), 233]], '#5a3d38');
        if (dk > 0.05) fade(dk, () => { limb([[96, 232], [140, 226]], '#6a4434', 5); put(118, 226, 1, () => { oval(0, 0, 12, 9, '#a5562c'); poly([[8, -6], [16, -9], [16, 8], [8, 6]], '#7d3f22'); }, 0.5); poly([[58, 132], [96, 158], [84, 170], [62, 164], [66, 150], [50, 146]], '#1c1630'); for (const [a, b, c, d] of [[62, 134, 56, 150], [76, 144, 70, 168], [90, 154, 84, 172]]) limb([[a, b], [c, d]], '#6a4434', 3); for (let n = 0; n < 16; n++) { const q = (now * (0.3 + RN[n] * 0.3) + RN[n + 30]) % 1; put(-160 + q * 420, 150 + RN[n + 60] * 76 + Math.sin(q * 9 + n) * 9, 1, () => oval(0, 0, 4, 1.8, '#8a6a5a'), now * 3 + n); } });
        // 水
        poly([[214, 236], [1500, 230], [1500, 900], [120, 900]], dk > 0.5 ? '#1f2a4c' : '#3c5a86'); for (let n = 0; n < 16; n++) { const x = 262 + RN[n] * 420 + Math.sin(now * 0.7 + n) * 5, y = 246 + RN[n + 20] * 60; limb([[x, y], [x + 22, y]], dk > 0.5 ? '#3a4a78' : '#7fa0c6', 1.8); }
        box(222, 226, 34, 8, '#8a6a5a', 2); limb([[222, 226], [256, 226]], '#b8947c', 2);
        // 碗
        const by = 226; oval(238, by - 9, 11, 3, '#5a2f22'); if (F > 0.02) fade(F, () => { for (const [a, b] of [[-5, 0], [5, 0], [0, -4]]) oval(238 + a, by - 11 + b, 4.6, 4.2, '#fbf5ea'); }); g.beginPath(); g.moveTo(227, by - 9); g.quadraticCurveTo(229, by, 234, by); g.lineTo(242, by); g.quadraticCurveTo(247, by, 249, by - 9); g.quadraticCurveTo(238, by - 4.4, 227, by - 9); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); limb([[227.4, by - 8.6], [238, by - 5.6], [248.6, by - 8.6]], '#f0b451', 1.2);
        fade(F, () => { person('elder', 156, 230, { k: 1, sit: 1, seat: 13, lean: 0.3, nod: 0.2, h1: [40, -36 + Math.sin(now * 1.2) * 2], h2: [34, -30] }); person('boy', 206, 230, { k: 0.6, sit: 0, lean: 0.22, nod: 0.18, h1: [34, -40 + Math.sin(now * 1.2 + 1) * 2], h2: [28, -36] }); });
        oil(266, 233, 0.95, now, F); if (F < 0.5) for (let n = 0; n < 5; n++) { const q = (now * 0.14 + n / 5) % 1; oval(273 + Math.sin(q * 7 + n) * (2 + q * 5), 224 - q * 40, 1.2 + q * 3, 1.2 + q * 3, `rgba(200,190,220,${0.24 * (1 - q) * (1 - F)})`); }
      });
      if (dk > 0.02) { g.fillStyle = `rgba(10,8,26,${0.2 * dk})`; g.fillRect(-900, -700, 2400, 1700); }
    },
  };
  function arrows(a) { if (a <= 0.02) return; for (const [x, y, t] of [[190, 211, 0.05], [236, 212, -0.12], [262, 210, 0.2], [206, 208, -0.2]]) fade(a, () => put(x, y - (1 - a) * 22, 1, () => { limb([[-17, 0], [15, 0]], '#e8d3a0', 1.8); poly([[14, -3], [22, 0], [14, 3]], '#e6e2dc'); limb([[-17, -2.4], [-11, 0], [-17, 2.4]], '#d9583b', 1.8); }, t)); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
