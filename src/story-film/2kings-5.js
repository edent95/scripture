// 《列王纪下》第 5 章，「讲成故事」的写法：什么都有的将军，被小女孩、仆人一句一句劝到一条浑水河边；站在门边看银子的基哈西，追上去拿了一点。
// 主线的画面是以利沙家那扇小门：乃缦在外面等，门里的人不出来；他洗完回来，站在门前；最后基哈西从那扇门走出去。以利沙的家在右边，亚兰在左边，全章一致。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, IVORY, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const GATE = { cx: 200, cy: 150, z: 1.05, open: 0, msg: 0, turn: 0, gift: 0, no: 0, lid: 0, talk: 0 };
const IV = { cx: 220, cy: 150, z: 1.05, tear: 0, fear: 0, msg: 0 };
const RIV = { cx: 200, cy: 150, z: 1.05, clean: 0 };
const END = { cx: 200, cy: 150, z: 1.1, ask: 0, hang: 0, white: 0 };
const START = {
  parade: { cx: 200, cy: 150, z: 1.05 }, honor: { cx: 200, cy: 150, z: 1.1, send: 0 }, armor: { cx: 200, cy: 150, z: 1.1, off: 0 }, armorLate: { cx: 200, cy: 160, z: 1.6, off: 1 },
  girl: { cx: 200, cy: 150, z: 1.1, talk: 0 }, honorTell: { cx: 200, cy: 150, z: 1.1, send: 0 }, load: { cx: 200, cy: 150, z: 1 },
  letter: IV, envoy: { ...IV, tear: 1, fear: 1 },
  gate: GATE, dream: { cx: 200, cy: 150, z: 1.1, wave: 0 }, rivers: { cx: 200, cy: 150, z: 1.05 }, rage: { cx: 200, cy: 150, z: 1.1 },
  plead: { cx: 200, cy: 150, z: 1.1, talk: 0 }, fork: { cx: 200, cy: 150, z: 1, go: 0 },
  bank: { cx: 200, cy: 150, z: 1.05, off: 0 }, dip1: RIV, dipMore: RIV, dip6: RIV, dip7: RIV, clean: { ...RIV, clean: 1 }, water: { cx: 200, cy: 150, z: 1.3 },
  thanks: { ...GATE, open: 1 }, thanksNo: { ...GATE, open: 1, gift: 1, lid: 1 }, earth: { cx: 200, cy: 150, z: 1.1 }, rimmon: { cx: 200, cy: 150, z: 1.05, bow: 0 }, peace: { ...GATE, open: 1 },
  leave: { cx: 200, cy: 150, z: 1.05, u: 0 }, chase: { cx: 200, cy: 150, z: 1.1 }, stop: { cx: 200, cy: 150, z: 1.05, near: 0, talk: 0, bags: 0 }, carry: { cx: 200, cy: 150, z: 1.05, look: 0 }, store: { cx: 200, cy: 150, z: 1.1 },
  stopSeen: { cx: 200, cy: 150, z: 1.05, near: 1, talk: 0, bags: 0 },
  face: END, vision: { cx: 200, cy: 150, z: 1 }, faceEnd: { ...END, ask: 1, hang: 1 }, out: { cx: 200, cy: 150, z: 1.1 }, mules: { cx: 200, cy: 150, z: 1 }, crowd: { cx: 200, cy: 150, z: 1.05 },
};
export const BEATS = chain(START, [
  ['将军乃缦回城', 'parade', 7, { cx: 210, cy: 158, z: 1.2 }],
  ['王看重他，人人敬他', 'honor', 7, { cx: 212, cy: 156, z: 1.4 }],
  ['到了晚上，他关上门', 'armor', 7, { off: 1, cx: 204, cy: 166, z: 1.5 }],
  ['他得了皮肤病', 'armorLate', 6, { cx: 222, cy: 190, z: 3 }],
  ['他家里有一个小女孩', 'girl', 6, { cx: 196, cy: 168, z: 1.5 }],
  ['她本来可以什么都不说', 'girl', 7, { talk: 1, cx: 226, cy: 188, z: 2.3 }],
  ['大将军听进了一个小女孩的话', 'honorTell', 6, { send: 0, cx: 204, cy: 154, z: 1.25 }],
  ['「去吧，」亚兰王说', 'honorTell', 6, { send: 1, cx: 236, cy: 164, z: 2 }],
  ['乃缦装了满满几车礼物', 'load', 7, { cx: 214, cy: 164, z: 1.3 }],
  ['以色列王打开信', 'letter', 6, { cx: 292, cy: 156, z: 2 }],
  ['他把自己的衣服撕了', 'letter', 6, { tear: 1, cx: 272, cy: 158, z: 1.6 }],
  ['信上没有提到先知', 'letter', 6, { tear: 1, fear: 1, cx: 222, cy: 150, z: 1.05 }],
  ['先知以利沙听说了', 'envoy', 6, { msg: 1, cx: 206, cy: 160, z: 1.6 }],
  ['马，战车，几车礼物', 'gate', 7, { cx: 190, cy: 148, z: 0.95 }],
  ['门开了。出来的只是', 'gate', 5, { open: 1, msg: 1, cx: 290, cy: 160, z: 1.8 }],
  ['在约旦河里洗七次', 'gate', 6, { open: 1, msg: 1, talk: 1, cx: 262, cy: 156, z: 1.45 }],
  ['门又关上了', 'gate', 5, { open: 0, msg: 0, talk: 0, cx: 278, cy: 168, z: 2.3 }],
  ['乃缦转身就走', 'gate', 6, { turn: 1, cx: 196, cy: 150, z: 1.9 }],
  ['他连先知的手怎么挥', 'dream', 7, { wave: 1, cx: 214, cy: 152, z: 1.6 }],
  ['大马士革的亚罢拿河', 'rivers', 7, { cx: 214, cy: 140, z: 0.9 }],
  ['他跳上战车', 'rage', 6, { cx: 190, cy: 162, z: 1.4 }],
  ['仆人们跟在后面', 'plead', 6, { cx: 206, cy: 160, z: 1.35 }],
  ['先知若吩咐你做一件大事', 'plead', 6, { talk: 1, cx: 222, cy: 166, z: 1.9 }],
  ['乃缦没有回答', 'plead', 6, { talk: 0, cx: 150, cy: 144, z: 2.4 }],
  ['前面有两条路', 'fork', 7, { go: 1, cx: 200, cy: 146, z: 0.95 }],
  ['河不大，水是浑的', 'bank', 7, { off: 1, cx: 196, cy: 168, z: 1.45 }],
  ['他走进水里，沉下去', 'dip1', 8, { cx: 214, cy: 176, z: 1.5 }],
  ['第二次，第三次', 'dipMore', 8, { cx: 170, cy: 160, z: 1.05 }],
  ['第六次起来', 'dip6', 6, { cx: 226, cy: 186, z: 2.5 }],
  ['他沉了下去', 'dip7', 6, { cx: 226, cy: 206, z: 1.8 }],
  ['他站起来，水从手臂上', 'clean', 7, { cx: 230, cy: 184, z: 2.6 }],
  ['他把手翻过来', 'water', 7, { cx: 206, cy: 186, z: 2.3 }],
  ['他没有直接回家', 'thanks', 6, { cx: 236, cy: 156, z: 1.3 }],
  ['现在我知道，除了在以色列', 'thanks', 7, { gift: 1, lid: 1, talk: 1, cx: 238, cy: 170, z: 1.55 }],
  ['「我绝不收。」以利沙说', 'thanksNo', 6, { no: 1, cx: 290, cy: 150, z: 2.3 }],
  ['以利沙的仆人基哈西站在门边', 'thanksNo', 7, { no: 1, lid: 0, cx: 278, cy: 184, z: 1.6 }],
  ['乃缦就求另一样东西', 'earth', 7, { cx: 210, cy: 174, z: 1.5 }],
  ['还有一件事压在他心上', 'rimmon', 8, { bow: 1, cx: 204, cy: 156, z: 1.2 }],
  ['以利沙没有说可以', 'peace', 6, { cx: 268, cy: 154, z: 2 }],
  ['车队往北去了', 'leave', 7, { u: 1, cx: 214, cy: 150, z: 1.15 }],
  ['他心里说，「从他那里', 'leave', 5, { u: 1, cx: 306, cy: 148, z: 2.4 }],
  ['他跑了起来', 'chase', 5, { cx: 214, cy: 164, z: 1.5 }],
  ['乃缦看见有人追来', 'stop', 6, { near: 1, cx: 206, cy: 152, z: 1.15 }],
  ['刚才有两个年轻人', 'stop', 6, { talk: 1, cx: 262, cy: 156, z: 2.3 }],
  ['他说，主人要一他连得', 'stop', 6, { bags: 1, talk: 0, cx: 228, cy: 200, z: 1.7 }],
  ['两个仆人抬着银子', 'carry', 7, { look: 1, cx: 206, cy: 154, z: 1.15 }],
  ['到了山冈，他接过袋子', 'store', 7, { cx: 206, cy: 174, z: 1.6 }],
  ['他进去，站在主人面前', 'face', 6, { cx: 200, cy: 156, z: 1.25 }],
  ['「基哈西，你从哪里来？」', 'face', 5, { ask: 1, cx: 164, cy: 186, z: 2 }],
  ['你的仆人哪里也没有去', 'face', 5, { ask: 1, cx: 262, cy: 172, z: 2.3 }],
  ['那个人从战车上转身', 'stopSeen', 6, { cx: 196, cy: 154, z: 1.2 }],
  ['现在是收银子、收衣服', 'vision', 8, { cx: 206, cy: 144, z: 0.95 }],
  ['所以乃缦的皮肤病', 'faceEnd', 6, { cx: 200, cy: 160, z: 1.5 }],
  ['基哈西的手已经白了', 'faceEnd', 7, { white: 1, cx: 262, cy: 178, z: 2.7 }],
  ['他从那扇门走了出去', 'out', 7, { cx: 206, cy: 160, z: 1.4 }],
  ['往北的路上，两匹骡子', 'mules', 7, { cx: 206, cy: 158, z: 1.2 }],
  ['以利沙身边的门徒', 'crowd', 8, { cx: 206, cy: 156, z: 1.15 }],
]);

