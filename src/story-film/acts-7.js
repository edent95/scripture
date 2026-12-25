// 《使徒行传》第 7 章，「讲成故事」的写法：大祭司问一句，司提反讲了一个民族的故事。他讲的往事一幕一幕演出来：没有地的老人、卖掉的弟弟、推开的人、烧着的荆棘、牛犊、帐棚和殿；最后回到大厅，他抬头看见了光。
// 石头只画落在地上的；耶稣只有光，没有人形。大厅和街在 acts-stage.js，埃及、西奈、示罗、大卫的城用各自的共用布景。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, COUNCIL, actsStage } from './acts-stage.js';
import { EGYPT_FOLK, HALL as EHALL, egyptStage } from './egypt-stage.js';
import { EXODUS_FOLK, PALACE, exodusStage } from './exodus-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { SHILOH_FOLK, shilohStage } from './shiloh-stage.js';
import { DAVID_FOLK, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

// ── 这几章共用的小零件（人群里轻一点的大人、饼和篮子、特写的手、长凳上的长老）──
const TONES = { day: null, dawn: [0.98, 0.84, 0.82], dusk: [0.93, 0.72, 0.66], night: [0.34, 0.37, 0.62] };
const ROBES = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#d8b060', '#9a8f7a', '#7f9fb8', '#c98a4a', '#7a8f5a', '#d8c9a8'], WRAPS = ['#e6dcc4', '#b4c8d0', '#d8c0a8', '#c8d0b4', '#dcb8b4', '#efe6d2'], SKINS = ['#a26a44', '#94603d', '#b07850'];
const wrapN = (n, m) => ((n % m) + m) % m;
const extras = (S, K) => {
  const { poly, limb, box, oval, glow, put, lens, person } = S;
  const tone = (time) => { const m = TONES[time]; return (hex) => (m ? `rgb(${m.map((k, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)).join(',')})` : hex); };
  /** 人群里的一个人（比 person 轻）：脚底 (x, y)，站着约 104k 高。sit 只露上身；arm 举手 0–1；point 往前指 0–1；nod 低头 */
  const folk = (x, y, k, i, { face = 1, arm = 0, point = 0, nod = 0, t = (c) => c, white = 0, sway = 0, load = 0 } = {}) => put(x, y, k, () => {
    const c = t(white ? '#f4eee0' : ROBES[wrapN(i, 10)]), d = t(white ? '#cfc8b4' : '#6a5444'), s = t(SKINS[wrapN(i, 3)]), w = t(white ? '#fbf7ec' : WRAPS[wrapN(i * 5 + 2, 6)]), h = t('#2a1c1a'), bare = !white && wrapN(i * 3, 4) === 0;
    if (load) { oval(-15, -66, 13, 17, t('#a8845a')); limb([[-24, -72], [-6, -60]], t('#7a5a3a'), 2); }
    poly([[-12, -2], [-9, -46], [-13, -74], [-7, -80], [7, -80], [13, -74], [9, -46], [13, -2]], c); poly([[-12, -2], [-9, -46], [-12, -72], [-5, -60], [-3, -2]], 'rgba(40,24,40,.16)'); limb([[-9, -46], [9, -46]], d, 4); limb([[-5, -1], [-1, -1]], s, 4); limb([[5, -1], [10, -1]], s, 4);
    limb([[0, -80], [nod * 6, -88]], s, 7);
    put(nod * 9, -94 + nod * 3, 1, () => { oval(-1.6, -1, 10.4, 11.2, bare ? h : w); if (!bare) poly([[-12, -2], [-4, 2], [-5, 20], [-14, 17]], w); oval(2.2, 1, 8.4, 9.6, s); poly([[-8, -4], [-4, -11], [5, -11.6], [10.4, -5], [2, -6]], bare ? h : w); if (wrapN(i, 3)) poly([[-2, 4], [10, 2], [8.6, 12], [4, 19], [0, 11]], t(wrapN(i, 5) === 1 ? '#d9d2c4' : '#3a2a22')); }, nod * 0.5);
    const q = Math.max(arm, point), hx = lerp(8, arm > point ? 14 : 36, q), hy = lerp(-42, arm > point ? -112 - sway * 5 : -78 + sway * 3, q); limb([[8, -73], [lerp(12, 20, q), lerp(-56, arm > point ? -88 : -70, q)], [hx, hy]], c, 7.4); oval(hx, hy, 3.8, 3.8, s);
  }, 0, face);
  /** 饼 */
  const bread = (x, y, k = 1, c = '#d9a45c') => put(x, y, k, () => { oval(0, -3, 9, 4.6, '#a8703c'); oval(0, -4.4, 8.6, 4, c); limb([[-4, -5.4], [3, -6]], '#f0cf90', 1.4); });
  /** 篮子，底在 (x, y)；n 里面几个饼 */
  const basket = (x, y, k = 1, n = 4, rot = 0) => put(x, y, k, () => { for (let i = 0; i < n; i++) bread(-10 + i * 7, -15 - (i % 2) * 3, 0.9); poly([[-19, -15], [19, -15], [14, 1], [-14, 1]], '#a87842'); for (const u of [-10, -5]) limb([[-17 - u * 0.1, u], [17 + u * 0.1, u]], '#7f5629', 1.6); for (let i = -3; i < 4; i++) limb([[i * 5, -14], [i * 4, 0]], '#c69558', 1.6); limb([[-20, -15], [20, -15]], '#d9ab6a', 3.4); }, rot);
  const bowl = (x, y, k = 1, full = 0) => put(x, y, k, () => { if (full > 0.02) { oval(0, -10, 12, 6 * full + 2, '#e6c98c'); bread(-3, -11 - full * 3, 0.8 * full); } poly([[-15, -10], [15, -10], [8, 1], [-8, 1]], '#9a5a3a'); oval(0, -10, 15, 3, full > 0.02 ? '#e6c98c' : '#5d3322'); limb([[-15, -10], [15, -10]], '#c98a5a', 1.8); if (full > 0.02) bread(2, -9 - full * 4, 0.8 * full); });
  /** 特写用的手臂：从 (x0, y0) 伸到手 (x, y)，手心向下 */
  const hand = (x0, y0, x, y, sleeve, skin, k = 1) => { const a = Math.atan2(y - y0, x - x0); limb([[x0, y0], [lerp(x0, x, 0.72), lerp(y0, y, 0.72)]], sleeve, 44 * k); limb([[lerp(x0, x, 0.6), lerp(y0, y, 0.6)], [x, y]], skin, 20 * k); put(x, y, k, () => { oval(4, 0, 17, 12, skin); for (let n = 0; n < 4; n++) limb([[12, -7 + n * 5], [32 - Math.abs(n - 1.4) * 3, -7 + n * 5.6]], skin, 6.4); for (let n = 0; n < 3; n++) limb([[18, -4.4 + n * 5.4], [29, -4.4 + n * 5.6]], 'rgba(70,36,26,.35)', 1); limb([[2, 8], [16, 17]], skin, 7); }, a); };
  /** 公会后面长凳上的长老：up 0 坐着 → 1 站起来；nod 点头；fury 发怒；look 都朝 x 看；from 只画第几个以后 */
  const bench = (v, now, { up = 0, nod = 0, fury = 0, look = 150 } = {}) => lens(v, 0.92, () => { for (let n = 0; n < 8; n++) { const x = -34 + n * 44 + (n % 2) * 4, j = fury * Math.sin(now * 8 + n * 2) * 1.5; person(n % 2 ? 'councillor2' : 'councillor', x + j, 199 + (n % 2) * 4 + up * 8, { k: lerp(0.72, 0.78, up), face: x < look ? 1 : -1, sit: 1 - up, seat: 24, breath: Math.sin(now * 1.2 + n) * 0.6, lean: 0.24 * fury, nod: 0.05 * (n % 3) + nod * 0.4 * Math.max(0, Math.sin(now * 2.4 + n * 1.7)), h1: fury > 0.3 ? [lerp(8, 30 - (n % 2) * 14, fury), lerp(-40, n % 2 ? -104 + Math.sin(now * 7 + n) * 5 : -70, fury)] : undefined }); } });
  return { tone, folk, bread, basket, bowl, hand, bench };
};
const H = { cx: 200, cy: 150, z: 1, hp: 0, say: 0, push: 0, point: 0, nod: 0, look: 0, light: 0, up: 0, fury: 0, rush: 0, chair: 0 };
const YARD0 = { cx: 200, cy: 150, z: 1, mx: -60, hit: 1, turn: 0 };
const FIELD = { cx: 200, cy: 150, z: 1, wit: 0, stones: 0, kneel: 0, light: 0, dusk: 0 };
const BUSH = { cx: 200, cy: 150, z: 1, mx: 60, hide: 0, staff: 0 };
const CAMP = { cx: 200, cy: 150, z: 1, near: 0, ask: 0, up: 0 };
const START = {
  h1: H, h2: { ...H, say: 1, cx: 190, cy: 146, z: 0.95 }, h3: { ...H, say: 1, cx: 140, cy: 160, z: 1.6 }, h4: { ...H, say: 1, cx: 120, cy: 160, z: 1.3 }, h5: { ...H, say: 0.6, cx: 160, cy: 156, z: 1.6 }, h6: { ...H, say: 1, cx: 60, cy: 150, z: 1.5 },
  ur: { cx: 200, cy: 140, z: 0.9, light: 0 }, walk: { x: 0 }, foot: { z: 1, on: 0 }, night: { cx: 160, cy: 160, z: 1.3 }, sons: { cx: 60, cy: 160, z: 1.5 },
  sold: { cx: 130, cy: 160, z: 1.4, far: 0 }, phar: { cx: 200, cy: 150, z: 0.95, up: 0 }, bow: { cx: 180, cy: 160, z: 1.1, b: 1, show: 0 }, silo: { cx: 200, cy: 170, z: 1.5, open: 0 }, move: { x: 0 },
  newking: { cx: 180, cy: 140, z: 0.9, up: 0 }, lane: { cx: 200, cy: 160, z: 1.1 }, nile: { cx: 330, cy: 180, z: 1.4, b: 0, lift: 0 }, prince: { cx: 120, cy: 150, z: 1.2, x: 0 },
  yard: YARD0, fight: { cx: 200, cy: 160, z: 1.1, mx: -40, push: 0 }, flee: { x: 0 },
  bush: BUSH, sandals: { off: 0, z: 1 }, toil: { cx: 120, cy: 150, z: 1.2 }, bush2: { ...BUSH, mx: 128, hide: 1, cx: 200, cy: 160, z: 1.3 },
  redsea: { open: 0, x: 0 }, word: { cx: 200, cy: 150, z: 1 }, climb: { u: 0.1 },
  camp: CAMP, calf: { cx: 200, cy: 150, z: 1.6 }, stars: { cx: 200, cy: 170, z: 1.3 },
  outside: { cy: 150, z: 1.3 }, march: { x: 0 }, david: { cx: 160, cy: 150, z: 1.1 }, build: { up: 0, z: 1.1 }, heaven: { z: 1 },
  prophet: { cx: 200, cy: 150, z: 1.1, turn: 0 }, gate: { x: 0 }, field: FIELD, clothes: { drop: 0, z: 1 }, field2: { ...FIELD, wit: 1, cx: 170, cy: 160, z: 1.3 }, after: { ...FIELD, wit: 1, stones: 1, dusk: 0.3, cx: 140, cy: 180, z: 1.7 },
};
export const BEATS = chain(START, [
  ['这些事是真的吗', 'h1', 6, { hp: 1, cx: 316, cy: 156, z: 1.9 }],
  ['司提反可以说是', 'h1', 7, { hp: 0, say: 1, cx: 170, cy: 154, z: 1.5 }],
  ['他讲起一个很老的故事', 'ur', 8, { cx: 190, cy: 150, z: 1.15 }],
  ['上帝在那里对他说', 'ur', 7, { light: 1, cx: 150, cy: 158, z: 1.9 }],
  ['他收起帐篷，走了', 'walk', 9, { x: 1 }],
  ['到是到了', 'foot', 6, { on: 1, z: 1.25 }],
  ['他有的只是一句应许', 'night', 9, { cx: 190, cy: 124, z: 0.95 }],
  ['上帝又和他立了约', 'sons', 8, { cx: 330, cy: 150, z: 1.05 }],
  ['听的人往后靠了靠', 'h2', 6, { nod: 1, cx: 170, cy: 164, z: 1.55 }],
  ['十二个兄弟里，有一个叫约瑟', 'sold', 7, { cx: 150, cy: 166, z: 1.8 }],
  ['骆驼队走远了', 'sold', 7, { far: 1, cx: 220, cy: 144, z: 1 }],
  ['许多年以后，被卖掉的', 'phar', 7, { up: 1, cx: 250, cy: 148, z: 1.35 }],
  ['后来到处闹饥荒', 'bow', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['第二次去的时候', 'bow', 8, { b: 0, show: 1, cx: 190, cy: 164, z: 1.7 }],
  ['打开了粮仓', 'silo', 6, { open: 1, cx: 200, cy: 156, z: 1.1 }],
  ['雅各一家', 'move', 8, { x: 1 }],
  ['一年又一年', 'newking', 7, { up: 1, cx: 270, cy: 148, z: 1.4 }],
  ['他用诡计对付这个民族', 'lane', 7, { cx: 90, cy: 170, z: 1.7 }],
  ['有一家生了个男孩', 'nile', 7, { b: 1, cx: 320, cy: 190, z: 1.9 }],
  ['把他抱起来的', 'nile', 7, { lift: 1, cx: 270, cy: 166, z: 1.6 }],
  ['摩西在宫里长大', 'prince', 7, { x: 1, cx: 190, cy: 146, z: 1.05 }],
  ['他看见一个埃及人', 'yard', 7, { mx: 96, cx: 170, cy: 160, z: 1.45 }],
  ['他以为同胞会明白', 'yard', 7, { hit: 0, turn: 1, cx: 170, cy: 146, z: 1 }],
  ['第二天，两个以色列人在打架', 'fight', 7, { mx: 156, cx: 200, cy: 160, z: 1.45 }],
  ['动手的那一个把他推开', 'fight', 6, { push: 1, mx: 104, cx: 170, cy: 156, z: 1.9 }],
  ['司提反讲到这里，伸手', 'h3', 6, { push: 1, cx: 168, cy: 152, z: 2.4 }],
  ['原来大家都知道了', 'flee', 8, { x: 1 }],
  ['一丛荆棘着了火', 'bush', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['摩西吓得发抖', 'bush', 7, { mx: 128, hide: 1, cx: 160, cy: 180, z: 2 }],
  ['把你脚上的鞋脱下来', 'sandals', 7, { off: 1, z: 1.2 }],
  ['圣地。司提反说出这两个字', 'h4', 7, { cx: 196, cy: 154, z: 1.5 }],
  ['我的百姓在埃及受的苦', 'toil', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['司提反的声音高了起来', 'h5', 6, { say: 1, point: 0.5, cx: 160, cy: 146, z: 2.1 }],
  ['水往两边退开', 'redsea', 9, { open: 1, x: 1 }],
  ['他给他们留下一句话', 'word', 7, { cx: 160, cy: 158, z: 1.5 }],
  ['他又上了西奈山', 'climb', 8, { u: 0.86 }],
  ['山下的人等不及了', 'camp', 7, { cx: 200, cy: 140, z: 0.85 }],
  ['他们去找摩西的哥哥亚伦', 'camp', 7, { near: 1, ask: 1, cx: 210, cy: 164, z: 1.6 }],
  ['他们造了一头牛犊', 'calf', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['上帝就转身离开', 'stars', 8, { cx: 200, cy: 100, z: 0.9 }],
  ['有人往门外看了一眼', 'outside', 7, { cy: 130, z: 1.05 }],
  ['司提反也讲到了', 'march', 9, { x: 1 }],
  ['他们抬着它进了这块地', 'david', 7, { cx: 226, cy: 160, z: 1.6 }],
  ['给上帝盖了殿的却是所罗门', 'build', 9, { up: 1, z: 0.95 }],
  ['他念先知的话', 'heaven', 10, { z: 0 }],
  ['老故事讲完了', 'h6', 8, { say: 0, cx: 230, cy: 156, z: 1.6 }],
  ['你们这些硬着脖子', 'h6', 6, { point: 1, cx: 166, cy: 150, z: 2.2 }],
  ['哪一个先知没有受过', 'prophet', 7, { turn: 1, cx: 200, cy: 156, z: 1.25 }],
  ['椅子倒了一把', 'h5', 7, { say: 0, up: 1, fury: 1, chair: 1, point: 0, cx: 210, cy: 148, z: 1 }],
  ['司提反没有看他们', 'h5', 6, { look: 1, light: 0.25, fury: 0.7, cx: 156, cy: 146, z: 2.6 }],
  ['看见上帝的荣耀', 'h5', 9, { light: 1, fury: 0.3, cx: 170, cy: 96, z: 1.05 }],
  ['他们大声喊叫', 'h5', 6, { rush: 1, fury: 1, light: 0.6, cx: 164, cy: 158, z: 1.5 }],
  ['他们把他拖出了城门', 'gate', 8, { x: 1 }],
  ['作证的人先脱下外衣', 'field', 7, { wit: 1, cx: 280, cy: 160, z: 1.5 }],
  ['他们把衣服放在一个年轻人脚前', 'clothes', 7, { drop: 1, z: 1.2 }],
  ['石头落在地上', 'field2', 8, { stones: 0.6, cx: 130, cy: 176, z: 1.7 }],
  ['不要把这罪算在他们身上', 'field2', 9, { stones: 0.8, kneel: 1, light: 1, cx: 176, cy: 160, z: 1.25 }],
  ['说完这话，他就睡了', 'after', 8, { dusk: 0.8, cx: 150, cy: 170, z: 1.1 }],
  ['扫罗还站在那堆衣服旁边', 'after', 8, { dusk: 1, cx: 312, cy: 160, z: 1.9 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...DAVID_FOLK, ...SHILOH_FOLK, ...EGYPT_FOLK, ...EXODUS_FOLK, ...ACTS_FOLK, prince: { ...FOLK.moses, beard: undefined, hair: '#2a1c1a', wrap: undefined, top: '#f5f1e6', cloth: '#f5f1e6', shade: '#d6cfbd', sash: '#a8543a', edge: '#f0b451' }, saulk: { ...FOLK.saulp }, abrahamy: { ...FOLK.abraham, beard: '#6a5a4e', hair: '#6a5a4e' } });
  const A = actsStage(S, K), X = extras(S, K), E = egyptStage(S, K), Q = exodusStage(S, K), Z = sinaiStage(S), T = shilohStage(S, K), D = davidStage(S, K);
  const { poly, limb, box, oval, glow, put, wash, lens, person, cam, sky, flat, tent, camel, donkey, sheep, palm, rock, blaze, above, staff } = S, { folk } = X;
  const br = (now, n, k = 0.6) => Math.sin(now * 1.3 + n * 1.7) * k;
  /** 沙地上的零碎 */
  const grit = (y, c = 'rgba(110,70,40,.2)', o = 0) => { for (let n = 0; n < 40; n++) oval(-700 + RN[n + o] * 1800, y + RN[n + 60 + o] * 70, 12 + RN[n + 90] * 16, 2, c); };

  /** 公会大厅：司提反站在 152 */
  const hall = ({ now, p }) => {
    const v = cam(p, now); A.council(v, now, { seated: 0, chair: p.chair < 0.02 }); X.bench(v, now, { nod: p.nod, up: p.up, fury: p.fury });
    if (p.light > 0.02) { // 天开了：屋顶那里只有光
      lens(v, 1, () => { glow(170, 6, 260, 0.95 * p.light, '255,246,216'); poly([[150, -40], [190, -40], [300, 250], [60, 250]], `rgba(255,244,206,${0.24 * p.light})`); glow(170, 0, 130, 0.95 * p.light, '255,253,240'); A.risen(206, 58, 0.8 * p.light, now, 62); });
    }
    lens(v, 1, () => {
      const up = p.up; person('highpriest', lerp(COUNCIL.seat, 306, up), COUNCIL.dais, { face: -1, sit: 1 - up, seat: COUNCIL.sitH, lean: 0.34 * p.hp + 0.16 * p.fury, breath: br(now, 2), h1: p.fury > 0.1 ? [lerp(8, 36, p.fury), lerp(-40, -78, p.fury)] : p.hp > 0.05 ? [lerp(17, 32, p.hp), lerp(-38, -50, p.hp)] : undefined });
      if (p.chair > 0.01) put(364, 220, 1, () => E.chair(-10, 0, COUNCIL.sitH, 0), 1.45 * p.chair);
      person('tguard', -48, 242, { face: 1, h1: [13, -62] }); limb([[-35, 244], [-35, 116]], '#7a5236', 2.6);
      const w = Math.sin(now * 1.7) * 3, s = p.say, hh = p.push > 0.02 ? [lerp(26, 38, p.push), lerp(-60, -74, p.push)] : p.point > 0.02 ? [lerp(lerp(8, 30, s), 37, p.point), lerp(lerp(-42, -62, s) + w * s, -74, p.point)] : s > 0.02 ? [lerp(8, 30, s), lerp(-42, -62, s) + w * s] : undefined;
      const back = p.push > 0.02 ? [lerp(-4, 34, p.push), lerp(-40, -66, p.push)] : p.look > 0.1 ? [lerp(-4, 20, p.look), lerp(-40, -60, p.look)] : s > 0.02 ? [lerp(-5, 14, s), lerp(-40, -52, s)] : undefined;
      person('stephen', 152, 243, { face: 1, lean: 0.06 * p.push - 0.06 * p.look, nod: -0.36 * p.look, breath: br(now, 5, 0.4), h1: p.look > 0.1 && s < 0.1 && p.point < 0.1 ? [lerp(8, 24, p.look), lerp(-42, -62, p.look)] : hh, h2: back });
      if (p.rush > 0.02) for (const [w2, x0, x1, f, n] of [['councillor', -120, 84, 1, 0], ['man', -170, 44, 1, 1], ['councillor2', 420, 214, -1, 2], ['man2', 470, 252, -1, 3]]) person(w2, lerp(x0, x1, p.rush), 247 + n, { face: f, lean: 0.22, step: p.rush < 0.96 ? now * 9 + n : null, h1: n % 2 ? [34, -74 + Math.sin(now * 8 + n) * 3] : [6, -92], h2: n % 2 ? [30, -62] : [9, -90] });
    });
  };

  /** 石头地：城墙在后面，司提反在左，扫罗和衣服在右 */
  const CLOTHES = [['#c9b48a', 0, 0], ['#8a9a8f', 9, -6], ['#7a5a6a', -8, -10], ['#b98a4a', 3, -15]];
  const pile = (x, y, k, n = 4) => put(x, y, k, () => { for (const [c, u, w] of CLOTHES.slice(0, n)) { poly([[u - 22, w], [u - 17, w - 7], [u + 4, w - 9], [u + 19, w - 6], [u + 23, w]], c); limb([[u - 14, w - 2], [u - 2, w - 6], [u + 12, w - 2]], 'rgba(50,30,40,.3)', 1.6); } });
  const field = (gone) => ({ now, p }) => {
    const v = cam(p, now), t = p.dusk; sky('day', v, now, { sun: null, hills: ['#a89a8c', '#96826e'], y: 176 });
    lens(v, 0.4, () => { box(-1500, 120, 3400, 90, '#d6c096'); D.merlons(-1500, 1900, 121, 0.8, '#d6c096'); for (let r = 0; r < 4; r++) limb([[-1500, 138 + r * 17], [1900, 138 + r * 17]], 'rgba(120,90,60,.2)', 1.3); for (const x of [-260, 60, 380, 700]) { box(x, 94, 50, 118, '#dfcaa0'); box(x + 34, 94, 16, 118, '#bfa678'); D.merlons(x - 2, x + 56, 95, 0.8, '#dfcaa0'); } box(214, 150, 32, 60, '#5a4334', 2); box(-1500, 206, 3400, 300, '#c2a578'); });
    lens(v, 0.75, () => { box(-1500, 212, 3400, 900, '#bd9d70'); for (let n = 0; n < 16; n++) rock(-600 + n * 92, 222 + RN[n + 12] * 8, 0.4 + RN[n + 2] * 0.5, '#a89274', '#8a765c'); });
    lens(v, 1, () => {
      flat(230, '#b39264'); grit(236); for (const [x, k] of [[-120, 1.1], [30, 0.7], [410, 1.2], [250, 0.5], [-220, 0.9]]) rock(x, 246, k, '#a08a6e', '#826e56');
      // 扔石头的人：只画远处举手的人影
      if (!gone && p.stones > 0.02) { const q = cl(p.stones * 3), W = [[-52, 0], [-18, 5], [16, 1], [184, 2], [214, -2], [246, 4], [276, 0]]; g.save(); g.globalAlpha *= q; W.forEach(([x, dy], n) => { const f = x < 120 ? 1 : -1, u = Math.sin(now * 1.7 + n * 1.9); put(x, 233 + dy, 0.62, () => { limb([[-5, 0], [-3, -26]], '#5c4a48', 8); limb([[7, 0], [4, -26]], '#5c4a48', 8); poly([[-11, -22], [-10, -62], [10, -62], [12, -22]], '#6a5552'); oval(f * 2, -74, 9, 10, '#5c4a48'); limb([[f * 6, -58], [f * (13 + u * 3), -78], [f * (8 + u * 6), -98]], '#5c4a48', 6); }); }); g.restore(); }
      if (p.light > 0.02) above(120, 236, p.light, now); if (gone) glow(120, 246, 90, 0.6, '255,240,200');
      const N = Math.round(26 * p.stones); A.pebbles(116, 248, 190, Math.min(N, 26), '#9a8a78', 0);
      if (!gone) { const k = p.kneel; person('stephen', 120, 246, { face: 1, sit: k, seat: lerp(24, 13, k), legs: k > 0.5 ? 'cross' : 'front', lean: lerp(p.stones > 0.05 ? 0.12 : 0, 0, k), nod: lerp(p.stones > 0.05 ? 0.1 : 0, -0.4, k), breath: br(now, 5, 0.4), h1: [lerp(16, 24, k), lerp(-56, -50, k)], h2: [lerp(12, 20, k), lerp(-54, -48, k)] }); }
      A.pebbles(112, 262, 220, Math.max(0, N - 6), '#a8967e', 30);
      const n = gone ? 4 : Math.min(4, Math.floor(p.wit * 4.4)); person('saulp', 330, 246, { face: -1, breath: br(now, 3, 0.4), nod: gone ? 0.42 * cl(p.dusk * 2 - 0.9) : 0.04, h1: [15, -56], h2: [18, -52] }); if (n) pile(296, 256, 1, n);
      if (!gone) for (const [w, x, x1, i] of [['servant', 262, 214, 0], ['sailor', 236, 176, 1]]) { const u = p.wit; if (u < 0.98) person(w, x - ramp(u, 0.75, 1) * 90, 250 + i * 4, { face: u > 0.78 ? -1 : 1, lean: 0.36 * Math.sin(Math.PI * cl(u * 1.2)), h1: [30, lerp(-60, -26, cl(u * 1.4))], h2: [26, lerp(-58, -26, cl(u * 1.4))], step: u > 0.78 ? now * 6 : null }); if (u < 0.6) put(x + 30, 250 - lerp(58, 20, cl(u * 1.6)), 0.8, () => poly([[-14, 0], [-10, -12], [10, -12], [15, 0], [9, 16], [-10, 15]], CLOTHES[i][0])); }
    });
    if (t > 0.02) { g.fillStyle = `rgba(92,40,74,${0.42 * t})`; g.fillRect(-1600, -900, 3800, 2400); if (gone) lens(v, 1, () => glow(120, 246, 80, 0.4, '255,236,190')); }
  };
  /** 砖场：监工、奴隶、年轻的摩西 */
  const yard = ({ now, p }) => {
    const v = cam(p, now); Q.brickyard(v, now, { time: 'noon', crowd: 1 }); const w = Math.sin(now * 2.2) * 5 * p.hit;
    lens(v, 1, () => {
      if (p.hit > 0.03) { person('taskmaster', 212, 242, { face: 1, lean: 0.12, h1: [24, -86 + w], h2: [10, -44], a: cl(p.hit * 3) }); if (p.hit > 0.5) Q.rod(236, 156 + w, 46, 0.5); } else { Q.rod(214, 252, 46, 1.5); }
      person('slave', 276, 246, { face: p.turn > 0.6 ? 1 : -1, sit: 1 - p.turn, seat: 12, legs: p.turn < 0.5 ? 'cross' : 'front', lean: 0.3 * (1 - p.turn), nod: lerp(0.4, 0.1, p.turn), h1: p.turn < 0.5 ? [20, -52] : undefined, h2: p.turn < 0.5 ? [16, -56] : undefined });
      if (p.turn > 0.02) { person('slave2', lerp(420, 322, p.turn), 243, { face: p.turn > 0.9 ? 1 : -1, step: p.turn < 0.95 ? now * 6 : null }); person('slaveold', lerp(470, 362, p.turn), 246, { face: p.turn > 0.9 ? 1 : -1, step: p.turn < 0.95 ? now * 6 : null }); }
      person('prince', lerp(p.mx, 150, p.turn), 244, { face: 1, step: p.mx < 92 ? now * 7 : null, lean: 0.06, h1: p.turn > 0.4 ? [30, -58] : p.mx > 60 ? [28, -64] : undefined, h2: p.turn > 0.4 ? [24, -52] : undefined });
    });
  };
  const bush = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.5, () => Z.mount(now, { x: 150, y: 222, k: 0.86, tone: 'dusk', light: 0.5 })); lens(v, 0.7, () => box(-1600, 222, 3600, 900, '#9a6454'));
    lens(v, 1, () => {
      flat(228, '#a8705a'); grit(236, 'rgba(70,30,36,.22)'); for (const [x, k] of [[-80, 1], [20, 0.6], [390, 1.2]]) rock(x, 244, k, '#8c5a52', '#6d4244'); for (const [x, f] of [[-30, 1], [-66, -1], [8, 1]]) sheep(x, 240, 0.8, now, '#f0dcc4', f, 0.6);
      glow(276, 190, 180, 0.7, '255,176,90'); blaze(276, 240, 104, 104, now); for (const [x, h, n] of [[240, 60, 1], [312, 64, 3]]) blaze(x, 240, 40, h, now + n, 0.9);
      const TW = [[-46, -44], [-34, -66], [-14, -82], [8, -86], [28, -74], [44, -52], [54, -30], [-56, -24]]; for (const [a, b] of TW) limb([[276, 242], [276 + a * 0.4, 242 + b * 0.55], [276 + a, 242 + b]], '#4a2a26', 4); TW.forEach(([a, b], n) => { for (let m = 0; m < 5; m++) { const u = 0.5 + m * 0.13, x = 276 + a * lerp(0.4, 1, (u - 0.5) * 2), y = 242 + b * lerp(0.55, 1, (u - 0.5) * 2); oval(x + (m % 2 ? 6 : -6), y + (m % 3) * 3 - 3, 8.4, 4.6, m % 2 ? '#4f7a3f' : '#3c6334', (m % 2 ? -0.6 : 0.6) + n); } }); for (const [x, y, n] of [[256, 214, 2], [290, 206, 5], [274, 184, 7]]) blaze(x, y, 14, 26, now + n, 0.85);
      const h = p.hide, tr = h * Math.sin(now * 17) * 0.7; person('moses', p.mx + tr, 246, { face: 1, step: p.mx > 63 && p.mx < 125 ? now * 5 : null, sit: h, seat: lerp(24, 13, h), legs: h > 0.5 ? 'cross' : 'front', lean: 0.2 * h, nod: 0.3 * h, h1: h > 0.05 ? [lerp(10, 22, h), lerp(-46, -58, h)] : [22, -52], h2: h > 0.05 ? [18, lerp(-44, -60, h)] : undefined }); if (h < 0.3) staff(p.mx + 22, 248, 104, 1); else limb([[p.mx - 26, 254], [p.mx + 60, 257]], '#8a5a34', 3);
    });
  };
  const camp = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.55, () => { Z.mount(now, { x: 190, y: 212, tone: 'dusk', cloud: 1, fire: 0.25 }); box(-1600, 212, 3600, 900, '#a8705a'); Z.camp(now, { y: 236, k: 0.8, lit: 0.5, smoke: 1 }); });
    lens(v, 1, () => {
      flat(232, '#94604e'); grit(240, 'rgba(60,26,34,.22)'); person('aaron', 296, 246, { face: -1, breath: br(now, 1), h1: p.ask > 0.3 ? [24, -62] : undefined, h2: p.ask > 0.3 ? [20, -58] : undefined, lean: -0.06 * p.ask });
      [['brother', 236], ['woman', 200], ['brother2', 164], ['man2', 122], ['woman2', 84], ['judah', 46], ['elder', 8]].forEach(([w, x], n) => { const u = Math.max(0, Math.sin(now * 2 + n * 2)); person(w, x + p.near * 12, 247 + (n % 3) * 3, { face: 1, lean: 0.12 * p.near, breath: br(now, n), nod: -0.24 * p.up, h1: p.up > 0.3 && n % 2 === 0 ? [30, -100] : p.ask > 0.2 && n % 2 === 0 ? [32, -62 - u * 12] : undefined }); });
    });
  };
  const O = {
    ur({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 150, 18], hills: null }); lens(v, 0.35, () => { box(-1500, 186, 3400, 400, '#c99a72'); for (const [x, w, n] of [[92, 130, 4], [-160, 70, 3]]) for (let i = 0; i < n; i++) { const q = w - i * w * 0.23; box(x - q / 2, 186 - (i + 1) * 25, q, 26, i % 2 ? '#b07a5a' : '#c08a66'); box(x + q * 0.2, 186 - (i + 1) * 25, q * 0.3, 26, 'rgba(90,40,50,.2)'); } for (let n = -9; n < 14; n++) box(n * 74 + 20, 168 - RN[n + 20] * 14, 46, 40, '#b98560'); });
      lens(v, 0.6, () => { box(-1500, 200, 3400, 20, '#7fa6b8'); for (let n = -10; n < 16; n++) limb([[n * 80 + Math.sin(now * 0.6 + n) * 8, 208], [n * 80 + 34 + Math.sin(now * 0.6 + n) * 8, 208]], 'rgba(255,236,210,.5)', 1.6); for (let n = -6; n < 11; n++) palm(n * 130 + 10, 206, 0.6, now); box(-1500, 216, 3400, 900, '#b98a5e'); });
      lens(v, 1, () => { flat(230, '#c49668'); grit(238); if (p.light > 0.02) above(136, 240, p.light, now); tent(296, 244, 0.95); sheep(330, 252, 0.9, now, '#f2ead9', -1, 1); sheep(366, 246, 0.8, now); person('abrahamy', 136, 246, { face: 1, nod: -0.22 * p.light, breath: br(now, 1), h1: p.light > 0.1 ? [lerp(8, 24, p.light), lerp(-42, -62, p.light)] : undefined }); person('sarah', 222, 245, { face: -1, breath: br(now, 2) }); });
    },
    /** 往南走：人和牲口在中间，地往后退 */
    walk({ now, p, s }) {
      const v = { cx: 200, cy: 150, z: lerp(1.45, 1.1, p.x) }, o = s * 46; sky('day', v, now, { sun: [70, 26, 16], hills: null }); lens(v, 1, () => { S.ridge(196, 34, '#b99a86', 0.012, 1 + o * 0.0012); S.ridge(212, 20, '#a88468', 0.017, 3 + o * 0.004); flat(222, '#d2aa74'); for (let n = 0; n < 12; n++) { const x = wrapN(n * 170 - o, 2040) - 820; n % 3 === 2 ? palm(x, 232, 0.8, now) : S.bush(x, 232, 0.7, '#93945e'); } grit(244); for (let n = 0; n < 9; n++) rock(wrapN(n * 210 - o * 1.3, 1890) - 760, 270, 0.6, '#b08e68', '#91704e'); });
      lens(v, 1, () => { const t = now * 5; camel(74, 246, 0.95, now, { load: 1, go: 1 }); person('servant', 132, 244, { step: t + 1 }); donkey(182, 246, 1, now, { load: 1, go: 1 }); person('sarah', 236, 246, { step: t + 2 }); person('abrahamy', 288, 248, { step: t, lean: 0.06, h1: [20, -58] }); staff(308, 250, 96); for (let n = 0; n < 5; n++) sheep(-6 - n * 34, 248 + (n % 2) * 6, 0.85, now + n); S.dust(256, now, 0.14); });
    },
    /** 特写：一只脚踩在地上，旁边的地都不是他的 */
    foot({ now, p }) {
      const v = { cx: 200, cy: 150, z: p.z }; sky('dusk', v, now, { sun: [90, 120, 24], hills: ['#a0606a', '#7d4a5c'], y: 160 });
      lens(v, 1, () => { flat(168, '#b9794f'); for (let r = 0; r < 6; r++) limb([[-1500, 176 + r * r * 4 + r * 8], [1900, 174 + r * r * 4 + r * 8]], 'rgba(90,44,40,.2)', 1.6 + r * 0.4); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 186 + RN[n + 40] * 100, 3 + RN[n + 80] * 7, 2 + RN[n + 80] * 3, '#a0643f'); const y = lerp(-46, 0, ramp(p.on, 0, 0.8)); oval(206, 232, 74, 9, 'rgba(70,30,34,.3)'); put(196, 230 + y, 1, () => { poly([[-52, -260], [40, -260], [30, -44], [-40, -44]], '#e9dcc0'); poly([[-52, -260], [-14, -260], [-16, -44], [-40, -44]], '#c8b890'); limb([[-42, -46], [32, -46]], '#3f6f8f', 7); limb([[-6, -46], [-6, -14]], '#a26a44', 27); poly([[-22, -18], [8, -26], [44, -13], [70, -7], [72, 0], [-22, 0]], '#a26a44'); oval(-10, -10, 14, 11, '#a26a44'); for (let n = 0; n < 4; n++) oval(58 + n * 5.4, -4.6 + n * 0.4, 5, 4.4, '#a26a44'); limb([[-24, 2], [74, 2]], '#6b4530', 5); limb([[-2, -30], [28, -8]], '#6b4530', 4.4); limb([[16, -27], [28, -8], [48, 0]], '#6b4530', 4.4); limb([[-22, -16], [-4, -30], [12, -26]], '#6b4530', 4); }); });
    },
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#262c58', '#1f2448'], y: 206 }); lens(v, 0.2, () => { for (let n = 0; n < 130; n++) oval(-300 + RN[n + 200] * 1000, -260 + RN[n + 330] * 430, 0.6 + RN[n + 90] * 1.3, 0.6 + RN[n + 90] * 1.3, `rgba(255,246,214,${0.5 + 0.4 * Math.sin(now * 1.3 + n)})`); });
      lens(v, 1, () => { flat(230, '#3a3a5c'); grit(238, 'rgba(16,16,44,.25)'); tent(262, 244, 1.05, 0.9); person('abraham', 142, 246, { face: 1, nod: -0.38, breath: br(now, 1, 0.4), h1: [20, -56] }); staff(162, 248, 96); });
    },
    /** 一代一代：老人和孩子，以撒，雅各，十二个儿子 */
    sons({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 18], hills: ['#b98a80', '#9a705f'] }); lens(v, 1, () => { flat(230, '#c8a070'); grit(238); tent(-60, 240, 1); tent(420, 238, 0.8); person('abraham', 34, 246, { face: 1, lean: 0.12, nod: 0.2, h1: [26, -44], h2: [24, -40] }); person('child', 66, 247, { k: 0.5, face: -1 }); person('isaac', 132, 246, { breath: br(now, 2) }); person('jacob', 188, 246, { breath: br(now, 3) }); const W = ['reuben', 'simeon', 'judah', 'brother', 'brother2', 'reuben', 'judah', 'simeon', 'brother2', 'brother', 'joseph', 'benjamin']; W.forEach((w, n) => { const back = n % 2; person(w, 240 + n * 21, back ? 238 : 250, { k: back ? 0.92 : n > 9 ? 0.86 : 1, face: -1, breath: br(now, n) }); }); });
    },
    /** 卖掉：骆驼队把约瑟带走，哥哥们数着银子 */
    sold({ now, p, s }) {
      const v = cam(p, now), f = p.far; sky('day', v, now, { sun: [330, 30, 15], hills: ['#c0a284', '#a88866'], y: 200 }); lens(v, 0.8, () => { box(-1500, 206, 3400, 900, '#cfa877'); if (f > 0.02) { const x = 300 + s * 7; for (let n = 0; n < 4; n++) camel(x - n * 27, 214, 0.24, now, { load: 1, go: 1 }); person('sailor', x - 113, 214, { k: 0.21, step: now * 4 }); } });
      lens(v, 1, () => { flat(232, '#c49a68'); grit(240);
        const gx = lerp(0, 330, f); if (f < 0.98) { camel(272 + gx, 246, 0.95, now, { load: 1, go: f > 0.02 }); person('arab', 326 + gx, 248, { face: 1, step: f > 0.02 ? now * 5 : null }); person('joseph', 200 + gx, 246, { face: f > 0.3 ? 1 : -1, nod: 0.1, h1: [18, -44], h2: [16, -42], step: f > 0.05 ? now * 5 : null }); limb([[217 + gx, 202], [244 + gx, 194]], '#7a5a3a', 2.4); }
        [['simeon', 96], ['judah', 58], ['reuben', 18], ['brother', -26], ['brother2', 136]].forEach(([w, x], n) => person(w, x, 247 + (n % 2) * 4, { face: 1, breath: br(now, n), nod: n < 2 ? 0.3 : 0, h1: n < 2 ? [22, -54] : undefined, h2: n < 2 ? [18, -52] : undefined })); E.silver(119, 191, 0.6, 1); });
    },
    phar({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { royal: 1 }); lens(v, 1, () => { person('pharaoh', EHALL.seat, EHALL.dais, { face: -1, sit: 1, seat: EHALL.sitH, h1: [lerp(17, 32, p.up), lerp(-38, -62, p.up)], breath: br(now, 1) }); E.lord(196, 240, { face: 1, breath: br(now, 2), chain: p.up > 0.5 ? 1 : 0 }); person('guard', 60, 240, { h1: [14, -60] }); limb([[74, 242], [74, 120]], '#8a5a34', 3); person('scribe', 110, 238, { face: 1, nod: 0.2 }); person('steward', 446, 238, { face: -1 }); });
    },
    bow({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { royal: 0 }); lens(v, 1, () => { const q = p.show; E.lord(lerp(EHALL.seat, 244, q), lerp(EHALL.dais, 242, ramp(q, 0.2, 0.6)), { face: -1, sit: 1 - ramp(q, 0, 0.4), seat: EHALL.sitH, step: q > 0.2 && q < 0.95 ? now * 5 : null, breath: br(now, 1), h1: q > 0.7 ? [32, -66] : undefined, h2: q > 0.7 ? [26, -58] : undefined }); [['judah', 176], ['reuben', 124], ['simeon', 72], ['brother', 20], ['brother2', -32]].forEach(([w, x], n) => { const b = cl(p.b * 1.25 - n * 0.06); E.bowing(w, x, 244 + (n % 2) * 6, b, { face: 1, breath: br(now, n), lean: 0, h1: p.b < 0.1 && n === 0 ? [24, -58] : undefined }); }); });
    },
    silo({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 20, 16], hills: null }); E.skyline(v, now, 200); lens(v, 1, () => { flat(226, '#d2a868'); E.cracks(232, 0.7); for (const x of [-120, 420]) E.silo(x, 238, 1.2, { open: 1 }); E.silo(200, 240, 1.45, { open: p.open }); E.lord(118, 246, { face: 1, h1: [34, -62] }); [['judah', 286, 0], ['reuben', 326, 1], ['brother2', 368, 2]].forEach(([w, x, n]) => person(w, x, 248, { face: -1, breath: br(now, n), h1: n ? undefined : [28, -52] })); E.sack(256, 252, 0.9, { open: 1 }); E.sack(306, 256, 0.8); });
    },
    move({ now, p, s }) {
      const v = { cx: 200, cy: 146, z: lerp(0.9, 1.2, p.x) }; sky('day', v, now, { sun: [310, 24, 16], hills: null }); E.skyline(v, now, 196); const o = lerp(-120, 60, p.x) + s * 8;
      lens(v, 1, () => { flat(226, '#d8b27a'); grit(236); const t = now * 5; person('judah', o + 190, 246, { step: t }); donkey(o + 134, 246, 1, now, { go: 1, load: 1 }); person('jacobold', o + 74, 248, { step: t * 0.8, lean: 0.14, h1: [20, -56] }); staff(o + 94, 250, 92); person('woman', o + 32, 246, { step: t + 1 }); person('child', o + 6, 248, { k: 0.6, step: t * 1.4 }); camel(o - 46, 246, 0.95, now, { load: 1, go: 1 }); for (let n = 0; n < 9; n++) folk(o - 106 - n * 30, 246 + (n % 2) * 6 - Math.abs(Math.sin(t + n)) * 1.5, n % 3 === 2 ? 0.66 : 0.94, n, { load: n % 3 === 0 ? 1 : 0 }); for (let n = 0; n < 5; n++) sheep(o + 230 + n * 30, 250 + (n % 2) * 6, 0.8, now + n); });
    },
    newking({ now, p }) { const v = cam(p, now); Q.palace(v, now, {}); lens(v, 1, () => { Q.king({ h1: [lerp(17, 34, p.up), lerp(-38, -66, p.up)] }); person('official', 214, PALACE.floor, { face: 1, nod: 0.24, h1: [16, -50] }); person('official', 168, PALACE.floor + 4, { face: 1, nod: 0.2 }); person('xguard', 96, PALACE.floor, { h1: [14, -60] }); limb([[110, 242], [110, 118]], '#8a5a34', 3); }); },
    lane({ now, p }) { const v = cam(p, now); Q.slavehuts(v, now, { time: 'night', lit: 0.8 }); lens(v, 1, () => { const w = br(now, 1, 1); person('slavewoman', 74, 244, { face: 1, nod: 0.42, lean: 0.1, h1: [16, -54 + w], h2: [18, -50 + w] }); oval(92, 190 + w, 9, 6, '#e6dcc4', -0.3); oval(97, 186 + w, 4, 4, '#b07850'); person('slave2', 34, 244, { face: 1, nod: 0.2, h1: [24, -62] }); person('xguard', 262, 244, { face: -1, h1: [14, -62] }); limb([[248, 246], [248, 120]], '#8a5a34', 3); person('xguard', 306, 248, { face: -1 }); }); },
    nile({ now, p }) {
      const v = cam(p, now); Q.river(v, now, { time: 'dawn', boats: 0 }); lens(v, 1, () => { const u = p.lift, bx = lerp(430, 336, p.b), by = 252 + Math.sin(now * 1.4) * 1.4; person('egyptwoman', 196, 243, { face: 1, breath: br(now, 2) }); person('princess', lerp(210, 262, cl(p.b * 1.2)), 244, { face: 1, lean: 0.36 * (1 - u) * p.b, nod: 0.24, h1: u > 0.4 ? [18, -58] : [34, -30], h2: u > 0.4 ? [15, -54] : [28, -28], step: p.b > 0.02 && p.b < 0.75 ? now * 5 : null }); if (u > 0.4) { oval(282, 187, 11, 7, '#f1ead8', -0.25); oval(290, 183, 4.6, 4.8, '#b07850'); } put(bx, by, 1, () => { poly([[-26, -14], [28, -14], [20, 5], [-19, 5]], '#a87842'); limb([[-27, -14], [29, -14]], '#d9ab6a', 4); limb([[-23, -5], [24, -5]], '#7f5629', 1.8); if (u < 0.4) { oval(0, -15, 17, 6, '#f1ead8'); oval(12, -18, 5.4, 5.4, '#b07850'); } }); });
    },
    prince({ now, p }) { const v = cam(p, now); Q.palace(v, now, { throne: false }); lens(v, 1, () => { [['scribe', 236, 0], ['magician', 290, 1], ['official', 340, 2]].forEach(([w, x, n]) => person(w, x, 243, { face: -1, breath: br(now, n), h1: n < 2 ? [24, -56] : undefined })); A.scroll(208, 184, 0.7, 1); person('princess', 26, 242, { face: 1, breath: br(now, 4) }); person('prince', lerp(70, 158, p.x), 244, { face: 1, step: p.x > 0.03 && p.x < 0.97 ? now * 5 : null, h1: [30, -58], nod: 0.1 }); }); },
    fight({ now, p }) {
      const v = cam(p, now); Q.brickyard(v, now, { time: 'day' }); lens(v, 1, () => { const u = p.push, k = Math.sin(now * 5) * (1 - u); person('slave2', 292, 247, { face: -1, lean: -0.1 - 0.05 * k, h1: [24, -76 + k * 4], h2: [20, -60] }); person('slave', lerp(236, 192, u) + k * 2, 246, { face: u > 0.25 ? -1 : 1, lean: 0.16, h1: u > 0.25 ? [lerp(24, 38, u), -72] : [36, -72 + k * 4], h2: u > 0.25 ? [36, -64] : [30, -62] }); person('prince', p.mx, 246, { face: 1, step: u < 0.03 && p.mx < 150 ? now * 8 : null, lean: lerp(0.12, -0.26, u), h1: u > 0.4 ? [20, -84] : [34, -66], h2: u > 0.4 ? [-16, -66] : [28, -58] }); });
    },
    flee({ now, p, s }) { const v = { cx: 200, cy: 150, z: lerp(1.6, 0.85, p.x) }, o = s * 60; sky('night', v, now, { sun: [310, 20, 14], hills: null }); lens(v, 1, () => { S.ridge(204, 34, '#262c58', 0.012, 1 + o * 0.001); S.ridge(218, 18, '#30345f', 0.017, 3 + o * 0.004); flat(228, '#454468'); for (let n = 0; n < 9; n++) rock(wrapN(n * 210 - o, 1890) - 760, 244, 0.5 + RN[n] * 0.5, '#5a587c', '#403e62'); person('prince', 200, 248, { step: now * 8.6, lean: 0.3, h1: [26 + Math.sin(now * 8.6) * 8, -56], h2: [-8 - Math.sin(now * 8.6) * 10, -54] }); for (let n = 0; n < 4; n++) oval(176 - n * 16, 249 - n * 2, 8 + n * 3, 3 + n, `rgba(190,190,226,${0.22 - n * 0.04})`); }); },
    /** 特写：凉鞋脱在一边，光脚站在沙上 */
    sandals({ now, p }) {
      const v = { cx: 200, cy: 160, z: p.z }; wash(['#7a3a3a', '#c06a48', '#f0a868']); lens(v, 1, () => {
        flat(176, '#a8644a'); for (let r = 0; r < 5; r++) limb([[-1500, 186 + r * 18], [1900, 184 + r * 18]], 'rgba(80,30,34,.18)', 2); glow(420, 150, 330, 0.8, '255,190,100'); grit(190, 'rgba(80,30,34,.2)', 20);
        const sandal = (x, y, r) => put(x, y, 1, () => { oval(0, 0, 38, 11, '#5d3a28'); oval(0, -2.6, 36, 9.4, '#9a6a42'); limb([[-20, -4], [6, -16], [24, -4]], '#5d3a28', 5); limb([[6, -16], [16, -2]], '#5d3a28', 4); }, r); const u = p.off; sandal(lerp(196, 98, u), 236, -0.12 * u); sandal(lerp(258, 126, u), 262, 0.1 * u);
        for (const [x, y] of [[196, 234], [262, 258]]) { const up = 30 * Math.sin(Math.PI * u); put(x, y - up, 1, () => { poly([[-48, -230], [34, -230], [24, -46], [-32, -46]], '#a8543a'); poly([[-48, -230], [-18, -230], [-14, -46], [-32, -46]], '#823d2a'); limb([[-34, -48], [26, -48]], '#e8cf9a', 5); limb([[-4, -48], [-4, -14]], '#a26a44', 24); poly([[-20, -16], [8, -24], [40, -11], [62, -6], [64, 1], [-20, 1]], '#a26a44'); oval(-9, -9, 13, 10, '#a26a44'); for (let n = 0; n < 4; n++) oval(51 + n * 5, -4 + n * 0.4, 4.6, 4.2, '#a26a44'); }); }
      });
    },
    toil({ now, p }) { const v = cam(p, now); Q.brickyard(v, now, { time: 'dusk' }); lens(v, 1, () => { Q.toilers(-60, 420, 252, 7, now, { k: 1.6, work: 1, time: 'dusk', seed: 9 }); person('slaveold', 118, 250, { face: 1, lean: 0.5, nod: 0.3, h1: [30, -30], h2: [26, -26] }); Q.stack(150, 254, 2, 2, 0.8, 1, 'dusk'); person('taskmaster', 300, 246, { face: -1, h1: [10, -70] }); Q.rod(290, 174, 46, -0.4); }); },
    /** 红海分开，中间一条干路 */
    redsea({ now, p, s }) {
      const v = { cx: 200, cy: 146, z: lerp(1, 1.12, p.x) }, o = p.open; sky('dawn', v, now, { sun: [200, 132, 20], hills: null }); lens(v, 1, () => {
        box(-1600, 168, 3600, 900, '#2f6f92'); const w0 = lerp(2, 34, o), w1 = lerp(30, 330, o); poly([[200 - w0, 168], [200 + w0, 168], [200 + w1, 420], [200 - w1, 420]], '#c9a06a'); glow(200, 170, 120, 0.6 * o, '255,226,160');
        for (let r = 0; r < 11; r++) for (let i = 0; i < 2 + r; i++) { const u = r / 10 + ((s * 0.03) % 0.1), y = lerp(174, 262, u * u), h = lerp(w0, w1 * 0.4, u * u) * 0.8, q = r * 13 + i; if (o > 0.45) Z.tiny(200 + ((i + 0.5) / (2 + r) - 0.5) * 2 * h + Math.sin(now * 5 + q) * 0.6, y, lerp(0.28, 1.9, u * u) * cl(o * 3 - 1.4), q); }
        for (const f of [-1, 1]) { const top = lerp(168, 70, o), q = [[200 + f * w0, 168]]; q.push([200 + f * w0 * 1.4, lerp(168, 130, o)]); for (let n = 0; n <= 14; n++) { const u = n / 14; q.push([200 + f * lerp(w0 * 1.6, 900, u), lerp(lerp(168, 130, o), top - 60 * o, Math.min(1, u * 2.4)) + Math.sin(now * 2 + n) * 3]); } q.push([200 + f * 1700, 60], [200 + f * 1700, 900], [200 + f * w1, 420]); poly(q, f < 0 ? '#2f7f9f' : '#28708f'); for (let n = 0; n < 7; n++) { const u = 0.1 + n * 0.15, x = lerp(w0, w1, u * u); limb([[200 + f * x, lerp(168, 420, u * u)], [200 + f * (x + 30 + 90 * u), lerp(150, 60, u) * o + 168 * (1 - o)], [200 + f * (x + 90 + 260 * u), lerp(140, 20, u) * o + 168 * (1 - o)]], 'rgba(200,236,244,.4)', 1.6 + u * 3); } }
        person('mosesold', 84, 244, { face: 1, h1: [32, -98], h2: [28, -92], a: 1 }); limb([[116, 150], [120, 84]], '#8a5a34', 3); rock(84, 262, 2, '#8f7a62', '#74604c');
      });
    },
    word({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 18], hills: ['#9a5a62', '#7a4656'] }); lens(v, 0.6, () => { box(-1500, 212, 3400, 900, '#a8705a'); Z.camp(now, { y: 232, k: 0.8, lit: 0.6 }); }); lens(v, 1, () => { flat(232, '#9c6850'); grit(240, 'rgba(60,26,34,.2)'); rock(112, 252, 2.2, '#8f6a5c', '#74504a'); person('mosesold', 108, 212, { face: 1, breath: br(now, 1), h1: [32, -66 + Math.sin(now * 1.6) * 4], h2: [10, -50] }); staff(118, 214, 96); [['joshua', 196], ['woman', 232], ['brother', 268], ['child', 296], ['elder', 326], ['woman2', 364]].forEach(([w, x], n) => person(w, x, 247 + (n % 2) * 4, { k: w === 'child' ? 0.66 : 1, face: -1, nod: -0.2, breath: br(now, n) })); }); },
    climb({ now, p }) { const u = Z.trailAt(p.u), v = { cx: lerp(200, u.x, 0.6), cy: lerp(150, u.y - 30, 0.7), z: 1.25 }; Z.trail(v, now, { tone: 'dusk', light: 1, cloud: 1 }); lens(v, 1, () => { person('mosesold', u.x, u.y, { k: u.k, face: u.face, step: p.u < 0.85 ? now * 5 : null, lean: 0.14, h1: [20, -58] }); limb([[u.x + 20 * u.k * u.face, u.y], [u.x + 20 * u.k * u.face, u.y - 92 * u.k]], '#8a5a34', 3 * u.k); }); },
    calf({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: null, hills: null }); lens(v, 0.5, () => { Z.mount(now, { x: 330, y: 214, k: 0.8, tone: 'night', cloud: 1 }); box(-1600, 212, 3600, 900, '#5a2c30'); Z.camp(now, { y: 234, k: 0.8, lit: 1 }); });
      lens(v, 1, () => { flat(230, '#6d3a36'); glow(200, 170, 230, 0.6, '255,190,90'); for (const x of [96, 304]) { box(x - 14, 224, 28, 16, '#4a2c30', 3); blaze(x, 226, 30, 40, now); } box(152, 206, 96, 36, '#8a5a4a', 2); box(144, 200, 112, 9, '#a8735a', 2);
        put(196, 201, 1.15, () => { const G = '#f0b03c', d = '#b87a24'; for (const [u, c] of [[-20, d], [14, d], [-14, G], [21, G]]) limb([[u, -24], [u, -3]], c, 9); oval(-2, -36, 28, 14, G); oval(0, -29, 22, 6, d); limb([[15, -40], [31, -56]], G, 18); oval(35, -60, 11, 8, G, 0.35); oval(43, -56, 5.4, 4.8, d, 0.35); limb([[28, -66], [25, -71]], '#ffe6a0', 3.4); limb([[36, -67], [39, -72]], '#ffe6a0', 3.4); oval(24, -62, 6, 3, d, -0.4); limb([[-29, -42], [-36, -28], [-35, -16]], d, 3); limb([[-20, -45], [6, -49]], '#ffe6a0', 3); });
        for (let n = 0; n < 12; n++) { const l = n < 6, i = n % 6, u = Math.sin(now * 4 + n * 1.3); folk((l ? 104 - i * 38 : 296 + i * 38) + u * 5, 254 + (i % 2) * 8 - Math.abs(u) * 4, 1, n * 3 + 2, { face: l ? 1 : -1, arm: i % 3 === 2 ? 0 : 1, sway: u, t: X.tone('dusk') }); } });
    },
    stars({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#20264e', '#1a1f42'], y: 206 }); lens(v, 0.2, () => { for (let n = 0; n < 90; n++) { const r = 0.8 + RN[n + 90] * 2; oval(-300 + RN[n + 200] * 1000, -160 + RN[n + 330] * 320, r, r, `rgba(255,246,214,${0.55 + 0.4 * Math.sin(now * 1.3 + n)})`); } }); lens(v, 1, () => { flat(230, '#2f3058'); for (let n = 0; n < 13; n++) folk(-60 + n * 44, 246 + (n % 3) * 7, 0.92, n * 3, { face: n % 2 ? 1 : -1, arm: n % 4 === 1 ? 0 : 1, sway: Math.sin(now + n), t: X.tone('night') }); }); },
    outside({ now, p }) { const v = cam({ cx: 214, cy: p.cy, z: p.z }, now); A.gate(v, now, { time: 'noon', open: 1 }); },
    /** 帐棚拆下来抬着走：约柜用布盖着，后面抬杆子和卷起来的布 */
    march({ now, p, s }) { const v = { cx: 200, cy: 150, z: lerp(1.3, 0.95, p.x) }, o = s * 40; sky('day', v, now, { sun: [80, 26, 16], hills: null }); lens(v, 1, () => { S.ridge(200, 30, '#c0a284', 0.012, 1 + o * 0.0012); S.ridge(214, 18, '#b08c68', 0.017, 3 + o * 0.004); flat(224, '#d2aa74'); for (let n = 0; n < 9; n++) S.bush(wrapN(n * 210 - o, 1890) - 760, 234, 0.6, '#93945e'); T.carried(250, 248, now, { cover: 1, shine: 0.2 }); const t = now * 5.4; for (const [y, d] of [[250, 0], [238, 1]]) { person('priestman', 60 - d * 6, y, { step: t + d, h1: [4, -76] }); person('servant', -60 - d * 6, y, { step: t + 1 + d, h1: [4, -76] }); } limb([[-96, 170], [94, 168]], '#8a5a34', 5); poly([[-60, 164], [60, 162], [66, 180], [-64, 182]], '#3f6aa8'); limb([[-62, 173], [64, 171]], '#b8433a', 4); limb([[-40, 163], [-38, 181]], '#e0a94c', 3); limb([[36, 162], [38, 180]], '#e0a94c', 3); S.dust(262, now, 0.15); }); },
    david({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'dusk' }); lens(v, 1, () => { person('davidking', 150, 240, { face: 1, breath: br(now, 1), h1: [34, -64] });  }); lens(v, 0.8, () => { glow(312, 172, 80, 0.6, '255,206,130'); put(312, 194, 0.62, () => { poly([[-46, 0], [-46, -44], [46, -44], [46, 0]], '#8a5a4a'); poly([[-52, -42], [-38, -60], [42, -60], [54, -42]], '#5d3f44'); box(-14, -40, 28, 40, '#3f6aa8'); limb([[-14, -20], [14, -20]], '#b8433a', 5); for (const u of [-46, -28, 28, 46]) limb([[u, 0], [u, -44]], '#e0a94c', 3); }); }); },
    /** 殿一层一层盖起来 */
    build({ now, p }) {
      const v = { cx: 200, cy: 146, z: p.z }; sky('dawn', v, now, { sun: [70, 140, 18], hills: ['#a8808a', '#8a6670'] }); lens(v, 0.6, () => { box(-1500, 204, 3400, 900, '#c4a078'); for (let n = -12; n < 18; n++) A.block(n * 62, 214, 58, 22 + RN[n + 40] * 20, { seed: n + 20, c: '#cfae80' }); });
      lens(v, 1, () => { flat(228, '#c9a878'); grit(238); const h = lerp(14, 250, p.up); g.save(); g.beginPath(); g.rect(-400, 234 - h, 1200, h + 40); g.clip(); A.holy(206, 236, 1.72, 'day'); g.restore(); if (p.up < 0.97) { for (const x of [96, 316]) { limb([[x, 236], [x, 236 - h - 26]], '#7a5236', 4); limb([[x - 16, 236], [x - 16, 236 - h - 14]], '#7a5236', 4); for (let y = 206; y > 236 - h - 10; y -= 34) limb([[x - 22, y], [x + 6, y]], '#9a6a42', 4); } limb([[96, 236 - h - 24], [150, 236 - h - 24]], '#7a5236', 4); limb([[150, 236 - h - 24], [150, 236 - h - 2]], '#5a4030', 2); box(136, 236 - h - 4, 28, 14, '#efe2c6', 1); }
        person('solomon', 24, 248, { face: 1, breath: br(now, 1), h1: [32, -62] }); for (let n = 0; n < 4; n++) { const x = 270 + n * 44; folk(x, 252, 0.94, n * 3 + 1, { face: -1 }); box(x - 34, 176 + (n % 2) * 2, 26, 14, '#efe2c6', 2); } });
    },
    /** 天是宝座，地是脚凳：镜头往上退，殿小成一点，天越来越大 */
    heaven({ now, p, s }) {
      const u = 1 - p.z, e = u; wash(['#070a24', '#141c48', '#2c3a78'], -160, 300); S.stars(1, now); for (let n = 0; n < 110; n++) { const r = 0.6 + RN[n + 90] * 1.4; oval(-300 + RN[n + 200] * 1000, -160 + RN[n + 330] * 400, r, r, `rgba(255,246,220,${0.5 + 0.4 * Math.sin(now * 1.3 + n)})`); }
      glow(200, -60, 340, 0.75, '255,240,200'); glow(200, -40, 170, 0.6, '255,250,230');
      const R = lerp(2600, 640, e), y = lerp(196, 224, e); glow(200, y + 30, 300, 0.4, '150,200,240'); oval(200, y + R, R, R, '#3f6f6a'); oval(200, y + R + lerp(10, 5, e), R, R, '#5a7f5c'); for (let n = 0; n < 9; n++) { const t = -0.32 + n * 0.08, q = R - 14 - RN[n] * 20; oval(200 + Math.sin(t) * q, y + R - Math.cos(t) * q, 50 * (R / 1500), 7, n % 2 ? '#c4a878' : '#4a7a92', t); }
      A.holy(200, y + 4, lerp(1.1, 0.16, e), 'day'); for (let n = 0; n < 5; n++) oval(-140 + ((n * 170 + now * 5) % 760), y - lerp(60, 14, e) + RN[n] * 16, lerp(60, 26, e), lerp(7, 3, e), 'rgba(240,244,250,.28)');
    },
    /** 先知说话，人都转过身去 */
    prophet({ now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#3a4452', '#2c3542'] }); lens(v, 0.7, () => { box(-1500, 212, 3400, 900, '#6a6258'); for (let n = -8; n < 14; n++) A.block(n * 80, 218, 74, 44 + RN[n + 40] * 34, { time: 'night', seed: n + 20 }); }); lens(v, 1, () => { flat(230, '#7a6e60'); grit(238, 'rgba(30,26,34,.22)'); glow(140, 180, 110, 0.4, '255,226,170'); person('isaiah', 140, 246, { face: 1, breath: br(now, 1), h1: [34, -68 + Math.sin(now * 1.7) * 4], h2: [24, -58] }); for (let n = 0; n < 7; n++) { const t = cl(p.turn * 1.6 - n * 0.09); folk(222 + n * 34 + t * 14, 248 + (n % 2) * 6, 1, n * 3 + 1, { face: t > 0.5 ? 1 : -1, t: (c) => c }); } A.pebbles(150, 258, 150, 8); }); },
    /** 拖出城门 */
    gate({ now, p, s }) { const v = { cx: lerp(224, 200, p.x), cy: 156, z: lerp(1.5, 1.05, p.x) }; D.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const x = lerp(232, 170, p.x), y = lerp(236, 252, p.x), k = lerp(0.72, 1, p.x), t = now * 7, m = p.x < 0.98; for (let n = 0; n < 6; n++) folk(232 + (n - 2.5) * 11, 232 + (n % 2) * 4, 0.62, n * 3 + 2, { arm: n % 2, sway: Math.sin(now * 6 + n), face: -1 }); person('councillor2', x + 74 * k, y - 4, { k, face: -1, step: m ? t + 2 : null, h1: [30, -88 + Math.sin(now * 5) * 4] }); person('man', x + 36 * k, y, { k, face: -1, lean: 0.12, step: m ? t : null, h1: [34, -60], h2: [30, -52] }); person('stephen', x, y, { k, face: -1, lean: 0.16, nod: 0.1, step: m ? t * 0.8 : null, h1: [14, -44], h2: [-14, -46] }); person('man2', x - 40 * k, y + 3, { k, face: 1, lean: -0.24, step: m ? -t : null, h1: [34, -58], h2: [30, -50] }); A.pebbles(60, 262, 260, 14); }); },
    /** 特写：一双脚，衣服一件一件落在脚前 */
    clothes({ now, p, s }) {
      const v = { cx: 200, cy: 150, z: p.z }; wash(['#cdb38a', '#c2a273', '#b39264']); lens(v, 1, () => {
        flat(150, '#b39264'); limb([[-1500, 152], [1900, 152]], 'rgba(90,60,40,.2)', 3); grit(166, 'rgba(90,60,40,.18)', 11); A.pebbles(40, 176, 200, 7, '#9a8a78', 12);
        for (const [x, y] of [[276, 222], [322, 236]]) put(x, y, 1, () => { poly([[-40, -280], [46, -280], [34, -40], [-26, -40]], '#6f3f3f'); poly([[14, -280], [46, -280], [34, -40], [10, -40]], '#542d2d'); limb([[-27, -42], [35, -42]], '#c9a26a', 6); limb([[2, -42], [2, -12]], '#a26a44', 24); poly([[18, -16], [-8, -24], [-40, -11], [-60, -6], [-62, 1], [18, 1]], '#a26a44'); oval(8, -9, 13, 10, '#a26a44'); limb([[20, 3], [-64, 3]], '#5d3a28', 5); limb([[-4, -28], [-30, -6]], '#5d3a28', 4); limb([[-18, -24], [-30, -6]], '#5d3a28', 4); });
        CLOTHES.forEach(([c], n) => { const q = ramp(s, 0.4 + n * 1.1, 1.3 + n * 1.1), y = lerp(-140, 250 - n * 15, q * q), x = 140 + (n % 2 ? 14 : -6), w = lerp(46, 82, q); if (q < 0.01) return; put(x, y, 1, () => { poly([[-w, 8], [-w * 0.86, -12], [-w * 0.3, -20], [w * 0.4, -17], [w * 0.9, -9], [w, 9], [w * 0.4, 15], [-w * 0.5, 14]], c); limb([[-w * 0.7, 2], [-w * 0.1, -9], [w * 0.6, 1]], 'rgba(50,30,40,.28)', 3); limb([[-w * 0.4, 9], [w * 0.2, 2], [w * 0.8, 6]], 'rgba(50,30,40,.2)', 2.4); }, (1 - q) * 0.4 * (n % 2 ? 1 : -1)); });
      });
    },
    h1: hall, h2: hall, h3: hall, h4: hall, h5: hall, h6: hall, yard, bush, bush2: bush, camp, field: field(0), field2: field(0), after: field(1),
  };
  return O;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
