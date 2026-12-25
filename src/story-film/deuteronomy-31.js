// 《申命记》第 31 章，「讲成故事」的写法：一百二十岁的摩西把人、把律法、把一首歌都交出去；也听见了，这些人以后会离开。
// 上帝只有从上面落下来的光和会幕门口的云柱。会幕用 shiloh-stage.js，营地与人群用 sinai-stage.js，约旦河和四个祭司用 joshua-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const levite = (skin, hair, sash) => ({ ...FOLK.man, skin, hair, beard: hair, cloth: '#e3d9bf', top: '#e3d9bf', shade: '#bfb394', sash, wrap: '#f3ecd9', band: sash });
const MORE = {
  ...JOSHUA_FOLK, levite1: levite('#a56b45', '#2a1c1a', '#7a4a8c'), levite2: levite('#94603d', '#5a463c', '#3f6f8f'),
  mum: { ...FOLK.woman, cloth: '#b8673f', top: '#b8673f', shade: '#91502f', sash: '#f0d9a0', wrap: '#ecc79c', band: '#91502f' },
  dad: { ...FOLK.brother, cloth: '#6f7f9a', top: '#6f7f9a', shade: '#556379', sash: '#e0c890' },
  reader: { ...FOLK.elder, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#4f6f9f', beard: '#8a8078', hair: '#8a8078', wrap: '#fbf5e6', band: '#4f6f9f' },
};
const GATHER = { cx: 200, cy: 146, z: 0.8, say: 0, open: 0, jx: 70, nod: 0, step: 0, up: 0 };
const IN = { cx: 200, cy: 150, z: 1, light: 0.5, mn: 0, jn: 0 };
const DOOR = { cx: 220, cy: 130, z: 0.9, in: 0, cloud: 0 };
const TEACH = { cx: 200, cy: 150, z: 0.9 };
const START = {
  gather: GATHER, road: { cx: 160, cy: 150, z: 0.9 }, shore: { cx: 170, cy: 150, z: 0.85, light: 0 }, faces: { ...GATHER, cx: 60, cy: 180, z: 1.3 }, gatherB: { ...GATHER, z: 1, light: 0 }, kings: { cx: 170, cy: 160, z: 0.95 }, gatherC: { ...GATHER, cx: 230, cy: 160, z: 1.3 },
  call: { ...GATHER, jx: 40 }, callB: { ...GATHER, jx: 196, cx: 220, cy: 160, z: 1.2 }, share: { cx: 200, cy: 150, z: 0.9 }, spy: { cx: 160, cy: 140, z: 0.85 }, callC: { ...GATHER, jx: 196, cx: 226, cy: 160, z: 1.3 },
  law: { cx: 200, cy: 160, z: 1 }, give: { cx: 230, cy: 150, z: 0.9, out: 0 }, booth: { cx: 200, cy: 150, z: 0.9 }, kids: { ...GATHER, cx: 190, cy: 200, z: 1.5 }, boothB: { cx: 120, cy: 160, z: 1.2 },
  hear: { cx: 200, cy: 150, z: 0.95, light: 0 }, enter: DOOR, enterB: { ...DOOR, in: 1, cloud: 0 },
  inside: IN, gods: { cx: 160, cy: 150, z: 0.9 }, plead: { cx: 200, cy: 150, z: 0.9 }, hide: { cx: 200, cy: 130, z: 0.85, shut: 0 }, laugh: { cx: 200, cy: 170, z: 1 }, insideB: { ...IN, cx: 160, cy: 160, z: 1.4, light: 0.3, mn: 0.2 },
  insideC: { ...IN, light: 0.7 }, feast: { cx: 200, cy: 160, z: 1 }, exile: { cx: 200, cy: 150, z: 0.95 }, mill: { cx: 120, cy: 170, z: 1.2 }, bank: { cx: 80, cy: 150, z: 0.8 }, pen: { cx: 200, cy: 160, z: 1.1 }, teach: TEACH,
  insideD: { ...IN, cx: 130, cy: 160, z: 1.3, light: 0.8 }, insideE: { ...IN, light: 1 }, out: { ...DOOR, cloud: 1, z: 0.95 },
  tie: { cx: 200, cy: 180, z: 1.4, roll: 0 }, giveB: { cx: 200, cy: 160, z: 1.1, out: 0 }, calf: { cx: 200, cy: 150, z: 0.9 }, giveC: { cx: 170, cy: 160, z: 1.4, out: 1 }, ark: { cx: 200, cy: 150, z: 0.95 }, empty: { cx: 220, cy: 176, z: 1.8, out: 1 },
  last: { ...GATHER, jx: 306 }, lastB: { ...GATHER, jx: 306, cx: 260, cy: 160, z: 1.3 },
};
export const BEATS = chain(START, [
  ['约旦河东边的平地上站满了人', 'gather', 7, { cx: 170, cy: 150, z: 1 }],
  ['以色列人的上一代在埃及做苦工', 'road', 8, { cx: 216, cy: 164, z: 1.2 }],
  ['把杖立稳。「我今天一百二十岁了', 'gatherB', 7, { cx: 262, cy: 166, z: 1.8 }],
  ['营里大半的人是在旷野里长大的', 'faces', 7, { cx: 118, cy: 182, z: 1.7 }],
  ['河就在那边，看得见对岸', 'shore', 8, { cx: 170, cy: 146, z: 1.15, light: 0.8 }],
  ['那谁带我们过去？', 'faces', 6, { cx: 150, cy: 176, z: 2.3 }],
  ['他要亲自在你前面过去', 'gatherB', 7, { cx: 226, cy: 138, z: 1.05, up: 1, light: 0.8, say: 1 }],
  ['接着他说出一个人的名字', 'gatherC', 6, { cx: 236, cy: 164, z: 1.6, say: 1 }],
  ['从前有两个王拦在路上', 'kings', 7, { cx: 220, cy: 170, z: 1.25 }],
  ['「你们要坚强，要勇敢，不要怕', 'gatherC', 7, { cx: 180, cy: 146, z: 0.95, open: 1, say: 0 }],
  ['人群让开一条路', 'call', 7, { cx: 190, cy: 160, z: 1.2, jx: 196 }],
  ['这么多年，他都站在摩西身后', 'callB', 6, { cx: 196, cy: 154, z: 2.3 }],
  ['刚才对大家说的话，现在对他一个人说', 'callB', 6, { cx: 228, cy: 160, z: 1.7, say: 1 }],
  ['要由他把地一家一家分给他们', 'share', 7, { cx: 216, cy: 160, z: 1.15 }],
  ['也去河那边探过路', 'spy', 7, { cx: 190, cy: 154, z: 1.1 }],
  ['摩西往前走了一步', 'callC', 6, { cx: 220, cy: 160, z: 1.9, step: 1, say: 0 }],
  ['「你不要怕，也不要惊慌。」', 'callC', 7, { cx: 214, cy: 154, z: 2.7, say: 0.8 }],
  ['人交代好了，话还没有', 'law', 7, { cx: 196, cy: 184, z: 1.6 }],
  ['他交给抬约柜的祭司', 'give', 8, { cx: 216, cy: 162, z: 1.2, out: 1 }],
  ['要趁着住棚节', 'booth', 8, { cx: 200, cy: 156, z: 1.02 }],
  ['人群最前面坐着几个孩子', 'kids', 7, { cx: 196, cy: 224, z: 2.5 }],
  ['一个孩子骑在父亲肩上', 'boothB', 8, { cx: 172, cy: 142, z: 1.75 }],
  ['看，你死的日子近了', 'hear', 7, { cx: 170, cy: 146, z: 1.05, light: 1 }],
  ['营里有人在打水', 'hear', 6, { cx: 240, cy: 180, z: 1.7, light: 0.5 }],
  ['两个人并排往里走', 'enter', 7, { cx: 206, cy: 150, z: 1.2, in: 1 }],
  ['一根云柱降下来', 'enterB', 7, { cx: 246, cy: 96, z: 0.86, cloud: 1 }],
  ['你就要和你的祖先同睡', 'inside', 7, { cx: 150, cy: 158, z: 1.35, light: 1, mn: -0.1 }],
  ['等进了那块地，他们会去跟从', 'gods', 8, { cx: 282, cy: 160, z: 1.2 }],
  ['丢弃我，毁掉我同他们立的约', 'inside', 6, { cx: 146, cy: 156, z: 2, light: 0.7, mn: 0.3 }],
  ['他们渴了，饿了，闯了祸了', 'plead', 8, { cx: 200, cy: 170, z: 1.35 }],
  ['我的怒气要向他们发作', 'hide', 7, { cx: 216, cy: 120, z: 0.95, shut: 1 }],
  ['他们会问：「这些灾祸', 'hide', 7, { cx: 160, cy: 176, z: 1.6 }],
  ['帐幕外面，有孩子在笑', 'laugh', 7, { cx: 190, cy: 186, z: 1.35 }],
  ['他还能给他们留下什么', 'insideB', 6, { cx: 150, cy: 152, z: 2.6, mn: 0.34 }],
  ['现在你们要为自己写下这首歌', 'insideC', 7, { cx: 156, cy: 146, z: 1.15, light: 1, mn: -0.12, jn: -0.1 }],
  ['那片地流奶与蜜', 'feast', 8, { cx: 236, cy: 172, z: 1.22 }],
  ['等到许多灾祸和患难找上他们', 'exile', 8, { cx: 206, cy: 166, z: 1.3 }],
  ['夜里他推着磨', 'mill', 9, { cx: 210, cy: 170, z: 1.12 }],
  ['那块地，他们还没有踏进去一步', 'bank', 7, { cx: 130, cy: 150, z: 1 }],
  ['灯点起来了，他低着头', 'pen', 7, { cx: 206, cy: 188, z: 2 }],
  ['他走出去，把这首歌教给他们', 'teach', 7, { cx: 200, cy: 160, z: 1.12 }],
  ['孩子们学得最快', 'teach', 7, { cx: 150, cy: 204, z: 2 }],
  ['约书亚一直站在旁边', 'insideD', 6, { cx: 112, cy: 154, z: 1.9, light: 1, jn: -0.1 }],
  ['因为你要领以色列人进入', 'insideE', 7, { cx: 150, cy: 140, z: 1.02, light: 1, jn: -0.14 }],
  ['从会幕里出来，两个人', 'out', 7, { cx: 226, cy: 156, z: 1.35 }],
  ['律法的话，摩西也一直写到了完', 'tie', 7, { cx: 200, cy: 196, z: 1.9, roll: 1 }],
  ['他把抬约柜的利未人叫来', 'giveB', 7, { cx: 196, cy: 164, z: 1.35 }],
  ['他们记得那只金牛犊', 'calf', 8, { cx: 220, cy: 158, z: 1.15 }],
  ['我今天还活着、还和你们在一起', 'giveC', 7, { cx: 214, cy: 156, z: 1.9 }],
  ['抱着它走了进去', 'ark', 7, { cx: 206, cy: 176, z: 1.35 }],
  ['还剩最后一件事', 'last', 7, { cx: 190, cy: 150, z: 0.95 }],
  ['他是看着他们的脸说的', 'lastB', 6, { cx: 236, cy: 160, z: 1.7, say: 1 }],
  ['长老站在前面，孩子挤到了最前头', 'last', 7, { cx: 206, cy: 168, z: 1.3 }],
  ['摩西抬起头看了看天', 'last', 7, { cx: 262, cy: 144, z: 1.9, nod: -0.3 }],
  ['他开口了。这首歌', 'last', 9, { cx: 200, cy: 128, z: 0.78, open: 1, nod: 0 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), J = joshuaStage(S, K), H = J.H, Z = sinaiStage(S), { poly, limb, box, oval, glow, put, lens, person, cam, flat, sky, above, tent, jar, blaze, wash } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  /** 拿着杖的摩西：杖在前面那只手里，另一只手 h 可以抬起来 */
  const moses = (x, y, now, { face = -1, say = 0, open = 0, ...o } = {}) => { const w = Math.sin(now * 2.2) * 3; rod(x + 17 * face, y + 2); man('mosesold', x, y, now, { face, h2: [17, -54], h1: open > 0.02 ? [lerp(8, 33, open), lerp(-42, -84 + w, open)] : say > 0.02 ? [lerp(8, 30, say), lerp(-42, -66 + w, say)] : [8, -42], ...o }); };
  const go = (p, B, k) => (Math.abs((B.p[k] ?? 0) - p[k]) > 0.012 * (k === 'jx' ? 60 : 1) ? 1 : 0);
  /** 坐在地上的孩子 */
  const kid = (x, y, now, k = 0.56, f = 1, o = {}) => person('child', x, y, { k, face: f, sit: 1, seat: 11, legs: 'cross', breath: br(now, x), ...o });
  /** 往西看：河在中间，对岸是青的 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#9fae8e', '#7f9a66'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ((q * 61 + now * 5) % 1300), 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  /** 会幕外面的院子；人由调用的画 */
  const court = (v, now, kind = 'day', o = {}) => H.court(v, now, { kind, open: 1, lit: 0.45, fire: 10, chair: false, sun: [70, 34, 16], ...o });
  /** 云柱：从天上下来，停在门的上方；a 降下来多少 */
  const pillar = (x, now, a) => { if (a < 0.02) return; const y1 = lerp(-190, 92, a); glow(x, y1 - 90, 170, 0.5 * a, '255,244,214'); for (const [c, dx, s] of [['#d5cfc6', 7, 1], ['#f5efe2', -4, 0.86]]) for (let n = 0; n < 20; n++) { const y = y1 - n * 17, r = (25 + RN[n + 9] * 11 + (n === 0 ? -6 : 0)) * s; oval(x + dx + Math.sin(now * 0.5 + n * 1.3) * 5 + (RN[n + 60] - 0.5) * 15, y, r * 1.15, r * 0.82, c); } };
  /** 书卷摊开：两根轴，中间一行行短横（不是字）。(x, y) 底边正中，w 宽；done 写了几成 */
  const scroll = (x, y, w, done = 1, k = 1) => put(x, y, k, () => { poly([[-w / 2, -3], [w / 2, -3], [w / 2 - 6, -22], [-w / 2 + 6, -22]], '#efe0b8'); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) if ((r * 7 + n) / 28 < done) { const a = -w / 2 + 9 + n * ((w - 18) / 7) + r * 0.6; limb([[a, -18.5 + r * 4.4], [a + (w - 18) / 7 - 3.4 - RN[n + r * 7] * 2, -18.5 + r * 4.4]], '#6b4a34', 1.1); } for (const f of [-1, 1]) { limb([[f * (w / 2 - 5), -25], [f * (w / 2 + 1), 1]], '#8a5a34', 5); limb([[f * (w / 2 - 5), -22], [f * w / 2, -2]], '#e2cd9c', 6.4); } });
  /** 卷好的书卷，中间一道绳子；rot 0 横着 */
  const roll = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-21, 0], [21, 0]], '#8a5a34', 3.4); box(-16, -5.4, 32, 10.8, '#efe0b8', 4); box(-16, 1.4, 32, 4, '#d3bf90', 2); box(-2.4, -6, 5, 12, '#a8322c', 1); }, rot);
  /** 帐篷里的背景 */
  const room = (v, now, lamp = 1, day = 0) => { wash(day ? ['#6b4a42', '#8a6250', '#a87c5c'] : ['#1f1a30', '#352638', '#4a3238']); lens(v, 0.9, () => { for (let n = -10; n < 18; n++) limb([[200 + n * 30, -260], [200 + n * 96, 232]], day ? 'rgba(255,226,180,.1)' : 'rgba(220,190,150,.07)', 3); }); lens(v, 1, () => { for (const x of [-40, 380]) limb([[x, 240], [x, -300]], '#6b4530', 6); box(-1600, 226, 3600, 900, day ? '#7a5344' : '#4a323a'); if (day) poly([[330, 226], [430, 226], [360, 420], [120, 420]], 'rgba(255,232,186,.2)'); glow(270, 200, 200, 0.55 * lamp); poly([[70, 262], [100, 238], [310, 238], [340, 262]], '#7a2f3a'); limb([[78, 258], [332, 258]], '#d9a04a', 1.8); }); };
  /** 坐着写字的摩西，右边一张矮桌 */
  const writer = (now, done, on = 1) => { const u = ov(now * 0.35); person('mosesold', 164, 252, { face: 1, sit: 1, seat: 12, legs: 'cross', lean: 0.24, nod: 0.3, breath: br(now), h2: [30, -34], h1: [38 + u * 5, -36 + Math.sin(now * 7) * 0.8] }); box(188, 226, 82, 5, '#8a5a3a', 2); for (const x of [194, 258]) box(x, 231, 5, 21, '#6d4530', 1); scroll(226, 228, 62, done); const hx = 202 + u * 5; limb([[hx, 215], [hx + 6, 201]], '#d9c08a', 1.8); limb([[hx - 1, 217], [hx, 214]], '#2a1c1a', 1.6); S.oil(286, 252, 1.3, now, on); };

  const CROWD = [['elder', 4, -2], ['woman2', 34, 4], ['brother', 62, -4], ['mum', 92, 3], ['man2', 122, -3], ['dad', 150, 4]];
  const gather = (kind) => ({ s, now, p, B }) => {
    const v = cam(p, now), late = kind === 'dusk'; west(v, now, kind, late ? '#a5735a' : '#cda772');
    lens(v, 1, () => {
      Z.camp(now, { x0: -1000, x1: 130, y: 232, rows: 2, k: 0.7, people: 0.2, lit: late ? 0.6 : 0 }); Z.crowd(now, { x0: -900, x1: 190, y: 240, rows: 4, n: 54, k: 1.25 }); if (p.light) above(262, 240, p.light, now);
            const aside = B.set.startsWith('call'); for (const [w, x, y] of CROWD) if (!aside || x < 90) man(late && w === 'dad' ? 'eleazar' : late && w === 'mum' ? 'officer' : w, aside ? x * 1.1 - 6 : x, 246 + y, now, { face: 1, nod: -0.05 });
      poly([[230, 254], [238, 240], [330, 240], [342, 254]], late ? '#8a6052' : '#b0906a'); poly([[238, 240], [330, 240], [324, 236], [246, 236]], late ? '#a87860' : '#cbaa80');
      const act = B.set, J0 = act.startsWith('call'), end = act.startsWith('last'), fwd = p.step * 16;
      if (J0 || end) { const mv = Math.abs(B.p.jx - p.jx) > 0.8; const y = end ? 242 : 256; man('joshua', p.jx, y, now, { k: 1.04, face: end ? -1 : 1, step: mv ? now * 5.4 : null, nod: J0 ? -0.05 : 0 }); }
      moses(270 - fwd, 240, now, { say: p.say, open: p.open, nod: p.nod - 0.12 * p.up, step: p.step > 0.03 && p.step < 0.95 ? now * 4 : null });
      if (!J0) for (const [x, y, k] of [[178, 264, 0.56], [202, 268, 0.6], [152, 270, 0.52], [222, 264, 0.5]]) kid(x, y, now, k, 1, { nod: -0.2 });
    });
  };
  const inside = ({ now, p }) => { const v = cam(p, now); H.inside(v, now, { night: 0.5, lamp: 0.9, veil: 0.14, shine: 0.2 + 0.3 * p.light, table: false }); lens(v, 1, () => { above(140, 250, p.light, now); man('joshua', 104, 250, now, { k: 1.04, face: 1, nod: p.jn }); rod(173, 256); man('mosesold', 156, 254, now, { face: 1, nod: p.mn, h1: [17, -54] }); }); };
  const door = ({ s, now, p, B }) => { const v = cam(p, now), out = B.set === 'out'; court(v, now, out ? 'dusk' : 'day', { lit: 0.7 }); lens(v, 1, () => {
    pillar(250, now, p.cloud); if (out) { rod(251, 252); man('mosesold', 268, 250, now, { face: -1, h1: [17, -54], nod: 0.14 }); man('joshua', 212, 252, now, { k: 1.04, face: 1, nod: 0.2 }); return; }
    if (B.set === 'enterB') { for (const [x, o] of [[104, 0], [390, 2], [430, 3]]) man(o ? (o > 2 ? 'woman2' : 'man2') : 'elder', x, 252, now, { face: x < 250 ? 1 : -1, nod: -0.25 }); Z.crowd(now, { x0: -600, x1: 90, y: 246, rows: 2, n: 36, k: 1.2 }); return; }
    const x = lerp(96, 232, p.in), mv = p.in < 0.97; Z.crowd(now, { x0: -600, x1: 20, y: 244, rows: 2, n: 30, k: 1.2 }); man('joshua', x - 26, 246, now, { k: 1.04, face: 1, step: mv ? now * 4.6 : null }); rod(x + 27, 256); man('mosesold', x + 8, 254, now, { face: 1, step: mv ? now * 4.6 + 1 : null, h1: [19, -56] }); }); };
  /** 把书卷递出去；out 0 在摩西手里 1 在接的人手里 */
  const give = (who) => ({ now, p }) => { const v = cam(p, now); court(v, now, 'day', { fire: 6 }); lens(v, 1, () => {
    const pr = who === 'priest'; if (pr) { J.arkTeam(420, 246, now, { go: 0, face: -1, cover: 1, shine: 0 }); man('elder', 120, 248, now, { face: 1 }); man('eastman2', 88, 252, now, { face: 1 }); man('officer', 54, 248, now, { face: 1 }); } else { ['elder', 'reader', 'woman2', 'brother'].forEach((w, n) => man(w, 92 - n * 32, 250 + (n % 2) * 4, now, { face: 1, nod: p.out > 0.5 || p.low ? 0.4 : 0.1 })); man('levite2', 294, 250, now, { face: -1 }); }
    const o = p.out, a = pr ? 'eleazar' : 'levite1'; man('mosesold', 184, 254, now, { face: 1, h1: [lerp(28, 21, o), lerp(-60, -46, o)], h2: [lerp(24, 16, o), lerp(-56, -43, o)] }); man(a, 252, 252, now, { face: -1, h1: [lerp(26, 17, o), -60], h2: [lerp(22, 13, o), -56], nod: 0.16 }); roll(lerp(216, 236, o), lerp(193, 192, o), 0.95, -0.12); }); };
  const booth = ({ s, now, p, B }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 122, 20], hills: ['#7f6a80', '#5f6450'] }); lens(v, 1, () => { flat(222, '#a87c58');
    for (const [x, k] of [[-210, 1.1], [-90, 0.95], [40, 1], [372, 1], [500, 1.1], [620, 1]]) put(x, 232, k, () => { glow(0, -30, 60, 0.4); for (const u of [-36, 36]) limb([[u, 0], [u, -66]], '#7a5236', 4.4); box(-34, -62, 68, 62, 'rgba(60,34,40,.42)'); for (let n = 0; n < 13; n++) { const u = -46 + n * 7.6; limb([[u, -64], [u + (n % 2 ? 11 : -9), -76 - RN[n + 7] * 9]], n % 2 ? '#5f8a4c' : '#7ba155', 5); } limb([[-44, -66], [44, -66]], '#4f7340', 7); for (const u of [-24, 8, 26]) oval(u, -56, 3.4, 4.4, '#c9543f'); });
    Z.crowd(now, { x0: -500, x1: 220, y: 248, rows: 3, n: 40, k: 1.3 }); poly([[232, 256], [240, 230], [322, 230], [330, 256]], '#8a5f45'); box(238, 226, 86, 6, '#b08058', 2); person('reader', 286, 227, { face: -1, breath: br(now), nod: 0.22, h1: [25, -58], h2: [21, -55] }); scroll(260, 175, 36, 1, 0.9);
    for (const [w, x, y] of [['woman', 82, 4], ['elder', 184, 0]]) man(w, x, 258 + y, now, { face: 1, nod: -0.08 });
    // 父亲肩上的孩子
    const x = 130, y = 262; oval(x, y + 2, 18, 3.4, 'rgba(50,30,34,.2)'); person('child', x - 7, y - 78, { k: 0.62, face: 1, sit: 1, seat: 30, nod: -0.06, breath: br(now), h1: [20, -46] }); person('dad', x, y, { face: 1, breath: br(now), h1: [13, -62], h2: [9, -60] }); limb([[x + 1, y - 84], [x + 11, y - 76], [x + 11, y - 60]], '#a87048', 5); limb([[x + 11, y - 60], [x + 15, y - 59]], '#8f5c3c', 4); }); };
  const hear = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [70, 34, 15], hills: ['#b5a08c', '#a58d78'] }); lens(v, 1, () => { flat(222, '#cda772'); Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 3, k: 0.9, people: 0.6, smoke: 0.7 }); tent(360, 246, 1.1, 0); above(130, 250, p.light, now); moses(130, 256, now, { face: 1, nod: -0.14 * p.light }); S.well(268, 256, 0.95); man('woman2', 304, 254, now, { face: -1, lean: 0.2 + 0.05 * Math.sin(now * 2), h1: [28, -46], h2: [24, -40] }); jar(236, 260, 0.6); const u = ov(now * 0.09); person('child', lerp(420, 344, u), 268, { k: 0.55, face: -1, step: now * 9, lean: 0.14, h1: [15, -50] }); }); };
  const teach = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 126, 20], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { flat(220, '#8f5f52'); Z.camp(now, { x0: -900, x1: 1300, y: 236, rows: 3, k: 0.85, lit: 0.8, people: 0.2, c: '#5a4454', d: '#433244' }); Z.crowd(now, { x0: -620, x1: 40, y: 246, rows: 3, n: 34, k: 1.3 }); const q = Math.sin(now * 2.1);
    for (const [w, x, y] of [['elder', 14, 0], ['mum', 46, 4], ['dad', 78, -2], ['woman2', 108, 3]]) man(w, x, 252 + y, now, { face: 1, lean: 0.05 * q, nod: -0.06 }); blaze(196, 260, 26, 26, now); for (const u of [-1, 1]) limb([[196 - u * 16, 262], [196 + u * 14, 257]], '#5a3a2c', 5);
    man('joshua', 324, 252, now, { k: 1.04, face: -1 }); moses(268, 254, now, { open: 0.6 + 0.3 * q });
    [[128, 266, 0.58], [154, 270, 0.62], [102, 272, 0.54], [174, 264, 0.5]].forEach(([x, y, k], n) => person('child', x, y, { k, face: 1, sit: 0, lean: 0.09 * Math.sin(now * 2.1 + n * 0.3), nod: -0.14, h1: [16, -58 - 8 * Math.max(0, q)], h2: [12, -56], breath: br(now, n) })); }); };
  const day = gather('day'), late = gather('dusk'), ga = give('priest'), gl = give('levite');
  return {
    gather: day, gatherB: day, gatherC: day, faces: day, kids: day, call: day, callB: day, callC: day, last: late, lastB: late,
    inside, insideB: inside, insideC: inside, insideD: inside, insideE: inside, enter: door, enterB: door, out: door, give: ga, giveB: gl, giveC: gl, booth, boothB: booth, hear, teach,
    /** 四十年：他走在最前面，孩子跟在后面 */
    road({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [310, 8, 16], hills: ['#c9a27a', '#b88a60'] }); lens(v, 1, () => { flat(216, '#d9b57c'); for (let n = 0; n < 40; n++) { const x = ov((n * 47 - now * 26) / 1880) * 1880 - 740; oval(x, 224 + RN[n] * 100, 26, 2.6, 'rgba(130,84,46,.2)'); if (n % 6 === 0) S.rock(x, 230 + RN[n] * 10, 0.7, '#c49a70', '#a57c56'); } J.folk(-760, 120, 236, 50, now, { k: 1.15, walk: 1, spread: 26 }); person('woman2', 150, 254, { face: 1, step: now * 5 + 2, h1: [15, -56] }); person('child', 182, 258, { k: 0.6, face: 1, step: now * 6 }); person('child', 208, 262, { k: 0.52, face: 1, step: now * 6 + 2 }); person('mosesold', 262, 256, { face: 1, step: now * 5, h1: [20, -60], lean: 0.08 }); rod(282, 258, 104); S.dust(272, now, 0.2); }); },
    /** 河边：看得见对岸 */
    shore({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', flood: 0.5 }); lens(v, 1, () => { above(84, 236, p.light, now); moses(80, 244, now, { face: 1, nod: -0.06 }); }); },
    bank({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 0.6 }); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 9 + r; n++) { const x = 92 - r * 22 - n * (44 + r * 9) + RN[n + r * 9] * 12; tent(x - r * 12, 210 + r * 13, 0.2 + r * 0.09, RN[n + r] > 0.6 ? 0.8 : 0, ['#6a5058', '#8a6a52', '#4f4450'][(n + r) % 3]); } J.folk(-330, 70, 262, 20, now, { k: 0.8, time: 'dawn', spread: 20 }); }); },
    /** 两个王倒下的旗和盾 */
    kings({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 20], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { flat(214, '#9a6a56'); poly([[-1500, 270], [200, 236], [1900, 224], [1900, 238], [230, 268], [-1500, 330]], '#b98468'); for (const [x, y, c, d, r] of [[190, 240, '#7a3f6a', '#5a2c4e', 1.25], [292, 246, '#2f6b6a', '#214d4c', 1.42]]) { put(x, y, 1, () => { limb([[0, 0], [0, -78]], '#8a5a34', 4); poly([[2, -76], [46, -70], [44, -36], [2, -40]], c); limb([[2, -58], [45, -53]], '#e0b060', 3); }, r); oval(x - 26, y + 4, 21, 8, d); oval(x - 27, y + 1.6, 18, 6, '#c98f3f'); oval(x - 27, y + 1.4, 5, 2.2, d); put(x + 12, y + 12, 1.1, () => { poly([[-12, 0], [-13, -11], [-6, -5], [0, -13], [6, -5], [13, -11], [12, 0]], '#e9b84c'); limb([[-12, -1], [12, -1]], '#b9812f', 2.4); }, 0.35); } S.dust(250, now, 0.12); Z.crowd(now, { x0: 380, x1: 1200, y: 232, rows: 3, n: 40, k: 0.9 }); }); },
    /** 一家一家分地：约书亚指着，地上拉开绳子 */
    share({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 60, 17], hills: ['#a9b088', '#93a06c'] }); lens(v, 1, () => { S.ridge(204, 20, '#9fae66', 0.012, 2); flat(224, '#b7b06c'); for (const [a, b, c] of [[-500, 60, '#a9ae5e'], [66, 214, '#c3b46a'], [220, 380, '#9fae66'], [386, 900, '#c9bb74']]) poly([[a, 270], [b, 270], [lerp(b, 200, 0.4), 226], [lerp(a, 200, 0.4), 226]], c); limb([[128, 266], [272, 262], [330, 238]], '#f3ead2', 2); for (const [x, y] of [[128, 266], [272, 262], [330, 238]]) limb([[x, y + 2], [x, y - 16]], '#7a5236', 3.4); man('joshua', 168, 254, now, { k: 1.04, face: 1, h1: [33, -74 + Math.sin(now * 1.6) * 2] }); man('dad', 246, 252, now, { face: -1 }); man('mum', 278, 250, now, { face: -1 }); person('child', 304, 256, { k: 0.58, face: -1, breath: br(now) }); Z.crowd(now, { x0: 360, x1: 900, y: 240, rows: 2, n: 24, k: 1.2 }); }); },
    /** 四十年前去探路：城墙很高 */
    spy({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 20, 15], hills: ['#a9b088', '#93a06c'] }); lens(v, 0.7, () => { S.ridge(204, 14, '#9fae66', 0.014, 1); J.town(290, 200, 1.05, { now }); }); lens(v, 1, () => { flat(226, '#a9a860'); S.bush(236, 250, 1.6, '#5f7a48'); S.bush(280, 254, 1.3, '#6f8a5a'); person('spy1', 100, 254, { face: 1, sit: 0.5, seat: 24, lean: 0.2, breath: br(now, 2), h1: [24, -40] }); person('joshua', 160, 256, { k: 1.04, face: 1, lean: 0.12, breath: br(now), h1: [23, -98], h2: [18, -44] }); S.bush(60, 256, 1.2, '#5f7a48'); }); },
    law({ now, p }) { const v = cam(p, now); room(v, now, 0.2, 1); lens(v, 1, () => writer(now, 0.55, 0)); },
    pen({ s, now, p }) { const v = cam(p, now); room(v, now, 1, 0); lens(v, 1, () => writer(now, cl(0.2 + s * 0.09))); },
    /** 转过去拜别的木头柱子 */
    gods({ s, now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#5a3048', '#47263e'] }); lens(v, 1, () => { flat(216, '#6a4048'); poly([[150, 260], [220, 214], [300, 198], [430, 204], [560, 260]], '#7d4c4c'); S.tree(384, 208, 1.35, '#3f5a48', '#324a3e'); for (const [x, y, k] of [[278, 206, 0.9], [308, 202, 1.1], [340, 204, 0.85]]) put(x, y, k, () => { box(-7, -46, 14, 46, '#b08a5a', 2); poly([[-9, -46], [0, -58], [9, -46]], '#c9a26a'); limb([[-7, -32], [7, -32]], '#8a3a34', 4); limb([[-7, -14], [7, -14]], '#8a3a34', 4); }); blaze(326, 222, 18, 22, now); const d = s * 5; Z.crowd(now, { x0: -120 + d, x1: 250 + d, y: 244, rows: 3, n: 26, k: 1.35, bow: 0.4 }); put(-20, 238, 0.62, () => H.tabernacle(0, 0, 1, { now, open: 0.1, lit: 0.1, night: 1 })); }); },
    /** 夜里，山坡上一个人跪着，营地在下面 */
    plead({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [310, 20, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.8, () => { flat(206, '#2b2d56'); Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 4, k: 0.62, lit: 0.9, people: 0, c: '#3f3a58', d: '#2f2b48' }); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 266], [40, 254], [150, 240], [270, 240], [330, 262], [1900, 330], [1900, 900]], '#23244a'); limb([[128, 242], [66, 249]], '#8a5a34', 3); glow(200, 180, 90, 0.35, '200,215,255'); person('mosesold', 190, 244, { face: 1, sit: 0.76, seat: 18, lean: 0.1, nod: -0.24, breath: br(now), h1: [31, -70 + Math.sin(now) * 1.4], h2: [27, -66] }); }); },
    /** 云合上，太阳不见了；底下的城 */
    hide({ now, p, B }) { const v = cam(p, now), a = p.shut; sky('storm', v, now, { sun: null, hills: ['#39404e', '#2d3340'] }); lens(v, 0.4, () => { glow(230, 56, 190, 0.75 * (1 - a), '255,226,160'); oval(230, 56, 22, 22, '#ffeebd'); Z.cloudBank(lerp(-60, 170, a), 56, 330, 96, now, 1, '#565c6c', '#3a3f50'); Z.cloudBank(lerp(520, 300, a), 60, 330, 96, now + 5, 1, '#5f6576', '#3f4456'); }); lens(v, 1, () => { flat(220, '#4a4650'); S.house(20, 240, 1.2, 0, '#7f756e', '#665d5c'); S.house(336, 238, 1.3, 0, '#7f756e', '#665d5c'); S.house(430, 236, 1, 0, '#746b68', '#5d5556'); for (const [x, y, r] of [[262, 250, 0.3], [286, 254, -0.2], [60, 256, 0.2]]) put(x, y, 0.7, () => { box(-14, -8, 28, 8, '#665d5c', 2); }, r); man('dad', 150, 254, now, { face: 1, nod: -0.26, h1: [22, -52], h2: [18, -48] }); person('mum', 194, 256, { face: -1, sit: 0.76, seat: 18, lean: 0.3, nod: 0.4, breath: br(now), h1: [22, -40] }); person('child', 226, 258, { k: 0.56, face: -1, breath: br(now) }); man('elder', 104, 252, now, { face: 1, nod: 0.4 }); }); },
    laugh({ s, now, p }) { const v = cam(p, now); court(v, now, 'day', { open: 0.35, fire: 6 }); lens(v, 1, () => { [[0, 0.62], [40, 0.55], [84, 0.6]].forEach(([o, k], n) => { const x = 110 + s * 9 + o; person('child', x, 258 + (n % 2) * 5 - Math.abs(Math.sin(now * 6 + n)) * 4, { k, face: n === 2 ? -1 : 1, step: n === 2 ? null : now * 9 + n, lean: n === 2 ? 0 : 0.16, h1: n === 2 ? [20, -80 + Math.sin(now * 7) * 6] : [22, -62], h2: n === 2 ? [12, -84] : [10, -52] }); }); man('woman2', 50, 252, now, { face: 1, h1: [15, -52] }); }); },
    /** 吃饱了：满桌的饼、蜜、葡萄；有一个人转过身，对着架子上的小木柱 */
    feast({ now, p }) { const v = cam(p, now); wash(['#5a3a3a', '#8a5a48', '#b07c58']); lens(v, 0.9, () => { box(-1600, -300, 3600, 540, '#b98a64'); for (let n = -20; n < 26; n++) box(n * 70, -20 + (n % 3) * 60, 34, 4, 'rgba(90,54,40,.18)', 2); for (const x of [-120, 120]) { box(x, 60, 46, 54, '#8fc0d4', 2); box(x - 4, 56, 54, 6, '#7a5236'); } }); lens(v, 1, () => { box(-1600, 230, 3600, 900, '#7a4f40'); box(318, 150, 62, 6, '#7a5236', 2); put(348, 150, 0.7, () => { box(-7, -36, 14, 36, '#c9a26a', 2); poly([[-9, -36], [0, -48], [9, -36]], '#e0bc80'); limb([[-7, -20], [7, -20]], '#8a3a34', 4); }); S.oil(330, 150, 0.7, now);
      man('brother2', 292, 252, now, { face: 1, nod: -0.12, h1: [28, -74], h2: [24, -70] }); person('dad', 84, 252, { face: 1, sit: 1, seat: 20, breath: br(now), lean: -0.12, h1: [28, -38] }); person('mum', 238, 252, { face: -1, sit: 1, seat: 20, breath: br(now, 2), h1: [27, -44 + Math.sin(now * 1.5) * 3] }); box(104, 224, 112, 6, '#8a5a3a', 2); for (const x of [112, 204]) box(x, 230, 6, 24, '#6d4530'); for (const [x, y] of [[124, 221], [134, 216], [144, 221]]) oval(x, y, 11, 4.6, x === 134 ? '#e0b070' : '#d19a58'); jar(166, 226, 0.62, '#d08a3c'); oval(166, 207, 6, 2.2, '#f4c04a'); for (let n = 0; n < 9; n++) oval(188 + (n % 3) * 6 + (Math.floor(n / 3) % 2) * 3, 212 + Math.floor(n / 3) * 5, 3.8, 3.8, '#7a3f7a'); jar(60, 256, 0.8); jar(30, 258, 1); }); },
    /** 遭了难的一家人在路上，孩子嘴里还唱着 */
    exile({ s, now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4a4654', '#3a3744'] }); lens(v, 0.7, () => { J.town(60, 206, 0.8, { time: 'dusk', fall: 0.5, smoke: 0.9, now }); }); lens(v, 1, () => { flat(222, '#5a4f52'); poly([[-1500, 280], [200, 244], [1900, 236], [1900, 254], [240, 278], [-1500, 330]], '#6f6260'); const x = 180 + s * 4; for (const [w, o, k, f] of [['elder', -54, 1, 0], ['mum', -16, 1, 1], ['child', 14, 0.6, 2], ['dad', 52, 1, 3]]) { person(w, x + o, 260, { k, face: 1, step: now * 3.6 + f, lean: w === 'child' ? 0 : 0.14, nod: w === 'child' ? -0.2 : 0.14, h1: w === 'child' ? [18, -58] : [14, -56] }); } put(x + 40, 196, 1, () => { oval(0, 0, 14, 16, '#8a6a4a'); limb([[-7, -12], [8, -13]], '#d9b060', 2.4); }); glow(x + 16, 206, 46, 0.5 + 0.12 * Math.sin(now * 2), '255,214,140'); }); },
    /** 推磨的人；右边亮着的，是他小时候 */
    mill({ now, p }) { const v = cam(p, now); wash(['#0f1230', '#1c1f45', '#2b2a50']); lens(v, 1, () => { box(-1600, 232, 3600, 900, '#26233f'); glow(302, 190, 170, 0.75, '255,196,120'); oval(302, 262, 92, 10, 'rgba(255,206,140,.3)');
      person('mum', 322, 256, { face: -1, sit: 1, seat: 16, breath: br(now), lean: 0.08 + 0.05 * Math.sin(now * 1.6), nod: 0.16, h1: [24, -42], h2: [20, -38] }); person('child', 276, 258, { k: 0.6, face: 1, sit: 1, seat: 11, legs: 'cross', nod: -0.24, breath: br(now, 1) }); blaze(366, 256, 16, 18, now);
      const t = now * 1.5; S.oil(66, 256, 1.1, now); put(136, 256, 1, () => { box(-30, -14, 60, 14, '#5f5c72', 4); oval(0, -14, 30, 8, '#77748a'); box(-24, -25, 48, 11, '#8a879c', 3); oval(0, -25, 24, 6.4, '#9c99ae'); oval(0, -25, 5, 1.8, '#2b2a40'); limb([[Math.cos(t) * 15, -25 + Math.sin(t) * 4], [Math.cos(t) * 15, -38 + Math.sin(t) * 4]], '#8a5a34', 4); }); person('brother2', 100, 258, { face: 1, sit: 0.72, seat: 18, lean: 0.26, nod: 0.24, breath: br(now), h1: [36 + Math.cos(t) * 9, -40 + Math.sin(t) * 3], h2: [28, -30] }); }); },
    /** 近看：卷起来，扎好 */
    tie({ now, p }) { const v = cam(p, now), r = p.roll; room(v, now, 1, 0); lens(v, 1, () => { box(90, 214, 220, 8, '#8a5a3a', 3); for (const x of [104, 288]) box(x, 222, 8, 50, '#6d4530', 1); const w = lerp(120, 30, cl(r * 1.25)); if (r < 0.8) scroll(200, 214, w, 1, 1.1); else roll(200, 206, 1.35); S.oil(276, 214, 1.1, now); const e = r < 0.8 ? w * 0.55 : 22; for (const f of [-1, 1]) { limb([[200 + f * (e + 60), 300], [200 + f * (e + 12), 216]], '#a8543a', 17); limb([[200 + f * (e + 60), 306], [200 + f * (e + 18), 232]], '#823d2a', 5); limb([[200 + f * (e + 14), 219], [200 + f * (e + 10), 212]], '#e8cf9a', 13); oval(200 + f * (e + 3), 203, 7.4, 6, '#a26a44'); for (let n = 0; n < 3; n++) limb([[200 + f * (e + 1), 200 + n * 3], [200 + f * (e - 6), 201 + n * 3.4]], '#94603d', 2.8); } }); },
    /** 从前：山下的金牛犊 */
    calf({ now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: null, hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 70, y: 220, k: 0.9, tone: 'night', cloud: 0.8, light: 0.4 })); lens(v, 1, () => { flat(222, '#5a3440'); glow(262, 176, 130, 0.6, '255,206,120'); box(222, 214, 84, 26, '#8c6a5a', 3); box(216, 210, 96, 7, '#a88270', 2); put(262, 211, 1.15, () => { const c = '#eab63e', d = '#bd8726'; for (const u of [-18, 14]) limb([[u, -22], [u, -2]], d, 6); for (const u of [-13, 19]) limb([[u, -22], [u, -2]], c, 6); oval(0, -29, 25, 12, c); oval(-4, -25, 20, 7, d); poly([[12, -38], [26, -52], [34, -46], [24, -24]], c); oval(32, -50, 9, 7, c, 0.4); oval(39, -46, 5, 4, d, 0.4); limb([[27, -55], [25, -63]], '#fff0b8', 2.6); limb([[33, -56], [35, -64]], '#fff0b8', 2.6); limb([[-24, -32], [-31, -16]], d, 3); }); for (const x of [196, 330]) blaze(x, 246, 20, 28, now + x); Z.crowd(now, { x0: -420, x1: 200, y: 254, rows: 3, n: 34, k: 1.4, arms: 1 }); Z.crowd(now, { x0: 340, x1: 940, y: 254, rows: 3, n: 34, k: 1.4, arms: 1 }); }); },
    /** 里面那一间：书卷放在约柜旁边 */
    ark({ s, now, p }) { const v = cam(p, now); wash(['#2a1c2e', '#4a3038', '#6b4636']); lens(v, 0.8, () => { box(-1500, -200, 3400, 426, '#5d3f3a'); for (let x = -1480; x < 1900; x += 34) limb([[x, 14], [x, 224]], '#4b3232', 2); box(-1500, -300, 3400, 316, '#2f2440'); for (let i = 0; i < 40; i++) { const x = -1360 + i * 80; poly([[x, 6], [x + 80, 6], [x + 74, 26], [x + 40, 40], [x + 6, 26]], ['#3f6aa8', '#7a4a8c', '#b8433a'][i % 3]); } }); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#4a3034'); glow(230, 190, 170, 0.6, '255,220,150'); H.ark(236, 242, 1.1, { shine: 0.5, pole: 80 }); const u = ramp(s, 0.6, 2.6); man('levite2', 72, 252, now, { face: 1, nod: 0.3 }); person('levite1', 112, 256, { face: 1, sit: 0.6 * u, seat: 22, lean: 0.5 * u, nod: 0.2, breath: br(now), h1: [lerp(22, 48, u), lerp(-56, -26, u)], h2: [lerp(18, 42, u), lerp(-52, -24, u)] }); roll(lerp(136, 164, u), lerp(202, 246, u), 1.05, lerp(-0.2, 0, u)); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