const F = FOLK, SNOW = { skin: '#f2ede6', far: '#ddd6cd' }, MORE = {
  ...KINGS_FOLK,
  naamanbare: { ...F.naaman, armour: 0, top: null }, wife: { ...F.woman, cloth: '#7a3f6a', top: '#7a3f6a', shade: '#5c2e50', sash: '#f0b451', edge: '#f4cf7d', wrap: '#c9a0bd', band: '#f4cf7d' },
  maidgirl: { ...F.child, cloth: '#6f9a8a', top: '#6f9a8a', shade: '#55796c', sash: '#c9a26a', bun: 1 },
  aramking: { ...KINGS_FOLK.benhadad }, jking: { ...F.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, jkingtorn: { ...F.man, hair: '#2a1a18', beard: '#2a1a18', top: '#e6d3b4', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 },
  aide: { ...F.servant, cloth: '#b8733a', top: '#8a6a8f', shade: '#93592a', sash: '#4f6f9f', turban: '#e9dcc0' }, aide2: { ...F.servant, cloth: '#8c5f3a', top: '#5f7f7a', shade: '#6d482a', sash: '#e0b060', turban: '#c98a4a' }, aide3: { ...F.servant, cloth: '#a8844a', top: '#a8604a', shade: '#836536', sash: '#4f6f9f', turban: '#d8c9a8' },
  lad: { ...F.servant, gown: 1, cloth: '#a89272', top: '#a89272', shade: '#86725a' }, white: { ...F.gehazi, ...SNOW }, p2: { ...F.man2, cloth: '#7f8f86', top: '#7f8f86', shade: '#63716a' }, p3: { ...F.brother, cloth: '#9a7a5a', top: '#9a7a5a', shade: '#7a5f45' },
};

/** 以利沙从第 2 章起披着以利亚留下的那件外衣：站着、走着就披上，坐下就放在一边。getG 晚一步才拿得到 kings-stage，所以传函数 */
const cloaked = (S, getG) => { const bare = S.person; let on = 0; S.person = (w, x, y, o = {}) => { if (w !== 'elisha' || on || (o.sit ?? 0) > 0.1) return bare(w, x, y, o); on = 1; getG().elijah(x, y, { ...o, who: 'elisha' }); on = 0; }; return S; };
const sets = (K) => {
  const { g } = K, S = cloaked(bibleStage(K, MORE), () => G), G = kingsStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, dust, rock, bush, tree, sheep, blaze } = S;
  const ROAD = (c = '#dcc090') => poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], c);
  const chest = (x, y, k, lid, gold = 0) => put(x, y, k, () => { if (lid > 0.02) { poly([[-24, -20], [24, -20], [24, -20 - 20 * lid], [-24, -20 - 20 * lid]], '#6b4530'); for (let n = 0; n < 7; n++) oval(-18 + n * 6, -21 - (n % 2) * 3, 5, 4, gold ? '#f0b451' : '#dfe3e6'); glow(0, -24, 34, 0.5 * lid, gold ? '255,206,130' : '230,238,255'); } box(-26, -20, 52, 20, '#8a5a3a', 2); if (lid <= 0.02) box(-27, -26, 54, 8, '#7a4a2f', 3); for (const u of [-16, 14]) box(u, -20, 4, 20, '#e0b060'); });
  const sack = (x, y, k = 1, c = '#c9a878') => put(x, y, k, () => { poly([[-11, 0], [-14, -12], [-5, -21], [5, -21], [14, -12], [11, 0]], c); limb([[-5, -20], [5, -20]], '#7a5236', 2.6); poly([[-5, -21], [-8, -28], [8, -28], [5, -21]], c); });
  const mule = (x, y, k, now, { go = 0, face = 1, load = 0 } = {}) => put(x, y, k, () => { S.donkey(0, 0, 1.35, now, { go, c: '#8a6f5c' }); if (load) { limb([[-14, -56], [14, -56]], '#7a5236', 4); for (const u of [-13, 11]) { poly([[u - 13, -52], [u + 12, -52], [u + 14, -26], [u - 15, -26]], '#b08a5a'); poly([[u - 12, -52], [u, -60], [u + 11, -52]], '#6d4a30'); limb([[u - 14, -38], [u + 13, -38]], '#7a5236', 1.6); } } }, 0, face);
  const cart = (x, y, k, now, go = 0, face = 1) => put(x, y, k, () => { mule(56, 0, 0.92, now, { go }); limb([[14, -22], [64, -34]], '#6b4530', 3.4); box(-34, -32, 54, 13, '#8a5436', 2); for (const [u, w] of [[-24, 0], [-2, 1]]) box(u - 9, -50, 20, 18, w ? '#a86a3a' : '#7a4a2f', 2); for (const u of [-24, -2]) box(u - 9, -43, 20, 3, '#e0b060'); const a = go ? now * 5 : 0; oval(-8, -14, 14, 14, '#4a2f24'); oval(-8, -14, 10.6, 10.6, '#c9a878'); for (let n = 0; n < 3; n++) limb([[-8 - Math.cos(a + n * 1.05) * 12, -14 - Math.sin(a + n * 1.05) * 12], [-8 + Math.cos(a + n * 1.05) * 12, -14 + Math.sin(a + n * 1.05) * 12]], '#4a2f24', 2); }, 0, face);
  const SPOTS = [[20, -54, 2.8], [26, -56, 2.2], [11, -68, 2.6], [-3, -66, 3], [1, -57, 2.4]];
  /** 没穿铠甲的乃缦；ill 手臂上的白斑 */
  const bare = (x, y, ill, o = {}) => { person('naamanbare', x, y, { nod: 0.26, h1: [30, -56], h2: [20, -52], ...o }); if (ill > 0.03) fade(ill, () => SPOTS.forEach(([a, b, r]) => oval(x + a, y + b, r, r * 0.8, '#f3e6dc'))); };
  const armour = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, 0], [-14, -18], [-20, -28], [-9, -34], [-3, -28], [3, -28], [9, -34], [20, -28], [14, -18], [13, 0]], '#b8733a'); limb([[-9, -33], [-3, -27], [3, -27], [9, -33]], '#e8cf9a', 2.2); limb([[-13, -8], [13, -8]], '#8c5426', 1.8); limb([[-13, -16], [13, -16]], '#8c5426', 1.8); limb([[-12, 0], [12, 0]], '#e8cf9a', 2.4); });

  /** 亚兰的大厅 */
  const honor = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#4a2f3a', '#8a5a48']); lens(v, 1, () => {
      box(-1600, 24, 3600, 14, '#c98a3c'); for (const x of [-150, 40, 214, 392, 560]) { box(x - 10, 38, 20, 198, '#a8653f'); box(x - 16, 32, 32, 10, '#e0a84a', 2); box(x + 3, 42, 7, 194, '#8c4f30'); } box(100, 70, 66, 90, '#f3d9a4', 2); limb([[133, 70], [133, 160]], '#8c4f30', 3); poly([[100, 160], [166, 160], [196, 238], [86, 238]], 'rgba(255,226,160,.14)');
      flat(236, '#5f3a3a'); poly([[60, 246], [264, 246], [276, 262], [44, 262]], '#2f6b6a'); limb([[52, 260], [270, 260]], '#e0b060', 2); box(262, 228, 160, 14, '#8a5a3a', 1); box(262, 226, 160, 4, '#e0b060'); box(324, 116, 14, 112, '#c98a3c', 3); box(290, 200, 46, 28, '#8f3f3a', 3); box(286, 194, 54, 8, '#e0b060', 3);
      person('aramking', 308, 228, { face: -1, sit: 1, seat: 32, lean: 0.06 + 0.14 * p.send, h1: p.send > 0.4 ? [40, -52] : [28, -60 + Math.sin(now * 1.6) * 2] }); person('naaman', 196, 250, { k: 1.05, nod: 0.2, lean: 0.05, h1: p.send > 0.4 ? [34, -62] : [12, -62], h2: [8, -56] }); if (p.send > 0.4) G.scroll(236, 176, 0.7, 0); person('aide', 90, 246, { h1: [14, -48] }); person('kguard', 384, 240, { face: -1 }); limb([[372, 240], [372, 128]], '#6b4530', 3);
    });
  };
  /** 夜里，一个人解下铠甲 */
  const armor = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#201a34', '#42304a']); lens(v, 1, () => { box(-1600, 232, 3600, 1100, '#2f2438'); box(-1600, 230, 3600, 3, '#5a4258'); for (let n = 0; n < 24; n++) box(-400 + RN[n] * 1200, 30 + RN[n + 30] * 180, 34, 3, 'rgba(20,12,28,.25)', 1); for (const x of [40, 330]) { box(x, 20, 60, 210, '#56304a'); for (let n = 0; n < 4; n++) limb([[x + 8 + n * 15, 22], [x + 8 + n * 15, 228]], '#43243a', 3); } box(100, 92, 54, 140, '#5c3a2a', 2); box(106, 98, 42, 134, '#80553a', 1); G.lampstand(284, 250, 62, now, 1); const o = ramp(p.off, 0.5, 0.9); if (o > 0.5) { bare(206, 250, 1); armour(252, 250); } else person('naaman', 206, 250, { nod: 0.26, h1: [12, -62], h2: [8, -56] }); });
  };
  /** 以利沙家那扇小门 */
  const gate = (mode) => ({ s, now, p }) => {
    const v = cam(p, now), b = Math.sin(now * 1.5) * 0.02, tk = Math.sin(now * 2.6) * 3 * p.talk; sky('day', v, now, { sun: [96, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 190 });
    lens(v, 0.6, () => { S.ridge(206, 10, '#94a068', 0.012, 1); for (let n = -6; n < 10; n++) G.block(n * 54 + RN[n + 20] * 14, 214, 0.8 + RN[n + 30] * 0.2, {}); });
    lens(v, 1, () => {
      box(-1600, 228, 3600, 1100, '#c2a171'); for (let n = 0; n < 34; n++) oval(-500 + RN[n] * 1500, 242 + RN[n + 50] * 50, 14 + RN[n + 90] * 14, 2, '#ab8a5c');
      box(268, 104, 150, 134, '#d8bd92'); box(396, 104, 24, 134, '#b99b70'); box(260, 96, 168, 10, '#b99b70', 2); for (let n = 0; n < 14; n++) box(272 + RN[n + 20] * 110, 114 + RN[n + 30] * 110, 13, 2, '#c4a577', 1); box(364, 150, 16, 16, '#4a352c', 1);
      box(290, 122, 46, 116, '#6d3f27', 1); box(295, 127, 36, 111, '#3f2c26'); const o = p.open; if (o < 0.98) { box(295, 127, 36 * (1 - o), 111, '#94663f', 1); if (o < 0.3) { oval(324 - 36 * o, 186, 2.6, 2.6, '#3a261e'); for (const y of [146, 214]) box(295, y, 36 * (1 - o), 5, '#7a5236'); } } jar(352, 240, 0.8, '#c2713f'); bush(446, 240, 1, '#7f9150');
      if (mode === 'gate') {
        const T = p.turn; G.chariot(20, 250, 0.95, now, { go: 0, face: 1 }); for (const [x, n] of [[-120, 0], [-230, 1]]) cart(x, 250, 1, now, 0); person('aide', lerp(148, 108, T), 236, { h1: [14, -46], step: T > 0.03 && T < 0.97 ? now * 6 : null }); person('aide2', lerp(176, 146, T), 234, { step: T > 0.03 && T < 0.97 ? now * 6 + 1 : null });
        person('naaman', lerp(222, 192, T), 250, { k: 1.05, face: T > 0.3 ? -1 : 1, step: T > 0.03 && T < 0.97 ? now * 6 : null, nod: 0.02 + b - 0.05 * T, lean: 0.12 * T, h1: T > 0.4 ? [30, -74 + Math.sin(now * 5) * 5] : [16, -48], h2: T > 0.4 ? [-10, -46] : undefined }); if (p.msg > 0.05) person('lad', lerp(313, 288, p.msg), 246, { face: -1, k: 0.96, a: cl(p.msg * 4), h1: p.talk > 0.3 ? [28, -56 + tk] : [14, -46] });
      } else {
        const no = p.no, L = p.lid; if (mode === 'thanks') cart(-60, 246, 1, now, 0); person('aide', 122, 240, { h1: [26, -44], h2: [22, -42] }); person('aide3', 92, 246, {}); person('naaman', 208, 250, { k: 1.04, nod: 0.08 + b, lean: 0.08 * (1 - no), h1: mode === 'peace' ? [15, -48] : [32, -52 + tk], h2: [10, -46] }); if (p.gift > 0.3) { chest(166, 262, 0.9, L); chest(244, 264, 0.84, L, 1); poly([[190, 262], [194, 250], [216, 250], [220, 262]], '#8f3f6f'); limb([[194, 254], [217, 254]], '#e0b060', 2); }
        person('elisha', 296, 248, { face: -1, nod: 0.05 + b, h1: no > 0.3 ? [30, -68 + Math.sin(now * 1.6) * 2] : mode === 'peace' ? [28, -62] : [15, -48] }); person('gehazi', 346, 246, { face: -1, nod: 0.12 + 0.14 * no, lean: 0.12 * no, h1: [14, -50], h2: [10, -47] });
      }
    });
  };
  /** 约旦河。人在水里，d 是沉下去多少 0–1 */
  const river = (mode) => ({ s, now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#b9ac86', '#a29870'], y: 176 }); lens(v, 0.7, () => { S.ridge(200, 10, '#8f9a5c', 0.014, 2); for (let n = 0; n < 16; n++) tree(-220 + n * 54 + RN[n] * 18, 208, 0.5 + RN[n + 9] * 0.25, '#6f8a5a', '#587048'); });
    lens(v, 1, () => {
      poly([[-1600, 206], [2000, 206], [2000, 1000], [-1600, 1000]], '#a08f62'); for (let n = 0; n < 10; n++) limb([[-1600, 208 + n * 1.8], [2000, 207 + n * 1.8]], n % 2 ? '#b0a072' : '#93835a', 1.2);
      let d = 0; if (mode === 1) d = ramp(s, 2.4, 3.6) - ramp(s, 4.6, 5.8); if (mode === 2) d = cl(0.5 - 0.72 * Math.cos(now * 2.1)); if (mode === 7) d = ramp(s, 0.6, 2.2);
      const x = mode === 1 ? lerp(150, 226, ramp(s, 0, 2)) : 226, base = mode === 1 ? lerp(238, 262, ramp(s, 0, 2)) : 262, y = base + d * 82, up = mode === 'c' ? 1 : 0;
      if (up) glow(230, 188, 80, 0.45, '255,244,214'); if (d < 0.99) bare(x, y, up ? 0 : 1, up ? { nod: 0.3, h1: [30, -62], h2: [22, -64] } : { step: mode === 1 && s < 2 ? now * 4 : null });
      poly([[-1600, 238], [2000, 238], [2000, 1000], [-1600, 1000]], '#9a8a5e'); for (let n = 0; n < 26; n++) { const q = -300 + ((n * 47 + now * 14) % 1000), w = 238 + (n % 6) * 8 + 3; limb([[q, w], [q + 10, w - 1.6], [q + 24, w]], 'rgba(232,226,190,.5)', 1.6); }
      const k = d > 0.9 ? 1 : 0.6; for (let n = 0; n < 3; n++) { const u = (((now * 0.45 + n / 3) % 1) + 1) % 1; g.beginPath(); g.ellipse(x + 2, 243, 16 + u * 44, 3 + u * 7, 0, 0, 7); g.strokeStyle = `rgba(244,238,206,${0.7 * (1 - u) * k})`; g.lineWidth = 1.8; g.stroke(); } if (d > 0.95 && mode === 7) for (let n = 0; n < 5; n++) oval(222 + n * 4, 240 - (((now * 9 + n * 5) % 9)), 1.8, 1.8, 'rgba(255,250,226,.8)');
      if (up || (d < 0.5 && mode !== 7)) for (let n = 0; n < 9; n++) { const u = (((now * 1.1 + RN[n]) % 1) + 1) % 1; oval(236 + (n % 5) * 5, 202 + u * 34, 1.3, 2.4, `rgba(236,246,248,${0.9 * (1 - u * 0.5)})`); }
      poly([[-1600, 1000], [-1600, 222], [60, 226], [120, 238], [140, 262], [120, 300], [100, 1000]], '#c2a677'); for (let n = 0; n < 9; n++) for (const q of [-4, 0, 4]) limb([[108 + (n % 3) * 9 - Math.floor(n / 3) * 40, 250 + n * 3], [108 + (n % 3) * 9 - Math.floor(n / 3) * 40 + q + Math.sin(now + n) * 1.4, 226 + n * 3]], '#7f9150', 2);
      armour(92, 252, 0.9); for (const [q, who, w] of [[52, 'aide', 0], [22, 'aide2', 5], [-10, 'aide3', 0]]) person(who, q, 246 + w, { nod: 0.05, h1: up ? [26, -78] : [15, -48], h2: up ? [18, -74] : undefined }); G.chariot(-100, 244, 0.85, now, { go: 0, face: 1 });
    });
  };
  /** 追上了车 */
  const stop = (seen) => ({ s, now, p }) => {
    const v = cam(p, now), n1 = seen ? 1 : p.near, bags = seen ? 0 : p.bags; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => {
      ROAD(); cart(-90, 250, 1, now, 0, -1); G.chariot(104, 250, 0.95, now, { go: 0, face: -1 }); person('aide', 146, 238, { h1: bags > 0.3 ? [28, -44] : [14, -46] });
      const nx = lerp(130, 212, seen ? 1 : ramp(s, 0.4, 2.6) * (p.talk + bags > 0.02 ? 0 : n1) + (p.talk + bags > 0.02 ? 1 : 0)); person('naaman', nx, 250, { k: 1.04, step: !seen && nx > 131 && nx < 210 ? now * 6 : null, h1: bags > 0.3 ? [32, -46] : [28, -60], h2: bags > 0.3 ? [24, -42] : undefined, nod: 0.04 });
      const gx = seen || p.talk + bags > 0.02 ? 284 : lerp(392, 284, ramp(s, 0.4, 3)); person('gehazi', gx, 252, { face: -1, step: gx > 286 ? now * 9 : null, lean: gx > 286 ? 0.2 : 0.1, nod: 0.06, h1: p.talk > 0.3 ? [28, -58 + Math.sin(now * 3) * 4] : [18, -50], h2: [-4, -42] }); if (bags > 0.3) { sack(244, 262, 1.15); sack(268, 266, 1.15); poly([[196, 266], [200, 256], [226, 256], [230, 266]], '#8f3f6f'); limb([[200, 260], [227, 260]], '#e0b060', 2); }
      if (seen) { glow(212, 180, 150, 0.35); }
    });
  };
  /** 以利沙屋里 */
  const face = (late) => ({ now, p }) => {
    const v = cam(p, now), b = Math.sin(now * 1.4) * 0.02, W = p.white; G.cottage(v, now, { time: 'dusk', fire: 0.5, lamp: 1 }); lens(v, 1, () => { G.stool(150, 250); person('elisha', 154, 250, { sit: 1, seat: 24, nod: 0.02 + b, h1: late && W < 0.3 ? [34, -58] : p.ask > 0.4 ? [28, -50] : [18, -40] }); const o = { face: -1, nod: 0.05 + 0.28 * p.hang + 0.06 * W, h1: W > 0.05 ? [30, lerp(-50, -58, W)] : [14, -46], h2: W > 0.05 ? [22, -50] : [10, -44] }; if (W < 0.98) person('gehazi', 270, 252, o); if (W > 0.02) person('white', 270, 252, { ...o, a: W }); });
  };

  return {
    parade({ now, p }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { ['man', 'woman', 'elder', 'woman2', 'man2', 'child'].forEach((q, n) => person(q, 42 + n * 40 + (n > 3 ? 90 : 0), 234, { k: q === 'child' ? 0.62 : 0.86, face: n > 2 ? -1 : 1, h1: [16, -92 + Math.sin(now * 4 + n) * 5], h2: n % 2 ? [-8, -86] : undefined })); G.chariot(158, 262, 1.1, now * 0.5, { go: 1, rider: () => person('naaman', 0, 0, { k: 1.02, h1: [22, -54], h2: [18, -50] }) }); for (const [x, q] of [[10, 0], [-34, 1], [-78, 2]]) { person('kguard', x, 262, { step: now * 5 + q, h1: [14, -56] }); limb([[x + 14, 262], [x + 14, 140]], '#6b4530', 3); poly([[x + 10, 142], [x + 14, 126], [x + 18, 142]], '#c9ced2'); } }); },
    honor, honorTell: honor, armor, armorLate: armor,
    /** 小女孩和女主人 */
    girl({ now, p }) { const v = cam(p, now), t = p.talk; S.wash(['#8a5f58', '#c98f68']); lens(v, 1, () => { box(-1600, 26, 3600, 10, '#6b3f3a'); box(254, 62, 84, 96, '#f6dfae', 3); for (const x of [282, 310]) limb([[x, 62], [x, 158]], '#8c5a44', 3); poly([[254, 158], [338, 158], [280, 260], [160, 260]], 'rgba(255,236,190,.16)'); box(30, 28, 54, 206, '#7a3f5f'); for (let n = 0; n < 4; n++) limb([[38 + n * 13, 30], [38 + n * 13, 232]], '#5f2f4a', 3); flat(234, '#7a4f42'); poly([[70, 248], [320, 248], [336, 264], [54, 264]], '#8f3f4a'); limb([[62, 262], [330, 262]], '#e0b060', 2); G.stool(158, 250); box(140, 220, 36, 8, '#e0b060', 3); person('wife', 160, 250, { sit: 1, seat: 30, nod: t > 0.4 ? 0.02 : 0.32, h1: t > 0.4 ? [20, -44] : [16, -70], h2: [14, -40] }); person('maidgirl', 246, 252, { k: 0.66, face: -1, nod: t > 0.4 ? -0.12 : 0.18, h1: t > 0.4 ? [26, -66 + Math.sin(now * 2.6) * 3] : [28, -58], h2: t > 0.4 ? [12, -50] : [24, -54] }); if (t < 0.4) { poly([[212, 212], [240, 212], [235, 222], [217, 222]], '#e0b060'); oval(226, 212, 14, 3.4, '#9ac0cc'); } else { poly([[262, 238], [290, 238], [285, 250], [267, 250]], '#e0b060'); oval(276, 238, 14, 3.4, '#9ac0cc'); } }); },
    load({ now, p }) { const v = cam(p, now); G.street(v, now, { time: 'dawn' }); lens(v, 1, () => { cart(326, 246, 1, now, 0); cart(20, 246, 1, now, 0); person('naaman', 132, 250, { k: 1.04, h1: [32, -60] }); chest(196, 258, 1.1, 1); chest(254, 262, 1.1, 1, 1); person('aide2', 226, 244, { lean: 0.3, nod: 0.1, h1: [30, -44 + Math.sin(now * 2) * 3], h2: [24, -40] }); person('aide3', 290, 250, { h1: [22, -54], h2: [18, -52] }); poly([[298, 196], [328, 196], [331, 206], [295, 206]], '#8f3f6f'); poly([[300, 188], [326, 188], [328, 196], [298, 196]], '#3f8f8a'); limb([[298, 201], [329, 201]], '#e0b060', 1.8); }); },
    ...Object.fromEntries(['letter', 'envoy'].map((id) => [id, ({ now, p }) => {
      const v = cam(p, now), R = ramp(p.tear, 0.4, 0.8), q = Math.sin(now * 11) * 0.8; G.ivory(v, now, { time: 'day' }); lens(v, 1, () => { const st = R > 0.5 || p.fear > 0.3; person(R > 0.5 ? 'jkingtorn' : 'jking', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, lean: 0.08, nod: st ? 0.05 : 0.24, h1: st ? [26, -62 + q] : [26, -60 + q * 0.6], h2: st ? [-6, -58] : [22, -56 + q * 0.6] }); if (!st) G.scroll(IVORY.seat - 32, 160 + q * 0.6, 0.8, 1); else { G.scroll(268, 240, 0.8, 0.8, 0.12); limb([[IVORY.seat - 5, 160], [IVORY.seat - 8, 184]], '#a26a44', 5); poly([[IVORY.seat - 28, 164], [IVORY.seat - 24, 162], [IVORY.seat - 20, 186], [IVORY.seat - 30, 182]], '#7c4a8c'); }
        if (id === 'letter') { person('naaman', 96, 246, { k: 1.04, h1: [15, -48], nod: 0.04 }); person('aide', 56, 242, {}); person('courtier', 226, 242, { face: p.fear > 0.3 ? 1 : 1, nod: 0.1, h1: st ? [22, -72] : [14, -46] }); person('courtier2', 178, 238, { nod: 0.1 }); if (p.fear > 0.3) for (const x of [-10, 412]) { person('northguard', x, 246, { face: x > 200 ? -1 : 1 }); } } else { person('courtier', 118, 238, { nod: 0.08 }); person('lad', 200, 248, { h1: [30, -58 + Math.sin(now * 2.6) * 3], nod: 0.02 }); } });
    }])),
    gate: gate('gate'), thanks: gate('thanks'), thanksNo: gate('thanksNo'), peace: gate('peace'),
    /** 他心里想好的那个样子 */
    dream({ now, p }) { const v = cam(p, now), a = now * 1.6; S.wash(['#6f4a7a', '#d98a6a', '#f6cf90']); lens(v, 1, () => { for (let n = 0; n < 9; n++) oval(-140 + n * 90, 236 + Math.sin(n) * 8, 90, 18, 'rgba(255,240,214,.35)'); S.above(232, 226, 0.8, now); flat(246, '#e0a87a'); person('elisha', 248, 248, { k: 1.12, face: -1, nod: -0.08, h1: [32 + Math.cos(a) * 9, -74 + Math.sin(a) * 9], h2: [-14, -88] }); for (let n = 0; n < 7; n++) { const u = a - n * 0.2; oval(211 - Math.cos(u) * 10, 164 + Math.sin(u) * 10, 3 - n * 0.3, 3 - n * 0.3, `rgba(255,246,214,${0.8 - n * 0.1})`); } bare(166, 250, 1, { nod: 0.05, h1: [34, -60], h2: [24, -56] }); }); },
    /** 大马士革的两条河 */
    rivers({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 40, 16], hills: null }); lens(v, 0.4, () => { poly([[-1500, 400], [-300, 150], [-60, 60], [40, 96], [150, 24], [300, 110], [420, 70], [700, 160], [1900, 400]], '#8fa6b4'); poly([[110, 58], [150, 24], [204, 60], [176, 56], [152, 66], [132, 54]], '#f3f3ee'); poly([[-84, 74], [-60, 60], [-20, 76], [-44, 82]], '#f3f3ee'); }); lens(v, 0.7, () => { S.ridge(196, 12, '#7fa05f', 0.012, 1); for (let n = 0; n < 15; n++) G.block(80 + n * 17, 196 - (n % 3) * 9, 0.62, { c: ['#f1e6cf', '#e6d6b4', '#d9c094'][n % 3] }); for (const x of [120, 230, 300]) { box(x, 140, 14, 52, '#e6d6b4'); box(x - 3, 134, 20, 8, '#c4ac84', 1); } }); lens(v, 1, () => { flat(212, '#86a85c'); for (const [a, b, c, w] of [[90, 60, -70, 1], [300, 330, 480, 1]]) { poly([[a, 212], [a + 22, 212], [b + 90, 300], [c + 130, 420], [c - 60, 420], [b - 40, 300]], '#4f9ab8'); for (let n = 0; n < 9; n++) { const y = 220 + ((n * 11 + now * 9) % 96), x = lerp(a + 10, b + 24, (y - 212) / 88); limb([[x - 10, y], [x, y - 1.6], [x + 12, y]], 'rgba(240,250,250,.75)', 1.8); } } for (const [x, y, k] of [[30, 228, 0.9], [200, 236, 1.1], [262, 224, 0.7], [440, 232, 1], [-90, 240, 1.1]]) S.palm(x, y, k, now); for (const [x, y] of [[170, 248], [236, 250], [16, 252], [270, 262]]) bush(x, y, 0.8, '#5f8f4a'); }); },
    rage({ now, p }) { const v = cam(p, now), X = (x) => ((((x + now * 170) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { ROAD(); for (let n = 0; n < 7; n++) rock(X(n * 130), 236 + (n % 2) * 44, 0.4 + RN[n] * 0.5); G.chariot(224, 254, 1.1, now, { go: 1, face: -1, rider: () => person('naaman', 0, 0, { lean: 0.22, h1: [24, -66], h2: [18, -58] }) }); person('aide', 330, 252, { face: -1, step: now * 10, lean: 0.26 }); person('aide2', 372, 248, { face: -1, step: now * 10 + 1.4, lean: 0.26 }); for (let n = 0; n < 9; n++) { const u = (((now * 0.9 + RN[n]) % 1) + 1) % 1; oval(250 + u * 90, 250 - u * 26 * RN[n + 9], 6 + u * 14, 4 + u * 8, `rgba(236,210,160,${0.5 * (1 - u)})`); } }); },
    plead({ now, p }) { const v = cam(p, now), t = p.talk; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { ROAD(); G.chariot(160, 256, 1.1, now, { go: 0, face: -1, rider: () => person('naaman', 0, 0, { nod: 0.24, h1: [22, -52], h2: [18, -50] }) }); person('aide', 224, 254, { face: -1, nod: -0.1, h1: [30, -62 + Math.sin(now * 2.6) * 4 * t], h2: [12, -48] }); person('aide2', 270, 250, { face: -1, nod: 0.12, h1: [15, -48] }); person('aide3', 308, 254, { face: -1, nod: 0.14, h1: [14, -46] }); }); },
    /** 岔路 */
    fork({ s, now, p }) { const v = cam(p, now), u = ramp(s, 1.8, 6.6); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { flat(214, '#a9a86a'); poly([[190, 330], [236, 330], [214, 262], [120, 222], [-40, 212], [-60, 217], [96, 232], [176, 270]], '#dcc090'); poly([[190, 330], [236, 330], [240, 270], [300, 244], [366, 232], [362, 226], [284, 236], [206, 262]], '#dcc090'); poly([[330, 226], [900, 214], [900, 250], [420, 244]], '#a08f62'); for (let n = 0; n < 6; n++) limb([[372 + n * 30, 232 + (n % 3) * 4], [388 + n * 30, 231 + (n % 3) * 4]], 'rgba(240,234,200,.7)', 1.6); for (let n = 0; n < 8; n++) tree(330 + n * 30, 222 - (n % 2) * 3, 0.36, '#5f7f4a', '#4a663a'); for (const [x, y, k] of [[100, 250, 0.9], [196, 238, 0.7], [326, 268, 1]]) rock(x, y, k); const x = lerp(212, 318, u), y = lerp(282, 240, u), k = lerp(0.62, 0.34, u); G.chariot(x, y, k, now, { go: u > 0.02 && u < 0.98 ? 1 : 0, face: 1, rider: () => person('naaman', 0, 0, { h1: [22, -52] }) }); person('aide', x - 40 * k * 1.6, y, { k, step: u > 0.02 ? now * 7 : null }); person('aide2', x - 74 * k * 1.6, y + 1, { k, step: u > 0.02 ? now * 7 + 1 : null }); }); },
    /** 河边解下铠甲 */
    bank({ s, now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#b9ac86', '#a29870'], y: 176 }); lens(v, 0.7, () => { S.ridge(200, 10, '#8f9a5c', 0.014, 2); for (let n = 0; n < 16; n++) tree(-220 + n * 54 + RN[n] * 18, 208, 0.5 + RN[n + 9] * 0.25, '#6f8a5a', '#587048'); }); lens(v, 1, () => { flat(208, '#a08f62'); for (let n = 0; n < 24; n++) { const q = -300 + ((n * 47 + now * 14) % 1000), w = 214 + (n % 7) * 9; limb([[q, w], [q + 10, w - 1.6], [q + 24, w]], 'rgba(232,226,190,.5)', 1.6); } poly([[-1600, 1000], [-1600, 224], [230, 228], [290, 240], [310, 264], [290, 1000]], '#c2a677'); for (let n = 0; n < 7; n++) for (const q of [-4, 0, 4]) limb([[284 + (n % 3) * 9, 246 + n * 5], [284 + (n % 3) * 9 + q + Math.sin(now + n) * 1.4, 218 + n * 5]], '#7f9150', 2); const o = ramp(p.off, 0.5, 0.9); rock(246, 258, 1.3); if (o > 0.5) { bare(200, 252, 1, { nod: 0.2 }); armour(246, 232, 0.86); } else person('naaman', 200, 252, { nod: 0.24, h1: [12, -62], h2: [8, -56] }); for (const [x, q, w] of [[116, 'aide', 0], [80, 'aide2', 6], [44, 'aide3', 0]]) person(q, x, 246 + w, { nod: 0.06, h1: [14, -46] }); G.chariot(-60, 246, 0.9, now, { go: 0 }); }); },
    dip1: river(1), dipMore: river(2), dip6: river(6), dip7: river(7), clean: river('c'),
    /** 家里那个小女孩的手 */
    water({ now, p }) { const v = cam(p, now), q = Math.sin(now * 2.2) * 1.4; S.wash(['#8a5f58', '#d9a070']); lens(v, 1, () => { flat(236, '#7a4f42'); glow(210, 196, 130, 0.5); box(262, 60, 60, 90, '#f6dfae', 3); limb([[292, 60], [292, 150]], '#8c5a44', 3); person('maidgirl', 186, 252, { k: 0.86, step: now * 3, nod: 0.14, h1: [28, -56], h2: [22, -54] }); poly([[196, 198 + q], [232, 198 + q], [226, 212 + q], [202, 212 + q]], '#e0b060'); oval(214, 198 + q, 18, 4.4, '#9ac0cc'); limb([[204, 197 + q], [214, 198.6 + q], [224, 197 + q]], 'rgba(255,255,255,.7)', 1.2); oval(209, 205 + q, 4, 4, '#b57c55'); oval(203, 208 + q, 3.6, 3.6, '#b57c55'); }); },
    /** 两匹骡子驮的土 */
    earth({ now, p }) { const v = cam(p, now), q = Math.sin(now * 2.4); G.hills(v, now, { time: 'day' }); lens(v, 1, () => { mule(96, 252, 1.05, now, { load: 1 }); mule(316, 250, 1.05, now, { load: 1, face: -1 }); poly([[176, 264], [196, 246], [222, 242], [246, 252], [256, 264]], '#7a5236'); poly([[186, 262], [202, 250], [222, 247], [238, 256]], '#8f6444'); person('aide2', 182, 252, { lean: 0.44 + q * 0.08, nod: 0.1, h1: [30, -30 + q * 5], h2: [18, -44] }); limb([[190, 196 + q * 3], [218, 238 + q * 5]], '#8a5a34', 3); oval(220, 240 + q * 5, 8, 5, '#a8a29a', 0.6); person('naaman', 256, 250, { k: 1.04, face: -1, lean: 0.14, nod: 0.12, h1: [24, -42], h2: [18, -40] }); oval(232, 206, 7, 4, '#7a5236'); for (let n = 0; n < 6; n++) { const u = (((now * 0.8 + RN[n]) % 1) + 1) % 1; oval(228 + RN[n + 9] * 8, 210 + u * 34, 1.3, 1.3, `rgba(110,72,46,${1 - u})`); } }); },
    /** 临门的庙：王扶着他的手弯下腰 */
    rimmon({ now, p }) { const v = cam(p, now), B = p.bow; S.wash(['#241a30', '#5a3440']); lens(v, 1, () => { for (const x of [-120, 20, 390, 530]) { box(x - 13, 20, 26, 216, '#7a4a4a'); box(x - 20, 14, 40, 12, '#c98a3c', 2); } flat(234, '#3a2634'); box(270, 214, 96, 22, '#8a5a4a', 2); box(284, 200, 68, 16, '#a06a50', 2); glow(318, 130, 110, 0.4); poly([[296, 200], [300, 116], [336, 116], [340, 200]], '#c98a3c'); box(294, 150, 48, 6, '#8c5a24'); oval(318, 100, 15, 17, '#c98a3c'); poly([[300, 94], [304, 70], [332, 70], [336, 94]], '#e0a84a'); for (const e of [-1, 1]) limb([[318 + e * 14, 82], [318 + e * 24, 72], [318 + e * 22, 60]], '#e0a84a', 4); limb([[306, 126], [286, 112], [284, 92]], '#c98a3c', 8); for (const x of [256, 380]) { limb([[x, 236], [x, 206]], '#8a5a3a', 4); oval(x, 204, 12, 4, '#a8653f'); blaze(x, 203, 13, 16, now, 0.7); } person('aramking', 152, 248, { lean: 0.62 * B, nod: 0.3 * B, h1: [lerp(24, 34, B), lerp(-52, -36, B)], h2: [14, -44] }); person('naaman', 200, 254, { k: 1.04, lean: 0.56 * B, nod: 0.34 * B, h1: [14, lerp(-46, -30, B)], h2: [-10, lerp(-48, -38, B)] }); }); },
    /** 门口看着车队走远 */
    leave({ s, now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { poly([[-1600, 224], [120, 232], [420, 246], [420, 272], [60, 246], [-1600, 234]], '#dcc090'); const u = p.u; for (let n = 0; n < 4; n++) { const x = lerp(190, 118, u) - n * 46, k = 0.44; if (n === 0) cart(x, 238, k, now, 1, -1); else if (n === 1) G.chariot(x, 236, k, now, { face: -1, rider: () => person('naaman', 0, 0, {}) }); else cart(x, 235, k, now + n, 1, -1); } box(316, 60, 200, 178, '#d8bd92'); box(308, 52, 220, 10, '#b99b70', 2); for (let n = 0; n < 9; n++) box(388 + RN[n] * 90, 72 + RN[n + 30] * 150, 13, 2, '#c4a577', 1); box(330, 116, 52, 122, '#6d3f27', 1); box(335, 121, 42, 117, '#3f2c26'); person('gehazi', 322, 250, { face: -1, lean: 0.1, nod: -0.02, h1: [18, -60 + Math.sin(now * 3) * 1.5], h2: [13, -56] }); }); },
    chase({ now, p }) { const v = cam(p, now), X = (x) => ((((x + now * 130) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { ROAD(); for (let n = 0; n < 7; n++) rock(X(n * 130), 236 + (n % 2) * 44, 0.4 + RN[n] * 0.5); cart(66, 236, 0.4, now, 1, -1); G.chariot(20, 235, 0.4, now, { face: -1, rider: () => person('naaman', 0, 0, {}) }); person('gehazi', 246, 254, { face: -1, step: now * 11, lean: 0.42, nod: -0.16, h1: [22 + Math.sin(now * 11) * 10, -58], h2: [-14 - Math.sin(now * 11) * 8, -54] }); for (let n = 0; n < 6; n++) { const u = (((now * 1.1 + RN[n]) % 1) + 1) % 1; oval(262 + u * 54, 252 - u * 12, 4 + u * 9, 3 + u * 5, `rgba(236,210,160,${0.5 * (1 - u)})`); } }); },
    stop: stop(0), stopSeen: stop(1),
    /** 银子抬在前面 */
    carry({ s, now, p }) { const v = cam(p, now), L1 = s > 2.6 && s < 6, fx = L1 ? -60 : 0, X = (x) => ((((x - now * 34) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'dusk', village: 1 }); lens(v, 1, () => { poly([[-1600, 262], [80, 252], [500, 226], [2000, 210], [2000, 900], [-1600, 900]], '#b98a5e'); for (let n = 0; n < 6; n++) { const x = X(n * 150); rock(x, 268 - x * 0.05, 0.4 + RN[n] * 0.5, '#94705e', '#785848'); } for (const [x, q, o] of [[286, 'aide', 0], [220, 'aide3', 1.4]]) { const y = 256 - (x - 80) * 0.062; person(q, x, y, { step: now * 5 + o, lean: 0.16, nod: 0.08, h1: [10, -86], h2: [-12, -84] }); sack(x - 6, y - 78, 1.2); } person('gehazi', 130, 254, { step: L1 ? null : now * 5 + 0.7, face: L1 ? -1 : 1, nod: 0, h1: [22, -52], h2: [18, -48] }); poly([[148 + fx, 196], [172 + fx, 196], [175 + fx, 206], [145 + fx, 206]], '#8f3f6f'); poly([[149 + fx, 189], [171 + fx, 189], [173 + fx, 196], [147 + fx, 196]], '#3f8f8a'); }); },
    /** 藏好 */
    store({ s, now, p }) { const v = cam(p, now), u = ramp(s, 1, 4); G.cottage(v, now, { time: 'dusk', fire: 0, lamp: 0 }); lens(v, 1, () => { poly([[232, 244], [330, 244], [326, 226], [236, 226]], '#6b4a36'); sack(256, 246, 1.2); sack(lerp(238, 284, u), lerp(210, 248, u), 1.2); person('gehazi', lerp(212, 226, u), 254, { lean: lerp(0.12, 0.5, u) * (1 - ramp(s, 5, 6.4) * 0.8), nod: 0.14, h1: [lerp(26, 42, u), lerp(-52, -26, u)], h2: [lerp(22, 36, u), lerp(-48, -24, u)] }); if (u > 0.6) { poly([[300, 252], [330, 252], [334, 240], [296, 240]], '#8f3f6f'); poly([[300, 240], [330, 240], [328, 232], [302, 232]], '#3f8f8a'); } else { poly([[176, 256], [204, 256], [206, 246], [174, 246]], '#8f3f6f'); } const o = ramp(s, 2, 6); person('aide', lerp(44, 14, o), 238, { k: 0.8, face: -1, step: now * 5, a: 1 - ramp(s, 4, 6) }); }); },
    face: face(0), faceEnd: face(1),
    /** 银子换得来的东西 */
    vision({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [204, 118, 20], hills: ['#7f5a5f', '#6b4a52'] }); lens(v, 0.8, () => { flat(208, '#8a7a4a'); for (let r = 0; r < 2; r++) for (let n = 0; n < 12; n++) tree(-160 + n * 34 + r * 14, 212 + r * 10, 0.5, '#7f8a5a', '#667048'); }); lens(v, 1, () => { flat(228, '#9a7a4a'); for (let n = 0; n < 5; n++) G.vine(276 + n * 46, 246, 0.9, 1, undefined, now); for (let n = 0; n < 9; n++) sheep(40 + n * 26, 250 + (n % 3) * 8, 0.7, now + n, '#f2ead9', n % 2 ? 1 : -1, 1); S.house(150, 238, 1.05, 0); S.house(214, 236, 0.8, 0); for (const x of [-60, -10]) put(x, 252, 1, () => { for (const u of [-18, -10, 12, 20]) limb([[u, -24], [u, 0]], '#7a4a34', 5); oval(0, -32, 27, 13, '#94603f'); oval(29, -38, 9, 8, '#94603f'); limb([[30, -45], [38, -52]], '#f1e6cf', 2.6); }); chest(200, 268, 1, 1); }); },
    /** 白了的人走出那扇门 */
    out({ s, now, p }) { const v = cam(p, now), u = ramp(s, 1, 6.6); sky('dusk', v, now, { sun: [80, 128, 19], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { flat(228, '#a06a50'); box(236, 70, 260, 168, '#a8684e'); box(228, 62, 280, 10, '#8a4f3c', 2); box(280, 116, 58, 122, '#5c2f24', 1); box(286, 122, 46, 116, '#f0b060'); glow(308, 190, 90, 0.4); sack(318, 236, 0.9); sack(300, 237, 0.9); poly([[286, 238], [332, 238], [300, 292], [190, 292]], 'rgba(255,206,130,.25)'); person('white', lerp(276, 150, u), 252, { face: -1, step: u > 0.01 && u < 0.98 ? now * 4 : null, nod: 0.36, h1: [18, -50], h2: [14, -48] }); }); },
    mules({ now, p }) { const v = cam(p, now), X = (x) => ((((x + now * 30) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { ROAD('#d3a07a'); for (let n = 0; n < 6; n++) rock(X(n * 150), 234 + (n % 2) * 46, 0.5 + RN[n] * 0.5, '#94705e', '#785848'); G.chariot(112, 252, 0.9, now * 0.4, { face: -1, rider: () => person('naaman', 0, 0, { h1: [22, -52] }) }); mule(196, 254, 1, now * 0.7, { go: 1, face: -1, load: 1 }); mule(278, 254, 1, now * 0.7 + 1, { go: 1, face: -1, load: 1 }); person('aide2', 336, 252, { face: -1, step: now * 4 }); dust(266, now, 0.12); }); },
    /** 门徒挤满了住处，有人指着河边的树 */
    crowd({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0 }); lens(v, 0.8, () => { poly([[250, 214], [1200, 206], [1200, 226], [300, 228]], '#7f9aa0'); for (let n = 0; n < 9; n++) tree(262 + n * 30, 214 - (n % 2) * 3, 0.62, '#5f7f4a', '#4a663a'); }); lens(v, 1, () => { S.house(52, 240, 1.9, 0); ['prophet', 'p2', 'p3', 'man', 'brother2', 'prophet', 'p3'].forEach((q, n) => person(q, [22, 60, 98, 126, 156, 184, 82][n], [246, 250, 244, 254, 246, 254, 260][n], { k: 0.86, nod: 0.05 * (n % 3), h1: n === 5 ? [34, -74] : [14, -46] })); person('elisha', 236, 252, { k: 0.95, face: -1, nod: 0.05, h1: [15, -48] }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
