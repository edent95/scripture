// 《尼希米记》第 8 章，「讲成故事」的写法：墙修好了，全城的人自己走到水门前，要听那部书。从听不懂到听懂，从听懂到哭，从哭到欢喜；最后石头城长满了绿叶。
// 人是平涂的（people.js），长相在 bible-stage.js，水门前的广场在 nehemiah-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { NEH_FOLK, PLAZA, ROOM, nehemiahStage } from './nehemiah-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...NEH_FOLK,
  boy: C(FOLK.child, '#5f9a8a', '#467568', { sash: '#f4e3b8' }),
  levite2: C(NEH_FOLK.levite, '#dfe3da', '#b8beb2', { sash: '#6f8f9a', wrap: '#dfe3da', band: '#6f8f9a', beard: '#8a8078', hair: '#8a8078' }), granny: C(FOLK.widow, '#8f8a7a', '#6f6b5c', { wrap: '#d8d2c0', band: '#6f6b5c' }),
};
const Q = { cx: 160, cy: 140, z: 0.8, fill: 1, ex: 312, open: 1, stand: 1, up: 0, bow: 0, weep: 0, nx: 150, pair: 0, light: 0, dry: 0 }, N = { cx: 200, cy: 150, z: 1.2, tip: 1, lev: 0, crouch: 0, cry: 0 }, B = { cx: 200, cy: 145, z: 1.1, clear: 0 }, D = { cx: 230, cy: 150, z: 1.2, stop: 0, look: 0 }, F = { cx: 200, cy: 130, z: 0.8, build: 1 };
const START = {
  street: { cx: 200, cy: 145, z: 0.85 }, dark: { ...Q, fill: 0, ex: -400, open: 0, stand: 0, nx: -60 }, ezra: { cx: 200, cy: 150, z: 1, take: 0 }, come: { ...Q, ex: -260, open: 0, stand: 0.99, z: 0.9 }, climb: { ...Q, ex: 120, open: 0, stand: 0 }, rise: { ...Q, stand: 0 }, dawn: { ...Q, z: 0.7 }, noon: Q,
  near: N, book: B, spread: { cx: 200, cy: 150, z: 0.9 }, bookB: B, nearB: { ...N, lev: 1, crouch: 0 }, weep: { ...Q, weep: 1, z: 1 }, pair: { ...Q, weep: 0.6, nx: 312, pair: 1, z: 1.4 }, nearC: { ...N, tip: 0, lev: 1, cry: 1, z: 1.8 }, joy: { ...Q, pair: 1, nx: 312, weep: 0.5 },
  carry: { cx: 100, cy: 150, z: 1, x: -20 }, door: { cx: 250, cy: 160, z: 1.4, open: 0 }, study: D, desert: { cx: 200, cy: 140, z: 0.85 }, hill: { cx: 200, cy: 140, z: 0.8 }, road: { cx: 200, cy: 140, z: 0.85 }, roofs: { ...F, build: 0 }, green: { cx: 200, cy: 110, z: 0.75 }, booth: { cx: 200, cy: 150, z: 1.1, up: 0 }, kids: { ...F, cx: 260, z: 1 }, morn: { ...Q, z: 0.9 }, eighth: { ...Q, dry: 1, z: 1 }, last: { cx: 200, cy: 90, z: 0.9, light: 0 },
};
export const BEATS = chain(START, [
  ['人就从各条街上走出来了', 'street', 7, { cx: 210, cy: 150, z: 1.05 }],
  ['都往水门前面的广场去', 'dark', 7, { cx: 150, cy: 135, z: 0.85, fill: 1, nx: 158 }],
  ['大家的手上都还有裂口', 'dark', 7, { cx: 158, cy: 172, z: 2.2 }],
  ['他们去请以斯拉', 'ezra', 8, { cx: 210, cy: 155, z: 1.35, take: 1 }],
  ['以斯拉抱着书卷来了', 'come', 7, { cx: 40, cy: 155, z: 1.3, ex: 30 }],
  ['男人让开一条路', 'come', 7, { cx: 130, cy: 145, z: 0.95, ex: 140 }],
  ['以斯拉走上去', 'climb', 7, { cx: 240, cy: 140, z: 1.0, ex: 312 }],
  ['把书卷放好', 'climb', 6, { cx: 296, cy: 118, z: 2.1, open: 1 }],
  ['坐在地上的人全都站了起来', 'rise', 7, { cx: 180, cy: 150, z: 0.9, stand: 1 }],
  ['阿们，阿们', 'rise', 7, { cx: 130, cy: 150, z: 1.2, up: 1 }],
  ['脸贴在地上', 'rise', 7, { cx: 190, cy: 160, z: 1.0, up: 0, bow: 1 }],
  ['太阳从墙后面升起来', 'dawn', 8, { light: 1, cx: 180, cy: 135, z: 0.85 }],
  ['从天亮读到正午', 'noon', 7, { cx: 230, cy: 140, z: 1.15 }],
  ['耳朵都对着律法书', 'noon', 6, { cx: 110, cy: 180, z: 1.7 }],
  ['她踮着脚', 'near', 7, { cx: 170, cy: 158, z: 1.8 }],
  ['却不知道在说什么', 'book', 7, { cx: 200, cy: 145, z: 1.4 }],
  ['走到她那几排中间', 'near', 7, { cx: 220, cy: 155, z: 1.4, lev: 1 }],
  ['散在人群里', 'spread', 7, { cx: 200, cy: 160, z: 1.1 }],
  ['利未人蹲下来', 'nearB', 7, { cx: 266, cy: 182, z: 1.9, crouch: 1 }],
  ['念得分明，又讲明意思', 'bookB', 7, { cx: 200, cy: 145, z: 1.5, clear: 1 }],
  ['忽然不踮脚了', 'nearB', 6, { cx: 172, cy: 155, z: 1.9, tip: 0 }],
  ['她哭了起来', 'nearB', 6, { cx: 164, cy: 140, z: 2.6, cry: 1 }],
  ['哭的不只她一个', 'weep', 8, { cx: 60, cy: 155, z: 1.0 }],
  ['尼希米站在台边', 'weep', 7, { cx: 160, cy: 172, z: 1.8 }],
  ['和以斯拉站在一起', 'pair', 8, { cx: 290, cy: 110, z: 1.7 }],
  ['吃肥美的，喝甘甜的', 'pair', 7, { cx: 200, cy: 145, z: 0.95 }],
  ['擦了擦脸', 'nearC', 6, { cx: 166, cy: 150, z: 2.1, cry: 0 }],
  ['耶和华的喜乐是你们的力量', 'joy', 8, { cx: 180, cy: 130, z: 0.8, weep: 0, light: 1 }],
  ['家家都点了灯', 'carry', 8, { cx: 220, cy: 155, z: 1.2, x: 196 }],
  ['因为他们明白了那些', 'door', 8, { cx: 256, cy: 172, z: 1.9, open: 1 }],
  ['各家的族长又来找以斯拉', 'study', 7, { cx: 220, cy: 160, z: 1.35 }],
  ['手指停在一个地方', 'study', 6, { cx: 226, cy: 184, z: 2.6, stop: 1 }],
  ['现在就是七月', 'study', 7, { cx: 270, cy: 150, z: 1.7, look: 1 }],
  ['在旷野里住了四十年', 'desert', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['话马上传了出去', 'hill', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['在路上自己走', 'road', 8, { cx: 190, cy: 165, z: 1.3 }],
  ['棚搭在自己的房顶上', 'roofs', 8, { cx: 170, cy: 135, z: 1.0, build: 1 }],
  ['一夜之间长满了绿叶', 'green', 8, { cx: 220, cy: 125, z: 0.95 }],
  ['尼希米也钻进一个棚里坐下', 'booth', 7, { cx: 190, cy: 165, z: 1.4 }],
  ['从嫩的儿子约书亚', 'booth', 7, { cx: 200, cy: 160, z: 1.6, up: 1 }],
  ['几个孩子笑个不停', 'kids', 7, { cx: 286, cy: 116, z: 1.7 }],
  ['以斯拉都打开书卷，接着念', 'morn', 7, { cx: 250, cy: 135, z: 1.2 }],
  ['叶子已经干了', 'eighth', 7, { cx: 60, cy: 150, z: 1.2 }],
  ['小声说着白天听来的一句', 'last', 9, { cx: 200, cy: 110, z: 0.8, light: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = nehemiahStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, oil } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.05; last[id] = x; return go ? x * 0.13 : null; };
  const wrap = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  const CL = ['#a8705a', '#6f8f9a', '#c9a468', '#8a7a9a', '#7f9a6a', '#b98a4a', '#5f7f8f', '#c98a8a'], WR = ['#e6d8b4', '#d8d2c0', '#efe3cc', '#c9d4d8', '#dcb0ba', '#cfdcc0'];
  /** 远处或背对着我们的一个人：袍子和头巾。up 举手，bow 伏下去 */
  const mini = (x, y, k, n, up = 0, bow = 0) => put(x, y, k, () => { const c = CL[((n % 8) + 8) % 8], w = WR[((n * 5 % 6) + 6) % 6]; if (bow > 0.5) { oval(0, -13, 22, 14, c); oval(19, -8, 9, 8, w); return; } const h = lerp(62, 40, bow); if (up > 0.02) for (const e of [-1, 1]) { limb([[e * 10, -h + 4], [e * 17, -h - 16 * up], [e * 14, -h - 36 * up]], c, 7); oval(e * 14, -h - 39 * up, 4, 4.4, '#a26a44'); } J.behind(c, w, h, n, { hands: up > 0.02 ? 0 : 1 }); });
  /** 搬石头的人：背压弯，石头在背上 */
  const carrier = (who, x, y, now, k = 1, face = 1, go = 1) => { person(who, x, y, { k, face, lean: 0.62, step: go ? now * 5 + x * 0.02 : null, h1: [6, -78], h2: [2, -76] }); J.stone(x + face * 2 * k, y - 80 * k, 1.35 * k); };
  /** 一堆人的背影，前后几排 */
  const back = (now, x0, x1, y, k, seed = 0, step = 27, o = {}) => { for (let x = x0, n = seed; x <= x1; x += step * k, n++) mini(x + RN[(n * 7) % 500] * 8, y + RN[(n * 3) % 500] * 6 + Math.sin(now * 1.1 + n) * 0.6, k * (0.94 + RN[n % 500] * 0.12), n, o.up ?? 0, o.bow ?? 0); };
  const cup = (x, y, k = 1, c = '#c07a45') => put(x, y, k, () => { poly([[-5, -10], [5, -10], [3.4, 0], [-3.4, 0]], c); limb([[-5, -10], [5, -10]], '#f0cf9a', 1.6); });
  /** 山头上看着城的几个仇敌；build 城墙修了几成 */
  const hillView = ({ now, p }, time = 'day', build = 0.5) => { const v = cam(p, now), t = J.tone(time); J.backdrop(v, now, time, 'out', 176); lens(v, 0.6, () => { J.ground(time, 176, '#b9a47c'); poly([[-60, 216], [0, 176], [300, 176], [380, 216]], t('#c9b288')); J.city(v, 0.6, 184, { time, ruin: 0.2, u: 0.42, temple: 0 }); J.run(v, 0.6, { foot: 200, u: 0.34, build, time, x0: -30, x1: 330 }); }); lens(v, 1, () => { poly([[-1700, 330], [60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 1200], [-1700, 1200]], t('#8f8158')); poly([[60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 214], [420, 234], [300, 242], [190, 264]], t('#a69668')); S.rock(232, 252, 0.9, t('#a08a6c'), t('#836f58')); const aw = p.away ?? 0; [['sanballat', 300, 238, 0], ['tobiah', 344, 236, 1], ['geshem', 388, 234, 2]].forEach(([w, x, y, n]) => { const q = cl(aw * 1.5 - (2 - n) * 0.25), X = x + q * 90; person(w, X, y, { face: aw > 0.12 + (2 - n) * 0.17 ? 1 : -1, nod: q > 0.05 ? 0.3 : 0.02, step: gait('h' + w, X), h1: q > 0.05 ? null : n === 0 && p.fist ? [14, -58] : n === 1 ? [13, -56] : null, breath: br(now, n) }); }); }); J.night(time); };
  /** 大书卷，正面看。open 0 卷着 → 1 展开 */
  const tora = (x, y, k = 1, open = 0, rot = 0) => put(x, y, k, () => { const w = lerp(5, 27, open); if (open > 0.05) { box(-w, -11, w * 2, 22, '#f3e6c4'); for (let c = 0; c < 3; c++) for (let n = 0; n < 5; n++) { const a = -w + 6 + (c * (w * 2 - 10)) / 3; limb([[a, -7.6 + n * 3.6], [a + (w * 2 - 14) / 3.6, -7.6 + n * 3.6]], 'rgba(110,74,54,.55)', 1); } } for (const e of [-1, 1]) { box(e * w - 4.4, -13, 8.8, 26, '#e0c890', 4); limb([[e * w, -19], [e * w, -14]], '#8a5a34', 3.4); limb([[e * w, 14], [e * w, 19]], '#8a5a34', 3.4); } if (open < 0.05) limb([[-9, 0], [9, 0]], '#8f3f3a', 3); }, rot);
  /** 树枝搭的棚：脚中点 (x, y)，宽 92；dry 1 叶子干了；b 搭好几成 */
  const booth = (x, y, k, { b = 1, dry = 0, time, inside } = {}) => put(x, y, k, () => { const t = J.tone(time), G = dry ? ['#a8904f', '#94793c', '#b8a05f'] : ['#5f8f4a', '#4a7a40', '#7aa65a']; const u = ramp(b, 0, 0.4), r = ramp(b, 0.35, 1); box(-38, -64 * u, 76, 64 * u, `rgba(40,34,30,${0.4 * u})`); inside?.(); for (const e of [-42, 42]) limb([[e, 0], [e, -68 * u]], t('#7a5236'), 4.4); if (u > 0.95) limb([[-48, -66], [48, -66]], t('#7a5236'), 4); for (let n = 0; n < 20; n++) { if (n / 20 > r) break; const a = -48 + (n % 10) * 10.6 + (n > 9 ? 4 : 0), y0 = -70 - (n > 9 ? 9 : 0) + RN[n + 9] * 4; oval(a, y0, 11, 5.6, t(G[n % 3]), RN[n] * 1.6 - 0.8); limb([[a - 8, y0 + 2], [a + 8, y0 - 2]], 'rgba(30,50,30,.25)', 1); } for (let n = 0; n < 7; n++) { if (n / 7 > r) break; for (const e of [-1, 1]) oval(e * 42 + RN[n + 40] * 5, -58 + n * 8, 8, 4.6, t(G[(n + 1) % 3]), e * 0.7 + RN[n] * 0.5); } });
  const branch = (x, y, k, rot, n = 0, dry = 0) => put(x, y, k, () => { limb([[0, 0], [0, -46]], '#6b4a34', 2.6); for (let m = 0; m < 8; m++) oval((m % 2 ? 8 : -8), -12 - m * 4.6, 8, 3.6, [['#6f8f5a', '#8fae6a'], ['#4a7a40', '#5f8f4a'], ['#7f9a6a', '#a3b88a']][n % 3][m % 2], m % 2 ? -0.6 : 0.6); }, rot);
  /** 前排的背影：stand 0 坐着 → 1 站着 */
  const rows = (now, p, y0 = 262) => { [[y0, 0.98, 0], [y0 + 34, 1.2, 17]].forEach(([y, k, s]) => { for (let n = 0, x = -260; x < 230; x += 33 * k, n++) { const i = n + s, st = cl(p.stand * 1.6 - RN[i + 20] * 0.6), w = p.weep * (0.5 + 0.5 * RN[i + 60]); g.save(); g.translate(x + RN[i] * 9, y + (1 - st) * 14 * k); g.scale(1, lerp(0.62, 1, st) * (1 - 0.1 * w)); mini(0, Math.sin(now * (1.1 + w * 3) + i) * (0.6 + w), k, i, p.up * (0.8 + 0.2 * RN[i + 90]), p.bow > 0.02 ? (p.bow > 0.75 ? 1 : p.bow * 0.6) : w * 0.3); g.restore(); } }); };
  const ezY = (x) => lerp(243, PLAZA.deck, ramp(x, 158, 226));
  const square = ({ now, p, B }) => {
    const time = { dark: 'dawn', dawn: 'dawn', come: 'dawn', climb: 'dawn', rise: 'dawn' }[B.set] ?? 'day', v = cam(p, now); J.plaza(v, now, { build: 1, gate: 'doors', open: 1, platform: 1, time });
    const day = p.dry > 0.5 || B.set === 'morn';
    lens(v, 1, () => {
      if (day) for (const [x, k] of [[-190, 1.6], [-20, 1.5], [150, 1.55], [500, 1.6]]) booth(x, 226, k, { dry: p.dry, time });
      const f = (x) => x - (1 - p.fill) * (200 + x * 0.5), low = p.stand < 0.5 ? 1 : 0, up = p.up, bw = p.bow, wp = p.weep;
      const deep = B.set === 'come' ? 232 : 240; const who = [['elder', -140], ['woman', -104], ['man2', -66], ['mason', -30], ['granny', 8], ['mother', 44], ['official', 80], ['man', 114], ['nehemiah', p.nx]];
      for (const [w, x0] of who) { if (w === 'nehemiah' && p.pair > 0.5) continue; const e0 = f(x0), gap = e0 - p.ex, x = B.set === 'come' ? e0 + Math.sign(gap || 1) * 58 * Math.max(0, 1 - Math.abs(gap) / 150) : e0, st = gait(B.set + w, x), n = x0; if (bw > 0.4) { E1(w, x, 240, bw); continue; } const s = cl(1 - p.stand * 1.3 + RN[Math.abs(Math.round(x0)) % 90] * 0.2) * (p.stand < 0.98 ? 1 : 0); person(w, x, deep, { sit: s, seat: lerp(30, 12, s), legs: s > 0.6 ? 'cross' : 'front', step: s > 0.02 ? null : st, nod: wp > 0.2 ? 0.42 * wp : lerp(-0.12, 0.1, low), h1: up > 0.02 ? [14, lerp(-50, -116, up)] : wp > 0.2 && (n % 4) ? [13, -84 + Math.sin(now * 4 + n)] : w === 'nehemiah' && B.set === 'dark' ? [22, -64] : null, h2: up > 0.02 ? [4, lerp(-48, -114, up)] : wp > 0.2 && n % 4 ? [10, -82] : w === 'nehemiah' && B.set === 'dark' ? [18, -58] : null, breath: br(now * (1 + wp), n) }); }
      if (B.set === 'dark' && p.fill > 0.9) { const x = p.nx + 23; for (const [a, b] of [[-3, -2], [0, 1]]) limb([[x + a, 240 - 64 + b], [x + a + 3, 240 - 62 + b]], '#6b2f28', 1); }
      if (B.set === 'noon' || B.set === 'dawn') person('boy', 122, 240 - 44, { k: 0.5, sit: 1, seat: 16, h1: [22, -36] });
      const x = p.ex, y = ezY(x) + (B.set === 'come' ? 9 : 0), mv = gait(B.set + 'ez', x), o = p.open; person('ezra', x, y, { k: 0.95, face: x > 300 ? -1 : 1, step: mv, h1: [lerp(16, 30, o), lerp(-58, -56, o)], h2: [lerp(12, 8, o), lerp(-50, -52, o)], nod: o > 0.5 ? 0.24 : 0.04, breath: br(now) });
      const F = x > 300 ? -1 : 1; tora(x + F * lerp(14, 19, o), y - lerp(56, 53, o), 0.92, o, o > 0.05 ? 0 : 0.3);
      if (B.set !== 'climb' && B.set !== 'come' && B.set !== 'dark' && !(p.pair > 0.5)) for (const [w, a] of [['priestj', 268], ['levite', 236], ['levite2', 354], ['elder', 386]]) person(w, a, PLAZA.deck, { k: 0.92, face: a > 312 ? -1 : 1, nod: 0.12, breath: br(now, a) });
      if (p.pair > 0.5) { const q = Math.sin(now * 1.8); person('nehemiah', 252, PLAZA.deck, { k: 0.95, face: -1, h1: [30, -74 + q * 4], h2: [24, -56], breath: br(now, 2) }); person('levite', 372, PLAZA.deck, { k: 0.92, face: -1, h1: [16, -56], breath: br(now, 3) }); }
      if (B.set === 'come') { back(now, -260, 230, 300, 1.05, 5, 74); }
      else if (p.fill > 0.5) rows(now, p);
      if (p.light > 0.02 && B.set === 'dawn') { glow(20, 96, 300, 0.75 * p.light, '255,222,150'); for (const [a, b] of [[-60, 40], [70, 190], [240, 330]]) poly([[a + 30, 60], [a + 60, 60], [b + 70, 300], [b - 40, 300]], `rgba(255,226,160,${0.1 * p.light})`); } else if (p.light > 0.02) { S.above(150, 220, 0.85 * p.light, now); }
      if (day && p.dry > 0.3) for (let n = 0; n < 14; n++) { const u = wrap(RN[n] + now * 0.11); oval(-120 + n * 34 + u * 60 + Math.sin(now * 2 + n) * 8, 130 + u * 130, 4, 1.8, n % 2 ? '#b8a05f' : '#94793c', now * 2 + n); }
    });
  };
  /** 伏在地上 */
  function E1(w, x, y, b) { const q = cl(b); person(w, x, y, { sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); }
  /** 人群里，近看：母亲、老人、利未人 */
  const near = ({ now, p }) => {
    const v = cam(p, now); J.plaza(v, now, { build: 1, open: 1, platform: 0 });
    lens(v, 1, () => {
      back(now, -260, 640, 230, 0.92, 7, 29); for (const [w, x] of [['man2', 24], ['woman', 66], ['mason', 110], ['youth', 352], ['woman2', 392]]) person(w, x, 243, { nod: -0.1, breath: br(now, x) });
      const t = p.tip * 7, c = p.cry; if (t > 0.5) poly([[158, 248], [176, 248], [174, 248 - t], [166, 248 - t]], 'rgba(60,40,40,.35)'); person('mother', 166, 248 - t, { nod: lerp(-0.14, 0.34, c), lean: 0.08 * p.tip, h1: c > 0.02 ? [lerp(8, 12, c), lerp(-44, -86, c) + Math.sin(now * 4) * c] : [14, -50], h2: c > 0.02 ? [lerp(6, 9, c), lerp(-44, -82, c)] : null, breath: br(now * (1 + 2 * c)) });
      const q = p.crouch, L = p.lev, lx = lerp(470, 236, L); person('elder', 288, 246, { face: -1, sit: 1, seat: 22, nod: 0.02, h1: [24, -46 + Math.sin(now * 1.7) * 2], breath: br(now, 4) }); box(272, 224, 34, 5, '#9a6a42', 2); for (const u of [276, 302]) limb([[u, 228], [u, 250]], '#754c2e', 4);
      person('levite', lx, 249, { face: q > 0.5 ? 1 : -1, step: gait('lv', lx), sit: q, seat: lerp(40, 13, q), h1: q > 0.4 ? [32, -50 + Math.sin(now * 2.4) * 3] : [26, -66 + Math.sin(now * 2.2) * 4], h2: [14, -44], breath: br(now, 6) });
    });
  };
  /** 摊开的书卷近看：几行横线，clear 1 时一行一行亮起来（没有可认的字） */
  const book = ({ now, p }) => { const v = cam(p, now); S.wash(['#6a4a3a', '#8a6248', '#a87c58'], -80, 280); lens(v, 1, () => { for (let y = -200; y < 520; y += 46) limb([[-1600, y], [1900, y]], 'rgba(50,30,26,.2)', 2); box(48, 46, 304, 196, 'rgba(40,22,22,.25)', 6); box(44, 40, 304, 196, '#f1e2ba'); for (const x of [44, 348]) { box(x - 13, 28, 26, 220, '#dcc28a', 10); box(x + 3, 28, 10, 220, '#c4a56c', 8); box(x - 5, 8, 10, 22, '#8a5a34', 3); box(x - 5, 246, 10, 22, '#8a5a34', 3); } for (let c = 0; c < 2; c++) for (let r = 0; r < 10; r++) { const y = 62 + r * 17, x0 = 72 + c * 134, on = cl(p.clear * 12 - r - c * 1.5); let x = x0, i = r * 7 + c * 90; while (x < x0 + 112) { const w = 8 + RN[i % 500] * 18, dim = on < 0.1 && RN[(i + 33) % 500] > 0.5; if (on > 0.05) limb([[x, y], [Math.min(x + w, x0 + 114), y]], `rgba(240,170,70,${0.4 * on})`, 9); limb([[x, y], [Math.min(x + w, x0 + 114), y]], dim ? 'rgba(130,96,70,.28)' : '#5a3a30', 3); x += w + 8; i++; } } }); glow(200, 140, 260, 0.25 * p.clear); };
  /** 以斯拉的桌子：族长围着看 */
  const study = ({ now, p }) => { const v = cam(p, now); J.room(v, now, { time: 'day', build: 1, table: 0, lamp: 0, open: 1 }); lens(v, 1, () => { const L = p.look; person('elder', 330, 240, { face: L > 0.5 ? 1 : -1, nod: lerp(0.3, 0, L), h1: [16, -50], breath: br(now, 1) }); person('man2', 292, 236, { face: L > 0.5 ? 1 : -1, nod: lerp(0.34, 0, L), breath: br(now, 2) }); person('official', 116, 240, { nod: lerp(0.3, 0.05, L), breath: br(now, 3) }); person('granny', 372, 242, { face: -1, nod: lerp(0.2, 0, L), breath: br(now, 4) }); const s = p.stop; person('ezra', 176, 240, { nod: 0.36, lean: 0.24, h1: [lerp(38 + Math.sin(now * 1.4) * 4, 44, s), -46], h2: [26, -44], breath: br(now) }); box(180, 208, 124, 8, '#a8744a', 2); for (const u of [190, 294]) limb([[u, 214], [u, 246]], '#7d5533', 6); put(240, 200, 1, () => { poly([[-44, 8], [44, 8], [36, -7], [-36, -7]], '#f3e6c4'); for (let r = 0; r < 4; r++) for (const c of [-1, 0, 1]) limb([[c * 22 - 8, -4 + r * 3], [c * 22 + 8, -4 + r * 3]], r === 1 && c === -1 && s > 0.3 ? '#c96a2c' : 'rgba(110,74,54,.55)', r === 1 && c === -1 && s > 0.3 ? 2 : 1); for (const e of [-1, 1]) limb([[e * 37, -9], [e * 45, 9]], '#dcc28a', 7); }); if (s > 0.3) { glow(219, 199, 30, 0.7 * s, '255,190,90'); } oval(176 + lerp(38 + Math.sin(now * 1.4) * 4, 44, s), 240 - 46, 4, 4, '#a56d47'); }); };
  /** 房顶一片，搭着棚；night 夜里 */
  const roofs = ({ now, p }, time) => { const v = cam(p, now), t = J.tone(time), n = time === 'night'; J.backdrop(v, now, time, 'out', 176); lens(v, 0.7, () => { J.ground(time, 190, '#bfa27c'); J.city(v, 0.7, 204, { time, ruin: 0.05, lit: 0.6, u: 0.95 }); for (let k = 0; k < 6; k++) booth(-220 + k * 128, 172 - (k % 2) * 8, 0.42, { time }); }); if (n) J.night('night', 0.12); lens(v, 1, () => { [[-170, 176, 150], [30, 168, 170], [236, 154, 150], [420, 178, 170]].forEach(([x, y, w], i) => { box(x, y, w, 400, t(['#dcc198', '#d0b084', '#e4cda6', '#d6b88c'][i])); box(x + w * 0.78, y, w * 0.22, 400, 'rgba(90,60,50,.14)'); box(x - 5, y - 6, w + 10, 12, t('#b0905f'), 1); box(x + 30, y + 34, 22, 26, n ? '#ffcf82' : t('#5a443a'), 2); if (n) glow(x + 41, y + 47, 46, 0.4); const b = cl(p.build * 2 - i * 0.3); booth(x + w * 0.44, y - 5, 1, { b, time, inside: i === 2 && n ? () => { glow(0, -20, 60, 0.6); [['boy', -20, 1], ['girl', 6, -1], ['child', 26, -1]].forEach(([w2, u, f], m) => person(w2, u, -1 - Math.abs(Math.sin(now * 5 + m * 2)) * 2.4, { k: 0.52, face: f, sit: 1, seat: 12, legs: 'cross', nod: -0.2, h1: [26, -50 - Math.sin(now * 5 + m) * 10] })); } : n ? () => { glow(0, -18, 50, 0.45); S.oil(8, -1, 0.7, now, 1); } : null }); if (!n && i < 3) { const f = i % 2 ? -1 : 1, px = x + w * 0.44 - f * 62; person(['mason2', 'mother', 'man'][i], px, y - 6, { face: f, k: 0.86, h1: [26, -80 + Math.sin(now * 2 + i) * 4], h2: [20, -74] }); branch(px + f * 24, y - 6 - 66, 0.7, f * 1.1, i); } }); }); };

  return {
    dark: square, come: square, climb: square, rise: square, dawn: square, noon: square, weep: square, pair: square, joy: square, morn: square, eighth: square, near, nearB: near, nearC: near, book, bookB: book, study, roofs: (o) => roofs(o, 'day'), kids: (o) => roofs(o, 'night'),
    street({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'dawn', ruin: 0.2, lit: 0.5 }); lens(v, 1, () => { ['mother', 'boy', 'man', 'elder', 'woman2', 'mason', 'youth', 'granny', 'porter2', 'woman'].forEach((w, n) => { const x = -190 + wrap(n / 10 + now * 0.022) * 780, k = w === 'boy' ? 0.62 : 1; person(w, x, 240 + (n % 3) * 5, { k, step: now * 4.4 + n, h1: n % 3 === 0 ? [15, -54] : null }); }); }); },
    ezra({ now, p }) { const v = cam(p, now); J.room(v, now, { time: 'dawn', build: 1, table: 0, lamp: 0, open: 1 }); lens(v, 1, () => { box(150, 96, 116, 144, '#7d5533', 2); for (let r = 0; r < 3; r++) { box(156, 104 + r * 44, 104, 37, '#4a3028'); for (let n = 0; n < 6; n++) if (!(r === 1 && n > 2 && p.take > 0.4)) { oval(167 + n * 16, 132 + r * 44, 7.4, 7.4, ['#e6d2a4', '#d2b880', '#c9a870'][(n + r) % 3]); oval(167 + n * 16, 132 + r * 44, 2, 2, '#8a5a34'); } } const q = p.take, x = lerp(232, 252, q); person('ezra', x, 242, { face: q > 0.5 ? 1 : -1, h1: [lerp(22, 17, q), lerp(-66, -58, q)], h2: [13, -52], nod: 0.1, breath: br(now) }); if (q > 0.3) tora(x + 15, 242 - 58, 1, 0, 0.3); for (const [w, a] of [['man', 340], ['elder', 376]]) person(w, a, 244, { face: -1, h1: [lerp(14, 26, 1 - q), -58], nod: 0.14, breath: br(now, a) }); }); },
    /** 从高处看人群，十几个利未人散在里面 */
    spread({ now, p }) { const v = cam(p, now); S.wash(['#d8c09a', '#cfb48a', '#c4a87c'], -100, 290); lens(v, 1, () => { for (let r = 0; r < 9; r++) { const y = -60 + r * 46, k = 0.72 + r * 0.035; for (let n = 0; n < 34; n++) { const x = -430 + n * 38 + (r % 2) * 19, i = r * 34 + n, L = (r * 5 + n * 3) % 17 === 0; if (L) { glow(x, y - 40, 62, 0.75, '255,236,180'); person('levite', x, y, { k: k * 0.95, face: n % 2 ? 1 : -1, h1: [27, -62 + Math.sin(now * 2 + i) * 5] }); } else mini(x + RN[i % 500] * 6, y + RN[(i + 50) % 500] * 5, k, i); } } }); },
    carry({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'night', ruin: 0.12, lit: 0.95 }); J.night('night', 0.14); lens(v, 1, () => { const x = p.x; person('mother', x, 246, { step: gait('mc', x), h1: [21, -58], h2: [17, -55], breath: br(now) }); poly([[x + 12, 186], [x + 34, 186], [x + 29, 196], [x + 17, 196]], '#c2713f'); oval(x + 23, 186, 11, 3, '#f0c46a'); for (let n = 0; n < 3; n++) { const u = wrap(now * 0.5 + n / 3); oval(x + 20 + n * 3 + Math.sin(now * 2 + n) * 2, 182 - u * 22, 2.4, 3.4, `rgba(255,240,220,${0.4 * (1 - u)})`); } }); },
    door({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'night', ruin: 0.12, lit: 0 }); J.night('night', 0.2); lens(v, 1, () => { const q = p.open, w = 32 * q; if (w > 1) { box(302, 164, w, 62, '#3a2c3a'); g.save(); g.beginPath(); g.rect(302, 158, w, 84); g.clip(); person('granny', 322, 240, { k: 0.76, face: -1, h1: [22, -58], h2: [16, -54] }); g.restore(); } person('mother', 266, 246, { h1: [30, -56], h2: [24, -53], breath: br(now) }); poly([[284, 188], [306, 188], [301, 198], [289, 198]], '#c2713f'); oval(295, 188, 11, 3, '#f0c46a'); for (let n = 0; n < 3; n++) { const u = wrap(now * 0.5 + n / 3); oval(292 + n * 3, 184 - u * 20, 2.4, 3.4, `rgba(255,240,220,${0.4 * (1 - u)})`); } }); },
    desert({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 128, 17], hills: ['#a8705a', '#8f5a50'] }); lens(v, 0.7, () => { S.flat(200, '#c98f62'); for (let n = 0; n < 9; n++) booth(-240 + n * 88, 212, 0.4, { time: 'dusk', dry: 1 }); }); lens(v, 1, () => { S.flat(224, '#b87f56'); booth(290, 246, 1.15, { time: 'dusk', dry: 1 }); booth(30, 240, 0.95, { time: 'dusk', dry: 1 }); for (let n = 0; n < 6; n++) { const x = -160 + wrap(n / 6 + now * 0.02) * 700; mini(x, 262 + (n % 2) * 8, 0.9, n + 3); } S.dust(256, now, 0.2); }); J.night('dusk'); },
    hill({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [330, 24, 14], hills: ['#a9b08c', '#8f9a6e'] }); lens(v, 0.7, () => { S.ridge(196, 26, '#9aa86a', 0.012, 2); for (let n = 0; n < 12; n++) S.tree(-300 + n * 82, 196 + (n % 3) * 5, 0.42, '#6f8f5a', '#5a7a4a'); }); lens(v, 1, () => { S.ridge(236, 14, '#b0a868', 0.01, 1); S.tree(96, 246, 1.35, '#7f9a6a', '#66825a'); S.palm(330, 250, 1.35, now); S.tree(480, 250, 1.3, '#6f8f5a', '#5a7a4a'); S.tree(-110, 250, 1.2, '#6f8f5a', '#5a7a4a'); for (const [w, x, f, n] of [['mason', 40, 1, 0], ['mother', 152, -1, 2], ['youth', 280, 1, 1], ['man', 392, -1, 1]]) { person(w, x, 254, { face: f, h1: [22, -98 + Math.sin(now * 2 + x) * 4], h2: [16, -88], nod: -0.24, breath: br(now, x) }); branch(x + f * 22, 254 - 90, 0.8, f * 0.5 + Math.sin(now * 2 + x) * 0.06, n); } for (const [x, n] of [[196, 0], [216, 1], [236, 2]]) branch(x, 262, 0.8, 1.3 + n * 0.1, n); person('boy', 236, 260, { k: 0.62, lean: 0.4, h1: [20, -30] }); }); },
    /** 树枝自己在路上走 */
    road({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { hills: ['#a9b08c', '#8f9a6e'] }); lens(v, 0.6, () => { S.flat(196, '#b8b07a'); J.run(v, 0.6, { foot: 200, u: 0.4, build: 1, x0: 230, x1: 700 }); J.city(v, 0.6, 186, { ruin: 0, u: 0.4, temple: 0 }); }); lens(v, 1, () => { S.flat(222, '#c4b07c'); poly([[-1700, 240], [2000, 232], [2000, 262], [-1700, 270]], '#dcc79c'); for (let n = 0; n < 8; n++) { const x = -230 + wrap(n / 8 + now * 0.02) * 860, y = 256 + (n % 2) * 8, b = Math.abs(Math.sin(now * 4 + n)) * 2; person(['porter', 'mason2', 'youth', 'porter2'][n % 4], x, y, { step: now * 4 + n, lean: 0.5 }); for (let m = 0; m < 9; m++) branch(x - 34 + m * 9, y - 44 - b + (m % 3) * 5, 1.05, -0.9 + m * 0.24, m + n); for (let m = 0; m < 5; m++) branch(x - 20 + m * 12, y - 26 - b, 0.9, -0.5 + m * 0.25, m); } }); },
    /** 石头城长满绿叶 */
    green({ now, p }) { const v = cam(p, now); J.backdrop(v, now, 'dawn', 'out', 170); lens(v, 1, () => { J.ground('dawn', 176, '#b9a47c'); const t = J.tone('dawn'); poly([[-120, 250], [20, 150], [380, 150], [520, 250]], t('#d8c094')); for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const x = 20 - r * 26 + n * (46 + r * 6.5), y = 150 + r * 25, h = 24 + RN[r * 9 + n] * 14, w = 34 + r * 4; if (r === 0 && (n === 5 || n === 6)) continue; box(x, y - h, w, h, t(['#dcc198', '#d0b084', '#e4cda6'][(r + n) % 3])); box(x + w * 0.74, y - h, w * 0.26, h, 'rgba(90,60,50,.15)'); box(x + 8, y - h * 0.5, 6, h * 0.5, t('#5f463c')); booth(x + w / 2, y - h, 0.3 + r * 0.03, { time: 'dawn' }); } box(250, 60, 80, 86, t('#efdcb4')); box(306, 60, 24, 86, t('#cfb488')); box(244, 54, 92, 8, t('#cfb488')); box(278, 84, 24, 62, t('#6a4a3a')); J.run(v, 1, { foot: 284, u: 0.52, build: 1, time: 'dawn', x0: -140, x1: 540 }); for (let n = 0; n < 5; n++) booth(-60 + n * 130, 306, 0.6, { time: 'dawn' }); }); },
    booth({ now, p }) { const v = cam(p, now); S.wash(['#0b0f2c', '#1a2350', '#3a3f70']); lens(v, 0.4, () => S.stars(1.4, now)); lens(v, 1, () => { J.city(v, 1, 232, { time: 'night', ruin: 0, lit: 0.6, temple: 0, u: 0.8 }); box(-1700, 230, 3800, 900, '#5a4a58'); limb([[-1700, 231], [2000, 231]], '#3a2f48', 4); for (const x of [60, 340]) limb([[x, 250], [x, 40]], '#4a3230', 8); for (const y of [44, 30]) limb([[30, y], [370, y]], '#4a3230', 7); for (const x of [110, 170, 230, 290]) limb([[x, 20], [x + 8, 56]], '#4a3230', 4); for (let n = 0; n < 62; n++) { const a = 26 + (n % 31) * 11.6, y = (n > 30 ? 50 : 26) + RN[n] * 14, s = Math.sin(now * 1.1 + n * 0.7) * 0.12; if (RN[n + 70] < 0.24) continue; oval(a, y, 15, 5.4, ['#4a7050', '#3a5c48', '#5f8558'][n % 3], RN[n + 9] * 2.4 - 1.2 + s); } for (let n = 0; n < 16; n++) for (const x of [60, 340]) oval(x + (RN[n] - 0.5) * 20, 66 + n * 11, 12, 5, ['#4a7050', '#3a5c48', '#5f8558'][n % 3], RN[n + 30] * 2.4 - 1.2 + Math.sin(now + n) * 0.1); box(120, 236, 160, 9, '#8a5a4a', 4); glow(256, 214, 150, 0.4); S.oil(262, 240, 1.2, now, 1); person('nehemiah', 180, 240, { sit: 1, seat: 12, legs: 'cross', nod: lerp(-0.05, -0.42, p.up), lean: -0.1 * p.up, h1: [16, -24], h2: [10, -22], breath: br(now) }); }); },
    last({ now, p }) { const v = cam(p, now); roofs({ now, p: { ...p, build: 1 } }, 'night'); lens(v, 1, () => { S.above(200, 170, 0.8 * p.light, now); for (const [w, x, y] of [['mother', 20, 170], ['nehemiah', 150, 162], ['elder', 228, 148], ['man', 398, 172]]) person(w, x, y, { k: 0.8, face: x > 200 ? -1 : 1, nod: -0.3, h1: [16, lerp(-50, -84, p.light)], h2: [8, lerp(-48, -82, p.light)], breath: br(now, x) }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
