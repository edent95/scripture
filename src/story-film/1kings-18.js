// 《列王纪上》第 18 章，「讲成故事」的写法：一个人站在四百五十个人对面，百姓一句话也不说。火一求就来，雨求了七次，来的是手掌那么大的一片云。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光和火。杀巴力先知那一句不画，只画空了的坛。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';

const MORE = {
  obadiah: KINGS_FOLK.obadiah,
  runner: { ...FOLK.elijah, gown: 0 },
  baalman: { ...FOLK.man, top: '#f1e6d6', cloth: '#f1e6d6', shade: '#cdbda8', sash: '#c2413c', turban: '#c2413c', edge: '#f0b451' },
};
const CARMEL = { cx: 200, cy: 150, z: 0.9, ex: 160, su: 0.12, both: 0 };
const BAAL = { cx: 200, cy: 150, z: 0.9, su: 0.04, tire: 0, mock: 0, loud: 0 };
const ALTAR = { cx: 200, cy: 170, z: 1, su: 0.72, n: 0, trench: 0, wood: 0, jars: 0, wet: 0, fill: 0, ex: 130, bend: 0, pray: 0, fire: 0, gone: 0, bow: 0, come: 1 };
const LAID = { ...ALTAR, n: 12, trench: 1, wood: 1 };
const PEAK = { cx: 200, cy: 150, z: 0.9, stand: 0, run: 0, cloud: 0 };
const MEET = { cx: 200, cy: 150, z: 0.9, ex: 420, ox: 90, bow: 0, up: 0, off: 0 };
const START = {
  south: { cx: 120, cy: 150, z: 1.2, ex: 110, beam: 0 },
  street: { cx: 200, cy: 160, z: 1, ox: 420, nod: 0 },
  cave: { cx: 200, cy: 160, z: 1, ox: 20, pour: 0 },
  fork: { cx: 200, cy: 170, z: 1.3, t: 0 },
  meet: MEET, meet2: { ...MEET, ex: 268, ox: 176, bow: 0.5 },
  search: { cx: 200, cy: 150, z: 1, t: 0 },
  face: { cx: 200, cy: 150, z: 0.9, ax: 620, say: 0 },
  mount: { cx: 200, cy: 150, z: 1.2, t: 0 },
  carmel: CARMEL, carmel2: { ...CARMEL, ex: 170, cx: 170, z: 1.7 },
  branch: { cx: 200, cy: 150, z: 1.2, hop: 1 },
  bulls: { cx: 200, cy: 160, z: 1.3, say: 0 },
  baal: BAAL, baal2: { ...BAAL, su: 0.6, z: 1 },
  ruin: { ...ALTAR, su: 0.7, come: 0, ex: 110 }, build: { ...ALTAR, ex: 160, su: 0.72 }, pour: { ...LAID, su: 0.78, ex: 90 },
  pray: { ...LAID, wet: 1, fill: 1, su: 0.86, ex: 90 }, fire: { ...LAID, wet: 1, fill: 1, su: 0.92, ex: 130, pray: 1 }, after: { ...LAID, wet: 1, fill: 1, su: 0.94, ex: 112, fire: 0, gone: 1 },
  empty: { cx: 200, cy: 160, z: 1.2, k: 0 },
  talk: { cx: 200, cy: 150, z: 1.4, ear: 0 },
  peak: PEAK, peak2: { ...PEAK, cloud: 0.12 },
  sea: { cx: 200, cy: 150, z: 1, cloud: 0, tx: 200 }, 
  storm: { cx: 200, cy: 120, z: 0.8, k: 0 },
  rain: { cx: 200, cy: 180, z: 1.6, k: 0 },
  run: { cx: 200, cy: 160, z: 1.2, ex: 226, k: 0 },
  jez: { cx: 130, cy: 170, z: 1.6, k: 0 },
};
export const BEATS = chain(START, [
  ['你去，让亚哈见到你', 'south', 7, { cx: 130, cy: 128, z: 1.05, beam: 1 }],
  ['以利亚披上外衣，往南走', 'south', 7, { cx: 230, cy: 140, z: 0.78, ex: 260, beam: 0 }],
  ['撒玛利亚的街上', 'street', 8, { cx: 200, cy: 150, z: 0.88, ox: 420 }],
  ['他叫来俄巴底', 'street', 7, { cx: 268, cy: 164, z: 1.45, ox: 322 }],
  ['俄巴底点了头', 'street', 5, { cx: 312, cy: 156, z: 2.3, nod: 1 }],
  ['每五十人藏在一个洞里', 'cave', 8, { cx: 262, cy: 150, z: 0.85, ox: 138 }],
  ['一个人悄悄弄来一百个人喝的水', 'cave', 6, { cx: 176, cy: 188, z: 1.9, pour: 1 }],
  ['走到路口，两个人分开了', 'fork', 7, { cx: 200, cy: 150, z: 0.8, t: 1 }],
  ['远处走来一个人', 'meet', 7, { cx: 230, cy: 150, z: 0.95, ex: 330 }],
  ['俄巴底认出了那件粗布外衣', 'meet', 6, { cx: 190, cy: 180, z: 1.45, ex: 262, bow: 1 }],
  ['你去对你主人说', 'meet', 6, { cx: 236, cy: 150, z: 1.75 }],
  ['俄巴底没有动', 'meet2', 7, { cx: 186, cy: 184, z: 2.1 }],
  ['这几年，', 'search', 8, { cx: 200, cy: 140, z: 0.8, t: 1 }],
  ['现在，他的手在抖', 'meet2', 6, { cx: 200, cy: 192, z: 2.7 }],
  ['拍掉膝上的土', 'meet2', 7, { cx: 180, cy: 146, z: 0.85, up: 1, off: 1 }],
  ['亚哈来了，后面扬着灰', 'face', 7, { cx: 270, cy: 150, z: 0.85, ax: 300 }],
  ['你这个害以色列遭灾的人', 'face', 6, { cx: 290, cy: 138, z: 1.9, say: 1 }],
  ['是你和你父亲的家', 'face', 8, { cx: 176, cy: 150, z: 1.5, say: 2 }],
  ['他叫王把百姓都召到迦密山上来', 'mount', 9, { cx: 200, cy: 140, z: 0.85, t: 1 }],
  ['那一天，山上站满了人', 'carmel', 7, { cx: 200, cy: 142, z: 0.72 }],
  ['他走到百姓面前', 'carmel', 7, { cx: 122, cy: 158, z: 1.4, ex: 112 }],
  ['像一只鸟', 'branch', 8, { cx: 200, cy: 142, z: 1.4 }],
  ['就跟从巴力', 'carmel', 7, { cx: 130, cy: 150, z: 1.9, both: 1 }],
  ['有人低头看自己的脚', 'carmel', 7, { cx: -20, cy: 176, z: 1.9, both: 0 }],
  ['作耶和华先知的，只剩下我一个人', 'carmel2', 7, { cx: 290, cy: 146, z: 0.95 }],
  ['两头公牛，两堆柴', 'bulls', 8, { cx: 200, cy: 158, z: 0.95, say: 1 }],
  ['太阳刚出来，他们就围着', 'baal', 7, { cx: 210, cy: 150, z: 0.95, su: 0.12 }],
  ['影子缩到了脚底下', 'baal', 6, { cx: 236, cy: 162, z: 2.2, su: 0.5 }],
  ['以利亚坐在石头上', 'baal', 6, { cx: 40, cy: 186, z: 2.0, mock: 1 }],
  ['他们喊得更响', 'baal', 6, { cx: 236, cy: 176, z: 1.5, loud: 1 }],
  ['太阳偏西，嗓子都喊哑了', 'baal2', 8, { cx: 200, cy: 156, z: 0.9, su: 0.72, tire: 1 }],
  ['你们到我这里来', 'ruin', 7, { cx: 190, cy: 150, z: 0.85, come: 1 }],
  ['地上有一堆散开的石头', 'ruin', 6, { cx: 236, cy: 216, z: 1.8 }],
  ['以利亚弯下腰，一块一块地搬', 'build', 7, { cx: 206, cy: 192, z: 1.6, n: 5, bend: 1 }],
  ['国早就分成了两半', 'build', 7, { cx: 224, cy: 204, z: 2.1, n: 12, bend: 1 }],
  ['他在四周挖了一条沟', 'build', 7, { cx: 216, cy: 176, z: 1.2, trench: 1, wood: 1, bend: 0 }],
  ['用四个罐子装满水', 'pour', 6, { cx: 206, cy: 160, z: 1.05, jars: 0.3 }],
  ['抱着罐子的人愣住了', 'pour', 6, { cx: 310, cy: 166, z: 2.1, jars: 0.45 }],
  ['水倒下去，柴变成了黑的', 'pour', 8, { cx: 230, cy: 166, z: 1.45, jars: 1, wet: 1, fill: 0.5 }],
  ['水顺着石头往下淌', 'pour', 6, { cx: 230, cy: 222, z: 2.3, fill: 1 }],
  ['太阳快要碰到海了', 'pray', 7, { cx: 190, cy: 134, z: 0.75, ex: 130, su: 0.92 }],
  ['他没有转圈', 'pray', 7, { cx: 160, cy: 160, z: 1.5, pray: 0.35 }],
  ['耶和华啊，回答我', 'pray', 6, { cx: 146, cy: 140, z: 1.9, pray: 1 }],
  ['火降了下来', 'fire', 6, { cx: 220, cy: 104, z: 0.8, fire: 1 }],
  ['祭牲，柴，石头，连地上的土', 'fire', 7, { cx: 232, cy: 196, z: 1.7, fire: 1, gone: 0.7, fill: 0 }],
  ['等人能睁开眼睛', 'after', 6, { cx: 228, cy: 210, z: 1.8, fill: 0 }],
  ['早晨一句话也不说的那些人', 'after', 8, { cx: 200, cy: 158, z: 0.98, bow: 1 }],
  ['抓住巴力的先知，不要', 'empty', 7, { cx: 214, cy: 158, z: 0.95, k: 1 }],
  ['天还是空的', 'talk', 7, { cx: 200, cy: 124, z: 0.95, ear: 1 }],
  ['以利亚上了山顶', 'peak', 7, { cx: 206, cy: 166, z: 1.5 }],
  ['朝海那边看', 'peak', 7, { cx: 180, cy: 142, z: 0.8, run: 1 }],
  ['第二次，第三次，第四次', 'sea', 7, { cx: 200, cy: 138, z: 0.85 }],
  ['以利亚的脸一直没有抬起来', 'peak', 7, { cx: 224, cy: 178, z: 1.4, run: 2 }],
  ['有一小片云从海里上来', 'sea', 8, { cx: 262, cy: 150, z: 1.4, cloud: 1 }],
  ['以利亚站了起来', 'peak2', 7, { cx: 190, cy: 146, z: 1.15, stand: 1, cloud: 0.3 }],
  ['一转眼，天上布满乌云', 'storm', 7, { cx: 200, cy: 110, z: 0.75, k: 1 }],
  ['雨打在那块焦黑的地上', 'rain', 8, { cx: 200, cy: 158, z: 1.05, k: 1 }],
  ['亚哈的车往耶斯列赶', 'run', 8, { cx: 200, cy: 158, z: 0.95, ex: 330 }],
  ['他把长衣掖进腰带', 'run', 6, { cx: 330, cy: 160, z: 1.7, ex: 336 }],
  ['王宫的窗子还亮着', 'jez', 8, { cx: 292, cy: 84, z: 1.7, k: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae']];
const BAALROBE = ['#f1e6d6', '#cdbda8', '#c2413c'];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

const sets = (K) => {
  const S0 = bibleStage(K, MORE), G = kingsStage(S0), S = { ...S0, person: (who, x, y, o) => (who === 'elijah' ? G.elijah(x, y, o) : S0.person(who, x, y, o)) }, { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, cam, flat, ridge, sky, above, house, rock, bush, jar, oil, blaze, dust, rain } = S, { g } = K;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { if (t < 0.99) sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const crack = (y, c = 'rgba(96,58,38,.4)') => { for (let n = 0; n < 34; n++) { const x = -560 + n * 44, t = y + 10 + RN[n] * 74; limb([[x, t], [x + 10, t + 5], [x + 22, t + 2], [x + 36, t + 9]], c, 2); limb([[x + 22, t + 2], [x + 27, t - 7]], c, 1.5); } };
  const snag = (x, y, k) => put(x, y, k, () => { limb([[0, 0], [3, -52], [-16, -86]], '#6b5044', 8); limb([[2, -46], [24, -84]], '#6b5044', 5); limb([[-10, -72], [-32, -82]], '#6b5044', 3.6); limb([[14, -66], [34, -66]], '#6b5044', 3); });
  /** 人群里的一个；up 举手，bow 1 = 脸伏在地，nod 低头 */
  const folk = (x, y, k, i, { face = 1, up = 0, bow = 0, nod = 0, robe, q = FACE[i % 5] } = {}) => put(x, y, k, () => {
    const [c, d, w] = robe ?? ROBE[i % 7];
    if (bow > 0.6) { poly([[-20, 0], [-22, -14], [-12, -27], [6, -24], [22, -12], [26, 0]], c); poly([[-20, 0], [-22, -14], [-12, -27], [-6, -12], [-4, 0]], d); oval(27, -8, 9, 8, w); limb([[14, -10], [28, -1], [40, -1]], c, 6); oval(41, -2, 3.6, 3, q); return; }
    const h = 1 - bow * 0.75; g.save(); g.scale(1, h);
    poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], robe ? w : '#5a4636', 3.4);
    put(nod * 2, -82, 1, () => put(0, 82, 1, () => { oval(-2.4, -95, 11, 12.4, w); if (!robe) poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); }), nod * 0.42);
    if (up > 0.02) { limb([[6, -74], [15, lerp(-58, -92, up)], [18, lerp(-42, -116, up)]], c, 7); oval(18, lerp(-42, -118, up), 4, 4, q); limb([[-6, -74], [2, lerp(-58, -94, up)], [6, lerp(-42, -118, up)]], d, 7); oval(6, lerp(-42, -120, up), 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6);
    g.restore();
  }, 0, face);
  const logs = (x, y, k, wet = 0) => put(x, y, k, () => { for (const [u, w, c] of [[0, 34, '#7a5238'], [-7, 30, '#6b4530'], [-14, 26, '#7a5238']]) { limb([[-w, u], [w, u - 1]], mix(c, '#2c2026', wet), 7); oval(w, u - 1, 3, 3.6, mix('#c99a68', '#5a4440', wet)); } for (const u of [-18, 0, 18]) limb([[u, 3], [u + 5, -18]], mix('#5f3d2a', '#241a20', wet), 5); });
  /** 祭牲：包好的一大块，不画细节 */
  const gift = (x, y, k, wet = 0) => put(x, y, k, () => { poly([[-26, 0], [-24, -12], [-8, -19], [12, -17], [26, -8], [28, 0]], mix('#8f4f3c', '#4a2c2c', wet)); poly([[-24, -12], [-8, -19], [12, -17], [4, -10], [-12, -7]], mix('#b06a50', '#6a4240', wet)); });
  const ox = (x, y, k, now, c, d, face = 1) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [20, d], [-15, c], [27, c]]) { limb([[u, -26], [u, -2]], q, 8); limb([[u - 1, -1], [u + 3, -1]], '#2f2226', 4); } box(-34, -56, 68, 32, c, 13); poly([[14, -56], [30, -62], [44, -52], [38, -28], [18, -26]], c); oval(48, -50 + Math.sin(now * 1.2) * 1.2, 11, 9, c, 0.4); oval(56, -45 + Math.sin(now * 1.2) * 1.2, 5, 5, '#e0b8a0'); limb([[44, -58], [40, -68], [47, -73]], '#f1e6d0', 3.4); limb([[51, -58], [56, -67], [52, -74]], '#f1e6d0', 3.4); limb([[-34, -50], [-41, -30], [-39, -16]], d, 3); }, 0, face);
  /** 巴力的坛：垫了两级石阶，高过人头 */
  const baalAltar = (x, y) => { box(x - 74, y - 14, 148, 16, '#9a8470', 3); box(x - 74, y - 14, 148, 4, '#c0a88c', 2); box(x - 56, y - 28, 112, 15, '#8c7664', 3); box(x - 56, y - 28, 112, 4, '#b59d82', 2); S.altar(x, y - 27, 1.2, 0, 0); logs(x, y - 73, 0.95); gift(x, y - 92, 0.95); };
  const tilted = (x, y, k, rot, c) => put(x, y, 1, () => jar(0, 14 * k, k, c), rot);
  /** 亚哈的车（和 20、22 章同一辆） */
  const chariot = (x, y, k, now, go, rider, face = 1) => G.chariot(x, y, k, now, { face, go, rider, c: '#5a2f6f', horse: '#8a5a3c' });

  // ── 迦密山顶：后面是海。su 0 清早 → 0.5 正午 → 1 日落 ──
  const late = (su) => ramp(su, 0.72, 0.95);
  const top = (v, now, su, { crowd = 1, y = 226 } = {}) => {
    const L8 = late(su), am = 1 - ramp(su, 0.05, 0.3), sx = lerp(430, 40, su), sy = 178 - Math.sin(cl(su) * Math.PI) * 170, sun = L8 > 0.4;
    const o = { hills: null }; sky('noon', v, now, o); if (am > 0.01) fade(am, () => sky('dawn', v, now, o)); if (L8 > 0.01) fade(L8, () => sky('dusk', v, now, o));
    lens(v, 0.14, () => { glow(sx, sy, 120, 0.7, sun ? '255,180,110' : '255,236,180'); oval(sx, sy, 15, 15, sun ? '#ffd08a' : '#fff1c4'); });
    lens(v, 0.4, () => { box(-1600, 184, 3600, 90, mix('#5a9ab4', '#6a4a78', L8)); for (let n = -14; n < 24; n++) limb([[n * 48 + Math.sin(now * 0.7 + n) * 6, 190 + Math.abs(n % 4) * 6], [n * 48 + 20 + Math.sin(now * 0.7 + n) * 6, 190 + Math.abs(n % 4) * 6]], `rgba(255,${Math.round(lerp(255, 200, L8))},${Math.round(lerp(250, 160, L8))},.5)`, 1.5); poly([[1900, 300], [1900, 120], [560, 140], [430, 172], [340, 206], [300, 260]], mix('#8a9a7c', '#5a4064', L8)); });
    lens(v, 1, () => { flat(y - 14, mix('#b79a62', '#6f4a54', L8)); poly([[-1500, y - 8], [-300, y - 18], [120, y - 12], [420, y - 20], [1900, y - 10], [1900, 900], [-1500, 900]], mix('#c6a56c', '#83565a', L8)); grit(y - 6); for (let n = 0; n < 12; n++) { const x = -420 + n * 96 + RN[n] * 40; for (let m = 0; m < 3; m++) limb([[x, y - 6], [x - 6 + m * 6, y - 16]], mix('#a8893f', '#5f4048', L8), 1.6); } void crowd; });
    return L8;
  };
  /** 百姓：几排站在后面。from–to 的范围 */
  const crowd = (x0, x1, y, k, step, o = () => ({}), seed = 0) => { let i = 0; for (let x = x0; x < x1; x += step) { i++; folk(x + RN[i + seed] * 8, y + (i % 2) * 5, k, i + seed, o(i, x)); } };

  /** 十二块石头的坛，和它的一整天 */
  const AX = 230, AY = 240;
  const SPOT = (() => { const q = []; for (const [r, m] of [[0, 5], [1, 4], [2, 3]]) for (let n = 0; n < m; n++) q.push([(n - (m - 1) / 2) * 21, -r * 15]); return q; })();
  const slab = (x, y, i, rot = 0, wet = 0, L8 = 0) => put(x, y, 1, () => { const w = 19 + RN[i + 5] * 4, c = mix(i % 3 ? '#a8957e' : '#93806c', '#5f4a5a', L8 * 0.45); poly([[-w / 2, 0], [-w / 2 - 1, -9], [-w / 2 + 4, -14], [w / 2 - 3, -14.6], [w / 2 + 1, -8], [w / 2, 0]], c); poly([[-w / 2 - 1, -9], [-w / 2 + 4, -14], [w / 2 - 3, -14.6], [w / 2 - 6, -10]], mix('#c4b096', '#8a6a70', L8 * 0.45)); if (wet > 0.02) poly([[-w / 2, 0], [-w / 2 - 1, -9], [-w / 2 + 4, -14], [w / 2 - 3, -14.6], [w / 2 + 1, -8], [w / 2, 0]], `rgba(30,40,64,${0.38 * wet})`); }, rot);
  const altarDay = (mode) => ({ s, now, p }) => {
    const v = cam(p, now), f = p.fire, L8 = top(v, now, p.su), away = (1 - p.come) * 120, flash = f * (0.85 + 0.15 * Math.sin(now * 9));
    lens(v, 1, () => {
      const cb = (i) => ({ face: i % 2 ? 1 : 1, bow: cl(p.bow * 1.6 - RN[i] * 0.6), up: f > 0.4 ? 0 : 0 });
      const cl2 = (i) => ({ ...cb(i), face: 1 }), cr2 = (i) => ({ ...cb(i), face: -1 });
      crowd(-330 - away, 20 - away, 224, 0.72, 27, cl2); crowd(360 + away * 0.4, 700, 224, 0.72, 27, cr2, 20); if (p.bow < 0.3) crowd(40 - away, 350 - away, 214, 0.52, 21, cr2, 40); else crowd(40, 350, 216, 0.52, 30, cb, 40);
      // 坛的位置
      const scorch = ramp(p.gone, 0.3, 1); if (scorch > 0) { oval(AX, AY + 1, 92 * scorch, 15 * scorch, '#2a1c22'); oval(AX + 8, AY + 1, 66 * scorch, 9 * scorch, '#3d2a2c'); }
      const tr = p.trench * (1 - ramp(p.gone, 0.5, 1)); if (tr > 0.01) { oval(AX, AY + 1, 86 * tr, 14 * tr, '#6a4636'); oval(AX, AY + 2, 80 * tr, 11 * tr, '#4a3030'); if (p.fill > 0.02) { oval(AX, AY + 2, 80 * tr, 11 * p.fill * tr, mix('#5ba6c6', '#8a7fae', L8)); for (let n = 0; n < 6; n++) { const u = now * 0.4 + n; limb([[AX + Math.cos(u) * 70 - 6, AY + 3 + Math.sin(u) * 8 * p.fill], [AX + Math.cos(u) * 70 + 6, AY + 3 + Math.sin(u) * 8 * p.fill]], `rgba(255,250,240,${0.6 * p.fill})`, 1.6); } } oval(AX, AY - 1, 62 * tr, 7 * tr, mix('#b3945f', '#7a5058', L8)); }
      const n = p.n, left = 1 - ramp(p.gone, 0, 0.7);
      if (left > 0.02) fade(left, () => {
        SPOT.forEach(([u, w], i) => { const k = ramp(n, i, i + 1), sx = AX - 96 + (i * 53) % 210, sy = AY + 2 + ((i * 7) % 5) * 5, tx = AX + u, ty = AY + w; if (k < 0.01) slab(sx, sy, i, (RN[i] - 0.5) * 0.7, 0, L8); else slab(lerp(sx, tx, k), lerp(sy, ty, k) - Math.sin(k * Math.PI) * 26, i, (1 - k) * (RN[i] - 0.5) * 0.7, p.wet, L8); });
        if (p.wood > 0.02) fade(ramp(p.wood, 0.1, 0.5), () => logs(AX, AY - 48, 0.95, p.wet)); if (p.wood > 0.5) fade(ramp(p.wood, 0.5, 0.9), () => gift(AX, AY - 69, 0.95, p.wet));
      });
      if (p.wet > 0.02 && left > 0.5) for (let m = 0; m < 9; m++) { const u = fr(now * 0.8 + RN[m]), x = AX - 34 + m * 8.6; oval(x, lerp(AY - 58, AY, u), 1.4, 3.6, `rgba(210,238,250,${0.8 * Math.sin(Math.PI * u)})`); }
      // 倒水的人
      const J = p.jars; if (mode === 'pour') { const near = ramp(J, 0.5, 0.75), tip = ramp(J, 0.72, 1); [[AX + lerp(94, 58, near), -1, 'servant'], [AX - lerp(94, 58, near), 1, 'man2'], [AX + lerp(134, 100, near), -1, 'brother2']].forEach(([x, d, who], i) => { const t = i < 2 ? tip : 0; person(who, x, 246, { face: d, step: gait('j' + i, x), lean: t * 0.1, h1: [lerp(20, 24, t), lerp(-52, -88, t)], h2: [lerp(15, 18, t), lerp(-44, -80, t)] }); const jx = x + d * lerp(20, 25, t), jy = 246 - lerp(56, 96, t); tilted(jx, jy, 0.9, d * t * 1.5); if (t > 0.6) { const bx = jx + d * 19, a = ramp(t, 0.6, 1); g.beginPath(); g.moveTo(bx - 3, jy + 2); g.quadraticCurveTo(bx + d * 8, jy + 6, AX - d * 18, AY - 62); g.lineTo(AX - d * 30, AY - 60); g.quadraticCurveTo(bx, jy + 14, bx - 4, jy + 6); g.closePath(); g.fillStyle = `rgba(150,214,234,${0.9 * a})`; g.fill(); } }); }
      // 以利亚
      const x = p.ex, pr = p.pray, b = p.bend * (0.55 + 0.45 * Math.sin(now * 1.8)); person('elijah', x, 246, { step: gait('e' + mode, x), lean: b * 0.8, nod: b * 0.2 - pr * 0.4, face: mode === 'ruin' && p.come < 0.98 ? -1 : 1, h1: p.bend > 0.02 ? [lerp(10, 40, p.bend), lerp(-42, -16 - 20 * (1 - b), p.bend)] : pr > 0.5 || f > 0.02 ? [lerp(26, 24, pr), lerp(-66, -104, pr)] : [lerp(8, 24, pr * 2), lerp(-40, -62, cl(pr * 2))], h2: p.bend > 0.02 ? [lerp(4, 32, p.bend), lerp(-42, -14 - 20 * (1 - b), p.bend)] : pr > 0.02 ? [lerp(-4, 8, pr), lerp(-40, -108, pr)] : null, breath: Math.sin(now * 1.8) * 0.8 });
      if (mode !== 'pour' && mode !== 'build') { person('ahab', 372, 244, { face: -1, lean: f * -0.15, h1: f > 0.3 ? [16, -96] : null }); }
      // 火
      if (f > 0.01) { const d = ramp(f, 0, 0.45), bot = lerp(-420, AY - 6, d), dim = 1 - ramp(p.gone, 0.75, 1.3) * 0.5; glow(AX, AY - 60, 330 * d, 0.75 * flash * dim, '255,190,110'); for (const [w, c] of [[74, '#e8602c'], [52, '#f59a3a'], [30, '#ffd98a'], [13, '#fffbe6']]) { const q = [], w2 = w * (0.9 + 0.1 * Math.sin(now * 13)); for (let y = -460; y <= bot; y += 22) q.push([AX - w2 * (0.5 + 0.13 * Math.sin(y * 0.045 - now * 12 + w)) * (y > AY - 90 ? 1.25 : 1), y]); for (let y = bot; y >= -460; y -= 22) q.push([AX + w2 * (0.5 + 0.13 * Math.sin(y * 0.05 - now * 11 + w * 2)) * (y > AY - 90 ? 1.25 : 1), y]); if (q.length > 3) poly(q, c); }
        if (d > 0.95) { blaze(AX - 52, AY + 2, 60, 46, now); blaze(AX + 52, AY + 2, 60, 52, now + 1); blaze(AX, AY + 6, 130, 40, now + 2); for (let m = 0; m < 22; m++) { const u = fr(now * 0.7 + RN[m]); oval(AX + (RN[m + 30] - 0.5) * (120 + u * 260), AY - u * 210, 2, 2.6, `rgba(255,214,130,${1 - u})`); } } }
      if (mode === 'after') [-84, -18, 46, 366, 428, 492].forEach((x, i) => folk(x, 280 + (i % 2) * 6, 1.05, i + 2, { ...cb(i), face: i < 3 ? 1 : -1 }));
      if (mode === 'after') for (let m = 0; m < 9; m++) { const u = fr(now * 0.13 + m / 9); oval(AX + (RN[m] - 0.5) * 80 + Math.sin(u * 6 + m) * 12, AY - 6 - u * 130, 10 + u * 22, 7 + u * 14, `rgba(214,196,204,${0.26 * Math.sin(Math.PI * u)})`); }
    });
    if (f > 0.01) { const w = Math.max(0, 1 - Math.abs(s - 1.7) / 0.7) * (mode === 'fire' && p.gone < 0.02 ? 1 : 0); if (w > 0.01) { g.fillStyle = `rgba(255,246,220,${0.8 * w})`; g.fillRect(-1600, -900, 3600, 2200); } }
  };

  const meet = ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [90, 20, 16], hills: ['#cbb09a', '#b59880'] });
    lens(v, 1, () => { flat(222, '#d3b283'); crack(222); poly([[180, 222], [214, 222], [430, 700], [-60, 700]], '#efe0c2'); poly([[-900, 236], [1300, 232], [1300, 262], [-900, 264]], '#efe0c2'); snag(-20, 226, 0.9); snag(420, 224, 0.7); rock(350, 230, 0.8); rock(56, 280, 1);
      const b = p.bow, u = p.up, x = p.ox - p.off * 190, tr = Math.sin(now * 17) * (b > 0.3 && b < 0.7 ? 1 : 0);
      person('elijah', p.ex, 248, { face: -1, step: gait('m', p.ex), nod: b > 0.3 ? 0.18 : 0, h1: [lerp(8, 18, b), lerp(-40, -50, b)], breath: Math.sin(now * 1.6) * 0.7 });
      if (u > 0.02) person('obadiah', x, 248, { face: p.off > 0.05 ? -1 : 1, sit: 0.5 * (1 - ramp(u, 0, 0.3)), seat: 24, step: u > 0.3 ? gait('o2', x) : null });
      else { const k = b <= 0.5 ? b * 2 : 1, d = b <= 0.5 ? 0 : (b - 0.5) * 2; person('obadiah', x, 248, { sit: lerp(0.62 * k, 0.75, d), seat: lerp(22, 17, d), lean: d * 1.2, nod: lerp(-0.12 * k, 0.5, d), h1: [lerp(lerp(8, 26, k), 36, d) , lerp(lerp(-40, -40, k), -1, d) + tr], h2: [lerp(lerp(-4, 21, k), 30, d), lerp(lerp(-40, -36, k), 0, d) - tr] }); } });
  };
  const peakSet = ({ now, p }) => {
    const v = cam(p, now), c = p.cloud; sky('dusk', v, now, { hills: null, sun: [76, 150, 14] }); seaBack(v, now, 1); if (c > 0.02) lens(v, 0.2, () => cloudlet(90, 142 - c * 18, 0.7 + c * 2));
    lens(v, 1, () => { poly([[-1500, 520], [-1500, 400], [-120, 300], [0, 250], [56, 232], [110, 228], [180, 236], [300, 238], [420, 250], [700, 300], [1900, 420], [1900, 900], [-1500, 900]], '#7a5058'); poly([[0, 250], [56, 232], [110, 228], [180, 236], [120, 246], [40, 262]], '#97666a'); for (let n = 0; n < 9; n++) limb([[20 + n * 44, 262 + RN[n] * 40], [44 + n * 44, 266 + RN[n] * 40]], 'rgba(40,20,34,.3)', 2); bush(330, 244, 0.6, '#5a5a4a'); rock(286, 242, 0.7, '#8a6670', '#6a4a58');
      const st = p.stand; if (st < 0.5) person('elijah', 226, 240, { face: -1, sit: 1, seat: 10, lean: 0.98 + Math.sin(now * 1.3) * 0.02, nod: 1.15, h1: [27, -9], h2: [22, -7] }); else person('elijah', 226, 240, { face: -1, sit: (1 - ramp(st, 0.5, 0.95)) * 0.9, seat: 14, h1: [lerp(10, 30, ramp(st, 0.8, 1)), lerp(-40, -66, ramp(st, 0.8, 1))] });
      const r = p.run, tri = r > 0 ? (st > 0 ? 0.9 : 0.5 - 0.5 * Math.cos(now * 1.5)) : 1, x = lerp(84, 172, tri), y = 230 + 6 * ramp(x, 110, 180), f = r > 0 && st === 0 ? (Math.sin(now * 1.5) > 0 ? 1 : -1) : 1; person('servant', x, y, { k: 0.96, face: tri < 0.06 ? -1 : f, step: gait('v', x), h1: tri < 0.08 ? [14, -96] : null, lean: 0.06 }); });
  };
  const seaBack = (v, now, L8) => lens(v, 0.4, () => { box(-1600, 176, 3600, 400, mix('#5a9ab4', '#6f4d7c', L8)); poly([[58, 176], [104, 176], [150, 420], [0, 420]], `rgba(255,196,130,${0.4 * L8})`); for (let n = -14; n < 24; n++) for (let r = 0; r < 3; r++) { const x = n * 50 + r * 17 + Math.sin(now * 0.7 + n + r) * 6, y = 184 + r * 15; limb([[x, y], [x + 20, y]], 'rgba(255,214,180,.4)', 1.5); } });
  /** 巴掌大的云：一掌四指的样子，很淡地像一只手 */
  const cloudlet = (x, y, k) => put(x, y, k, () => { for (const [u, w, a, b] of [[0, 0, 11, 6], [-8, -2, 5, 5], [-3, -6, 4, 6], [4, -6, 4, 6], [10, -2, 4.4, 4.4], [2, 2.4, 19, 3.4]]) oval(u, w, a, b, '#e6d5e2'); oval(1, 3.6, 12, 1.8, 'rgba(150,120,165,.4)'); });

  return {
    south({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 22, 17], hills: null }); lens(v, 0.35, () => { box(-1600, 186, 3600, 60, '#5a9ab4'); ridge(214, 14, '#c0a488', 0.012, 2); });
      lens(v, 1, () => { flat(224, '#d9b27c'); crack(224); poly([[-900, 244], [1300, 236], [1300, 262], [-900, 272]], '#ecd9b4'); snag(40, 228, 0.9); snag(380, 226, 1.1); for (let n = 0; n < 3; n++) house(-190 + n * 62, 226, 0.8); if (p.beam > 0.01) above(p.ex, 240, p.beam, now); person('elijah', p.ex, 256, { step: gait('s', p.ex), nod: -0.28 * p.beam }); });
    },
    /** 撒玛利亚街上：倒扣的水缸，瘦得见肋骨的马 */
    street({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#c4a890', '#ad9078'] });
      lens(v, 0.7, () => { flat(210, '#cfa878'); for (let n = 0; n < 12; n++) house(-520 + n * 112, 218, 1.1 + RN[n] * 0.3, 0); });
      lens(v, 1, () => { flat(228, '#dab684'); crack(228); box(366, 74, 900, 156, '#d2b48a'); box(366, 66, 900, 12, '#b9986e', 2); for (let n = 0; n < 5; n++) { box(420 + n * 90, 110, 26, 40, '#4a352c', 3); } box(352, 60, 18, 172, '#e0c49a');
        for (const [x, y, k] of [[20, 246, 1.1], [54, 250, 0.9], [92, 244, 1]]) put(x, y - 32 * k, 1, () => jar(0, 0, k, '#b3693e'), Math.PI);
        const hx = 170; steed(hx, 246, 1.12, now, '#d6c4aa', '#b7a48a'); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(hx - 24 + n * 7.5, 188); g.quadraticCurveTo(hx - 29 + n * 7.5, 199, hx - 22 + n * 7.5, 209); g.strokeStyle = '#8c7458'; g.lineWidth = 2.2; g.stroke(); }
        person('ahab', 254, 248, { face: p.ox < 400 ? 1 : -1, h1: p.ox < 400 ? [26, -66] : [30, -74], h2: p.ox < 400 ? null : [18, -50], nod: 0.06 }); const x = p.ox; person('obadiah', x, 248, { face: -1, step: gait('o', x), nod: p.nod * (0.18 + 0.14 * Math.sin(now * 2.4)), h1: [15, -48], h2: [12, -46] }); });
    },
    /** 山洞：一盏灯，藏着的人 */
    cave({ now, p }) {
      const v = cam(p, now); wash(['#0c1030', '#1c2450', '#363a68'], -100, 220); lens(v, 0.12, () => S.stars(1, now));
      lens(v, 1, () => { flat(236, '#3a3048'); poly([[60, 236], [80, 120], [130, 40], [230, 4], [1400, -60], [1400, 236]], '#4a3c50'); poly([[104, 238], [118, 150], [170, 84], [260, 60], [420, 70], [560, 130], [620, 238]], '#2a1c26'); glow(300, 190, 170, 0.7, '255,190,110'); box(290, 214, 26, 24, '#5a4048', 3); oil(302, 214, 1.1, now);
        for (let n = 0; n < 9; n++) folk(232 + n * 40, 232, 0.6, n + 1, { face: n < 2 ? -1 : n % 2 ? 1 : -1, nod: 0.6 }); for (let n = 0; n < 5; n++) { const x = [212, 256, 352, 396, 440][n]; person(['elder', 'man', 'man2', 'elder', 'brother'][n], x, 246, { sit: 1, seat: 12, legs: 'cross', face: x < 300 && n !== 0 ? 1 : -1, h1: n === 0 ? [28, lerp(-28, -34, p.pour)] : [20, -28], nod: 0.12 }); }
        const x = p.ox, t = p.pour; person('obadiah', x, 246, { step: gait('c', x), lean: t * 0.22, h1: [lerp(20, 34, t), lerp(-50, -50, t)], h2: [lerp(14, 26, t), lerp(-44, -46, t)] }); const jx = x + lerp(20, 34, t), jy = 246 - 54; tilted(jx, jy, 0.75, t * 1.25); if (t > 0.7) { limb([[jx + 13, jy + 0], [jx + 14.5, 216]], '#9ad4ea', 2.6); } if (t > 0.1) { oval(212 - 28, 246 - 27, 7, 3.6, '#c98a5a'); } for (const [a, c] of [[120, 250], [104, 254]]) S.jar(a - 70, c, 0.7); for (let n = 0; n < 3; n++) oval(152 + n * 9 - 6, 250 - (n === 1 ? 5 : 0), 8, 4, '#d9a35c'); });
      lens(v, 1.15, () => { poly([[-900, 400], [-900, -200], [-40, -200], [10, 60], [-20, 180], [30, 260], [20, 400]], '#1a1428'); });
    },
    /** 岔路 */
    fork({ now, p }) {
      const v = cam(p, now), t = p.t; sky('noon', v, now, { sun: [200, 6, 15], hills: ['#c9ad92', '#b39478'] });
      lens(v, 1, () => { flat(196, '#d6b07c'); crack(210); poly([[176, 420], [186, 262], [-240, 208], [-240, 200], [200, 246], [640, 200], [640, 208], [216, 262], [240, 420]], '#f0e0c0'); snag(200, 240, 0.8); for (const [x, y] of [[60, 270], [330, 280], [-40, 250], [420, 252]]) rock(x, y, 0.6);
        const at = (d, u) => [200 + d * lerp(16, 230, u), lerp(258, 210, u), lerp(0.8, 0.34, u)]; const [a, b, k] = at(-1, t * 0.8), [a2, b2, k2] = at(1, t * 0.8); person('ahab', a, b, { k, face: -1, step: t < 0.99 ? now * 5 : null }); steed(a + 44 * k, b, k * 0.72, now, '#d6c4aa', '#b7a48a'); person('obadiah', a2, b2, { k: k2, step: t < 0.99 ? now * 5 + 1 : null }); });
    },
    meet, meet2: meet,
    /** 王派出去的人，一国一国地找 */
    search({ now, p }) {
      const v = cam(p, now), t = p.t; sky('dusk', v, now, { hills: ['#7a5070', '#5f3f62'] });
      lens(v, 1, () => { const rows = [[196, 0.42, '#8a5a62', -1], [226, 0.62, '#744858', 1], [268, 0.95, '#5a364a', -1]]; rows.forEach(([y, k, c, d], r) => { ridge(y + 8, 14, c, 0.012 + r * 0.004, r * 2); for (let n = 0; n < 3; n++) { const x = 200 - d * (170 - n * 74 * k * 1.6) + d * t * 150 + d * Math.sin(now * 0.4) * 4, yy = y + 8 - 14 * (0.6 + 0.4 * Math.sin(x * (0.012 + r * 0.004) + r * 2) + 0.22 * Math.sin(x * (0.012 + r * 0.004) * 2.7 + r * 4)) + 3; put(x, yy - Math.abs(Math.sin(now * 6 + n)) * 2, k, () => { steed(0, 0, 0.8, now + n, '#3f2c44', '#33233a'); person('soldier', -2, -40, { k: 0.72, sit: 1, seat: 6, h1: [20, -58] }); limb([[13, -78], [15, -102]], '#7a5038', 3); blaze(15, -100, 9, 15, now + n); }, 0, d); } }); });
    },
    /** 王来了 */
    face({ now, p }) {
      const v = cam(p, now), x = p.ax, go = gait('ax', x) !== null ? 1 : 0, sy = p.say; sky('noon', v, now, { sun: [70, 26, 16], hills: ['#cbb09a', '#b59880'] });
      lens(v, 1, () => { flat(222, '#d3b283'); crack(222); poly([[-900, 236], [1300, 232], [1300, 264], [-900, 268]], '#efe0c2'); snag(20, 226, 1); for (let n = 0; n < 9; n++) { const u = fr(now * 0.3 + n / 9); oval(x + 170 + n * 20, 246 - u * 50, 22 + u * 36, 9 + u * 18, `rgba(240,216,172,${(0.18 + 0.3 * go) * Math.sin(Math.PI * u)})`); }
        chariot(x + 236, 248, 0.95, now, go, null, -1); const w = 1 - ramp(sy, 0, 0.3); void w; person('ahab', x + (sy > 0 ? 0 : 0) + 10 - 0, 250, { face: -1, a: 1, h1: sy >= 1 && sy < 1.5 ? [36, -72] : sy > 0.05 ? [lerp(8, 36, cl(sy)), lerp(-40, -72, cl(sy))] : null, lean: 0.06 * cl(sy), step: go ? now * 7 : null });
        person('elijah', 150, 250, { h1: sy > 1.05 ? [lerp(8, 34, sy - 1), lerp(-40, -76, sy - 1)] : null, breath: Math.sin(now * 1.6) * 0.8 }); });
    },
    /** 从远处看迦密山：人从四面往上走，山后是海 */
    mount({ now, p }) {
      const v = cam(p, now), t = p.t; sky('dawn', v, now, { hills: null, sun: [330, 130, 15] }); lens(v, 0.3, () => { box(-1600, 190, 3600, 200, '#7a8fb0'); for (let n = -12; n < 20; n++) limb([[n * 56 + Math.sin(now + n) * 5, 198 + Math.abs(n % 3) * 6], [n * 56 + 22 + Math.sin(now + n) * 5, 198 + Math.abs(n % 3) * 6]], 'rgba(255,240,220,.5)', 1.6); });
      lens(v, 1, () => { flat(250, '#c39a72'); poly([[-60, 262], [-20, 226], [30, 170], [90, 116], [160, 92], [250, 88], [330, 104], [470, 160], [700, 220], [1900, 262]], '#ab9462'); poly([[250, 88], [330, 104], [470, 160], [700, 220], [1900, 262], [420, 262], [330, 180]], '#8e774f'); for (let n = 0; n < 16; n++) bush(10 + RN[n] * 420, 150 + RN[n + 30] * 90, 0.35, '#7d7a4c');
        const lane = (pts, off, n, sp) => { for (let i = 0; i < n; i++) { const u = cl(t * 1.15 - i * 0.045 + off) , q = u * (pts.length - 1), a = Math.min(pts.length - 2, Math.floor(q)), x = lerp(pts[a][0], pts[a + 1][0], q - a), y = lerp(pts[a][1], pts[a + 1][1], q - a), c = ROBE[(i + sp) % 7]; if (u > 0) { box(x - 2.4, y - 11 + Math.sin(now * 6 + i) * 0.5, 4.8, 11, c[0], 2); oval(x, y - 13, 2.6, 2.8, c[2]); } } };
        limb([[-120, 282], [20, 262], [110, 210], [96, 160], [170, 96]], '#d9c094', 6); limb([[520, 290], [400, 262], [300, 214], [330, 150], [240, 92]], '#d9c094', 6); lane([[-120, 282], [20, 262], [110, 210], [96, 160], [170, 96]], 0.12, 22, 0); lane([[520, 290], [400, 262], [300, 214], [330, 150], [240, 92]], 0.12, 22, 3); for (let n = 0; n < 16; n++) { const a = cl(t * 2 - 0.4 - n * 0.04); if (a > 0) fade(a, () => { box(150 + n * 8, 80 + Math.sin(n) * 1.5, 4.6, 11, n > 9 ? '#f1e6d6' : ROBE[n % 7][0], 2); oval(152.3 + n * 8, 78 + Math.sin(n) * 1.5, 2.5, 2.7, n > 9 ? '#c2413c' : ROBE[n % 7][2]); }); } });
    },
    /** 山顶：左边百姓，右边王和先知，中间一个人 */
    carmel: (o) => summit(o), carmel2: (o) => summit(o),
    /** 两根树枝之间的鸟 */
    branch({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a8a98a', '#8c9070'] });
      lens(v, 1, () => { limb([[200, 420], [200, 300], [196, 236]], '#6b4e3e', 22); limb([[197, 246], [150, 196], [96, 164], [30, 150]], '#6b4e3e', 11); limb([[197, 246], [246, 200], [300, 168], [370, 158]], '#6b4e3e', 11); limb([[96, 164], [70, 130]], '#6b4e3e', 5); limb([[300, 168], [330, 130]], '#6b4e3e', 5); for (const [x, y, r] of [[34, 146, 0.4], [70, 126, -0.3], [58, 156, 0.8], [366, 152, -0.4], [332, 126, 0.3], [344, 166, 0.9]]) oval(x, y, 10, 4.6, '#7f9a52', r);
        const c = fr(now / 4.4), u = c < 0.34 ? 0 : c < 0.5 ? (c - 0.34) / 0.16 : c < 0.84 ? 1 : 1 - (c - 0.84) / 0.16, e = u * u * (3 - 2 * u), air = u > 0 && u < 1, x = lerp(116, 282, e), y = lerp(166, 170, e) - Math.sin(e * Math.PI) * 52, f = c < 0.17 || (c >= 0.34 && c < 0.67) ? 1 : -1;
        put(x, y, 1.35, () => { if (!air) { limb([[-1, -4], [-1, 2]], '#6b4530', 1.6); limb([[4, -4], [4, 2]], '#6b4530', 1.6); } poly([[-10, -12], [-27, -7], [-26, -3], [-8, -6]], '#a8583f'); oval(0, -12, 13, 8.6, '#d9824a'); oval(3, -9, 8, 5.4, '#f3dcb8'); oval(11, -20, 6.6, 6.2, '#d9824a'); poly([[16, -22], [24, -19], [16, -17]], '#5a3a2a'); oval(13, -21, 1.2, 1.2, '#1d1518'); if (air) poly([[2, -14], [-8, -34 + Math.sin(now * 26) * 12], [-20, -30 + Math.sin(now * 26) * 14], [-9, -10]], '#a8583f'); else poly([[4, -15], [-8, -16], [-18, -8], [-2, -7]], '#a8583f'); }, 0, f); });
    },
    /** 两头牛，两堆柴 */
    bulls({ now, p }) {
      const v = cam(p, now); top(v, now, 0.2);
      lens(v, 1, () => { crowd(-300, 700, 212, 0.55, 25, (i) => ({ face: i % 2 ? 1 : -1, up: i % 4 === 0 ? p.say * 0.9 : 0 })); logs(38, 252, 1); logs(378, 252, 1); ox(112, 244, 0.95, now, '#8a5a40', '#6b4431', -1); ox(304, 244, 0.95, now + 1, '#d8c4a4', '#b8a284', 1); person('servant', 158, 250, { face: -1, h1: [22, -48] }); limb([[136, 202], [84, 196]], '#c9a26a', 2); person('elijah', 214, 252, { h1: [lerp(8, 30, p.say), lerp(-40, -70, p.say)] }); for (let n = 0; n < 5; n++) folk(436 + n * 32, 244 + (n % 2) * 4, 0.95, n, { face: -1, robe: BAALROBE }); });
    },
    baal: (o) => circle(o), baal2: (o) => circle(o),
    ruin: altarDay('ruin'), build: altarDay('build'), pour: altarDay('pour'), pray: altarDay('pray'), fire: altarDay('fire'), after: altarDay('after'),
    /** 空了的坛：柴还是早晨那一堆，地上掉着红头巾 */
    empty({ now, p }) {
      const v = cam(p, now); top(v, now, 0.97); lens(v, 1, () => { poly([[-1500, 262], [-60, 258], [90, 268], [240, 260], [400, 270], [560, 262], [1900, 266], [1900, 420], [-1500, 420]], '#3f6f86'); for (let n = 0; n < 16; n++) { const x = -400 + ((((n * 71 + now * 22) % 1100) + 1100) % 1100); limb([[x, 276 + (n % 4) * 9], [x + 30, 275 + (n % 4) * 9]], 'rgba(190,222,230,.45)', 2); } for (const [x, y, k] of [[210, 250, 0.9], [150, 246, 0.6], [290, 248, 0.7], [-60, 250, 1.1], [480, 250, 1]]) S.rock(x, y, k); for (let n = 0; n < 26; n++) { const x = -300 + n * 38 + RN[n] * 20, h = 22 + RN[n + 30] * 22; limb([[x, 262], [x + Math.sin(now * 1.2 + n) * 3, 262 - h]], '#5f6b46', 2.4); } for (const [x, y, r] of [[120, 250, 0.1], [326, 254, -0.2], [70, 252, 0.3], [386, 248, 0]]) { oval(x, y, 16, 5, '#8f2f34', r); oval(x - 3, y - 2, 11, 3.4, '#c2413c', r); } for (let n = 0; n < 20; n++) oval(104 + ((n * 47) % 260), 250 + (n % 5) * 5, 5, 1.8, 'rgba(60,30,40,.28)'); for (let n = 0; n < 5; n++) { const u = fr(now * 0.12 + n / 5); limb([[-40 + u * 480, 236 - n * 9], [10 + u * 480, 233 - n * 9]], `rgba(255,220,190,${0.3 * p.k * Math.sin(Math.PI * u)})`, 2); } });
    },
    talk({ now, p }) {
      const v = cam(p, now); top(v, now, 0.95); lens(v, 1, () => { person('elijah', 156, 248, { h1: [lerp(8, 24, p.ear), lerp(-40, -104, p.ear)], breath: Math.sin(now * 1.6) * 0.8 }); person('ahab', 254, 248, { face: -1, nod: -0.35 * p.ear }); person('soldier', 330, 246, { face: -1 }); limb([[346, 246], [346, 140]], '#d8b777', 2.4); });
    },
    peak: peakSet, peak2: peakSet,
    /** 站在最高处往海上看 */
    sea({ now, p }) {
      const v = cam(p, now), c = p.cloud; sky('dusk', v, now, { hills: null, sun: [120, 148, 15] }); lens(v, 0.4, () => { box(-1600, 176, 3600, 400, '#6f4d7c'); poly([[96, 176], [144, 176], [210, 420], [30, 420]], 'rgba(255,196,130,.38)'); for (let n = -14; n < 24; n++) for (let r = 0; r < 4; r++) { const x = n * 50 + r * 17 + Math.sin(now * 0.7 + n + r) * 6, y = 184 + r * 14; limb([[x, y], [x + 20, y]], 'rgba(255,214,180,.4)', 1.5); } if (c > 0.02) cloudlet(236, lerp(182, 148, c), 0.8 + c * 0.35); if (c > 0.02) box(180, 176, 120, 20, '#6f4d7c'); });
      lens(v, 1, () => { poly([[-1500, 700], [-1500, 330], [120, 300], [250, 262], [330, 238], [420, 236], [1900, 280], [1900, 700]], '#5f3f50'); person('servant', 340, 240, { face: -1, k: 0.95, h1: c > 0.3 ? [38, -76] : [14, -97], lean: 0.06, breath: Math.sin(now * 4) * 1.4 }); });
    },
    storm({ now, p }) {
      const v = cam(p, now), k = p.k; skies('dusk', 'storm', k, v, now, { hills: null }); lens(v, 0.4, () => { box(-1600, 176, 3600, 400, mix('#6f4d7c', '#28384a', k)); for (let n = -14; n < 24; n++) limb([[n * 50 + Math.sin(now * 2 + n) * 8, 186 + Math.abs(n % 3) * 14], [n * 50 + 24 + Math.sin(now * 2 + n) * 8, 183 + Math.abs(n % 3) * 14]], 'rgba(220,230,240,.35)', 2); });
      lens(v, 0.3, () => { for (let n = 0; n < 26; n++) { const t = ramp(k, RN[n] * 0.5, RN[n] * 0.5 + 0.5), x = lerp(90, -340 + (n % 13) * 90, t) + Math.sin(now * 0.4 + n) * 10, y = lerp(170, -90 + Math.floor(n / 13) * 110 + RN[n + 20] * 40, t), r = 90 * t; oval(x, y, r, r * 0.5, n % 3 ? '#232b3a' : '#2f3a4b'); oval(x + r * 0.3, y - r * 0.2, r * 0.6, r * 0.36, '#3a4658'); } });
      lens(v, 1, () => { poly([[-1500, 520], [-1500, 400], [-120, 300], [0, 250], [56, 236], [300, 238], [420, 250], [700, 300], [1900, 420], [1900, 900], [-1500, 900]], mix('#7a5058', '#38404a', k)); person('elijah', 200, 242, { face: -1, nod: -0.35, h1: [28, -92], h2: [-14, -92] }); });
      if (k > 0.6) rain(now, 0.5 * ramp(k, 0.6, 1));
    },
    /** 下雨了：焦黑的地冒白气，罐子全搬出来 */
    rain({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#3a4654', '#303b48'] });
      lens(v, 1, () => { flat(222, '#6a5a50'); grit(222, 'rgba(30,24,30,.3)'); for (let n = 0; n < 9; n++) folk(-160 + n * 88, 224, 0.72, n, { face: n % 2 ? 1 : -1, up: n % 3 === 0 ? 0 : 0.95, nod: -0.7 }); oval(200, 262, 104, 17, '#1f161c'); oval(206, 262, 74, 10, '#2f2226'); for (let n = 0; n < 9; n++) { const u = fr(now * 0.3 + n / 9); oval(130 + n * 17 + Math.sin(u * 5 + n) * 8, 256 - u * 60, 8 + u * 16, 5 + u * 9, `rgba(232,238,244,${0.34 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 18; n++) { const u = fr(now * 1.7 + RN[n]); oval(-60 + RN[n + 20] * 520, 246 + RN[n + 40] * 40, u * 9, u * 3, `rgba(200,220,235,${0.5 * (1 - u)})`); }
        for (const [x, y, k] of [[66, 262, 0.8], [40, 270, 0.9], [330, 264, 0.8], [360, 272, 0.95], [306, 274, 0.7]]) { jar(x, y, k, '#a5613c'); oval(x, y - 30 * k, 6 * k, 2 * k, '#a9d4e6'); } person('child', 120, 248, { k: 0.68, nod: -0.65, h1: [20, -86], h2: [10, -90] }); person('child', 284, 250, { k: 0.6, face: -1, nod: -0.65, h1: [22, -84], h2: [12, -88] }); person('woman2', 390, 254, { face: -1, lean: 0.1, h1: [24, -34], h2: [20, -32] }); person('man', 8, 254, { nod: -0.5, h1: [22, -100], h2: [8, -104] }); });
      rain(now, 0.55);
    },
    /** 雨里的车，和跑到前面去的人 */
    run({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: null }); const d = now * 130; lens(v, 0.4, () => { ridge(200, 18, '#313d4a', 0.013, 1); });
      lens(v, 0.7, () => { flat(212, '#4a4c4e'); for (let n = 0; n < 9; n++) { const x = -500 + ((((n * 170 - d * 0.6) % 1530) + 1530) % 1530); bush(x, 220, 0.8, '#3f4c48'); } });
      lens(v, 1, () => { flat(232, '#5f544e'); poly([[-1500, 240], [1900, 240], [1900, 270], [-1500, 270]], '#75675c'); for (let n = 0; n < 16; n++) { const x = -500 + ((((n * 95 - d) % 1520) + 1520) % 1520); oval(x, 250 + (n % 3) * 7, 17, 2.8, 'rgba(170,196,214,.45)'); }
        chariot(92, 254, 0.95, now, 1, () => { person('ahab', -4, 0, { k: 0.88, lean: 0.1, h1: [34, -52], h2: [28, -48] }); }); for (let n = 0; n < 8; n++) { const u = fr(now * 1.6 + n / 8); oval(60 - u * 46, 252 - Math.sin(u * Math.PI) * 18, 2.4, 2.4, `rgba(190,206,220,${1 - u})`); }
        const x = p.ex, st = now * 11; G.elijah(x, lerp(276, 256, ramp(x, 226, 320)) - Math.abs(Math.sin(st)) * 5, { who: 'runner', wind: 9, lean: 0.34, nod: -0.3, step: st, h1: [16 + Math.sin(st) * 16, -58], h2: [6 - Math.sin(st) * 16, -58] }); for (let n = 0; n < 5; n++) { const u = fr(now * 2 + n / 5); oval(x - 8 - u * 26, 256 - Math.sin(u * Math.PI) * 11, 2, 2, `rgba(190,206,220,${1 - u})`); } });
      rain(now, 0.5);
    },
    /** 耶斯列城门口，楼上一扇亮着的窗 */
    jez({ now, p }) {
      const v = cam(p, now); wash(['#0c101c', '#1c2534', '#33404e'], -140, 210);
      lens(v, 1, () => { flat(236, '#3f3c44'); box(196, -30, 1400, 268, '#4a4c5a'); box(186, -42, 1420, 16, '#5a5c6a', 2); for (let n = 0; n < 24; n++) box(190 + n * 42, -58, 24, 18, '#4a4c5a'); box(180, 130, 1400, 6, '#5a5c6a'); for (let n = 0; n < 26; n++) box(204 + RN[n] * 420, -16 + RN[n + 30] * 240, 24, 3, 'rgba(20,20,34,.3)', 1);
        g.beginPath(); g.moveTo(336, 238); g.lineTo(336, 178); g.quadraticCurveTo(370, 148, 404, 178); g.lineTo(404, 238); g.closePath(); g.fillStyle = '#1e1c28'; g.fill();
        glow(292, 74, 130, 0.75, '255,190,110'); box(252, 18, 80, 106, '#2f2a34', 5); box(258, 24, 68, 94, '#f0b061', 3); poly([[258, 24], [272, 24], [264, 118], [258, 118]], '#a02f5f'); poly([[326, 24], [312, 24], [320, 118], [326, 118]], '#a02f5f'); g.save(); g.beginPath(); g.rect(258, 24, 68, 94); g.clip(); person('jezebel', 294, 152, { face: -1, h1: [18, -56], breath: Math.sin(now * 1.4) * 0.7 }); g.restore(); box(248, 116, 88, 8, '#5a5c6a', 2); poly([[258, 124], [326, 124], [270, 240], [70, 240]], 'rgba(255,196,120,.08)');
        oval(120, 252, 60, 6, 'rgba(240,186,120,.22)'); person('elijah', 112, 250, { lean: 0.22, nod: -0.1, h1: [16, -40], breath: Math.sin(now * 5) * 2 }); for (let n = 0; n < 14; n++) { const u = fr(now * 1.7 + RN[n]); oval(-60 + RN[n + 20] * 460, 246 + RN[n + 40] * 40, u * 9, u * 3, `rgba(200,220,235,${0.4 * (1 - u)})`); } });
      rain(now, 0.35);
    },
  };

  function summit({ now, p }) {
    const v = cam(p, now); top(v, now, p.su);
    lens(v, 1, () => { crowd(-430, 70, 212, 0.62, 23, () => ({ face: 1 }), 30); crowd(-440, 60, 232, 0.86, 33, (i) => ({ face: i % 5 === 2 ? -1 : 1, nod: i % 3 === 0 ? 1 : i % 3 === 1 ? 0.5 : 0 }));
      crowd(300, 800, 210, 0.6, 19, () => ({ face: -1, robe: BAALROBE }), 60); crowd(330, 800, 230, 0.84, 28, () => ({ face: -1, robe: BAALROBE }), 90); person('ahab', 300, 248, { face: -1 });
      const x = p.ex, b = p.both; person('elijah', x, 250, { face: x < 150 ? -1 : 1, step: gait('u', x), h1: b > 0.02 ? [lerp(8, 36, b), lerp(-40, -70, b)] : null, h2: b > 0.02 ? [lerp(-4, -32, b), lerp(-40, -70, b)] : null, breath: Math.sin(now * 1.6) * 0.8 }); });
  }
  /** 巴力的先知绕着自己的坛转 */
  function circle({ now, p }) {
    const v = cam(p, now), L8 = top(v, now, p.su), T = p.tire, sh = lerp(46, -46, p.su);
    lens(v, 1, () => { crowd(-380, 780, 208, 0.5, 30, (i) => ({ face: i % 2 ? 1 : -1 }), 10);
      const N = 16, one = (i) => { const a = (i / N) * TAU + now * 0.42 * (1 - 0), t = ramp(T, RN[i] * 0.6, RN[i] * 0.6 + 0.4), fx = 236 + Math.cos(T > 0.02 ? (i / N) * TAU + 0.3 : a) * 134, fy = 238 + Math.sin(T > 0.02 ? (i / N) * TAU + 0.3 : a) * 22, dir = Math.sin(T > 0.02 ? (i / N) * TAU + 0.3 : a) > 0 ? -1 : 1, hop = Math.abs(Math.sin(now * (4 + p.loud * 2) + i)) * 9 * (1 - t); oval(fx + sh * 0.4, fy + 1, 15 + Math.abs(sh) * 0.35, 3.4, 'rgba(60,34,30,.22)'); folk(fx, fy - hop, 0.82 + Math.max(0, fy - 238) * 0.006, i, { face: dir, robe: BAALROBE, up: (1 - t) * (i % 2 ? 0.95 : 0.6 + p.loud * 0.4), bow: t > 0.5 && i % 3 !== 1 ? 1 : 0, nod: t }); return 0; };
      const front = (i) => Math.sin(T > 0.02 ? (i / N) * TAU + 0.3 : (i / N) * TAU + now * 0.42) > 0; for (let i = 0; i < N; i++) if (!front(i)) one(i);
      baalAltar(236, 246); for (let i = 0; i < N; i++) if (front(i)) one(i);
      rock(26, 252, 1.25, mix('#9a8068', '#6a4a58', L8), mix('#7d6652', '#543848', L8)); person('elijah', 28, 252, { sit: 1, seat: 26, h1: p.mock > 0.02 ? [lerp(17, 25, p.mock), lerp(-37, -82 + Math.sin(now * 3) * 3, p.mock)] : null, nod: p.mock * -0.1 }); });
  }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
