// 《出埃及记》第 32 章，「讲成故事」的写法：山下等不及了，金耳环变成牛犊；摩西在山上替他们求情，下山看见了，摔碎石版，又两手空空地回去。
// 山在左边，营地在右边：上山往左，下山往右。演员与布景在 bible-stage.js、sinai-stage.js；p 里的 cx、cy、z 是镜头。上帝不画，只有光和云；营地口那件事只画暗下去的灯。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SINAI, sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const MOB = { cx: 200, cy: 150, z: 1, close: 0, arms: 0, ask: 0 };
const FEAST = { cx: 220, cy: 150, z: 1, eve: 0, altar: 0, arms: 0, dance: 0, eat: 0, bow: 0, speak: 0 };
const EVE = { ...FEAST, eve: 1, altar: 1, dance: 1, see: 1, lift: 0, brk: 0, still: 0 };
const PEAK = { cx: 200, cy: 140, z: 1, red: 0, lit: 0.8, hold: 1, kneel: 0, down: 0, open: 0 };
const FORGE = { cx: 200, cy: 160, z: 1.1, cool: 0, tool: 0 };
const TALK = { cx: 200, cy: 160, z: 1.1, shy: 0, toss: 0 };
const NIGHT = { cx: 200, cy: 150, z: 1, lit: 1 };
const START = {
  watch: { cx: 200, cy: 120, z: 0.85, back: 0 }, mob: MOB, sea: { cx: 200, cy: 150, z: 0.9, mo: 1 }, seaNear: { cx: 200, cy: 170, z: 1.3 },
  gold: { cx: 200, cy: 170, z: 1.3, heap: 0 }, forge: FORGE, tool: { ...FORGE, cool: 1, tool: 1, z: 1.6 },
  feast: FEAST, idol: { ...FEAST, altar: 1, bow: 1, z: 1.3 }, eve: { ...EVE, cx: 90, z: 1.3 }, eveBroke: { ...EVE, brk: 1, dance: 0, still: 1, z: 1.3, cx: 90 },
  peak: PEAK, peakRed: { ...PEAK, red: 1 }, peakKneel: { ...PEAK, red: 1, kneel: 1, z: 1.4 }, plea: { ...PEAK, hold: 0, kneel: 1, lit: 0.7, open: 0.4 },
  ox: { cx: 200, cy: 160, z: 1.1 }, alone: { cx: 200, cy: 150, z: 0.85, gone: 0 },
  egypt: { cx: 200, cy: 150, z: 1 }, oath: { cx: 200, cy: 160, z: 1.2 },
  trail: { cx: 220, cy: 110, z: 1.6, u: 0.9, up: 0 }, trailUp: { cx: 200, cy: 180, z: 1.2, u: 0.06, up: 1 },
  path: { cx: 200, cy: 160, z: 1.2 }, half: { cx: 200, cy: 160, z: 1, meet: 0, hear: 0, ease: 0 }, halfHear: { cx: 200, cy: 160, z: 1.2, meet: 1, hear: 0, ease: 0 },
  burn: { cx: 200, cy: 150, z: 1 }, water: { cx: 200, cy: 160, z: 1, pour: 0, sip: 0 },
  talk: TALK, talkLate: { ...TALK, shy: 1, z: 1.4 },
  gate: { cx: 200, cy: 150, z: 1, come: 0 }, night: NIGHT, nightLow: { ...NIGHT, lit: 0.4 }, nightOut: { ...NIGHT, lit: 0.1, z: 1.2 },
  dawn: { cx: 200, cy: 150, z: 1 }, book: { cx: 200, cy: 150, z: 1, mine: 0 }, road: { cx: 200, cy: 150, z: 1, go: 0 }, roadEnd: { cx: 200, cy: 150, z: 1.1, go: 0.5 },
};
export const BEATS = chain(START, [
  ['一个多月了', 'watch', 7, { cy: 128, z: 1 }],
  ['人们每天早上出来看山', 'watch', 7, { back: 1, cx: 160, cy: 176, z: 1.55 }],
  ['有一天，他们不看山了', 'mob', 7, { close: 1, cx: 200, cy: 152, z: 1.1 }],
  ['「起来，给我们造神', 'mob', 6, { arms: 1, cx: 262, cy: 170, z: 1.9 }],
  ['带他们走过大海的人', 'sea', 7, { mo: 1, cx: 200, cy: 140, z: 1.05 }],
  ['亚伦没有说不', 'mob', 7, { close: 1, arms: 0, ask: 1, cx: 196, cy: 174, z: 2.2 }],
  ['女人摘下耳环', 'gold', 8, { heap: 1, cx: 200, cy: 196, z: 1.75 }],
  ['背上有鞭痕的那个父亲等到最后', 'gold', 8, { heap: 1, cx: 424, cy: 212, z: 2.2 }],
  ['火生起来，金子化成了水', 'forge', 7, { cx: 196, cy: 180, z: 1.7 }],
  ['等它凉下来', 'forge', 7, { cool: 1, cx: 214, cy: 184, z: 2.1 }],
  ['有人喊了起来', 'feast', 6, { arms: 1, cx: 214, cy: 150, z: 1.15 }],
  ['亚伦在牛犊前面筑了一座坛', 'feast', 7, { arms: 0, altar: 1, speak: 1, cx: 168, cy: 172, z: 1.7 }],
  ['名字还是那个名字', 'feast', 5, { speak: 0, cx: 240, cy: 158, z: 2.2 }],
  ['十二根石柱还立着', 'feast', 8, { cx: -90, cy: 160, z: 1.25 }],
  ['第二天清早', 'feast', 6, { eat: 1, cx: 220, cy: 166, z: 1.25 }],
  ['鼓敲起来', 'feast', 7, { eat: 0, dance: 1, cx: 190, cy: 134, z: 0.82 }],
  ['山上很静', 'peak', 7, { cx: 190, cy: 160, z: 1.5 }],
  ['然后他听见上帝说', 'peak', 7, { lit: 1, red: 0.25, cx: 214, cy: 130, z: 1 }],
  ['他们这么快就偏离了', 'idol', 7, { cx: 232, cy: 176, z: 1.6 }],
  ['这么快。摩西怀里', 'peak', 6, { lit: 0.8, red: 0.3, cx: 192, cy: 192, z: 2.8 }],
  ['像一头牛硬着脖子', 'ox', 7, { cx: 206, cy: 176, z: 1.5 }],
  ['云里的光红得像炉火', 'peakRed', 7, { cx: 200, cy: 146, z: 1.25 }],
  ['我要使你成为大国', 'alone', 8, { gone: 1, cx: 200, cy: 168, z: 1.25 }],
  ['他只要站着，不出声', 'peakRed', 5, { cx: 186, cy: 172, z: 2.2 }],
  ['摩西跪了下来', 'peakRed', 7, { kneel: 1, cx: 190, cy: 176, z: 1.7 }],
  ['他记得那一夜', 'seaNear', 7, { cx: 200, cy: 152, z: 1 }],
  ['埃及人会怎么讲', 'egypt', 7, { cx: 204, cy: 164, z: 1.4 }],
  ['求你收起你的烈怒', 'peakKneel', 7, { open: 1, cx: 196, cy: 186, z: 2.1 }],
  ['最后，他说出三个名字', 'oath', 7, { cx: 206, cy: 168, z: 1.45 }],
  ['很久以前，上帝对他们起过誓', 'oath', 7, { cx: 200, cy: 96, z: 0.9 }],
  ['摩西说完了，伏在地上', 'peakKneel', 9, { open: 0, down: 1, red: 0, cx: 206, cy: 160, z: 1.15 }],
  ['摩西转身下山', 'trail', 8, { u: 0.5, cx: 214, cy: 146, z: 1.35 }],
  ['石头很沉', 'path', 6, { cx: 204, cy: 184, z: 2.2 }],
  ['约书亚还在半山上', 'half', 7, { meet: 1, cx: 196, cy: 164, z: 1.35 }],
  ['约书亚停住了', 'halfHear', 6, { hear: 1, cx: 236, cy: 172, z: 1.9 }],
  ['摩西听了一会儿', 'halfHear', 7, { cx: 186, cy: 164, z: 2.3 }],
  ['约书亚的手松开了', 'halfHear', 5, { ease: 1, cx: 212, cy: 184, z: 1.6 }],
  ['转过最后一块大石头', 'eve', 8, { cx: 150, cy: 142, z: 0.86 }],
  ['刚才在山上，他只是听说', 'eve', 5, { cx: 6, cy: 158, z: 2.2 }],
  ['他举起两块石版', 'eve', 6, { lift: 1, cx: 40, cy: 158, z: 1.4 }],
  ['在山脚下碎了一地', 'eveBroke', 6, { cx: 62, cy: 220, z: 2.5 }],
  ['鼓停了', 'eveBroke', 6, { cx: 200, cy: 150, z: 1.02 }],
  ['摩西从他们中间走过去', 'burn', 8, { cx: 208, cy: 158, z: 1.35 }],
  ['金粉撒在水面上', 'water', 7, { pour: 1, cx: 190, cy: 170, z: 1.5 }],
  ['昨天，他们还叫它神', 'water', 5, { sip: 1, cx: 290, cy: 190, z: 2.4 }],
  ['那个父亲喝完自己那一碗', 'water', 7, { sip: 1, cx: 282, cy: 212, z: 2.5 }],
  ['找到了他的哥哥', 'talk', 7, { cx: 200, cy: 164, z: 1.55 }],
  ['求我主不要发怒', 'talk', 6, { shy: 1, cx: 248, cy: 170, z: 2.3 }],
  ['他们给了我，我把它扔进火里', 'talk', 7, { toss: 1, cx: 262, cy: 176, z: 1.6 }],
  ['就出来了。那把雕刻的工具', 'tool', 6, { cx: 148, cy: 226, z: 3 }],
  ['摩西看着哥哥', 'talkLate', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['营地里乱成一片', 'gate', 7, { cx: 200, cy: 158, z: 1.3 }],
  ['一群人从帐篷中间走出来', 'gate', 7, { come: 1, cx: 204, cy: 148, z: 1.02 }],
  ['可是这一天还没有完', 'night', 8, { lit: 0.4, cx: 200, cy: 140, z: 0.9 }],
  ['死在他们刀下的', 'nightLow', 6, { lit: 0.25, cx: 160, cy: 214, z: 1.75 }],
  ['营地里没有歌声', 'nightOut', 6, { lit: 0.06, cx: 220, cy: 128, z: 0.82 }],
  ['第二天，摩西对百姓说', 'dawn', 7, { cx: 200, cy: 158, z: 1.3 }],
  ['他又一个人上了山', 'trailUp', 8, { u: 0.8, cx: 206, cy: 142, z: 1.2 }],
  ['唉，这百姓犯了大罪', 'plea', 7, { open: 1, cx: 200, cy: 172, z: 1.7 }],
  ['然后他说', 'book', 8, { cx: 200, cy: 144, z: 1.35 }],
  ['上帝说过，要使他一个人', 'plea', 7, { open: 0, cx: 200, cy: 134, z: 0.95 }],
  ['谁得罪了我', 'book', 6, { mine: 1, cx: 236, cy: 150, z: 2.3 }],
  ['现在你去，把百姓领到', 'road', 7, { go: 0.5, cx: 236, cy: 146, z: 1 }],
  ['可是这件事还没有完', 'nightOut', 6, { lit: 0.2, cx: 160, cy: 170, z: 1.4 }],
  ['摩西走下山去', 'roadEnd', 8, { go: 1, cx: 196, cy: 142, z: 0.95 }],
]);

const F = FOLK, dye = (b, c, d, e, w = {}) => ({ ...b, cloth: c, top: c, shade: d, sash: e, ...w }), MORE = {
  man3: dye(F.brother, '#c98a5a', '#a56c42', '#3f6f8f'), youth: dye(F.servant, '#b7c08a', '#939c68', '#7a5a3a', { gown: 1 }), woman3: dye(F.woman, '#b98a4a', '#957038', '#5a3f2f', { wrap: '#ecd9b0', band: '#957038' }),
  levi1: dye(F.brother, '#7a8f9a', '#5c707a', '#e9dcc0', { beard: '#3a2a22' }), levi2: dye(F.brother2, '#a08a6a', '#7e6b4e', '#3f6f8f'), levi3: dye(F.man, '#8f9f7a', '#707f5c', '#5a3f2f'),
  egypt1: { ...F.pharaoh, wrap: undefined, sash: '#2f8f8a', edge: '#e8cf9a' }, egypt2: { ...F.magician },
};
const GOLD = '#f2b93f', DEEP = '#c98a24', PALE = '#ffe08a';

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, altar, rock, blaze, staff, tent } = S;
  const veil = (c, a) => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const bowing = (who, x, y, b, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 13, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 金的牛犊，头朝右，脚底 (x, y)；shine 有多亮 */
  const calf = (x, y, k, now, face = 1, shine = 1) => { if (shine) glow(x, y - 34 * k, 95 * k, 0.6 * shine, '255,206,96'); put(x, y, k, () => { for (const [u, c] of [[-20, DEEP], [13, DEEP], [-14, GOLD], [20, GOLD]]) { limb([[u, -24], [u, -4]], c, 6.4); limb([[u, -2], [u + 3, -2]], DEEP, 5); } oval(-2, -35, 27, 13, GOLD); oval(0, -29, 22, 6, DEEP); oval(16, -40, 12, 12, GOLD); limb([[16, -42], [29, -56]], GOLD, 13); oval(33, -58, 11, 7.6, GOLD, 0.4); oval(41, -53.6, 5.4, 4.6, DEEP, 0.4); limb([[26, -63], [23, -72], [28, -77]], PALE, 3); limb([[32, -65], [34, -74], [40, -77]], PALE, 3); limb([[24, -60], [16, -58]], DEEP, 4); limb([[-28, -40], [-34, -28], [-33, -16]], DEEP, 2.8); oval(-33, -14, 3, 4, GOLD); limb([[-20, -43], [4, -47]], PALE, 2.6); limb([[30, -62], [36, -59]], PALE, 2); }, 0, face); if (shine) for (let n = 0; n < 4; n++) { const a = Math.max(0, Math.sin(now * 1.7 + n * 1.9)); const X = x + (-18 + n * 17) * k * face, Y = y - (44 + (n % 2) * 14) * k, r = 5 * a * k; glow(X, Y, r * 2.4, 0.8 * a, '255,250,220'); oval(X, Y, r * 0.3, r * 0.3, `rgba(255,252,232,${a})`); } };
  const stand = (x, y, w = 92, h = 26, c = '#a8866a', d = '#83664f') => { box(x - w / 2, y - h, w, h, d, 2); box(x - w / 2 - 6, y - h - 6, w + 12, 9, c, 2); box(x - w / 2 - 6, y - 6, w + 12, 8, c, 2); };
  const pillar = (x, y, k, i, c = '#d3b792', d = '#a88a6c') => { const h = 46 + RN[i + 70] * 12; put(x, y, k, () => { oval(6, 1, 18, 4, 'rgba(60,34,44,.2)'); poly([[-9, 0], [-8, -h + 7], [-3, -h], [5, -h + 2], [9, -h + 10], [10, 0]], c); poly([[2, 0], [3, -h + 5], [5, -h + 2], [9, -h + 10], [10, 0]], d); }); };
  /** 耳环：一个小金圈 */
  const earring = (x, y, r = 3.4) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = DEEP; g.lineWidth = 2.6; g.stroke(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = PALE; g.lineWidth = 1.4; g.stroke(); };
  /** 抱着石版的人（两块石版贴在胸前） */
  const carry = (x, y, { k = 1, face = 1, nod = 0.05, step = null, lean = 0.02, tight = 0, sit = 0 } = {}) => { person('mosesold', x, y, { k, face, nod, step, lean, sit, h1: [15, -56], h2: [22, -50] }); const X = x + face * (15 - tight * 2) * k, Y = y - (43 + tight * 4) * k + (step === null ? 0 : Math.abs(Math.cos(step)) * -1.6 * k); Z.tablets(X, Y, 0.86 * k); oval(X + face * 8 * k, Y - 5 * k, 4.4 * k, 4 * k, '#a26a44'); limb([[X - face * 12 * k, Y - 6 * k], [X + face * 3 * k, Y - 3 * k]], '#a8543a', 8 * k); limb([[X + face * 1 * k, Y - 3.4 * k], [X + face * 3 * k, Y - 3.6 * k]], '#e8cf9a', 7 * k); };
  const drum = (x, y, now) => { box(x - 10, y - 18, 20, 18, '#a8543a', 4); oval(x, y - 18, 10, 3.6, '#ecdcb8'); limb([[x - 9, y - 10], [x + 9, y - 10]], '#f0c46a', 1.6); };
  const sword = (x, y, k, rot) => put(x, y, k, () => { poly([[0, -2.6], [44, -2], [52, 0], [44, 2], [0, 2.6]], '#c9cdd4'); limb([[2, 0], [46, 0]], '#eef0f2', 1); box(-3, -7, 4, 14, '#a87a3c', 1); limb([[-14, 0], [-4, 0]], '#6b4530', 4.4); }, rot);
  const FOLKS = ['man', 'woman', 'man2', 'woman3', 'man3', 'woman2', 'youth', 'elder'];

  /** 石柱、牛犊、坛、百姓。左边山脚（x -40）是摩西站的地方；牛犊在 x 262 */
  const feast = ({ now, s, p }) => {
    const v = cam(p, now), e = p.eve, tone = e ? 'dusk' : 'day', C = SINAI[tone]; sky(tone, v, now, { sun: e ? null : [340, 40, 17], hills: [C.shade, C.face], y: 206 });
    lens(v, 0.6, () => Z.mount(now, { x: -70, y: 214, k: 0.95, tone, cloud: 1, fire: e ? 0.4 : 0.55 }));
    const X = 262, Y = 246, fr = e ? 1 : 0;
    lens(v, 1, () => {
      flat(220, C.ground); Z.camp(now, { x0: 330, x1: 1500, y: 236, rows: 3, k: 0.95, people: 0.2, lit: fr * 0.8 }); for (let i = 0; i < 12; i++) pillar(-330 + i * 27, 232 + (i % 2) * 3, 0.8, i, e ? '#b08478' : undefined, e ? '#845c5c' : undefined);
      Z.crowd(now, { x0: 110, x1: 700, y: 236, rows: 2, n: 24, k: 1.9, arms: Math.max(p.arms, p.dance), gap: 7 });
      if (e) for (const x of [150, 390]) blaze(x, 240, 26, 44, now);
      const t = p.dance > 0.5 && !p.still ? now * 0.42 : 0.7, N = 12, ring = (front) => { if (!(p.dance > 0.5 || p.still)) return; for (let i = 0; i < N; i++) { const a = t + (i / N) * TAU, d = Math.sin(a); if ((d > 0) !== front) continue; const x = X + Math.cos(a) * 128, y = 250 + d * 24, f = p.still ? (x > -40 ? -1 : 1) : d > 0 ? -1 : 1; person(FOLKS[i % 8], x, y - (p.still ? 0 : Math.abs(Math.sin(now * 5 + i)) * 5), { k: 0.8 + d * 0.08, face: f, step: p.still ? null : now * 5 + i, h1: p.still ? undefined : [22, -96 + Math.sin(now * 5 + i) * 4], h2: p.still ? undefined : [-20, -92], nod: p.still ? 0.06 : -0.1 }); } };
      ring(false); stand(X, Y, 96, 30); calf(X, Y - 34, 1.25, now, -1, 0.7 + 0.5 * fr); if (p.altar > 0.02) { altar(X - 92, 252, 0.85 * p.altar + 0.05, now, p.eat > 0.2 || p.dance > 0.2 || e ? 18 : 0); } ring(true);
      if (p.dance < 0.5 && !p.still) {
        if (p.eat > 0.3 || p.bow > 0.3) { const L = [[60, 1], [96, 1], [204, 1], [326, -1], [362, -1], [402, -1], [440, -1]]; L.forEach(([x, f], i) => (p.bow > 0.3 ? bowing(FOLKS[i], x, 268, p.bow * (0.92 + 0.08 * Math.sin(now * 1.4 + i)), { face: f }) : (person(FOLKS[i], x, 268, { sit: 1, seat: 12, legs: 'cross', face: f, h1: [22, -40 + Math.sin(now * 2 + i) * 8] }), oval(x + f * 22, 228 + Math.sin(now * 2 + i) * 8, 7, 3.2, '#e2b06a')))); }
        else { [[48, 1], [84, 1], [340, -1], [376, -1], [414, -1], [452, -1]].forEach(([x, f], i) => person(FOLKS[i], x, 266 + (i % 2) * 4, { face: f, nod: -0.1, h1: p.arms > 0.4 ? [27, -98 + Math.sin(now * 5 + i) * 4] : undefined })); person('aaron', 134, 264, { face: p.speak > 0.4 ? -1 : 1, h1: p.speak > 0.4 ? [30, -84] : [12, -48], h2: p.speak > 0.4 ? [-22, -84] : undefined }); }
      } else if (!p.still) { person('youth', 100, 276, { sit: 1, seat: 12, legs: 'cross', h1: [24, -26 + Math.abs(Math.sin(now * 5)) * -8], h2: [20, -26 + Math.abs(Math.cos(now * 5)) * -8] }); drum(124, 276, now); }
      if (p.see) {
        rock(-96, 262, 3.2, '#a8685a', '#7a4a4c'); person('joshua', -30, 262, { nod: -0.02 }); const mx = 14, fly = p.lift > 0.02 ? ramp(s, 2.5, 3.4) : 0, up = ramp(p.lift, 0, 1) * (1 - ramp(s, 2.4, 2.8));
        if (p.brk > 0.5) { person('mosesold', mx, 264, { nod: 0.06, lean: 0.06, h1: [12, -44] }); Z.tablets(62, 268, 0.95, { broken: 1 }); }
        else if (p.lift > 0.02) { const thr = 1 - up; person('mosesold', mx, 264, { lean: -0.08 * up + 0.2 * fly, h1: [lerp(18, 26, fly), lerp(-52, lerp(-108, -60, fly), Math.max(p.lift, fly))], h2: [lerp(14, 22, fly), lerp(-46, lerp(-106, -52, fly), Math.max(p.lift, fly))] }); if (fly < 0.98) put(lerp(mx + 17, 62, fly), lerp(264 - lerp(36, 100, p.lift), 266, fly * fly), 0.9, () => Z.tablets(0, 0, 1), fly * 1.5); else Z.tablets(62, 268, 0.95, { broken: 1 }); if (thr && fly > 0.95 && s < 4.4) { const u = (s - 3.35) / 1.05; for (let n = 0; n < 7; n++) oval(62 + (n - 3) * 12 * cl(u), 264 - Math.sin(cl(u) * Math.PI) * 14, 4 + 9 * cl(u), 3 + 6 * cl(u), `rgba(236,214,190,${0.5 * (1 - cl(u))})`); } }
        else carry(mx, 264, { nod: 0 });
      }
    });
  };
  /** 山顶的云里。red 发怒的红光，hold 抱着石版，kneel 跪，down 伏在地上，open 伸着手 */
  const peak = ({ now, p }) => {
    const v = cam(p, now), r = p.red; Z.summit(v, now, { light: p.lit, lx: 300, ly: 66, fire: r > 0.4 ? r : 0, dark: 0.25 + 0.5 * r }); if (r > 0.02) veil('150,30,20', 0.2 * r);
    lens(v, 1, () => {
      if (r > 0.02) glow(320, 90, 300, 0.5 * r * (0.92 + 0.08 * Math.sin(now * 4)), '255,96,50'); S.above(286, 206, 0.8 * p.lit * (1 - r * 0.6), now, r > 0.5 ? '255,180,120' : undefined);
      const k = p.kneel, x = 178, y = 246;
      if (p.down > 0.03) { Z.tablets(140, 250, 0.9); bowing('mosesold', x, y, Math.max(0.42, p.down), {}); }
      else if (k > 0.03) { if (p.hold) Z.tablets(140, 250, 0.9); const o = p.open; person('mosesold', x, y, { sit: k, seat: lerp(40, 15, k), legs: k > 0.5 ? 'cross' : 'front', nod: -0.16, lean: 0.06, h1: [lerp(18, 34, o), lerp(-30, -62, o) + Math.sin(now * 1.5) * 1.5], h2: [lerp(14, 26, o), lerp(-28, -66, o)] }); }
      else if (p.hold) carry(x, y, { nod: p.cy > 180 ? 0.3 : -0.04, tight: r }); else person('mosesold', x, y, { nod: -0.14 });
    });
  };
  const seaSet = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#141a3c', '#28406a', '#4a7088']); lens(v, 0.2, () => { S.stars(0.8, now); glow(200, 150, 200, 0.5, '255,226,170'); });
    for (const [d, w, c, c2, h] of [[0.55, 116, '#2f7492', '#5aa6b8', 40], [0.85, 176, '#245f80', '#4a95ac', 0]]) lens(v, d, () => { for (const f of [-1, 1]) { const q = [[200 + f * 1700, 900], [200 + f * 1700, h - 40]]; for (let n = 10; n >= 0; n--) q.push([200 + f * (w + n * 34), h + 6 - n * 5 + Math.sin(now * 1.6 + n + f) * 5]); for (let n = 0; n <= 8; n++) q.push([200 + f * (w + Math.sin(n * 1.1 + now * 1.4 + f) * 7 - n * 1.5), h + 20 + n * 26]); q.push([200 + f * (w - 26), 900]); poly(q, c); for (let m = 0; m < 6; m++) limb(Array.from({ length: 7 }, (_, n) => [200 + f * (w + 16 + m * 34 + Math.sin(n + now * 1.4 + m) * 7), h + 30 + n * 28]), c2, 2.4); for (let n = 0; n < 9; n++) oval(200 + f * (w + n * 34), h + 4 - n * 5 + Math.sin(now * 1.6 + n + f) * 5, 17, 7, 'rgba(236,248,250,.75)'); } });
    lens(v, 1, () => { poly([[110, 214], [290, 214], [420, 420], [-20, 420]], '#c9a878'); for (let n = 0; n < 10; n++) oval(130 + RN[n] * 150, 226 + RN[n + 20] * 60, 8, 2, '#ae8c60'); Z.crowd(now, { x0: 130, x1: 274, y: 224, rows: 3, n: 11, k: 1.05, gap: 7 }); const st = now * 5; person('woman', 262, 252, { k: 0.78, step: st + 2 }); person('child', 230, 182, { k: 0.5, sit: 1, seat: 6 }); person('man2', 232, 262, { k: 0.86, step: st + 1 }); person('child', 174, 182, { k: 0.52, sit: 1, seat: 6, h1: [20, -44] }); person('man', 176, 268, { k: 0.92, step: st }); person('woman3', 138, 264, { k: 0.86, step: st + 3 }); if (p.mo) { person('mosesold', 208, 284, { step: st, h1: [24, -62] }); limb([[232, 178], [232 + Math.sin(st) * 5, 284]], '#8a5a34', 3.4); } });
  };
  const forge = ({ now, p }) => {
    const v = cam(p, now), c = p.cool; sky('night', v, now, { hills: ['#2a2a55', '#222248'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: -40, y: 214, k: 0.8, tone: 'night', cloud: 1, fire: 0.5 }));
    lens(v, 1, () => {
      flat(220, '#3a3350'); Z.camp(now, { x0: 330, x1: 1300, y: 234, rows: 2, k: 0.9, lit: 0.8, people: 0.2 }); const f = 1 - c * 0.75;
      poly([[250, 250], [258, 206], [272, 192], [318, 192], [332, 206], [340, 250]], '#7a5248'); poly([[300, 250], [304, 192], [318, 192], [332, 206], [340, 250]], '#5c3c3a'); blaze(294, 198, 44, 46 * f, now); box(276, 222, 36, 28, '#2a1a20', 6); glow(294, 238, 60, 0.7 * f, '255,140,60'); blaze(294, 250, 28, 22 * f, now + 2);
      if (c < 0.5) { box(172, 238, 60, 14, '#8a6a58', 4); oval(202, 239, 26, 5, '#6a4a40'); const h = 0.75 + 0.25 * Math.sin(now * 3); oval(202, 239, 23, 4, '#ffcf5a'); glow(202, 236, 70, 0.7 * h, '255,190,80'); limb([[262, 214], [236, 222], [212, 236]], '#ffcf5a', 4); limb([[262, 214], [236, 222], [212, 236]], '#fff0b0', 1.8); }
      else { stand(206, 250, 78, 12, '#8a6a58', '#6a4a40'); calf(206, 236, 0.95, now, 1, 0.8 * ramp(c, 0.5, 1)); for (const [x, r] of [[160, 0.3], [252, -0.4], [240, 0.8]]) put(x, 256, 1, () => poly([[-9, 0], [-7, -8], [3, -10], [10, -2], [7, 1]], '#8a6a58'), r); }
      person('aaron', 122, 256, p.tool ? { nod: 0.1, h1: [14, -44] } : { lean: c < 0.5 ? 0.3 : 0.16, nod: 0.2, h1: [c < 0.5 ? 40 : 36, -34 + Math.sin(now * 4) * (c < 0.5 ? 1 : 3)], h2: [26, -34] }); if (!p.tool) limb([[122 + (c < 0.5 ? 40 : 36), 222], [122 + (c < 0.5 ? 60 : 54), 226]], '#c9cdd4', 3.4); else { glow(150, 262, 40, 0.5, '255,206,120'); limb([[132, 264], [150, 261]], '#7a4f34', 6); limb([[150, 261], [172, 257]], '#d9dde4', 4); limb([[172, 257], [177, 254]], '#d9dde4', 5); for (let n = 0; n < 5; n++) oval(158 + n * 7, 266 + (n % 2) * 2, 2.6, 1.4, GOLD); }
      if (!p.tool) { person('man3', 372, 260, { face: -1, nod: 0.02, h1: [22, -46] }); person('youth', 404, 262, { face: -1 }); }
    });
  };
  const talk = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { hills: ['#6d4668', '#553858'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: 20, y: 214, k: 0.85, tone: 'dusk', cloud: 1, fire: 0.3 }));
    lens(v, 1, () => { flat(220, '#8a5a54'); Z.camp(now, { x0: -500, x1: 1000, y: 234, rows: 2, k: 0.9, lit: 0.5, people: 0 }); Z.crowd(now, { x0: 340, x1: 900, y: 246, rows: 2, n: 20, k: 2, bow: 0.8 }); stand(380, 250, 92, 28); oval(330, 262, 26, 5, '#4a3038'); glow(330, 258, 50, 0.5, '255,120,60'); for (let n = 0; n < 5; n++) oval(312 + n * 9, 260 + (n % 2) * 2, 5, 2.4, n % 2 ? '#e8602c' : '#6a3c38');
      person('mosesold', 150, 262, { nod: 0.02, h1: p.shy < 0.4 ? [30, -62] : [12, -42] }); const t = p.toss; person('aaron', 250, 262, { face: t > 0.5 ? 1 : -1, nod: 0.12 + 0.26 * p.shy * (1 - t), lean: 0.04 + 0.05 * p.shy, h1: t > 0.5 ? [32, -54 + Math.sin(now * 2) * 6] : p.shy > 0.4 ? [22, -54 + Math.sin(now * 1.6) * 2] : [12, -42], h2: p.shy > 0.4 ? [18, -48] : undefined }); });
  };
  const night = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#22264e', '#1c1f44'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: 190, y: 214, k: 0.9, tone: 'night', cloud: 1, light: 0.25 })); lens(v, 1, () => { flat(220, '#2c2d50'); Z.camp(now, { x0: -600, x1: 1100, y: 250, rows: 4, k: 1.15, lit: p.lit, people: 0 }); tent(126, 268, 1.05, cl(p.lit * 1.6 - 0.25), '#3f3650', '#2f2840'); tent(330, 272, 1, cl(p.lit * 1.6 - 0.5), '#3a3450', '#2b2640'); if (p.lit < 0.39) { sword(186, 276, 0.9, 0.06); S.jar(228, 276, 0.7, '#6a4a50'); } }); };
  const mob = ({ now, p }) => {
    const v = cam(p, now), c = p.close; sky('noon', v, now, { sun: [330, 24, 17], hills: ['#b99a86', '#a8846c'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: -40, y: 214, k: 0.8, tone: 'day', cloud: 1, fire: 0.4 }));
    lens(v, 1, () => {
      flat(220, SINAI.day.ground); Z.camp(now, { x0: -500, x1: 1100, y: 238, rows: 3, k: 0.95, people: 0.3 }); Z.crowd(now, { x0: 250, x1: 620, y: 250, rows: 3, n: 14, k: 2, gap: 7 }); Z.crowd(now, { x0: -230, x1: 130, y: 250, rows: 3, n: 14, k: 2, gap: 7 }); const st = c > 0.03 && c < 0.96, d = (1 - c) * 90;
      person('aaron', 196, 262, { face: p.arms > 0.5 || p.ask > 0.5 ? 1 : -1, nod: 0.06, lean: -0.06 + 0.08 * p.ask, h1: p.ask > 0.4 ? [28, -52] : [12, -52], h2: p.ask > 0.4 ? [20, -46] : undefined });
      [['woman', 32], ['man2', 70], ['youth', 118]].forEach(([w, x], i) => person(w, x - d, 264 + (i % 2) * 4, { step: st ? now * 6 + i : null, nod: -0.02 })); [['man', 262], ['woman2', 302], ['man3', 338], ['woman3', 376], ['elder', 416]].forEach(([w, x], i) => { const a = p.arms > 0.4 && i % 2 === 0; person(w, x + d, 264 + (i % 2) * 4, { face: -1, step: st ? now * 6 + i : null, nod: -0.02, lean: 0.05, h1: a ? [31, -72 + Math.sin(now * 5 + i) * 6] : undefined }); });
    });
  };
  const half = ({ now, p }) => {
    const v = cam(p, now), C = SINAI.dusk; sky('dusk', v, now, { sun: null, hills: [C.shade, '#70465c'], y: 222 }); lens(v, 0.6, () => { box(-1600, 222, 3600, 500, '#7a4a52'); Z.camp(now, { x0: 250, x1: 900, y: 244, rows: 3, k: 0.4, people: 0, lit: 1 }); glow(350, 228, 90, 0.7 * Math.max(p.hear, 0.35), '255,170,80'); });
    lens(v, 1, () => {
      poly([[-1500, -400], [-120, -300], [-60, 60], [-20, 130], [30, 214], [60, 240], [-1500, 260]], C.face); poly([[-1500, -400], [-220, -300], [-130, 40], [-110, 160], [-60, 240], [-1500, 260]], C.shade); poly([[-60, 60], [-20, 130], [6, 180], [-20, 170], [-44, 120]], C.lit); poly([[-1500, 1000], [-1500, 236], [290, 236], [350, 262], [420, 330], [600, 1000]], '#a8685a'); poly([[-1500, 1000], [-1500, 268], [340, 266], [420, 330], [600, 1000]], C.shade); rock(44, 242, 1);
      const m = p.meet, h = p.hear, wk = m > 0.03 && m < 0.96, x = lerp(20, 178, m); carry(x, 262, { step: wk ? now * 5 : null, nod: h > 0.4 ? -0.04 : 0.05, tight: p.ease }); const jx = 256; person('joshua', jx, 262, h > 0.3 ? { face: 1, nod: 0.08, h1: p.ease > 0.4 ? undefined : [-6, -54] } : { face: -1, sit: 1 - ramp(m, 0.2, 0.6), seat: 18, h1: m > 0.6 ? [26, -58] : undefined }); if (h > 0.3) { limb([[jx - 9, 214], [jx - 17, 238]], '#5a3a28', 5); limb([[jx - 8, 211], [jx - 5, 203]], '#d8b777', 4); if (p.ease < 0.4) oval(jx - 6, 208, 4.4, 4.2, '#a56b45'); }
    });
  };
  const road = ({ now, p }) => {
    const v = cam(p, now), W = p.go; sky('dawn', v, now, { sun: null, hills: ['#a07890', '#8a6078'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: -30, y: 214, k: 0.95, tone: 'dawn', cloud: 1, light: 0.8 }));
    lens(v, 1, () => { flat(220, SINAI.dawn.ground); poly([[-1600, 262], [120, 250], [330, 226], [430, 220], [446, 220], [380, 232], [240, 268], [140, 420], [-1600, 420]], '#dcb08a'); Z.camp(now, { x0: -700, x1: 90, y: 238, rows: 2, k: 0.9, people: 0.5 }); Z.crowd(now, { x0: -420, x1: 90, y: 268, rows: 3, n: 20, k: 2 });
      const lx = lerp(290, 372, W); glow(lx, 196, 120, 0.8, '255,240,200'); glow(lx, 200, 50, 0.9, '255,250,228'); for (let n = 0; n < 12; n++) { const u = (((n / 12 + now * 0.12) % 1) + 1) % 1; oval(lx - 34 + RN[n] * 68, 226 - u * 76, 1.7, 1.7, `rgba(255,248,220,${Math.sin(u * Math.PI)})`); } glow(lx - 10, 232, 60, 0.35, '255,240,200');
      const b = W > 0.94; person('mosesold', lerp(130, 190, W), 264, { face: b ? -1 : 1, step: W > 0.52 && !b ? now * 5 : null, nod: b ? -0.18 : -0.02 }); });
  };
  const trail = ({ now, p }) => { const v = cam(p, now); Z.trail(v, now, p.up ? { tone: 'dawn', cloud: 1, light: 0.8 } : { tone: 'day', cloud: 1, light: 0.3 }); lens(v, 1, () => { const a = Z.trailAt(p.u); if (p.up) person('mosesold', a.x, a.y, { k: a.k * 0.85, face: a.face, step: p.u < 0.78 ? now * 6 : null, lean: 0.12 }); else carry(a.x, a.y, { k: a.k * 1.05, face: -a.face, step: p.u > 0.52 ? now * 6 : null }); }); };
  /** 发亮的册子：一行一行的刻痕，不是字；其中一行是摩西的 */
  const book = ({ now, p }) => {
    const v = cam(p, now); Z.summit(v, now, { light: 1, lx: 200, ly: 70, dark: 0.6 }); lens(v, 1, () => { glow(200, 130, 220, 0.8, '255,236,190'); const y = 134 + Math.sin(now * 0.8) * 2; put(200, y, 1, () => { box(-104, -66, 208, 132, '#f3e6c6', 3); for (const u of [-108, 108]) { box(u - 9, -76, 18, 152, '#dcc592', 8); limb([[u, -86], [u, 86]], '#8a5a34', 5); } for (let r = 0; r < 9; r++) for (let n = 0; n < 3; n++) { const w = 26 + RN[r * 3 + n] * 24, X = -84 + n * 60, Yy = -50 + r * 12.5, me = r === 5 && n === 2; if (me) { const q = 0.6 + 0.4 * Math.sin(now * 2); glow(X + w / 2, Yy, 46, 0.8 * (0.35 + 0.65 * p.mine) * q, '255,190,80'); } limb([[X, Yy], [X + w, Yy]], me ? '#c9702a' : '#a98c62', me ? 4 : 2.6); } }); for (let n = 0; n < 9; n++) oval(30 + n * 42 + Math.sin(now * 0.5 + n) * 6, 236 + (n % 3) * 8, 52, 18, 'rgba(240,230,226,.5)'); });
  };
  return {
    watch({ now, p }) { const v = cam(p, now), C = SINAI.dawn; sky('dawn', v, now, { sun: [372, 150, 15], hills: [C.shade, C.face], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: 200, y: 216, tone: 'dawn', cloud: 1, fire: 0.7 })); lens(v, 1, () => { flat(220, C.ground); Z.camp(now, { x0: -600, x1: 1000, y: 244, rows: 3, k: 0.95, people: 0.4, smoke: 1 }); tent(56, 264, 1.15, 0.3, '#5e4a4a', '#43363f'); const b = p.back, x = lerp(166, 104, b); if (b < 0.93) person('man', x, 266, { face: b > 0.03 ? -1 : 1, step: b > 0.03 ? now * 5 : null, nod: b > 0.03 ? 0.16 : -0.22 }); person('woman', 212, 268, { nod: -0.24, h1: [16, -88] }); person('man2', 252, 270, { nod: -0.2 }); person('child', 278, 270, { k: 0.6, nod: -0.25 }); person('woman2', 338, 268, { face: -1, nod: -0.2 }); }); },
    mob, sea: seaSet, seaNear: seaSet, forge, tool: forge, feast, idol: feast, eve: feast, eveBroke: feast, peak, peakRed: peak, peakKneel: peak, plea: peak, talk, talkLate: talk, night, nightLow: night, nightOut: night, half, halfHear: half, road, roadEnd: road, trail, trailUp: trail, book,
    /** 一块摊开的布，耳环一只一只落上去 */
    gold({ now, s, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#b99a86', '#a8846c'], y: 200 }); lens(v, 0.8, () => { box(-1600, 212, 3600, 900, '#c79c68'); tent(20, 222, 1.2); tent(392, 222, 1.1); });
      lens(v, 1, () => {
        flat(228, SINAI.day.ground); poly([[136, 250], [260, 250], [284, 272], [112, 272]], '#7f9fb8'); limb([[136, 250], [260, 250], [284, 272], [112, 272], [136, 250]], '#e9dcc0', 2);
        const N = 34, h = p.heap; glow(198, 254, 90, 0.6 * h, '255,206,96'); for (let i = 0; i < N * h; i++) { const lv = i < 16 ? 0 : i < 27 ? 1 : 2, m = [16, 11, 7][lv], j = i - [0, 16, 27][lv]; earring(198 + (j - (m - 1) / 2) * 5.6 + (RN[i] - 0.5) * 3, 263 - lv * 5 - RN[i + 40] * 2.5); }
        for (let n = 0; n < 3; n++) { const u = (((s * 0.6 + n / 3) % 1) + 1) % 1; earring([154, 240, 200][n] + (198 - [154, 240, 200][n]) * u, lerp(214, 256, u * u)); }
        person('woman', 122, 262, { lean: 0.2, nod: 0.12, h1: [34, -46] }); person('man3', 86, 264, { nod: 0.1, h1: [16, -80] }); person('woman3', 316, 262, { face: -1, nod: 0.16, lean: 0.12, h1: [34, -58], h2: [28, -52] }); person('child', 278, 264, { k: 0.64, face: -1, nod: 0.36 }); person('aaron', 366, 264, { face: -1, nod: 0.08, h1: [14, -44] }); person('man', 446, 266, { face: -1, sit: 0.6, seat: 26, lean: 0.16, nod: 0.16, h1: [31, -56 + Math.sin(now * 3) * 2], h2: [24, -48] }); person('child', 412, 266, { k: 0.66, nod: -0.1 });
      });
    },
    /** 农夫拉不动一头硬着脖子的牛 */
    ox({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 36, 16], hills: ['#a99a8a', '#94836f'] }); const t = Math.sin(now * 2.2) * 3;
      lens(v, 1, () => { flat(220, '#b08a5c'); for (let n = 0; n < 7; n++) limb([[-900, 234 + n * 12], [1300, 230 + n * 12]], '#96724a', 2.4); S.palm(400, 226, 1, now);
        put(268, 262, 1.35, () => { for (const [u, q] of [[-22, '#6b4430'], [16, '#6b4430'], [-14, '#8a5a3e'], [24, '#8a5a3e']]) { limb([[u, -26], [u - 5, -3]], q, 7.4); limb([[u - 6, -1], [u - 2, -1]], '#3a2a26', 5); } oval(0, -40, 32, 16, '#8a5a3e'); oval(18, -46, 16, 15, '#8a5a3e'); limb([[20, -50], [38, -66]], '#8a5a3e', 17); oval(46, -70, 12, 8.4, '#8a5a3e', -0.3); oval(54, -73, 6, 5.4, '#6b4430', -0.3); limb([[38, -76], [33, -88], [38, -94]], '#efe3c8', 3.2); limb([[44, -78], [46, -90], [54, -94]], '#efe3c8', 3.2); limb([[36, -72], [28, -72]], '#6b4430', 4); limb([[-31, -44], [-38, -22 + t]], '#6b4430', 2.8); }, 0, -1);
        limb([[196 + t * 0.3, 166], [160, 190], [128 + t, 204]], '#e0c48c', 2.6); person('youth', 100 + t, 264, { face: 1, lean: -0.42, nod: 0.2, h1: [30, -58], h2: [24, -52] }); poly([[104, 268], [96, 264], [122, 266]], '#96724a'); });
    },
    /** 营地一顶一顶消失，剩下一个人 */
    alone({ now, p }) { const v = cam(p, now), h = p.gone; sky('dusk', v, now, { sun: [300, 150, 18], hills: ['#7f5a80', '#6b4a70'], y: 206 }); lens(v, 1, () => { flat(220, '#a8705a'); fade(1 - h, () => { Z.camp(now, { x0: -500, x1: 1000, y: 250, rows: 3, k: 1, people: 0.6, lit: 0.6 }); Z.crowd(now, { x0: -300, x1: 760, y: 276, rows: 2, n: 34, k: 1.8 }); }); if (h > 0.02) for (let n = 0; n < 9; n++) { oval(200 - n * 38, 268 + (n % 2) * 6, 5, 1.8, `rgba(90,50,56,${0.5 * h})`); oval(20 + n * 60, 240 + RN[n] * 14, 10, 2.4, `rgba(90,50,56,${0.18 * h})`); } S.dust(256, now, 0.14 * h); poly([[196, 266], [206, 266], [66, 282], [40, 280]], `rgba(70,36,50,${0.3 * h})`); person('mosesold', 200, 266, { face: 1, nod: 0.06 }); }); },
    /** 埃及人在河边议论 */
    egypt({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [92, 40, 18], hills: null }); lens(v, 0.3, () => { for (const [x, w, h] of [[250, 80, 66], [342, 54, 46]]) { poly([[x - w, 204], [x, 200 - h], [x + w, 204]], '#d9b98c'); poly([[x + w * 0.16, 204], [x, 200 - h], [x + w, 204]], '#bd9870'); } box(-1500, 200, 3400, 300, '#cdb480'); }); lens(v, 0.6, () => { box(-1500, 206, 3400, 18, '#5aa0b4'); for (let n = -6; n < 12; n++) S.palm(n * 96 + 20, 210, 0.5, now); });
      lens(v, 1, () => { flat(224, '#d9bb84'); box(60, 60, 26, 180, '#d8b27c'); box(77, 60, 9, 180, '#b98f5e'); box(50, 50, 46, 12, '#e4c990'); box(54, 236, 40, 12, '#b98f5e'); person('egypt1', 166, 260, { h1: [28, -60 + Math.sin(now * 2) * 5], nod: 0.04 }); person('egypt2', 232, 262, { face: -1, h1: [14, -50], nod: 0.1 * Math.sin(now * 1.6) }); person('egypt1', 276, 264, { face: -1, k: 0.97, h1: [-14, -82], nod: 0.05 }); S.jar(318, 264, 1); });
    },
    /** 三代祖先站在满天星星下面 */
    oath({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#2c3160', '#232650'] }); lens(v, 0.1, () => { S.stars(1, now * 0.8 + 3); for (let n = 0; n < 150; n++) { const x = -300 + RN[n + 200] * 1000, y = -100 + RN[n + 350] * 320, a = 0.7 + 0.3 * Math.sin(now * 1.3 + n * 2), q = 0.9 + RN[n + 100] * 1.8; if (n % 9 === 0) glow(x, y, 13, 0.5 * a, '255,244,214'); oval(x, y, q, q, `rgba(255,244,214,${a})`); } }); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 280], [-100, 262], [200, 240], [500, 262], [1900, 280], [1900, 1000]], '#33375f'); person('abraham', 142, 252, { nod: -0.24, h1: [22, -84] }); staff(126, 256, 84, 1); person('isaacold', 204, 250, { nod: -0.24 }); person('jacobold', 262, 254, { nod: -0.24, h1: [14, -50] }); }); },
    /** 抱着石版走在碎石坡上 */
    path({ now, p }) { const v = cam(p, now), C = SINAI.day, X = (x, d) => ((((x - now * 24 * d) % 900) + 900) % 900) - 300; sky('day', v, now, { sun: [330, 40, 15], hills: ['#b99a94', '#a88474'], y: 230 }); lens(v, 0.8, () => { for (const [x, k] of [[60, 3], [380, 4], [700, 2.6]]) rock(X(x, 0.5), 250, k, C.lit, C.face); }); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 40], [200, 262], [1900, 480], [1900, 1000]], C.face); for (let n = 0; n < 16; n++) { const x = X(n * 56, 1), y = 262 + (x - 200) * 0.13; rock(x, y + 14 + (n % 3) * 9, 0.3 + (n % 3) * 0.12, C.lit, C.shade); } carry(200, 266, { step: now * 4, nod: 0.24, lean: -0.05 }); }); },
    /** 牛犊在火里 */
    burn({ now, s, p }) {
      const v = cam(p, now), u = cl(s / 7.5); sky('night', v, now, { hills: ['#3a2a50', '#302244'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: -40, y: 214, k: 0.85, tone: 'night', cloud: 1, fire: 0.25 }));
      lens(v, 1, () => { flat(220, '#4a3448'); Z.camp(now, { x0: 330, x1: 1300, y: 234, rows: 2, k: 0.9, lit: 0.4, people: 0 }); Z.crowd(now, { x0: 300, x1: 900, y: 252, rows: 3, n: 24, k: 2, bow: 0.6 }); for (const [w, x] of [['man', 336], ['woman3', 374], ['man3', 412]]) person(w, x, 266, { face: -1, nod: 0.3 }); blaze(230, 262, 120, 96, now); put(230, 258, 1, () => calf(0, 0, 1.05, now, 1, 0.5), 0.14 + 0.2 * u); for (const [a, b] of [[176, 270], [196, 286]]) limb([[a, 264], [b, 256]], '#5a3428', 8); blaze(206, 268, 60, 44 + 26 * u, now + 3); blaze(256, 268, 56, 40 + 30 * u, now + 1); for (let n = 0; n < 12; n++) { const q = (((n / 12 + now * 0.2) % 1) + 1) % 1; oval(180 + RN[n] * 100 + Math.sin(q * 6 + n) * 8, 230 - q * 190, 1.6, 1.6, `rgba(255,200,110,${1 - q})`); } person('mosesold', 122, 266, { lean: 0.08, h1: [30, -60] }); person('joshua', 74, 266, {}); });
    },
    /** 金粉撒在水上 */
    water({ now, s, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#8a5f80', '#75506f'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: 10, y: 214, k: 0.85, tone: 'dawn', cloud: 1, light: 0.3 }));
      lens(v, 1, () => { flat(220, SINAI.dawn.ground); poly([[-1600, 246], [170, 244], [250, 250], [330, 262], [300, 300], [120, 330], [-1600, 340]], '#5f8fa8'); for (let n = 0; n < 12; n++) limb([[-60 + n * 30, 256 + (n % 4) * 9], [-44 + n * 30 + Math.sin(now + n) * 4, 256 + (n % 4) * 9]], 'rgba(230,240,244,.5)', 1.6); const a = p.pour; for (let n = 0; n < 40; n++) { const t = Math.sin(now * 2 + n * 1.7); oval(150 + RN[n] * 130, 252 + RN[n + 60] * 26, 1.8, 1.1, `rgba(255,222,120,${a * (0.5 + 0.45 * t)})`); } glow(214, 262, 80, 0.45 * a, '255,214,110');
        person('mosesold', 138, 246, { lean: 0.12, h1: [36, -56 + Math.sin(now * 1.6) * 4], nod: 0.1 }); if (p.sip < 0.02 && s < 5.2) for (let n = 0; n < 34; n++) { const u = (((n / 34 + RN[n + 9] * 0.05 + now * 0.8) % 1) + 1) % 1; oval(176 + u * 24 + (RN[n] - 0.3) * 22 * u, 192 + u * u * 62, 1.1, 1.1, `rgba(255,216,104,${1 - u * 0.4})`); }
        person('child', 264, 274, { k: 0.62, h1: [15, -52], h2: [12, -52] }); put(273, 241, 0.6, () => { poly([[-11, -7], [11, -7], [6, 1], [-6, 1]], '#b06a40'); oval(0, -7, 11, 2.6, '#7fa8b8'); oval(-2, -7, 3, 1, PALE); }); [['man', 296], ['woman', 336], ['man3', 374], ['woman2', 412]].forEach(([w, x], i) => { const d = 0.5 + 0.5 * Math.sin(now * 0.9 + i * 1.4), hy = lerp(-52, -80, d); person(w, x, 270 + (i % 2) * 4, { face: -1, nod: lerp(0.3, 0, d), h1: [16, hy], h2: [13, hy] }); put(x - 17, 270 + (i % 2) * 4 + hy, 0.75, () => { poly([[-11, -7], [11, -7], [6, 1], [-6, 1]], '#b06a40'); oval(0, -7, 11, 2.6, '#7fa8b8'); oval(-2, -7, 3, 1, PALE); }); }); });
    },
    /** 营地门口 */
    gate({ now, p }) {
      const v = cam(p, now), c = p.come; sky('dusk', v, now, { sun: [84, 158, 20], hills: ['#6d4668', '#553858'], y: 206 });
      lens(v, 1, () => { flat(220, '#96605a'); Z.camp(now, { x0: 210, x1: 1500, y: 240, rows: 4, k: 1, lit: 0.6, people: 0.9 }); Z.camp(now, { x0: -900, x1: 20, y: 240, rows: 3, k: 1, lit: 0.5, people: 0.3 }); for (const x of [58, 188]) { box(x - 5, 120, 10, 138, '#6b4530', 2); poly([[x - 16, 262], [x - 9, 246], [x + 10, 246], [x + 17, 262]], '#8a6a5c'); } limb([[52, 124], [194, 124]], '#7a5236', 7); const st = c > 0.03 && c < 0.96, d = (1 - c) * 240;
        person('mosesold', 122, 264, { h1: c < 0.6 ? [30, -92 + Math.sin(now * 2) * 3] : [22, -60], nod: -0.03 }); [['levi1', 208], ['levi2', 244], ['levi3', 282], ['levi1', 320], ['levi2', 360], ['levi3', 398]].forEach(([w, x], i) => person(w, x + d + i * 14 * (1 - c), 264 + (i % 2) * 5, { face: -1, step: st ? now * 6 + i : null })); if (c < 0.97) for (let n = 0; n < 3; n++) { const q = [[250, 'woman3'], [330, 'man3'], [290, 'youth']][n], x = q[0] + Math.sin(now * 0.7 + n * 2) * 26 - c * 60; fade(1, () => { if (c < 0.05) person(q[1], x, 258, { k: 0.86, step: now * 5 + n, face: Math.cos(now * 0.7 + n * 2) > 0 ? 1 : -1, h1: [22, -88] }); }); } });
    },
    /** 第二天早上：低着头的百姓 */
    dawn({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 150, 15], hills: ['#a07890', '#8a6078'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: 0, y: 214, k: 0.9, tone: 'dawn', cloud: 1, light: 0.4 })); lens(v, 1, () => { flat(220, SINAI.dawn.ground); Z.camp(now, { x0: 200, x1: 1300, y: 236, rows: 3, k: 0.95, people: 0 }); Z.crowd(now, { x0: 240, x1: 1000, y: 256, rows: 3, n: 26, k: 2, bow: 1 }); person('mosesold', 130, 262, { nod: 0.1, h1: [24, -52] }); person('joshua', 78, 262, { nod: 0.1 }); [['man', 236], ['woman', 274], ['child', 302, 0.6], ['man2', 334], ['aaron', 374], ['woman2', 414]].forEach(([w, x, k = 1], i) => person(w, x, 266 + (i % 2) * 4, { k, face: -1, nod: 0.42 + 0.03 * Math.sin(now + i) })); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
