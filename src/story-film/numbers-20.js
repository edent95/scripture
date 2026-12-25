// 《民数记》第 20 章，「讲成故事」的写法：米利暗死了；百姓又没有水喝，摩西打了磐石两下，自己也进不去那地了；以东不肯借路；三个人上何珥山，衣服穿到儿子身上，下来两个。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js、sinai-stage.js、exodus-stage.js；上帝只用光。亚伦的死只画空了的那块石头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';
import { exodusStage } from './exodus-stage.js';

const ROBED = { top: '#3f5f9f', cloth: '#3f5f9f', shade: '#2e477a', sash: '#e0a94c', edge: '#f4cf7d' };
const MORE = {
  // 亚伦、以利亚撒穿着大祭司礼服的样子，和亚伦只剩白袍子的样子（人还是同一个人）
  aaronrobe: { ...FOLK.aaron, ...ROBED, wrap: null, turban: '#fbf5e6' }, eleazarrobe: { ...FOLK.eleazar, ...ROBED }, aaronwhite: { ...FOLK.aaron, top: '#f1ecdf', cloth: '#f1ecdf', shade: '#cfc7b3', sash: '#d9d0ba', edge: '#f1ecdf', wrap: null },
  miriamgirl: { ...FOLK.miriam, wrap: null, hair: '#2a1c1a' }, hur: { ...FOLK.man, top: '#5f6f9a', cloth: '#5f6f9a', shade: '#475378', sash: '#e0b060', beard: '#8a7a6a', hair: '#8a7a6a', wrap: '#d9cdb0', band: '#475378' },
  edomking: { ...FOLK.balak, top: '#8f2f2a', cloth: '#8f2f2a', shade: '#6d221f', sash: '#f0b451' }, edomite: { ...FOLK.soldier, top: '#9a4a30', cloth: '#9a4a30', shade: '#763722', turban: '#5a2a22' },
};
const GRAVE = { cx: 200, cy: 150, z: 0.9, m: 0, a: 0, crouch: 0, come: 0 };
const PRESS = { cx: 200, cy: 150, z: 0.8, close: 0, arms: 0, jar: 0, go: 0 };
const ROCK = { cx: 200, cy: 150, z: 0.8, mx: 212, raise: 0, hit: 0, water: 0, drink: 0, beam: 0, dusk: 0, look: 0, gather: 1 };
const TOP = { cx: 200, cy: 150, z: 0.8, bx: 214, mx: 150, ex: 306, untie: 0, stage: 0, wear: 0, sit: 0, gone: 0 };
const START = {
  grave: GRAVE, grave2: { ...GRAVE, m: 1, a: 1, crouch: 1 }, reeds: { cx: 200, cy: 150, z: 0.9, step: 0 }, three: { cx: 200, cy: 150, z: 0.9, lag: 0 },
  press: PRESS, old: { ...PRESS, close: 0.6, arms: 1 }, press2: { ...PRESS, close: 1, arms: 0.3 },
  bow: { cx: 200, cy: 150, z: 0.9, bow: 0, glory: 0 }, bow2: { cx: 200, cy: 150, z: 0.9, bow: 1, glory: 1 }, horeb: { cx: 200, cy: 150, z: 0.9, hit: 0 }, fetch: { cx: 220, cy: 150, z: 1, mx: 130, got: 0 },
  rock: { ...ROCK, gather: 0 }, rock2: { ...ROCK, water: 1, drink: 1 }, far: { cx: 200, cy: 150, z: 1.2, look: 0 },
  march: { cx: 200, cy: 150, z: 0.8 }, twins: { cx: 200, cy: 150, z: 1, near: 0, hug: 0 }, edom: { cx: 200, cy: 150, z: 0.9, no: 0, beg: 0 }, edom2: { cx: 200, cy: 150, z: 0.9, no: 0.2, beg: 0 }, road: { cx: 200, cy: 150, z: 0.9, x: 0 }, pass: { cx: 200, cy: 150, z: 0.9, on: 0, turn: 0 }, pass2: { cx: 200, cy: 150, z: 0.9, on: 1, turn: 0 },
  foot: { cx: 200, cy: 150, z: 0.8, beam: 0, tidy: 0, ex: 520 }, watch: { cx: 200, cy: 150, z: 0.9, u: 0 }, slope: { cx: 200, cy: 150, z: 1, help: 0 }, held: { cx: 200, cy: 150, z: 1 },
  top: TOP, top2: { ...TOP, stage: 1, untie: 1, wear: 1 }, top3: { ...TOP, gone: 1 }, down: { cx: 200, cy: 150, z: 0.8, x: 0 }, weep: { cx: 200, cy: 150, z: 0.9 }, last: { cx: 200, cy: 150, z: 0.9, up: 0 },
};
export const BEATS = chain(START, [
  ['米利暗死在那里', 'grave', 7, { cx: 200, cy: 146, z: 0.8 }],
  ['摩西搬来一块石头', 'grave', 8, { cx: 206, cy: 186, z: 1.6, m: 1, a: 1 }],
  ['远远站在尼罗河边', 'reeds', 9, { cx: 220, cy: 160, z: 1.25, step: 1 }],
  ['姐弟三个，一起从埃及', 'three', 8, { cx: 226, cy: 156, z: 1.15, lag: 1 }],
  ['摩西蹲在坟边', 'grave2', 7, { cx: 134, cy: 164, z: 1.2, come: 1 }],
  ['加低斯没有水', 'press', 6, { cx: 60, cy: 186, z: 2.1, jar: 1 }],
  ['把两兄弟围在中间', 'press', 7, { cx: 200, cy: 146, z: 0.9, close: 1, arms: 0.6 }],
  ['把我们带到这个坏地方', 'press', 6, { cx: 128, cy: 160, z: 1.6, arms: 1 }],
  ['这些话，摩西听过', 'old', 8, { cx: 200, cy: 150, z: 1.1, close: 1 }],
  ['没有一个人提起米利暗', 'press2', 6, { cx: 206, cy: 156, z: 2.2 }],
  ['一直走到会幕门口', 'bow', 7, { cx: 244, cy: 170, z: 1.35, bow: 1 }],
  ['四周亮了起来', 'bow', 7, { cx: 240, cy: 118, z: 0.85, glory: 1 }],
  ['当着他们的面对那块磐石说话', 'bow2', 7, { cx: 250, cy: 176, z: 1.7 }],
  ['很多年前，在何烈', 'horeb', 8, { cx: 210, cy: 150, z: 1.15, hit: 1 }],
  ['从耶和华面前拿了那根杖', 'fetch', 7, { cx: 250, cy: 176, z: 1.5, mx: 226, got: 1 }],
  ['人都来了，站在磐石前面', 'rock', 8, { cx: 130, cy: 142, z: 0.72, gather: 1 }],
  ['姐姐坟上的石头', 'rock', 7, { cx: 206, cy: 150, z: 2, look: 1 }],
  ['你们这些悖逆的人，听着', 'rock', 7, { cx: 130, cy: 154, z: 1.15, look: 1 }],
  ['他举起了手', 'rock', 5, { cx: 226, cy: 132, z: 1.45, look: 0, raise: 1 }],
  ['杖落下去', 'rock', 3, { cx: 256, cy: 156, z: 1.8, hit: 1 }],
  ['又一下。', 'rock', 3, { cx: 262, cy: 160, z: 2.2, hit: 2 }],
  ['就有很多水流出来', 'rock', 6, { cx: 240, cy: 176, z: 1.5, hit: 2, water: 1, raise: 0 }],
  ['人扑过去，用手捧', 'rock', 8, { cx: 110, cy: 176, z: 1.15, drink: 1 }],
  ['摩西站在水边喘气', 'rock2', 6, { cx: 222, cy: 176, z: 2.3 }],
  ['你们不能领这群会众', 'rock2', 9, { cx: 206, cy: 116, z: 1.05, beam: 1 }],
  ['只有两个老人站着不动', 'rock2', 7, { cx: 130, cy: 150, z: 0.8, beam: 0.15, dusk: 0.5 }],
  ['摩西一次也没有踏进去过', 'far', 8, { cx: 214, cy: 132, z: 0.95, look: 1 }],
  ['路还是要领着他们走', 'march', 7, { cx: 230, cy: 150, z: 1.05 }],
  ['摩西派使者去见', 'edom', 7, { cx: 200, cy: 150, z: 1.1, beg: 0.4 }],
  ['只借一条路过去', 'road', 9, { cx: 210, cy: 150, z: 1.05, x: 1 }],
  ['带着刀出来迎击你', 'edom', 6, { cx: 306, cy: 156, z: 1.8, no: 1, beg: 0.4 }],
  ['他们又去求了一次', 'edom2', 6, { cx: 112, cy: 170, z: 1.8, beg: 1 }],
  ['把山口站满了', 'pass', 7, { cx: 220, cy: 150, z: 1.05, on: 1 }],
  ['以扫却跑过来', 'twins', 9, { cx: 206, cy: 160, z: 1.5, near: 1, hug: 1 }],
  ['这一次，没有人跑过来', 'pass2', 6, { cx: 236, cy: 156, z: 1.6 }],
  ['路又远了一大截', 'pass2', 8, { cx: 40, cy: 156, z: 0.8, turn: 1 }],
  ['他们到了何珥山', 'foot', 8, { cx: 210, cy: 116, z: 0.75, beam: 1 }],
  ['他也不能进那地', 'foot', 6, { cx: 196, cy: 160, z: 1.6, beam: 0.5 }],
  ['低头理了理衣服', 'foot', 8, { cx: 214, cy: 170, z: 2.5, beam: 0, tidy: 1 }],
  ['他的儿子以利亚撒也来了', 'foot', 6, { cx: 246, cy: 160, z: 1.5, tidy: 0, ex: 292 }],
  ['仰着头看', 'watch', 8, { cx: 200, cy: 150, z: 1.05, u: 1 }],
  ['摩西扶住了他的胳膊', 'slope', 8, { cx: 206, cy: 156, z: 1.6, help: 1 }],
  ['站在旁边替他托着的', 'held', 8, { cx: 200, cy: 146, z: 1.35 }],
  ['到了山顶，风很大', 'top', 6, { cx: 210, cy: 140, z: 0.75 }],
  ['伸手去解他的带子', 'top', 8, { cx: 184, cy: 170, z: 2.1, mx: 176, untie: 1 }],
  ['一件一件脱下来', 'top', 8, { cx: 246, cy: 160, z: 1.5, mx: 262, stage: 1, wear: 1 }],
  ['他看着儿子，看了很久', 'top2', 8, { cx: 256, cy: 172, z: 1.7, mx: 120, sit: 1 }],
  ['亚伦就死在山顶上', 'top3', 9, { cx: 200, cy: 120, z: 0.7 }],
  ['他们先认出了那件衣服', 'down', 9, { cx: 214, cy: 156, z: 1.1, x: 1 }],
  ['上去三个人，下来两个', 'down', 6, { cx: 268, cy: 152, z: 1.8 }],
  ['为亚伦哭了三十天', 'weep', 8, { cx: 200, cy: 156, z: 1.05 }],
  ['只剩摩西一个', 'last', 9, { cx: 214, cy: 146, z: 0.95, up: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

/** 这几章共用的小件（人群、香炉、伏地、帐篷） */
const common = (S) => {
  const { poly, limb, box, oval, glow, fade, put, lens, person, sky, tent } = S, last = {};
  /** 位置在变就走路，停了就站好 */
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const rod = (x, y, h, rot = 0, up = 0.5) => put(x, y, 1, () => { limb([[0, h * (1 - up)], [0, -h * up]], '#7a4c2c', 3.6); limb([[0, h * (1 - up)], [0, -h * up]], '#a8713f', 1.4); oval(0, -h * up, 3.2, 3.6, '#7a4c2c'); }, rot);
  /** 香炉：手握的地方在 (x, y)，铜盘在前面；lit 炭有多红 */
  const pan = (x, y, k = 1, { lit = 1, rot = 0, face = 1 } = {}) => put(x, y, k, () => { limb([[-3, 1], [15, 0]], '#8a5228', 3.6); limb([[-3, 0], [15, -1]], '#cf8f50', 1.4); poly([[13, -5], [38, -5], [34, 5], [17, 5]], '#b0713a'); poly([[28, -5], [38, -5], [34, 5], [27, 5]], '#8f5829'); limb([[13, -5], [38, -5]], '#e0a868', 2); for (let n = 0; n < 5; n++) oval(16.6 + n * 4.4, -6.4 - (n % 2) * 1.6, 2.7, 2.2, lit > 0.2 ? (n % 2 ? '#ffb45c' : '#e2582e') : '#4a3a38'); if (lit > 0.05) glow(26, -7, 24, 0.55 * lit, '255,140,70'); }, rot, face);
  /** 一缕烟，底在 (x, y)，升 h 高 */
  const wisp = (x, y, h, now, a = 1, w = 1, n = 6, c = '246,238,226') => { if (a <= 0.02) return; const at = (t) => x + (Math.sin(t * 6 - now * 1.1 + x) * 9 * t + Math.sin(t * 11 - now * 0.7) * 3 * t + t * t * 14) * w; for (const [e, q, o] of [[1, 11, 0.12], [0.85, 7, 0.15], [0.68, 4, 0.2], [0.5, 2.4, 0.26]]) { const l = [], r = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * e, k = (0.8 + t * q) * Math.min(1, (1 - i / 12) * 3) * w; l.push([at(t) - k, y - t * h]); r.push([at(t) + k, y - t * h]); } poly([...l, ...r.reverse()], `rgba(${c},${o * a})`); } };
  /** 人群里的一个：长袍加头巾。arm 手抬起来；hold 1 端着香炉；bend 弯腰 */
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0, hold = 0, lit = 1, shake = 0, now = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5], j = shake * Math.sin(now * 19 + i) * 1.1; put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (hold) { pan(23, -58 + j, 0.86, { lit }); limb([[6, -74], [14, -60 + j * 0.4], [23, -58 + j]], c, 7); oval(24, -58 + j, 4, 4, q); } else if (arm > 0) { const hy = lerp(-44, -88, arm); limb([[6, -74], [16, lerp(-58, -72, arm)], [24, hy]], c, 7); oval(25, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  /** 营地：后面几排帐篷 */
  const tents = (y, lit = 0, o = 0) => { for (let n = 0; n < 11; n++) tent(-520 + n * 150 + RN[n] * 40 - o, y - 10, 0.42, lit, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); for (let n = 0; n < 8; n++) tent(-560 + n * 230 + RN[n + 9] * 30 - o, y + 4, 0.72, lit, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); };
  /** 脸伏在地上。b 0 站着 → 1 伏着 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 13, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  /** 一团团的灰，盖住 x0–x1、从 y 往上 h */
  const pall = (x0, x1, y, h, now, a, c = '214,178,132') => { if (a <= 0.02) return; for (let n = 0; n < 34; n++) { const u = RN[n + 140], r = 26 + RN[n + 180] * 26; oval(lerp(x0, x1, RN[n + 100]) + Math.sin(now * 0.5 + n) * 8, y - u * h * a, r * 1.5, r, `rgba(${c},${cl(a * 0.62)})`); } };
  return { gait, rod, pan, wisp, folk, grit, tents, bowing, skies, pall };
};

const sets = (K) => {
  const S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, tent, rock, sheep, donkey, jar, soldier, bush, palm, dust } = S, { g } = K;
  const { gait, rod, folk, grit, tents, bowing, skies } = common(S);
  const br = (now, i = 0) => Math.sin(now * 1.6 + i) * 0.7;
  /** 胸牌：金底十二颗石头，贴在站着的人胸前（(x, y) 脚底） */
  const breast = (x, y, k = 1, face = 1) => put(x, y, k, () => { for (const [i, c] of ['#7a4a8c', '#b8433a', '#e0a94c'].entries()) limb([[-7, -38 + i * 3.4], [8, -38 + i * 3.4]], c, 2.6);  limb([[-6, -82], [-4, -74]], '#e0a94c', 2); limb([[8, -82], [8, -74]], '#e0a94c', 2); box(-6, -75, 15, 18, '#e0a94c', 1.5); for (let r = 0; r < 4; r++) for (let n = 0; n < 3; n++) box(-4.4 + n * 4.3, -73 + r * 4, 3, 2.8, ['#b8433a', '#3f8f6a', '#5a4fa8', '#e8f0ea', '#2f7fa0', '#c98a2c'][(r * 3 + n * 2) % 6], 0.6); for (let n = 0; n < 6; n++) oval(-10 + n * 5, -5, 1.8, 2.2, n % 2 ? '#e0a94c' : '#b8433a'); }, 0, face);
  const robed = (who, x, y, o = {}) => { person(who, x, y, o); if (!o.step && !(o.lean > 0.15)) breast(x, y, o.k ?? 1, o.face ?? 1); };
  /** 坟：一堆石头；n 有几块 */
  const cairn = (x, y, n = 9) => { const P = [[-30, 0], [-8, 1], [14, 0], [36, 1], [-20, -13], [2, -14], [24, -13], [-8, -26], [14, -26], [3, -38]]; for (let i = 0; i < n; i++) stone(x + P[i][0], y + P[i][1], 1, i); };
  const stone = (x, y, k = 1, i = 0) => put(x, y, k, () => { poly([[-13, 4], [-12, -7], [-3, -12], [9, -10], [14, -1], [12, 5]], ['#9a8474', '#a89282', '#8c7868'][i % 3]); poly([[-12, -7], [-3, -12], [9, -10], [2, -5]], '#bda894'); });

  const grave = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [70, 150, 14], hills: ['#8a5670', '#6d4560'] }); lens(v, 0.6, () => { flat(208, '#8f5d50'); for (let n = 0; n < 9; n++) tent(-420 + n * 60, 212 + (n % 2) * 4, 0.26, 0.6, '#4a3642', '#382a34'); });
    lens(v, 1, () => { flat(228, '#a86e54'); grit(228); rock(400, 236, 1.3, '#8a6258', '#6b4a48'); const c = p.come; if (c > 0.01) for (let n = 0; n < 7; n++) folk(-330 + n * 32 + c * 190, 232 + (n % 2) * 6, 0.94, n * 3 + 1, { arm: n % 3 ? 0.5 + 0.3 * Math.sin(now * 3 + n) : 0 });
      const m = p.m, a = p.a, q = p.crouch, lm = q ? 1 : ramp(m, 0.2, 0.8), la = q ? 0 : ramp(a, 0.55, 0.95) * (1 - ramp(a, 0.97, 1)); cairn(212, 246, 8); if (m > 0.75) stone(226, 220, 1, 8); else stone(lerp(176, 222, m / 0.75), lerp(200, 218, m / 0.75), 1, 8); if (a > 0.9) stone(215, 208, 1, 9); else stone(lerp(266, 216, a / 0.9), lerp(196, 206, a / 0.9), 1, 9);
      person('mosesold', 150, 248, { sit: q ? 0.8 : lm * 0.35, seat: q ? 20 : 36, lean: q ? 0.42 : lm * 0.45, nod: 0.3, h1: q ? [38, -26] : [lerp(26, 44, lm), lerp(-52, -30, lm)], h2: q ? [24, -18] : [lerp(20, 36, lm), lerp(-46, -30, lm)], breath: br(now) }); person('aaron', q ? 288 : 282, 247, { face: -1, lean: la * 0.4 + 0.06, nod: 0.26, h1: a > 0.95 || q ? [14, -44] : [lerp(20, 42, a), lerp(-50, -42, a)], h2: [10, -41], breath: br(now, 2) }); });
  };

  /** 人群围过来。old：从前那一代人（傍晚，摩西的胡子还是黑的） */
  const press = (old) => ({ now, p }) => {
    const v = cam(p, now), c = p.close; if (old) { sky('dusk', v, now, { hills: ['#7f5268', '#5f3c58'] }); lens(v, 0.7, () => { flat(208, '#95604e'); tents(212, 0.4); }); } else { sky('noon', v, now, { sun: [330, 20, 17], hills: ['#c0a088', '#ab8b72'] }); lens(v, 0.7, () => { flat(208, '#d3ab78'); tents(212); }); }
    lens(v, 1, () => { flat(228, old ? '#ad7356' : '#e2be8a'); grit(228); for (let n = 0; n < 14; n++) { const x = -360 + n * 62, t = 240 + RN[n] * 54; limb([[x, t], [x + 10, t + 5], [x + 22, t + 2], [x + 34, t + 8]], 'rgba(96,58,38,.3)', 1.8); }
      const s = old ? 4 : 0, hand = (n) => (n % 3 === 1 ? 0 : p.arms * (0.6 + 0.4 * Math.sin(now * 3.6 + n * 1.9))); for (let n = 0; n < 8; n++) { folk(lerp(-150, -122, c) + n * 34 + RN[n] * 6, 232 + (n % 2) * 5, 0.95, n * 3 + 1 + s, { arm: hand(n) }); folk(lerp(360, 300, c) + n * 34 + RN[n + 9] * 6, 232 + (n % 2) * 5, 0.95, n * 3 + 2 + s, { face: -1, arm: hand(n + 3) }); }
      if (old) { person('aaron', 226, 242, { face: 1, nod: 0.1, breath: br(now) }); person('moses', 188, 246, { face: -1, h1: [20, -58], nod: 0.02, breath: br(now, 1) }); rod(168, 188, 98, 0, 0.46); }
      else { person('aaron', 232, 243, { face: 1, nod: 0.2, h1: [15, -46], breath: br(now) }); person('mosesold', 192, 247, { face: -1, nod: 0.24, h1: [16, -45], breath: br(now, 1) }); }
      person(old ? 'brother' : 'man', lerp(80, 112, c), 250, { h1: [26, -70 + Math.sin(now * 4) * 5 * p.arms], h2: [18, -58] }); person(old ? 'woman' : 'woman2', lerp(24, 66, c), 252, { nod: 0.1, h1: p.jar > 0 ? [26, -62] : [18, -46], h2: [20, -54] }); if (!old) { const x = lerp(24, 66, c) + 32; put(x, 192, 1, () => jar(0, 15, 0.8), 2.5 * p.jar); if (p.jar > 0.4) { const u = fr(now * 0.4); oval(x + 14, 206 + u * 44, 2, 2.8, `rgba(120,190,220,${(1 - u) * (p.jar > 0.98 && fr(now * 0.13) > 0.5 ? 0 : 1)})`); } person('child', lerp(-8, 30, c), 256, { k: 0.58, nod: -0.2 }); }
      person(old ? 'brother2' : 'man2', lerp(350, 316, c), 250, { face: -1, h1: [24, -66 - Math.sin(now * 3.3) * 5 * p.arms] }); });
  };

  const bow = ({ now, p }) => {
    const v = cam(p, now), G = p.glory, b = p.bow; H.court(v, now, { kind: 'noon', sun: null, altar: false, chair: false, lit: 0.35 + 0.65 * G });
    lens(v, 1, () => { Z.cloudBank(250, lerp(-10, 6, G), lerp(230, 320, G), lerp(56, 90, G), now, 1, mix('#f4eadc', '#ffecba', G), mix('#d3c6bc', '#efc77e', G), 12); if (G > 0.01) { glow(250, 40, 260, 0.6 * G, '255,232,168'); glow(250, 150, 170, 0.45 * G, '255,240,200'); } bowing('aaron', 156, 244, b, { face: 1, step: null }); bowing('mosesold', 196, 254, b, { face: 1 }); });
  };

  /** 磐石。w 出多少水，f 朝向：人在左边 */
  const crag = (D, w, now) => {
    poly([[236, 256], [232, 214], [246, 176], [240, 140], [262, 96], [298, 74], [330, 40], [384, 36], [420, 66], [470, 84], [506, 140], [560, 186], [600, 256]], mix('#b0785a', '#77505a', D)); poly([[372, 256], [386, 190], [366, 130], [392, 84], [384, 36], [420, 66], [470, 84], [506, 140], [560, 186], [600, 256]], mix('#93604a', '#5f3f4e', D)); poly([[262, 96], [298, 74], [330, 40], [352, 38], [322, 84], [286, 112], [270, 128]], mix('#cc9572', '#94656a', D));
    for (const q of [[[280, 140], [292, 168], [286, 204]], [[330, 96], [322, 150], [336, 196]], [[430, 110], [444, 160], [436, 214]]]) limb(q, 'rgba(80,40,34,.3)', 2.4);
    if (w > 0.01) { const a = ramp(w, 0, 0.25), b = ramp(w, 0.2, 0.8); limb([[258, 164], [262, 180], [256, 196], [262, 214], [258, 238]].slice(0, 2 + Math.round(a * 3)), '#4a2c28', 2 + 8 * b); if (b > 0.01) { g.beginPath(); g.moveTo(266, 162); g.quadraticCurveTo(250 - 24 * b, 170, 236 - 34 * b, 248); g.lineTo(268, 254); g.closePath(); g.fillStyle = '#6fb8d4'; g.fill(); for (let n = 0; n < 5; n++) limb([[262, 168 + n * 2], [248 - 16 * b + n * 3, 192], [226 - 20 * b + n * 8, 246]], '#d9f1f6', 1.8); oval(130, 258, 40 + 210 * b, 5 + 15 * b, '#5ba6c6'); oval(130, 256, 34 + 188 * b, 3 + 11 * b, '#8ccbe0'); for (let n = 0; n < 16; n++) { const u = fr(now * 1.1 + RN[n]); oval(234 - 28 * b - u * 40 * RN[n + 30], 246 - Math.sin(Math.PI * u) * (12 + RN[n + 60] * 26), 2, 2.4, `rgba(226,246,250,${b})`); } for (let n = 0; n < 7; n++) { const u = fr(now * 0.35 + n / 7); limb([[206 - u * 230, 256 + (n % 3) * 4], [192 - u * 230, 256 + (n % 3) * 4]], `rgba(240,252,255,${0.7 * b * Math.sin(Math.PI * u)})`, 1.8); } } }
  };
  const rockSet = ({ now, p }) => {
    const v = cam(p, now), w = p.water, D = p.dusk, dr = p.drink, off = (1 - p.gather) * -320; skies('noon', 'dusk', D, v, now, { sun: [60, 20, 17], hills: ['#c0a088', '#ab8b72'] }, { sun: [40, 150, 14], hills: ['#8a5670', '#6d4560'] });
    lens(v, 1, () => {
      flat(226, mix('#e2be8a', '#a06a56', D)); grit(226); crag(D, w, now); if (p.beam > 0.01) above(196, 246, p.beam, now);
      Z.crowd(now, { x0: -900 + off, x1: -90 + off, y: 238, rows: 4, n: 34, k: 2.4, gap: 6 }); for (let n = 0; n < 9; n++) folk(-262 + n * 36 + RN[n] * 8 + off, 238 + (n % 2) * 5, 0.95, n * 3 + 1, { arm: dr > 0.5 && n % 2 ? 0.7 + 0.3 * Math.sin(now * 4 + n) : 0 });
      if (dr < 0.5) { person('woman', 66 + off, 250, { h1: [16, -56], h2: [12, -46] }); person('child', 76 + off, 214, { k: 0.5, face: 1, sit: 1, seat: 10, nod: 0.5, h1: [12, -50] }); person('man', 22 + off, 251, {}); for (const [x, y] of [[-20, 262], [-66, 266], [-112, 262]]) { sheep(x + off, y, 0.95, now, '#f2ead9', 1, 0); } }
      else { for (const [q, a, f] of [['man', 40, 1], ['woman2', 92, -1], ['brother2', -26, 1]]) person(q, a, 256, { face: f, sit: 0.75, seat: 17, lean: 1.15 + Math.sin(now * 1.5 + a) * 0.05, nod: 0.45, h1: [36, -1], h2: [30, 0] }); person('child', 128, 262, { k: 0.6, face: -1, h1: [18, -80 + Math.sin(now * 5) * 8], h2: [12, -78 - Math.sin(now * 5) * 8], step: null }); for (let n = 0; n < 10; n++) { const u = fr(now * 0.9 + n / 10); oval(112 - u * 40 + n * 2, 208 - Math.sin(u * 3.1) * 26 + u * 40, 2, 2.6, `rgba(190,232,246,${1 - u * 0.6})`); } donkey(-92, 262, 1, now); sheep(-146, 266, 1, now, '#f2ead9', 1, 1); sheep(-186, 262, 0.95, now, '#e6dcc6', 1, 1); jar(66, 268, 0.7); }
      person('aaron', 160, 246, { nod: p.beam * -0.2 + dr * 0.1, breath: br(now, 2) });
      // 摩西：hit 0→1 打第一下，1→2 打第二下
      const h = p.hit, blow = h <= 0 || h >= 2 ? 0 : 1, f = h - Math.floor(h), hitting = h > 0 && w < 0.02 ? 1 : 0, sw = !hitting ? 0 : h >= 0.999 && h <= 1.001 ? 1 : h >= 1.999 ? 1 : f < 0.45 ? (h > 1 ? 1 - f / 0.45 : 0) : ramp(f, 0.45, 0.8), r = p.raise * (1 - sw); void blow;
      const x = p.mx, back = p.look > 0.5, fx = back ? -1 : 1, hh = back ? [22, -58] : [lerp(24, lerp(16, 34, sw), Math.max(r, sw)), lerp(-54, lerp(-108, -78, sw), Math.max(r, sw))], jolt = sw > 0.95 && w < 0.02 ? Math.sin(now * 40) * 0.8 : 0;
      person('mosesold', x + jolt, 252, { face: fx, lean: back ? 0.06 : sw * 0.22 - r * 0.12, nod: p.beam * -0.24 + dr * 0.24, h1: hh, h2: back ? [12, -72] : Math.max(r, sw) > 0.1 ? [hh[0] - 6, hh[1] + 10] : [-5, -40], breath: br(now) * (dr > 0.5 ? 2.4 : 1) }); rod(x + hh[0] * fx, 252 + hh[1], 98, back ? 0 : r * -0.75 + sw * 0.62, lerp(0.46, 0.68, Math.max(r, sw))); if (sw > 0.92 && w < 0.02) { glow(284, 140, 30, 0.8, '255,240,200'); for (let n = 0; n < 6; n++) { const t = 2.2 + n * 0.42; limb([[272 + Math.cos(t) * 8, 142 + Math.sin(t) * 8], [272 + Math.cos(t) * 20, 142 + Math.sin(t) * 20]], '#fff0c4', 2); } }
    });
  };

  /** 以东王座前：使者弯腰求，王一挥手 */
  const edom = ({ now, p }) => {
    const v = cam(p, now), n0 = p.no, b = p.beg; sky('dusk', v, now, { hills: ['#8a4a48', '#6f3636'] }); lens(v, 0.7, () => { for (const [x, h, w] of [[-120, 130, 120], [40, 90, 90], [210, 150, 150], [400, 110, 130]]) poly([[x - w, 230], [x - w * 0.7, 230 - h * 0.7], [x - w * 0.3, 230 - h], [x + w * 0.3, 230 - h * 0.94], [x + w * 0.75, 230 - h * 0.6], [x + w, 230]], '#93493c'); });
    lens(v, 1, () => { flat(226, '#b8674a'); grit(226, 'rgba(70,30,26,.26)'); poly([[270, 246], [280, 226], [420, 226], [430, 246]], '#7d4034'); box(296, 200, 62, 28, '#6a3330', 3); box(346, 132, 16, 96, '#5a2a2a', 3); limb([[348, 134], [360, 134]], '#f0b451', 4); person('edomking', 326, 226, { face: -1, sit: 1, seat: 28, h1: [lerp(16, 38, n0), lerp(-40, -72 + Math.sin(now * 4) * 3 * n0, n0)], h2: [14, -34], lean: 0.12 * n0, breath: br(now) }); for (const x of [252, 394]) { person('edomite', x, 246, { face: -1, h1: [15, -58] }); limb([[x - 15, 246], [x - 15, 122]], '#7a4c2c', 3); poly([[x - 19, 124], [x - 15, 106], [x - 11, 124]], '#dcd2ba'); }
      person('servant', 128, 250, { lean: 0.5 * b, nod: 0.3 * b, h1: [lerp(20, 34, b), lerp(-50, -44, b)], h2: [lerp(14, 28, b), lerp(-46, -40, b)], breath: br(now, 1) }); person('man2', 82, 247, { lean: 0.3 * b, nod: 0.2 * b, breath: br(now, 2) }); if (b > 0.6) { oval(164 + 2, 206, 7, 5, '#c9a878'); for (let n = 0; n < 3; n++) oval(162 + n * 4, 202 - (n % 2) * 2, 2.6, 2, '#e8e2d0'); } });
  };

  const pass = ({ now, p }) => {
    const v = cam(p, now), t = p.turn; sky('noon', v, now, { hills: ['#b57a66', '#a0604e'] });
    lens(v, 1, () => { flat(222, '#cf8c64'); grit(222, 'rgba(90,40,30,.24)'); poly([[250, 224], [262, 110], [290, 60], [332, 30], [420, -10], [900, -40], [1900, -40], [1900, 224]], '#a5563f'); poly([[250, 224], [262, 110], [290, 60], [310, 120], [300, 224]], '#c06f52'); poly([[60, 206], [90, 120], [130, 80], [172, 96], [196, 160], [204, 224], [60, 224]], '#9a4e3a'); poly([[172, 96], [196, 160], [204, 224], [178, 224], [160, 150]], '#7d3c30'); poly([[-1500, 224], [-500, 190], [60, 200], [60, 224]], '#a5563f');
      const o = p.on; for (let r = 4; r >= 0; r--) for (let n = 0; n < 7; n++) soldier(207 + n * 8 + (1 - o) * (90 + r * 20) + (r % 2) * 4, 224 + (4 - r) * 6, 1.5 + (4 - r) * 0.16, n % 2 ? '#9a4a30' : '#7a2f2a', '#5a3020'); for (let n = 0; n < 4; n++) { const x = 212 + n * 34 + (1 - o) * 160, y = 260 + (n % 2) * 5; person('edomite', x, y, { face: -1, k: 0.92, h1: [18, -52], step: o < 0.98 ? now * 5 + n : null }); limb([[x - 16, y], [x - 16, y - 116]], '#7a4c2c', 3); poly([[x - 20, y - 114], [x - 16, y - 132], [x - 12, y - 114]], '#dcd2ba'); poly([[x - 34, y - 62], [x - 16, y - 66], [x - 14, y - 34], [x - 24, y - 26], [x - 34, y - 36]], n % 2 ? '#7a2f2a' : '#5a3020'); }
      const L = -t * 120, st = t > 0.02 ? now * 5 : null, f = t > 0.3 ? -1 : 1; for (let n = 0; n < 9; n++) folk(-330 + n * 32 + L + Math.sin(now * 0.4) * 2, 250 + (n % 2) * 6 + (st ? Math.abs(Math.sin(st + n)) * -1.8 : 0), 0.95, n * 3 + 2, { face: f }); donkey(-60 + L, 262, 1, now, { face: f, load: 1, go: st ? 1 : 0 }); person('servant', 60 + L, 256, { face: f, step: st, nod: 0.12 }); person('aaron', -4 + L, 254, { face: f, step: st, nod: 0.1 }); rod(24 + L + 20 * f, 206, 98, 0, 0.46); person('mosesold', 24 + L, 260, { face: f, step: st, h1: [20, -56], nod: 0.06, breath: br(now) }); });
  };

  /** 山顶：stage 0 衣服在亚伦身上 → 1 在以利亚撒身上 */
  const top = ({ now, p }) => {
    const v = cam(p, now), st = p.stage, wind = Math.sin(now * 2.4) * 3; sky(p.gone > 0.5 ? 'dusk' : 'dawn', v, now, { sun: [330, 70, 15], hills: null }); lens(v, 0.25, () => { S.ridge(236, 26, p.gone > 0.5 ? '#7d5270' : '#b08a92', 0.012, 2); S.ridge(262, 20, p.gone > 0.5 ? '#684462' : '#9c747e', 0.018, 5); });
    lens(v, 1, () => { const c = p.gone > 0.5 ? ['#8d5a4e', '#74464a'] : ['#c08a68', '#a87258']; poly([[-1500, 900], [-300, 420], [-110, 300], [-40, 262], [20, 246], [390, 246], [450, 268], [540, 330], [900, 520], [1900, 900]], c[0]); poly([[300, 246], [390, 246], [450, 268], [540, 330], [900, 520], [1900, 900], [600, 900], [420, 380]], c[1]); grit(250, 'rgba(80,40,34,.2)'); for (let n = 0; n < 8; n++) { const u = fr(now * 0.35 + RN[n]); limb([[-100 + u * 640, 110 + n * 17], [-60 + u * 640, 107 + n * 17]], `rgba(255,246,230,${0.4 * Math.sin(Math.PI * u)})`, 1.6); }
      const sx = p.bx; rock(sx - 2, 252, 1.25, '#a8806c', '#8a6456'); if (p.gone > 0.5) { above(sx, 236, 0.6, now); person('mosesold', sx - 74, 254, { nod: 0.4, lean: 0.06, h1: [14, -44], h2: [10, -41], breath: br(now) }); robed('eleazarrobe', sx + 72, 252, { face: -1, nod: 0.4, h1: [12, -46], breath: br(now, 1) }); return; }
      const u = p.untie, mid = st > 0.12 && st < 0.8, sit = ramp(p.sit, 0, 1);
      if (st < 0.12) robed('aaronrobe', sx, 252, { face: -1, nod: 0.12, h1: u > 0.2 ? [-2, -40] : null, breath: br(now) }); else person('aaronwhite', sx, 252, { face: p.wear > 0.3 || st > 0.5 ? 1 : -1, sit, seat: 22, nod: lerp(0.06, -0.12, sit), breath: br(now) });
      const e = st > 0.8; if (e) robed('eleazarrobe', p.ex, 252, { face: -1, nod: 0.2 + 0.1 * p.sit, h1: p.sit > 0.5 ? [16, -50] : [14, -46], breath: br(now, 1) }); else person('eleazar', p.ex, 252, { face: -1, nod: 0.16, h1: mid ? [24, -62] : null, breath: br(now, 1) });
      const mx = p.mx, face = 1; person('mosesold', mx, 256, { face, step: gait('mt', mx), nod: 0.14 + 0.16 * p.sit, h1: p.sit > 0.4 ? [14, -44] : u > 0.02 ? [30, mid ? -62 : -46 + Math.sin(now * 3) * 1.6] : [16, -46], h2: p.sit > 0.4 ? null : u > 0.02 ? [27, mid ? -54 : -42 - Math.sin(now * 3) * 1.6] : null, breath: br(now, 2) });
      if (mid) { const x = mx + 28, y = 194; poly([[x - 12, y], [x + 14, y - 2], [x + 20 + wind, y + 44], [x + 6, y + 40], [x - 6 + wind * 0.6, y + 48], [x - 16, y + 42]], '#3f5f9f'); poly([[x - 12, y], [x - 2, y - 1], [x - 4, y + 44], [x - 16, y + 42]], '#2e477a'); limb([[x - 14, y + 42], [x - 6 + wind * 0.6, y + 47], [x + 6, y + 40], [x + 20 + wind, y + 44]], '#e0a94c', 2.6); box(x - 4, y + 3, 14, 15, '#e0a94c', 1.5); for (let n = 0; n < 6; n++) box(x - 2 + (n % 3) * 3.8, y + 5 + Math.floor(n / 3) * 5, 2.6, 2.8, ['#b8433a', '#3f8f6a', '#5a4fa8'][n % 3]); } });
  };

  return {
    grave, grave2: grave, press: press(0), press2: press(0), old: press(1), bow, bow2: bow, rock: rockSet, rock2: rockSet, edom, edom2: edom, pass, pass2: pass, top, top2: top, top3: top,
    reeds({ now, p }) {
      const v = cam(p, now), s = p.step; sky('dawn', v, now, { sun: [70, 60, 15], hills: ['#a5a07c', '#8f8a62'] });
      lens(v, 1, () => { flat(196, '#7fa8b0'); flat(204, '#5b93a6'); for (let n = 0; n < 24; n++) { const x = -420 + RN[n] * 1240 + Math.sin(now * 0.6 + n) * 8, y = 208 + RN[n + 30] * 80; limb([[x, y], [x + 26, y]], 'rgba(230,244,246,.4)', 1.8); } for (const [x, y, k] of [[196, 236, 1], [236, 232, 1.15], [340, 238, 1.1], [382, 232, 1]]) X.reeds(x, y, k, now); const b = Math.sin(now * 1.1) * 2; put(288, 244 + b, 1, () => { poly([[-34, -16], [-26, 6], [26, 6], [36, -18]], '#a87c48'); for (let n = 0; n < 4; n++) limb([[-31 + n * 1.6, -10 + n * 4.4], [32 - n * 1.6, -11 + n * 4.4]], '#7a5630', 1.6); oval(0, -17, 35, 7, '#6b4a2c'); oval(-10, -20, 8, 7.4, '#b57c55'); oval(-12, -24, 7, 3.6, '#2a1c1a'); poly([[-4, -22], [28, -22], [32, -14], [-2, -13]], '#f1ead8'); }, b * 0.012); for (const [x, y, k] of [[320, 262, 0.9], [252, 264, 0.8]]) X.reeds(x, y, k, now);
        poly([[-1500, 900], [-1500, 218], [60, 222], [120, 238], [160, 262], [180, 900]], '#c9a872'); bush(20, 232, 1, '#7f9a5a'); person('miriamgirl', lerp(66, 98, s), 248, { k: 0.74, step: gait('mg', s * 50), lean: 0.14, nod: 0.08, h1: [lerp(10, 22, s), -70], h2: [16, -44], breath: br(now) }); X.reeds(134, 262, 0.9, now); });
    },
    three({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.05) * 230, q = p.lag, st = now * 4.6; sky('dusk', v, now, { sun: [330, 130, 15], hills: ['#8a5670', '#6d4560'] });
      lens(v, 1, () => { flat(224, '#a86e54'); grit(226); for (let n = -3; n < 9; n++) rock(n * 115 - o + 40, 230, 0.45 + RN[n + 5] * 0.35, '#8a6258', '#6b4a48'); person('mosesold', 292, 250, { step: st, h1: [20, -57] }); rod(312, 194, 98, 0.05, 0.46); person('aaron', 226, 250, { step: st + 1.4 }); person('miriam', lerp(160, -330, q * q), 250, { step: st + 2.6 }); for (let n = 0; n < 9; n++) { const x = 190 - n * 34 - fr(now * 0.7) * 34; oval(x, 254 + (n % 2) * 4, 5, 1.8, 'rgba(80,40,40,.3)'); } });
    },
    horeb({ now, p }) {
      const v = cam(p, now), h = p.hit; sky('dawn', v, now, { sun: [80, 60, 15], hills: ['#a5798a', '#8a6276'] }); lens(v, 0.6, () => Z.mount(now, { x: 60, y: 214, k: 0.62, tone: 'dawn' }));
      lens(v, 1, () => { flat(226, '#c99a72'); grit(226); poly([[250, 254], [246, 190], [262, 130], [300, 88], [360, 80], [416, 118], [452, 190], [470, 254]], '#8f6a68'); poly([[350, 254], [362, 170], [346, 110], [360, 80], [416, 118], [452, 190], [470, 254]], '#74525a'); const w = ramp(h, 0.6, 1); if (w > 0.01) { poly([[258, 176], [264, 176], [262, 252], [lerp(256, 214, w), 252], [lerp(256, 236, w), 206]], '#6fb8d4'); limb([[260, 180], [lerp(258, 240, w), 214], [lerp(256, 226, w), 250]], '#d9f1f6', 2); oval(190, 258, 110 * w, 9 * w, '#7fc2d8'); } const r = Math.sin(Math.PI * cl(h * 1.8)) , sw = ramp(h, 0.42, 0.62); person('moses', 196, 250, { lean: sw * 0.2 - r * 0.08, h1: [lerp(22, 32, sw), lerp(-54, -100, r) + sw * -10], h2: [lerp(-4, 22, Math.max(r, sw)), lerp(-40, -64, Math.max(r, sw))] }); rod(196 + lerp(22, 32, sw), 250 + lerp(-54, -100, r) + sw * -10, 96, r * -0.6 + sw * 0.6, 0.6); for (let n = 0; n < 5; n++) folk(-40 + n * 34, 236, 0.9, n + 1, {}); });
    },
    fetch({ now, p }) { const v = cam(p, now), G = p.got; H.inside(v, now, { night: 0.6, lamp: 1, veil: 0.75, shine: 0.6 }); lens(v, 1, () => { const x = p.mx, low = Math.sin(Math.PI * cl(G)); if (G < 0.5) rod(302, 246, 98, 1.52, 0.5); person('mosesold', x, 250, { step: gait('mf', x), lean: low * 0.8, sit: low * 0.25, seat: 38, nod: 0.12, h1: [lerp(G > 0.5 ? 20 : 14, 40, low), lerp(-56, -8, low)] }); if (G >= 0.5) rod(x + lerp(20, 40, low), 250 + lerp(-56, -8, low), 98, low * 1.4, 0.48); }); },
    far({ now, p }) {
      const v = cam(p, now), l = p.look; sky('dusk', v, now, { sun: [250, 128, 17], hills: null }); lens(v, 0.3, () => { S.ridge(196, 26, '#9a6a7a', 0.012, 2); }); lens(v, 0.5, () => { glow(280, 190, 200, 0.5 * l, '255,226,150'); S.ridge(222, 15, '#7f8a5a', 0.014, 3); for (let n = 0; n < 16; n++) bush(-120 + n * 52, 212 + RN[n] * 8, 0.36, n % 2 ? '#5f7a48' : '#6f8a50'); limb([[-60, 226], [120, 221], [260, 227], [420, 220], [700, 226]], '#a9c9d0', 4); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 224], [-60, 226], [110, 236], [196, 246], [250, 262], [290, 900]], '#6d4348'); rod(142, 186, 98, 0, 0.46); person('mosesold', 122, 243, { h1: [20, -57], nod: -0.05, breath: br(now) }); rock(30, 236, 1, '#7d5a58', '#5f424c'); });
    },
    march({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.05) * 230, st = now * 5; sky('dawn', v, now, { sun: [330, 80, 15], hills: ['#a5798a', '#8a6276'] });
      lens(v, 1, () => { flat(224, '#c99a72'); grit(226); for (let n = -3; n < 9; n++) rock(n * 115 - o + 40, 228, 0.45 + RN[n + 5] * 0.35, '#a87f68', '#8a6454'); person('mosesold', 316, 250, { step: st, lean: 0.06, h1: [22, -57] }); rod(338, 194, 98, 0.06, 0.46); person('aaron', 262, 249, { step: st + 1.2, lean: 0.06 }); donkey(176, 252, 1.05, now, { load: 1, go: 1 }); for (let n = 0; n < 8; n++) folk(110 - n * 36, 250 + (n % 2) * 5 - Math.abs(Math.sin(st + n)) * 1.8, 0.96, n * 3 + 1, {}); Z.crowd(now, { x0: -900, x1: -170, y: 252, rows: 3, n: 30, k: 2.3, gap: 6 }); dust(262, now, 0.18); });
    },
    /** 王道：一条直路，两边是田和葡萄园，队伍只走路中间 */
    road({ now, p }) {
      const v = cam(p, now), sh = p.x * 110; sky('day', v, now, { sun: [80, 40, 15], hills: ['#b57a66', '#a0604e'] });
      lens(v, 1, () => { flat(200, '#a9b066'); for (let r = 0; r < 4; r++) for (let n = 0; n < 26; n++) { const x = -420 + n * 50 + (r % 2) * 22, y = 206 + r * 7; limb([[x, y], [x, y - 11]], '#6b4a30', 1.8); oval(x, y - 13, 9, 5, r % 2 ? '#5f8a4a' : '#6f9a55'); if (n % 3 === 0) oval(x + 3, y - 8, 2.4, 3, '#6a3f7f'); } poly([[-1500, 232], [1900, 232], [1900, 270], [-1500, 270]], '#e6cda0'); limb([[-1500, 232], [1900, 232]], '#c9a872', 2.6); limb([[-1500, 270], [1900, 270]], '#c9a872', 2.6); box(-1600, 271, 3600, 800, '#c2a850'); S.wheat(-420, 860, 300, 28, now); S.well(330, 226, 0.9); const st = now * 5; for (let n = 0; n < 7; n++) folk(90 - n * 40 + sh, 258 - Math.abs(Math.sin(st + n)) * 1.6, 0.86, n * 3 + 1, {}); donkey(136 + sh, 260, 0.95, now, { load: 1, go: 1 }); person('mosesold', 196 + sh, 259, { k: 0.92, step: st, h1: [20, -57] }); rod(215 + sh, 207, 90, 0.05, 0.46); });
    },
    twins({ now, p }) {
      const v = cam(p, now), t = p.near, h = p.hug; sky('dawn', v, now, { sun: [90, 70, 15], hills: ['#a5798a', '#8a6276'] }); lens(v, 1, () => { flat(224, '#c9a272'); grit(226); for (let n = 0; n < 9; n++) soldier(340 + n * 15 + RN[n] * 6, 230 + (n % 3) * 5, 1.7, n % 2 ? '#a8542f' : '#8a5a3a', '#6b4030'); for (let n = 0; n < 4; n++) S.sheep(10 - n * 34, 244 + (n % 2) * 6, 0.9, now); const ex = lerp(330, 222, ramp(t, 0, 0.8)), q = ramp(h, 0.7, 1); person('esau', ex, 252, { face: -1, step: t < 0.85 ? now * 9 : null, lean: lerp(0.22, 0.14, q), h1: [lerp(24, 40, q), lerp(-60, -74, q)], h2: [lerp(-10, 36, q), lerp(-54, -60, q)], nod: 0.2 * q }); person('jacob', 186, 252, { lean: lerp(-0.08, 0.16, q), nod: 0.28 * q, h1: [lerp(14, 38, q), lerp(-44, -66, q)], h2: [lerp(-6, 32, q), lerp(-40, -56, q)] }); limb([[ex - 6, 180], [ex - 30, 178], [ex - 44, 184]].map(([x, y]) => [x, y]), `rgba(168,84,47,${q})`, 8); });
    },
    foot({ now, p }) {
      const v = cam(p, now), t = p.tidy; sky('day', v, now, { sun: [60, 40, 15], hills: ['#b09a8c', '#9a8474'] }); lens(v, 0.6, () => { poly([[60, 240], [150, 150], [204, 84], [236, 44], [262, 26], [296, 34], [330, 74], [398, 130], [500, 240]], '#a87a62'); poly([[262, 26], [296, 34], [330, 74], [398, 130], [500, 240], [330, 240], [300, 130]], '#8d6254'); poly([[204, 84], [236, 44], [262, 26], [254, 70], [220, 120]], '#c49a7c'); });
      lens(v, 1, () => { flat(226, '#d3a878'); grit(226); for (let n = 0; n < 6; n++) tent(-420 + n * 80, 232, 0.6, 0, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); if (p.beam > 0.01) above(190, 244, p.beam, now); person('mosesold', 164, 250, { nod: p.beam * -0.22 + 0.06 + t * 0.1, h1: [20, -57], breath: br(now) }); rod(184, 194, 98, 0, 0.46); robed('aaronrobe', 222, 250, { face: p.ex < 400 ? 1 : -1, nod: p.beam * -0.2 + t * 0.44, h1: [lerp(15, 13, t), lerp(-46, -46 + Math.sin(now * 2.6) * 2, t)], h2: [lerp(-5, 8, t), lerp(-40, -43 - Math.sin(now * 2.6) * 2, t)], breath: br(now, 1) }); if (t > 0.05) limb([[230, 204], [232 + Math.sin(now * 2.6) * 2, 218], [228, 230]], '#e0a94c', 4); if (p.ex < 500) person('eleazar', p.ex, 250, { face: -1, step: gait('ef', p.ex), nod: 0.08, breath: br(now, 2) }); });
    },
    /** 营地里的人仰着头，看三个小小的人往上走 */
    watch({ now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'day', sky: 'day', cloud: 0 }); lens(v, 1, () => { [['eleazar', 0], ['mosesold', 0.05], ['aaronrobe', 0.1]].forEach(([w, d], i) => { const q = Z.trailAt(0.22 + p.u * 0.34 + d); person(w, q.x, q.y, { k: q.k * 0.78, face: q.face, step: now * 3.6 + i, lean: 0.12 }); }); for (let n = 0; n < 9; n++) folk(-130 + n * 27, 318 + (n % 2) * 8, 1.1, n * 3 + 1, { bend: -0.06 }); for (let n = 0; n < 5; n++) folk(400 + n * 30, 322 + (n % 2) * 8, 1.1, n * 3 + 2, { face: -1, bend: -0.06 }); }); },
    slope({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.03) * 230, h = p.help, st = now * 2.4; sky('day', v, now, { sun: [330, 30, 15], hills: null }); lens(v, 0.3, () => { S.ridge(250, 24, '#b8a08e', 0.012, 2); S.ridge(280, 18, '#a58a76', 0.017, 4); });
      const Y = (x) => 268 - (x - 60) * 0.2; lens(v, 1, () => { poly([[-900, Y(-900)], [1300, Y(1300)], [1300, 1400], [-900, 1400]], '#b9896a'); poly([[-900, Y(-900) + 26], [1300, Y(1300) + 26], [1300, 1400], [-900, 1400]], '#a87a5e'); for (let n = -4; n < 9; n++) { const x = n * 115 - o + 60; rock(x, Y(x) + 6, 0.4 + RN[n + 6] * 0.35, '#a07862', '#83604e'); } const go = Math.sin(now * 0.8) > -0.4 ? st : null; void go; person('eleazar', 316, Y(316) + 2, { step: st, lean: 0.16 }); person('aaronrobe', 226, Y(226) + 2, { step: st + 1, lean: 0.24, nod: 0.12, h1: [18, -44], h2: [-4, -46] }); person('mosesold', 172, Y(172) + 4, { step: st + 2, lean: 0.16, h1: [lerp(14, 45, h), lerp(-44, -66, h)], h2: [lerp(-5, 34, h), lerp(-40, -50, h)] }); });
    },
    held({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 130, 16], hills: ['#6f4c70', '#573c5c'] }); lens(v, 1, () => { poly([[-1500, 700], [-60, 320], [40, 262], [100, 240], [310, 240], [380, 266], [520, 330], [1900, 700]], '#74485a'); poly([[172, 240], [176, 220], [188, 214], [212, 215], [222, 226], [224, 240]], '#8c7a6a'); const j = Math.sin(now * 2.2) * 0.8; rod(224, 146 + j, 92, 0, 0.62); person('mosesold', 200, 240, { sit: 1, seat: 23, h1: [24, -92 + j], h2: [-26, -92 - j], nod: 0.06, breath: br(now) }); person('aaron', 144, 240, { h1: [28, -88 - j], h2: [18, -78], nod: -0.06, breath: br(now, 1) }); person('hur', 256, 240, { face: -1, h1: [30, -88 + j], h2: [20, -78], nod: -0.06, breath: br(now, 2) }); });
    },
    down({ now, p }) {
      const v = cam(p, now), t = p.x; sky('day', v, now, { sun: null, hills: ['#b09a8c', '#9a8474'] });
      const P = (u) => [lerp(420, 268, u), lerp(96, 250, u)]; lens(v, 1, () => { poly([[210, 250], [280, 200], [330, 130], [372, 70], [430, 20], [520, -40], [1900, -300], [1900, 400], [210, 400]], '#a87a62'); poly([[430, 20], [520, -40], [1900, -300], [1900, 400], [560, 400], [500, 180]], '#8d6254'); flat(250, '#d3a878'); limb([[430, 84], [380, 130], [330, 186], [262, 254]], '#cfa078', 15); grit(252); const go = t < 0.98 ? now * 4 : null; const a = P(cl(t + 0.04)), b = P(cl(t * 0.9)); person('mosesold', b[0] + 30, b[1] + 1, { k: lerp(0.5, 1, t), face: -1, step: go, nod: 0.24, h1: [20, -57], breath: br(now) }); rod(b[0] + 30 - 20 * lerp(0.5, 1, t), b[1] - 56 * lerp(0.5, 1, t), 98 * lerp(0.5, 1, t), 0, 0.46); robed('eleazarrobe', a[0], a[1] + 5, { k: lerp(0.5, 1, t), face: -1, step: go, nod: 0.16, breath: br(now, 1) }); for (let n = 0; n < 9; n++) folk(-150 + n * 34 + RN[n] * 6, 256 + (n % 2) * 6, 0.98, n * 3 + 1, { arm: t > 0.6 && n === 8 ? 0.5 : 0 }); Z.crowd(now, { x0: -900, x1: -140, y: 256, rows: 4, n: 30, k: 2.4, gap: 6 }); });
    },
    weep({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 20, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => poly([[180, 236], [260, 130], [300, 80], [330, 92], [400, 160], [480, 236]], '#262a56')); lens(v, 1, () => { flat(222, '#2f3158'); for (let n = 0; n < 10; n++) tent(-420 + n * 110 + RN[n] * 20, 228, 0.7, 0.5, '#3f3654', '#302a46'); flat(238, '#2b2d52'); glow(200, 250, 160, 0.6, '255,190,110'); S.blaze(200, 262, 30, 28, now, 1); const W = [['woman', 84, 1], ['man', 124, 1], ['child', 150, 1, 0.6], ['woman2', 282, -1], ['elder', 322, -1], ['brother2', 40, 1], ['servant', 362, -1]]; for (const [w, x, f, k] of W) person(w, x, 256 + (x % 3) * 3, { k: k ?? 1, face: f, sit: 1, seat: 13, legs: 'cross', lean: 0.3 + 0.05 * Math.sin(now * 1.3 + x), nod: 0.45, h1: x % 4 === 0 ? [20, -52] : [18, -24], h2: [14, -20] }); });
    },
    last({ now, p }) {
      const v = cam(p, now), u = p.up; sky('dawn', v, now, { sun: [80, 90, 15], hills: ['#a5798a', '#8a6276'] }); lens(v, 0.6, () => poly([[-140, 236], [-60, 130], [-20, 90], [10, 100], [80, 170], [150, 236]], '#8f6a72'));
      lens(v, 1, () => { flat(226, '#c99a72'); grit(226); for (let n = 0; n < 8; n++) folk(250 + n * 36 + fr(now * 0.02) * 20, 238 + (n % 2) * 4 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 0.86, n * 3 + 1, {}); donkey(236, 246, 0.95, now, { load: 1, go: 1 }); const low = Math.sin(Math.PI * cl(u * 1.1)) , got = u > 0.45; if (!got) rod(176, 254, 98, 1.5, 0.5); person('mosesold', 140, 254, { lean: low * 0.7, sit: low * 0.2, seat: 38, nod: 0.1, h1: [lerp(20, 38, low), lerp(-57, -10, low)], breath: br(now) }); if (got) rod(140 + lerp(20, 38, low), 254 + lerp(-57, -10, low), 98, low * 1.4, 0.46); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
