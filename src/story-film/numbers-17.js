// 《民数记》第 17 章，「讲成故事」的写法：以利亚撒捡起香炉；第二天又是满营的怨言；八十多岁的亚伦端着火跑进瘟疫里，站在死人和活人中间；十二根干木头放了一夜，他的那一根开了花。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js；上帝只用光。瘟疫只画一盏一盏灭掉的灯，不画倒下的人。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';

const MORE = { smith: { ...FOLK.servant, top: '#7a5a46', cloth: '#7a5a46', shade: '#5c4333', sash: '#3a2a26' } };
const YARD = { cx: 200, cy: 150, z: 0.8, ex: 60, low: 0, left: 1, clad: 0, ax: 520 };
const MOB = { cx: 200, cy: 150, z: 0.8, near: 0, mx: 250, turn: 0, glory: 0, bow: 0 };
const NIGHT = { cx: 200, cy: 150, z: 0.8, out: 0, ax: 560, burn: 0, low: 0 };
const SHOW = { cx: 200, cy: 150, z: 0.8, took: 0, ask: 0, back: 0, mx: 286 };
const START = {
  yard: YARD, yard2: { ...YARD, left: 0, clad: 1 }, pour: { cx: 200, cy: 150, z: 1.1, tip: 0 }, one: { cx: 200, cy: 150, z: 1.1, up: 0 }, forge: { cx: 200, cy: 150, z: 1, flat: 0 },
  mob: MOB, mob2: { ...MOB, near: 1, mx: 290, glory: 1, bow: 1, turn: 1 },
  take: { cx: 200, cy: 150, z: 1, ax: 150, up: 0 }, reach: { cx: 200, cy: 150, z: 1.1, go: 0 },
  run: { cx: 200, cy: 150, z: 1 }, dark: NIGHT, dark2: { ...NIGHT, out: 1, ax: 200, burn: 1 }, home: { cx: 200, cy: 150, z: 0.9, ax: 20 },
  give: { cx: 200, cy: 150, z: 0.9, n: 0, mine: 0 }, lean: { cx: 200, cy: 150, z: 1, knock: 0, light: 0 },
  inside: { cx: 200, cy: 150, z: 0.9, mx: 120, lay: 0, lamp: 1 }, inside2: { cx: 200, cy: 150, z: 0.9, mx: -400, lay: 1, lamp: 0.55 }, bed: { cx: 200, cy: 150, z: 1.1, feel: 0 },
  morning: { cx: 200, cy: 150, z: 0.9, mx: -60, bloom: 1 }, bloom: { cx: 200, cy: 150, z: 1, g: 0 },
  show: SHOW, show2: { ...SHOW, took: 1, ask: 0 }, keep: { cx: 260, cy: 160, z: 1, mx: 200 }, petal: { cx: 200, cy: 150, z: 1.1, fall: 0, shut: 0 }, petal2: { cx: 200, cy: 150, z: 1.3, fall: 1, shut: 0 }, last: { ...SHOW, took: 1, back: 0, mx: 236 },
};
export const BEATS = chain(START, [
  ['满地都是香炉', 'yard', 7, { cx: 60, cy: 176, z: 0.85, ex: 60 }],
  ['从烧过的地方捡出来', 'yard', 7, { cx: 90, cy: 168, z: 1.35, ex: 110 }],
  ['捡起第一个。铜还是温的', 'pour', 8, { cx: 220, cy: 168, z: 1.45, tip: 1 }],
  ['可拉带来的那些人', 'yard', 8, { cx: 130, cy: 206, z: 1.9, ex: 124, low: 1, left: 0.6 }],
  ['不能再拿去做别的用', 'one', 7, { cx: 205, cy: 150, z: 1.4, up: 1 }],
  ['锤子响了起来', 'forge', 8, { cx: 206, cy: 176, z: 1.5, flat: 1 }],
  ['坛的外面多了一层铜', 'yard2', 6, { cx: 40, cy: 186, z: 1.9 }],
  ['看见它，就会想起来', 'yard2', 6, { cx: 90, cy: 140, z: 0.75 }],
  ['总该到此为止了吧', 'yard2', 7, { cx: 90, cy: 170, z: 1.75, ax: 130 }],
  ['第二天，外面又站满了人', 'mob', 6, { cx: 60, cy: 150, z: 0.7 }],
  ['是你们害死了耶和华的百姓', 'mob', 6, { cx: 70, cy: 162, z: 1.45, near: 0.4 }],
  ['亚伦张了张嘴', 'mob', 7, { cx: 270, cy: 156, z: 2.1 }],
  ['人越围越近', 'mob', 7, { cx: 200, cy: 150, z: 1.05, near: 1, mx: 290, turn: 1 }],
  ['云遮住了会幕', 'mob', 7, { cx: 250, cy: 84, z: 0.9, glory: 1 }],
  ['我要一下子把他们灭掉', 'mob', 7, { cx: 300, cy: 150, z: 1.5 }],
  ['身后还有人在喊', 'mob', 6, { cx: 130, cy: 160, z: 1.35 }],
  ['他们两个没有离开', 'mob', 6, { cx: 310, cy: 190, z: 1.9, bow: 1 }],
  ['先抬起头来的是摩西', 'mob2', 5, { cx: 270, cy: 186, z: 2.4, bow: 0.55 }],
  ['从坛上取火放在里面', 'take', 7, { cx: 130, cy: 160, z: 1.3 }],
  ['亚伦看着那只香炉', 'reach', 8, { cx: 200, cy: 166, z: 1.35, go: 0 }],
  ['他伸手拿了起来', 'take', 6, { cx: 92, cy: 166, z: 1.8, ax: 116, up: 1 }],
  ['然后他跑了起来', 'run', 9, { cx: 212, cy: 164, z: 1.6 }],
  ['一盏接一盏地灭', 'dark', 8, { cx: 60, cy: 160, z: 0.72, out: 0.8 }],
  ['人挤在一起，抱着孩子', 'dark', 6, { cx: 392, cy: 176, z: 1.5, out: 0.88 }],
  ['把香撒在炭上', 'dark', 7, { cx: 220, cy: 166, z: 1.7, ax: 200, burn: 1, out: 1 }],
  ['他站在死人和活人中间', 'dark', 8, { cx: 200, cy: 146, z: 0.66 }],
  ['最近的一盏灯晃了晃', 'dark2', 6, { cx: 300, cy: 204, z: 1.8 }],
  ['站了很久，才敢把手放下来', 'dark2', 8, { cx: 204, cy: 166, z: 2.1, low: 1 }],
  ['摩西在会幕门口等着', 'home', 8, { cx: 196, cy: 156, z: 1.15, ax: 176 }],
  ['耶和华叫摩西去收手杖', 'give', 8, { cx: 170, cy: 150, z: 0.85, n: 3 }],
  ['首领们走过来，把手杖', 'give', 7, { cx: 246, cy: 172, z: 1.9, n: 11 }],
  ['亚伦也把自己的交了上去', 'give', 7, { cx: 320, cy: 160, z: 1.5, mine: 1 }],
  ['他的杖会发芽', 'lean', 6, { cx: 200, cy: 130, z: 0.95, light: 1 }],
  ['用指节敲了敲', 'lean', 6, { cx: 180, cy: 150, z: 1.6, knock: 1, light: 0 }],
  ['摩西抱着十二根手杖走进会幕', 'inside', 8, { cx: 246, cy: 172, z: 1.25, mx: 236, lay: 1 }],
  ['那一夜，亚伦睡不着', 'bed', 8, { cx: 220, cy: 186, z: 1.7, feel: 1 }],
  ['会幕里面，一点声音也没有', 'inside2', 7, { cx: 290, cy: 196, z: 1.7, lamp: 0.35 }],
  ['摩西掀开帘子走进去', 'morning', 6, { cx: 96, cy: 152, z: 1.05, mx: 120 }],
  ['十一根手杖，还是昨天', 'morning', 6, { cx: 196, cy: 176, z: 1.6, mx: 190 }],
  ['有一根不一样', 'bloom', 9, { cx: 200, cy: 146, z: 1.1, g: 1 }],
  ['只用了一夜', 'bloom', 6, { cx: 236, cy: 120, z: 2 }],
  ['给大家看。后面的人', 'show', 7, { cx: 130, cy: 150, z: 0.8 }],
  ['首领们走上来', 'show', 7, { cx: 190, cy: 160, z: 1.35, took: 1 }],
  ['摩西却没有给他', 'show2', 7, { cx: 318, cy: 152, z: 1.8, ask: 1 }],
  ['放回法版前面保存起来', 'keep', 8, { cx: 290, cy: 186, z: 1.45, mx: 40 }],
  ['落在亚伦手心里', 'petal', 7, { cx: 200, cy: 160, z: 1.3, fall: 1 }],
  ['人都往后退，离会幕越远越好', 'last', 7, { cx: 130, cy: 150, z: 0.7, back: 1 }],
  ['我们完了', 'last', 6, { cx: -100, cy: 164, z: 1.4 }],
  ['凡是走近的，走近耶和华的帐幕的', 'last', 6, { cx: 120, cy: 180, z: 0.95 }],
  ['摩西没有回答', 'last', 5, { cx: 236, cy: 156, z: 2 }],
  ['亚伦合上手', 'petal2', 5, { cx: 206, cy: 160, z: 1.6, shut: 1 }],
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
  const S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, tent, rock, oil, blaze, dust } = S;
  const { gait, rod, pan, wisp, folk, grit, tents, bowing, pall } = common(S);
  const br = (now, i = 0) => Math.sin(now * 1.6 + i) * 0.7;
  const flower = (x, y, k, rot = 0, a = 1) => { if (k < 0.03) return; put(x, y, k, () => { for (let n = 0; n < 5; n++) { const t = (n / 5) * Math.PI * 2; oval(Math.cos(t) * 5, Math.sin(t) * 5, 5, 3.7, n % 2 ? '#fbe3ea' : '#f6cdd9', t); } oval(0, 0, 2.6, 2.6, '#c9506e'); for (let n = 0; n < 5; n++) { const t = (n / 5) * Math.PI * 2 + 0.6; oval(Math.cos(t) * 4, Math.sin(t) * 4, 0.8, 0.8, '#f0c46a'); } }, rot); void a; };
  const petalAt = (x, y, k, rot) => put(x, y, k, () => { oval(0, 0, 7, 4.6, '#f6cdd9'); oval(1.6, -0.6, 4.6, 2.8, '#fdeef2'); }, rot);
  /** 一根手杖，下端在 (x, y)，长 h；b 开花开到几成 */
  const stick = (x, y, h, rot, i = 0, b = 0) => put(x, y, 1, () => { const c = ['#8a5a34', '#7a4c2c', '#94663e', '#6d4530'][i % 4]; limb([[0, 0], [RN[i + 3] * 3 - 1.5, -h * 0.5], [0, -h]], c, 4.4); limb([[1, -4], [RN[i + 3] * 3 - 0.8, -h * 0.5], [0.8, -h]], '#c08f5c', 1.2); oval(0, -h, 3.4, 3.8, c); for (let n = 0; n < 3; n++) limb([[-2, -h * (0.62 + n * 0.05)], [2, -h * (0.62 + n * 0.05)]], '#4a3020', 1.1); if (b > 0) { for (let n = 0; n < 7; n++) { const y0 = -h * (0.42 + n * 0.085), d = n % 2 ? 1 : -1; limb([[0, y0], [d * 7 * b, y0 - 6 * b]], '#7a8f4a', 1.8); oval(d * 9 * b, y0 - 8 * b, 5 * b, 2.4 * b, '#7fa05a', d * -0.7); flower(d * 11 * b, y0 - 9 * b, 0.72 * b, n); } flower(0, -h - 3, 0.9 * b); for (const [u, d] of [[0.36, 1], [0.5, 1], [0.64, -1]]) oval(d * 6 * b, -h * u, 3 * b, 4.4 * b, '#b9a06a', d * 0.3); } }, rot);
  /** 坛外面包的铜片：一块一块，有锤子印，太阳扫过去时发亮 */
  const plates = (x, y, now) => put(x, y, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) { const u = -41 + n * 16.6, w = -46 + r * 15.4; box(u, w, 15.6, 14.6, ['#cc8040', '#bd7235', '#d98f4c'][(n + r * 2) % 3], 1.5); for (let q = 0; q < 3; q++) oval(u + 3 + q * 4.6, w + 4 + ((q + n) % 3) * 3.4, 1.7, 1.2, 'rgba(255,214,160,.5)'); limb([[u + 1, w + 0.8], [u + 14, w + 0.8]], '#ffd9a0', 1); limb([[u + 1, w + 14], [u + 14, w + 14]], '#8a4f26', 1); } const s = fr(now * 0.12), u = lerp(-60, 60, s); glow(u, -26, 34, 0.75 * Math.sin(Math.PI * s), '255,240,190'); glow(26, -40, 60, 0.45 + 0.15 * Math.sin(now * 1.3), '255,226,160'); });

  /** 院子：以利亚撒在捡，坛在左边 */
  const yard = ({ now, p }) => {
    const v = cam(p, now); H.court(v, now, { kind: 'day', sun: [110, 30, 16], chair: false, fire: 16, lit: 0.4 });
    lens(v, 1, () => {
      Z.cloudBank(250, -8, 230, 56, now, 1, '#f4eadc', '#d3c6bc', 10); if (p.clad > 0.5) plates(42, 232, now);
      if (p.left > 0.02) for (let n = 0; n < 24; n++) { if (RN[n + 210] > p.left + 0.02) continue; const x = -300 + n * 25 + RN[n] * 14, y = 246 + RN[n + 30] * 48; put(x, y, 0.86 + RN[n + 9] * 0.2, () => pan(-20, 0, 1, { lit: RN[n + 60] > 0.8 ? 0.5 : 0 }), (RN[n + 70] - 0.5) * 0.5, n % 2 ? 1 : -1); if (n % 4 === 0) wisp(x, y - 6, 50, now, 0.55, 0.6); }
      if (p.clad < 0.5) { const l = p.low * (0.85 + 0.15 * Math.sin(now * 1.8)); person('eleazar', p.ex, 252, { step: gait('el', p.ex), lean: 1.05 * l, sit: 0.3 * l, seat: 38, nod: 0.22 + l * 0.1, h1: [lerp(15, 38, l), lerp(-44, -4, l)], h2: [lerp(8, 26, l), lerp(-41, -20, l)] }); if (p.low > 0.5) for (let n = 0; n < 3; n++) pan(p.ex - 60 + n * 4, 250 - n * 9, 0.9, { lit: 0 }); }
      else { person('aaron', p.ax, 246, { face: -1, step: gait('aa', p.ax), nod: 0.24, h1: [22, -52], breath: br(now) }); }
    });
  };

  /** 会幕前：左边是全体会众，右边是摩西和亚伦 */
  const mob = ({ now, p }) => {
    const v = cam(p, now), G = p.glory, q = p.near; H.court(v, now, { kind: 'noon', sun: null, altar: false, chair: false, lit: 0.3 + G * 0.7 });
    lens(v, 1, () => {
      Z.cloudBank(250, lerp(-8, 24, G), lerp(230, 400, G), lerp(56, 130, G), now, 1, mix('#f4eadc', '#ffecba', G), mix('#d3c6bc', '#efc77e', G), 13); if (G > 0.01) { glow(250, 40, 280, 0.6 * G, '255,232,168'); glow(250, 130, 150, 0.35 * G, '255,240,200'); }
      Z.crowd(now, { x0: -900, x1: 60 + q * 60, y: 236, rows: 4, n: 40, k: 2.4, gap: 6 });
      for (let r = 0; r < 2; r++) for (let n = 0; n < 8; n++) { const i = r * 8 + n, x = lerp(-200, -96, q) + n * 38 + r * 17 + RN[i] * 9, y = 240 + r * 13; folk(x, y, 0.96 + r * 0.05, i * 3 + 1, { arm: i % 3 !== 1 ? 0.6 + 0.4 * Math.sin(now * 3.4 + i * 1.7) : 0, bend: 0.05 * q }); }
      const t = p.turn, mx = p.mx, f = t > 0.5 && p.bow < 0.04 ? 1 : -1; if (p.bow > 0.04) { bowing('aaron', mx + 62, 244, G && p.bow < 0.9 ? 1 : p.bow, { face: -1 }); bowing('mosesold', mx - 4, 252, p.bow, { face: -1 }); }
      else { person('aaron', mx + 44, 244, { face: f, step: gait('aa', mx), nod: 0.05 - 0.16 * G, h1: [18, -48], h2: [6, -42], breath: br(now, 1) * 1.6 }); rod(mx + 20 * f, 194, 98, 0, 0.46); person('mosesold', mx, 252, { face: f, step: gait('mo', mx), nod: -0.14 * G, h1: [20, -57], breath: br(now, 2) }); }
    });
  };

  /** 夜里的营地：灯从左边一盏一盏灭过来，亚伦站在中间 */
  const dark = ({ now, p }) => {
    const v = cam(p, now), edge = lerp(-760, 214, p.out); sky('night', v, now, { hills: ['#2c3160', '#232650'] });
    const T = [], at = (x) => cl((x - edge) / 60); for (let n = 0; n < 15; n++) T.push([-760 + n * 118 + RN[n] * 26, 222, 0.62]); for (let n = 0; n < 9; n++) { const x = -640 + n * 186 + RN[n + 9] * 22; if (Math.abs(x - 200) > 66) T.push([x < 330 && x > 260 ? 306 : x, 238, 0.98]); }
    lens(v, 1, () => {
      flat(214, '#2f3158'); for (const [x, y, k] of T) { const l = at(x), w = x > 230 && x < 380 && p.burn > 0.5 ? 0.75 + 0.25 * Math.sin(now * 9) * Math.sin(now * 2.3) : 0.85 + 0.1 * Math.sin(now * 3 + x); tent(x, y, k, l > 0.02 ? l * w : 0, l > 0.5 ? '#4a3d58' : '#23233f', l > 0.5 ? '#382e48' : '#1b1b33'); }
      flat(248, '#282a4e'); oval(420, 256, 210, 13, 'rgba(255,196,110,.16)');
      // 左边：静下来的那一半，只剩地上的东西
      for (const [x, y, c] of [[-40, 262, '#4a3a4c'], [-180, 268, '#40405f'], [70, 272, '#3d3654'], [-320, 262, '#4a3a4c']]) S.jar(x, y, 0.6, c); limb([[-120, 272], [-60, 268]], '#4a4058', 3.4); limb([[20, 264], [66, 260]], '#4a4058', 3.4);
      // 右边：挤在一起的人
      for (let n = 0; n < 9; n++) folk(388 + n * 25 + RN[n] * 6, 246 + (n % 3) * 4, 0.96, n + 2, { face: -1, bend: -0.05 + 0.02 * Math.sin(now * 5 + n) }); person('woman', 372, 260, { face: -1, k: 0.98, h1: [18, -44], h2: [14, -36], nod: 0.1 }); person('child', 352, 262, { face: 1, k: 0.58, h1: [18, -58] }); person('man', 412, 262, { face: -1, h1: [22, -52] }); person('child', 440, 263, { face: -1, k: 0.62 });
      const b = p.burn, x = p.ax, lo = p.low, hy = lerp(-74, -46, lo); if (b > 0.02) { glow(x, 190, 190, 0.5 * b, '255,190,110'); }
      person('aaron', x, 258, { k: 1.05, face: -1, step: gait('ad', x), h1: [lerp(24, 20, lo), hy], h2: b > 0.05 && b < 0.95 ? [36, -92 + Math.sin(now * 5) * 3] : [lerp(16, 6, lo), lerp(-66, -40, lo)], nod: 0.04 + lo * 0.2, breath: br(now) * 2 }); pan(x - 25, 258 + hy * 1.05, 0.95, { face: -1 }); if (b > 0.02) for (const o of [-14, 0, 12]) wisp(x - 50 + o, 250 + hy * 1.05, 170, now + o, b, 1.8);
    });
  };

  const inside = ({ now, p }) => {
    const v = cam(p, now); H.inside(v, now, { night: 1, lamp: p.lamp, veil: 0.7, shine: 0.45, table: true });
    lens(v, 1, () => { const l = p.lay; if (l > 0.55) row(264, 0); const mx = p.mx; if (mx > -300) { const low = Math.sin(Math.PI * cl((l - 0.3) / 0.7)) * 1; if (l <= 0.55) for (let n = 0; n < 12; n++) stick(mx + 26 + n * 1.6, 252 - low * 8, 98, 0.1 + n * 0.02 + low * 0.8, n); person('mosesold', mx, 250, { step: gait('mi', mx), lean: low * 0.8, sit: low * 0.25, seat: 38, nod: 0.12, h1: [lerp(26, 38, low), lerp(-58, -14, low)], h2: [lerp(22, 32, low), lerp(-42, -10, low)] }); } });
  };
  /** 十二根并排平放在约柜前面；b 开花的那一根 */
  const row = (y, b) => { for (let n = 0; n < 12; n++) { const yy = y - 22 + n * 3.6, x = 262 + (n % 3) * 3; if (n === 7 && b) continue; stick(x, yy, 96, 1.5 + (RN[n + 11] - 0.5) * 0.05, n); } if (b) stick(258, y - 2, 98, 1.42, 7, b); };

  /** 院子里给大家看：摩西拿着开花的杖 */
  const show = ({ now, p }) => {
    const v = cam(p, now), B = p.back; H.court(v, now, { kind: 'day', sun: [70, 34, 16], altar: false, chair: false, lit: 0.5 });
    lens(v, 1, () => {
      Z.cloudBank(250, -8, 230, 56, now, 1, '#f4eadc', '#d3c6bc', 10); const off = B * 170; Z.crowd(now, { x0: -900 - off, x1: 40 - off, y: 236, rows: 4, n: 38, k: 2.4, gap: 6 });
      for (let n = 0; n < 10; n++) { const x = -190 + n * 40 + RN[n] * 8 - off; folk(x, 242 + (n % 2) * 9, 0.98, n * 3 + 2, { bend: -0.14 * B, arm: B > 0.4 && n % 3 === 0 ? 0.7 : 0 }); if (p.took > 0.3 && B < 0.02 && n > 3) fade((p.took - 0.3) * 2, () => stick(x + 9, 246 + (n % 2) * 9, 92, 0.02, n)); }
      const a = p.ask, mx = p.mx, b = 1; if (B < 0.02) { if (p.took < 0.5) for (let n = 0; n < 11; n++) stick(mx + 20 + n * 1.7, 250, 96, 0.1 + n * 0.014, n); person('aaron', mx + 70, 246, { face: -1, h1: [lerp(15, 38, a), lerp(-44, -62, a)], nod: 0.04, breath: br(now) }); person('mosesold', mx, 252, { face: p.took > 0.9 && a > 0.02 ? 1 : -1, h1: p.took > 0.9 && a > 0.02 ? [14, -46] : [34, -60], h2: p.took > 0.9 && a > 0.02 ? [-34, -60] : [16, -50], breath: br(now, 2) }); stick(mx - 38, 252, 112, -0.04, 7, b); }
      else { rod(mx - 20, 194, 98, 0, 0.46); person('mosesold', mx, 252, { face: -1, h1: [20, -57], breath: br(now, 2) }); person('aaron', 306, 244, { face: -1, h1: [16, -52], h2: [12, -48], nod: 0.2, breath: br(now) }); }
    });
  };

  /** 一只摊开的手，一片花瓣落进来，手合上 */
  const palm = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#a9a58c', '#94906f'] });
    lens(v, 1, () => { flat(238, '#cda772'); const u = p.shut, f = p.fall, q = '#a56d47', d = '#8a5636'; limb([[430, 300], [340, 246], [282, 214]], '#e6e0cf', 62); limb([[322, 238], [286, 216]], '#c2baa4', 64); limb([[318, 226], [306, 246]], '#e8cf9a', 7); limb([[290, 214], [214, 196]], q, 44);
      limb([[262, 204], [206, 192]], q, 52); oval(206, 188, 34, 17, '#b98058');
      if (u < 0.02) { limb([[236, 178], [212, 158], [192, 156]], q, 13); }
      const w = Math.sin(now * 1.6 + f * 5) * 18 * (1 - f); petalAt(208 + w, lerp(36, 185, f), 1.9, lerp(3.2, 0.2, f));
      for (let n = 0; n < 4; n++) { const y = 176 + n * 11, l = 58 - Math.abs(n - 1.4) * 6, k = Math.sin(Math.PI * u) * 34; limb([[182, y], [lerp(182 - l * 0.5, 172, u), y - k * 0.4], [lerp(182 - l, 222 - n * 3, u), y - 3 - k + (u > 0.6 ? 2 : 0)]], n % 2 ? q : '#9c6541', 12.5); }
      if (u >= 0.02) limb([[236, 178], [lerp(212, 206, u), lerp(158, 170, u)], [lerp(192, 184, u), lerp(156, 176, u)]], q, 13);
      glow(190, 176, 90, 0.35, '255,240,220'); });
  };

  return {
    yard, yard2: yard, mob, mob2: mob, dark, dark2: dark, inside, inside2: inside, show, show2: show, last: show, petal: palm, petal2: palm,
    pour({ now, p }) {
      const v = cam(p, now), t = p.tip; sky('day', v, now, { sun: [90, 50, 15], hills: ['#a9988c', '#8f7f74'] });
      lens(v, 0.5, () => { flat(206, '#c9a272'); for (let n = 0; n < 9; n++) tent(-260 + n * 48, 210 + (n % 2) * 4, 0.24, 0, '#5a4650', '#4a3a40'); });
      lens(v, 1, () => { flat(226, '#d6b07e'); grit(226); rock(360, 236, 1.2); person('eleazar', 190, 246, { lean: 0.22 * t, nod: 0.2, h1: [30, lerp(-54, -48, t)], h2: [22, -46] }); pan(220, lerp(192, 200, t), 1.1, { rot: 1.05 * t, lit: 0.8 }); const q = cl(t * 1.6 - 0.5); if (q > 0) for (let n = 0; n < 9; n++) { const u = fr(now * 0.8 + n / 9); oval(246 + (RN[n] - 0.5) * 14, lerp(232, 254, u), 2.6, 2.4, n % 2 ? '#e2582e' : '#ffb45c'); } for (let n = 0; n < 16; n++) oval(246 + (RN[n + 20] - 0.5) * 60 * q, 257 - RN[n + 50] * 7 * q, 4, 3, n % 3 ? '#4a3a38' : '#d9582e'); glow(246, 254, 40, 0.4 * q, '255,150,80'); wisp(246, 250, 100, now, q, 1.1); });
    },
    /** 一只空香炉，托在手里 */
    one({ now, p }) { const v = cam(p, now), u = p.up; sky('day', v, now, { sun: null, hills: ['#a9988c', '#8f7f74'] }); lens(v, 1, () => { flat(232, '#d6b07e'); above(214, 210, 0.8 * u, now); const y = lerp(214, 180, u); limb([[-40, 260], [40, y + 46], [104, y + 20]], '#e9e2cf', 36); limb([[70, y + 34], [112, y + 14]], '#ad7449', 22); limb([[430, 268], [340, y + 52], [268, y + 26]], '#c9c0a6', 36); limb([[306, y + 42], [262, y + 24]], '#9c6541', 22); pan(108, y, 4, { lit: 0 }); for (const o of [-7, 2, 11]) limb([[104, y + 12 + o], [128, y + o]], '#ad7449', 9); for (const o of [0, 16, 32]) limb([[266 - o, y + 26], [250 - o, y + 24]], '#9c6541', 9); }); },
    /** 把香炉锤成薄片 */
    forge({ now, p }) {
      const v = cam(p, now), f = p.flat; sky('dusk', v, now, { sun: [330, 130, 15], hills: ['#7f5a80', '#6b4a70'] }); lens(v, 0.7, () => { flat(208, '#9a6450'); tents(212, 0.3); });
      lens(v, 1, () => { flat(228, '#b57a56'); grit(228); blaze(330, 246, 52, 44, now); rock(210, 252, 1.5, '#8c7a6e', '#6c5c54'); const h = Math.sin(now * 5.2), w = Math.max(0, h); box(188, 214, 48, 5, '#d08f4e', 2); box(188 - 8 * f, 212, 48 + 20 * f, 4, '#e8b070', 2);
        person('smith', 160, 250, { lean: 0.3, nod: 0.2, h1: [lerp(40, 22, w), lerp(-44, -104, w)], h2: [30, -36] }); const hx = 160 + lerp(40, 22, w), hy = 250 + lerp(-44, -104, w); put(hx, hy, 1, () => { limb([[-6, 6], [22, -8]], '#7a4c2c', 4); box(16, -18, 12, 22, '#6a6470', 2); }, lerp(0.3, -0.7, w)); if (h < -0.55) { glow(212, 212, 40, 0.8, '255,220,140'); for (let n = 0; n < 6; n++) limb([[212, 211], [212 + Math.cos(-0.4 - n * 0.45) * 22, 211 + Math.sin(-0.4 - n * 0.45) * 18]], '#ffe19a', 1.6); }
        person('eleazar', 268, 248, { face: -1, h1: [26, -36], h2: [18, -44], nod: 0.2 }); for (let n = 0; n < 6; n++) box(70 - (n % 2) * 4, 246 - n * 5, 46, 4, n % 2 ? '#c07f42' : '#dd9f5c', 1); for (let n = 0; n < 5; n++) put(20 + n * 9, 254 - (n % 2) * 8, 1, () => pan(-20, 0, 0.9, { lit: 0 }), 0.2 * n - 0.4); });
    },
    take({ now, p }) {
      const v = cam(p, now), u = p.up, x = p.ax; H.court(v, now, { kind: 'dusk', sun: null, chair: false, fire: 34, lit: 0.8 }); lens(v, 1, () => { plates(42, 232, now); Z.cloudBank(250, 20, 380, 110, now, 1, '#f6cf9a', '#c98a6a', 12); glow(250, 40, 240, 0.5, '255,220,150');
        const a = Math.sin(Math.PI * cl(u)) * 0.4 + u * 0.6; person('aaron', x, 248, { face: -1, step: gait('at', x), lean: 0.12 * u, h1: [lerp(16, 36, a), lerp(-44, -76, a)], h2: [10, -44], breath: br(now) }); if (u > 0.05) { pan(x - 36 * a, 248 - 76 * a, 0.95, { face: -1, lit: u }); wisp(x - 62, 170, 80, now, u, 0.9); } person('mosesold', x + 76, 252, { face: -1, h1: [lerp(34, 18, u), lerp(-78, -48, u)], lean: 0.1 * (1 - u), breath: br(now, 1) }); });
    },
    /** 坛边放着的一只香炉；亚伦看着它 */
    reach({ now, p }) { const v = cam(p, now); sky('dark', v, now, { hills: null }); lens(v, 1, () => { flat(226, '#2f2434'); for (let n = 0; n < 26; n++) { const x = -150 + n * 28 + RN[n] * 10, y = 198 + (n % 4) * 7; fade(0.34, () => put(x, y, 0.5, () => pan(-20, 0, 1, { lit: 0.25 }), 0, n % 2 ? 1 : -1)); if (n % 3 === 0) wisp(x, y - 4, 60, now + n, 0.3, 0.5); } glow(226, 236, 130, 0.55, '255,170,100'); pan(196, 240, 1.7, { lit: 0.4 }); person('aaron', 120, 250, { k: 1.15, nod: 0.42, lean: 0.12, h1: [12, -44], h2: [8, -40], breath: br(now) }); }); },
    run({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.17) * 460, st = now * 9; sky('dusk', v, now, { hills: ['#6b4568', '#543654'] });
      lens(v, 1, () => { flat(214, '#8d5a4e'); for (let n = -3; n < 6; n++) tent(n * 230 + o * 0.5 - 160, 222, 0.9, 0.7, n % 2 ? '#5a4048' : '#4c3642', '#3a2a36'); flat(230, '#a0684f'); for (let n = -3; n < 9; n++) { const x = n * 92 + fr(now * 0.5) * 92 - 60; void x; } for (let n = 0; n < 10; n++) { const x = -420 + fr(n / 10 + now * 0.085) * 1000; folk(x, 236, 0.92, n * 3 + 1, { face: x > 210 ? -1 : 1, bend: -0.08, arm: n % 4 === 0 ? 0.6 : 0 }); }
        for (let n = 0; n < 8; n++) { const u = fr(now * 0.7 + n / 8); oval(lerp(190, 360, u), 262 - u * 10, 10 + u * 14, 4 + u * 5, `rgba(226,180,140,${0.4 * (1 - u)})`); }
        person('aaron', 210, 260, { k: 1.12, face: -1, step: st, lean: 0.3, nod: -0.05, h1: [28, -64 + Math.sin(st * 2) * 1.6], h2: [2, -34] }); const y = 260 - 72 + Math.sin(st * 2) * 1.8; pan(178, y, 1.05, { face: -1 }); for (const [w, a] of [[1, 0.16], [0.55, 0.22]]) { const l = [], q = []; for (let n = 0; n <= 14; n++) { const u = n / 14, X = 152 + u * 170, Y = y - 12 - u * 62 + Math.sin(u * 8 - now * 5) * 9 * u, h = (1.4 + u * 13) * w * Math.min(1, (1 - u) * 3); l.push([X, Y - h]); q.push([X, Y + h]); } poly([...l, ...q.reverse()], `rgba(246,232,216,${a})`); } for (let n = 0; n < 6; n++) { const u = fr(now * 1.3 + n / 6); oval(156 + u * 70, y - 8 - u * 16 + RN[n] * 8, 1.6, 1.6, `rgba(255,170,90,${1 - u})`); } });
    },
    home({ now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'night', sun: [60, 30, 12], altar: false, chair: false, lit: 0.9 }); lens(v, 1, () => { glow(250, 170, 170, 0.45, '255,206,130'); const x = p.ax; person('mosesold', 262, 246, { face: -1, h1: [lerp(16, 30, cl((x - 80) / 90)), -56], nod: 0.04, breath: br(now) }); person('aaron', x, 250, { step: gait('ah', x), lean: 0.16, nod: 0.24, h1: [14, -40] }); pan(x + 13, 210, 0.9, { lit: 0.3, rot: 0.3 }); wisp(x + 34, 208, 60, now, 0.5, 0.7); }); },
    give({ now, p }) {
      const v = cam(p, now), n0 = p.n, i = Math.floor(n0), u = n0 - i, m = p.mine; H.court(v, now, { kind: 'day', sun: [70, 34, 16], altar: false, chair: false, lit: 0.4 });
      lens(v, 1, () => { Z.cloudBank(250, -8, 230, 56, now, 1, '#f4eadc', '#d3c6bc', 10); for (let n = 0; n < 8; n++) { const x = -96 + n * 37 + RN[n] * 5, had = n < 8 - Math.ceil(n0 * 0.72); folk(x, 244 + (n % 2) * 7, 0.98, n * 3 + 1, {}); if (had) stick(x + 9, 248 + (n % 2) * 7, 92, 0.02, n); } const g = Math.sin(Math.PI * u); person('elder', 196, 250, { h1: [lerp(16, 36, g), lerp(-46, -58, g)], breath: br(now, 1) }); if (u > 0.03 && u < 0.97) stick(196 + lerp(16, 40, u), 250, 92, 0.03, i);
        for (let n = 0; n < i; n++) stick(262 + n * 1.7, 250, 96, -0.05 + n * 0.012, n); person('mosesold', 288, 252, { face: -1, h1: [lerp(22, 34, g), -58], h2: [18, -46], breath: br(now, 2) }); person('aaron', 356, 246, { face: -1, h1: [lerp(16, 36, m), lerp(-50, -62, m)], nod: 0.06, breath: br(now, 3) }); stick(lerp(341, 304, m), 250, 94, lerp(0, -0.05, m), 7); });
    },
    lean({ now, p }) {
      const v = cam(p, now), k = p.knock, hit = k > 0.3 ? Math.max(0, Math.sin(now * 7)) : 0; sky('day', v, now, { sun: null, hills: null }); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#e2d3b2'); for (let n = -12; n < 20; n++) limb([[n * 62, -400], [n * 62 + Math.sin(now * 0.7 + n) * 2, 226]], '#cdbc96', 3); flat(226, '#cda772'); above(200, 200, 0.9 * p.light, now); for (let n = 0; n < 12; n++) stick(100 + n * 17, 246 + (n % 3) * 3, 158 + RN[n] * 14, (n % 2 ? 0.03 : -0.02) + (n === 4 ? hit * 0.012 : 0), n);
        if (k > 0.02) { const x = lerp(-80, 0, cl(k * 1.4)) + hit * -9; limb([[x - 130, 250], [x + 30, 184], [x + 100, 152]], '#7a5f8a', 30); limb([[x + 88, 158], [x + 128, 146]], '#94603d', 20); oval(x + 142, 145, 15, 13, '#94603d'); for (const o of [-7, 1, 9]) oval(x + 153, 144 + o, 5, 4.6, '#a26a44'); if (hit < 0.12 && k > 0.6) for (const [a, b] of [[-14, -16], [-20, 0], [-14, 16]]) limb([[176 + a * -0.6, 145 + b * 0.7], [176 + a * -1.2, 145 + b * 1.3]], '#8a6a48', 2); } });
    },
    bed({ now, p }) {
      const v = cam(p, now), f = p.feel; sky('dark', v, now, { hills: null }); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#241d38'); for (let n = -10; n < 18; n++) limb([[200 + (n - 3) * 20, -160], [n * 62 - 20, 226]], '#1c162c', 4); flat(224, '#33283f'); poly([[330, 224], [350, 120], [392, 120], [410, 224]], '#141a3a'); for (let n = 0; n < 7; n++) oval(350 + RN[n] * 44, 130 + RN[n + 9] * 60, 1, 1, '#e8e6ff'); glow(380, 180, 90, 0.3, '170,190,255'); box(76, 246, 190, 7, '#6a5570', 3); box(80, 240, 40, 9, '#8d7f95', 4); poly([[150, 247], [156, 232], [196, 228], [262, 236], [268, 248]], '#4f5f8a'); person('aaron', 150, 248, { sit: 1, seat: 15, legs: 'cross', nod: 0.22, lean: 0.1 + 0.24 * f, h1: [lerp(18, 47, f), lerp(-24, -4 + Math.sin(now * 1.6) * 1.2, f)], h2: [10, -20], breath: br(now) }); limb([[178, 257], [282, 254]], 'rgba(150,130,170,.28)', 5); });
    },
    morning({ now, p }) { const v = cam(p, now); H.inside(v, now, { night: 0.35, lamp: 0.7, veil: 0.7, shine: 0.4 }); lens(v, 1, () => { row(264, 1); glow(310, 246, 70, 0.35, '255,230,220'); poly([[-60, 40], [-20, 40], [16 + Math.sin(now) * 2, 236], [-60, 236]], '#3f6aa8'); poly([[-96, 40], [-60, 40], [-60, 236], [-96, 236]], '#7a4a8c'); poly([[-20, 60], [70, 236], [16, 236]], 'rgba(255,240,200,.2)'); person('mosesold', p.mx, 250, { step: gait('mm', p.mx), nod: 0.16, h1: [18, -46], breath: br(now) }); }); },
    /** 开花的那一根，放回约柜前面 */
    keep({ now, p }) { const v = cam(p, now); H.inside(v, now, { night: 0.7, lamp: 0.9, veil: 0.75, shine: 0.6 }); lens(v, 1, () => { glow(306, 220, 80, 0.4, '255,226,216'); stick(262, 258, 100, 1.44, 7, 1); person('mosesold', p.mx, 250, { face: -1, step: gait('mk', p.mx), nod: 0.1 }); }); },
    /** 近看：干木头上长出芽、花、杏仁 */
    bloom({ now, p }) {
      const v = cam(p, now), G = p.g, at = (a, b) => cl((G - a) / (b - a)); sky('dark', v, now, { hills: null });
      lens(v, 1, () => { box(-1600, -900, 3600, 2600, '#3a2a3c'); for (let n = -9; n < 16; n++) limb([[n * 60, -400], [n * 60 + Math.sin(now * 0.5 + n) * 2, 600]], '#322436', 12); glow(210, 130, 240, 0.45 + 0.3 * G, '255,214,150');
        for (let n = 0; n < 5; n++) limb([[-60, 262 + n * 13], [470, 236 + n * 13]], n % 2 ? '#6d4530' : '#7a4c2c', 9);
        const P = (t) => [lerp(-30, 450, t), lerp(214, 96, t) + Math.sin(t * 9) * 4]; const line = Array.from({ length: 16 }, (_, i) => P(i / 15)); limb(line, '#5d3a26', 19); limb(line, '#8a5a34', 14); limb(line.map(([x, y]) => [x, y - 4]), '#b98a5a', 3); for (const t of [0.2, 0.47, 0.72]) { const [x, y] = P(t); oval(x, y + 1, 5, 3.6, '#5d3a26', -0.2); }
        for (let n = 0; n < 9; n++) { const t = 0.16 + n * 0.078, [x, y] = P(t), d = n % 2 ? 1 : -1, s = at(0.06 * n * 0.6, 0.35 + n * 0.03), len = (26 + RN[n] * 18) * s, ex = x + d * 6 * s + 8 * s, ey = y + d * len; if (s < 0.03) continue; limb([[x, y + d * 5], [ex, ey]], '#7a8f4a', 4); for (const q of [-1, 1]) oval(ex + q * 11 * s, ey - d * 6 * s, 12 * s, 4.6 * s, q > 0 ? '#8fb066' : '#7a9c54', q * 0.6 * d); const fl = at(0.35 + n * 0.03, 0.72 + n * 0.02); if (n % 3 !== 2) flower(ex + 2, ey + d * 5, 2.1 * fl + 0.0, n + Math.sin(now * 0.8 + n) * 0.08); else { const al = at(0.65, 0.98); if (al > 0.03) { oval(ex + 4, ey + 9 * al, 10 * al, 15 * al, '#a99058', 0.2); oval(ex + 2, ey + 7 * al, 6 * al, 11 * al, '#c9b27a', 0.2); limb([[ex + 4, ey - 2 * al], [ex + 6, ey + 20 * al]], '#8a7040', 1.8); } } } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
