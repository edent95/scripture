// 《撒母耳记上》第 8 章，「讲成故事」的写法：撒母耳老了，长老们来要一个王；他警告说「他要拿去」，一户人家的院子一趟一趟被搬空；他们还是要。
// 撒母耳的家在左，长老们从右边来，全章一致。王只是比方里的王，不是哪一个人。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const HOME = { cx: 230, cy: 160, z: 1.1, arr: 0, stand: 0, ask: 0, point: 0, away: 0, up: 0, warn: 0, wave: 0 };
const YARD = { cx: 200, cy: 156, z: 1.05 };
const START = {
  slope: { cx: 200, cy: 150, z: 1 }, gate: { cx: 200, cy: 160, z: 1.2, bag: 0, out: 0 },
  home: HOME, homeTalk: { ...HOME, arr: 1, stand: 1 }, homeWarn: { ...HOME, arr: 1, stand: 1, cx: 170 }, homeCry: { ...HOME, arr: 1, stand: 1, up: 0.2 }, homeEnd: { ...HOME, arr: 1, stand: 1, cx: 150, z: 1.5 },
  pray: { cx: 200, cy: 150, z: 1.1, light: 0, head: 0, arms: 0 }, prayLate: { cx: 190, cy: 160, z: 1.7, light: 0.1, head: 0.2, arms: 0 },
  king: { cx: 200, cy: 150, z: 1 }, kingClose: { cx: 260, cy: 150, z: 1.5 },
  exodus: { cx: 200, cy: 150, z: 1 }, idol: { cx: 200, cy: 160, z: 1.2 },
  yard: YARD, yardLand: YARD, yardEmpty: { ...YARD, z: 1.3 }, run: { cx: 300, cy: 170, z: 1.8 }, work: { cx: 200, cy: 156, z: 1.05 }, bake: { cx: 200, cy: 160, z: 1.2 }, supper: { cx: 200, cy: 190, z: 1.2 }, cry: { cx: 200, cy: 150, z: 1.4 },
  thunder: { cx: 200, cy: 150, z: 1.2 }, roads: { cx: 200, cy: 150, z: 1.05, go: 0 },
};
export const BEATS = chain(START, [
  ['拉玛城里那段上坡路', 'slope', 7, { cx: 214, cy: 150, z: 1.35 }],
  ['他立了两个儿子做士师', 'gate', 6, { cx: 236, cy: 160, z: 1.7 }],
  ['两兄弟坐在断案的位子上', 'gate', 6, { cx: 170, cy: 156, z: 1.2 }],
  ['先递过来一个小袋子', 'gate', 6, { bag: 1, cx: 276, cy: 184, z: 2.5 }],
  ['她空着手走出城门', 'gate', 7, { bag: 1, out: 1, cx: 128, cy: 160, z: 1.2 }],
  ['撒母耳的门外站满了人', 'home', 7, { arr: 1, cx: 240, cy: 150, z: 0.95 }],
  ['领头的说', 'home', 6, { arr: 1, stand: 1, ask: 1, cx: 214, cy: 168, z: 1.6 }],
  ['撒母耳没有出声', 'home', 5, { ask: 0, cx: 128, cy: 160, z: 2.3 }],
  ['请为我们立一个王来治理我们', 'home', 6, { ask: 1, point: 1, cx: 262, cy: 164, z: 1.45 }],
  ['别的国家有王，站在战车上', 'king', 8, { cx: 220, cy: 152, z: 1.2 }],
  ['以色列从来没有过', 'homeTalk', 5, { cx: 150, cy: 168, z: 1.8 }],
  ['是他们不要他了吗', 'homeTalk', 6, { cx: 136, cy: 158, z: 2.6 }],
  ['他没有骂人，也没有答应', 'homeTalk', 6, { away: 1, cx: 170, cy: 156, z: 1.15 }],
  ['坛边只有他一个人', 'pray', 7, { cx: 200, cy: 146, z: 1 }],
  ['你都听他们的。」耶和华说', 'pray', 7, { light: 1, cx: 190, cy: 150, z: 1.2 }],
  ['撒母耳抬起头', 'pray', 5, { head: 1, cx: 172, cy: 176, z: 2.2 }],
  ['因为他们不是厌弃你', 'pray', 7, { cx: 200, cy: 130, z: 1.05 }],
  ['耶和华说起很久以前', 'exodus', 8, { cx: 220, cy: 150, z: 1.15 }],
  ['一次又一次转过身去拜别的', 'idol', 7, { cx: 232, cy: 164, z: 1.5 }],
  ['在坛边站了很久', 'prayLate', 6, { light: 0.35, cx: 196, cy: 150, z: 1.1 }],
  ['长老们还等在外面', 'homeWarn', 6, { cx: 210, cy: 156, z: 1.1 }],
  ['要做你们王的人会这样行事', 'homeWarn', 6, { warn: 1, cx: 150, cy: 166, z: 1.8 }],
  ['一个父亲，一个儿子，一个女儿', 'yard', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['王的人头一次来', 'yard', 7, { cx: 224, cy: 164, z: 1.4 }],
  ['撒母耳说，「放在他的战车和骑兵里', 'run', 7, { cx: 236, cy: 162, z: 1.2 }],
  ['有的替他打造兵器', 'work', 7, { cx: 210, cy: 160, z: 1.2 }],
  ['第二次来，带走了女儿', 'yard', 6, { cx: 214, cy: 166, z: 1.5 }],
  ['做调制香膏的', 'bake', 7, { cx: 206, cy: 168, z: 1.5 }],
  ['摆了三只碗', 'supper', 7, { cx: 198, cy: 212, z: 1.75 }],
  ['第三次来，是为了地', 'yardLand', 7, { cx: 250, cy: 156, z: 1.25 }],
  ['也要抽走十分之一', 'yardLand', 6, { cx: 220, cy: 172, z: 1.6 }],
  ['驴也牵走了', 'yardLand', 7, { cx: 244, cy: 160, z: 1.25 }],
  ['能带走的，只剩下他自己', 'yardEmpty', 8, { cx: 200, cy: 152, z: 1 }],
  ['那一天耶和华却不回答你们', 'cry', 8, { cx: 200, cy: 146, z: 1.1 }],
  ['撒母耳讲完了，看着他们', 'homeCry', 5, { up: 0, cx: 190, cy: 162, z: 1.45 }],
  ['不，我们一定要有一个王管着我们', 'homeCry', 6, { up: 1, cx: 272, cy: 158, z: 1.6 }],
  ['后面的人都跟着喊', 'homeCry', 6, { up: 1, cx: 262, cy: 146, z: 0.95 }],
  ['出来在我们前面', 'kingClose', 6, { cx: 236, cy: 150, z: 1.15 }],
  ['撒母耳想起米斯巴那一天', 'thunder', 9, { cx: 210, cy: 146, z: 1 }],
  ['一句一句说给耶和华听', 'prayLate', 6, { light: 0.2, arms: 1, cx: 176, cy: 170, z: 1.7 }],
  ['为他们立一个王。」', 'prayLate', 6, { light: 1, arms: 1, cx: 200, cy: 136, z: 1.05 }],
  ['你们各人回自己的城去吧', 'homeEnd', 6, { wave: 1, cx: 190, cy: 160, z: 1.3 }],
  ['长老们走了', 'roads', 7, { go: 0.55, cx: 230, cy: 146, z: 1.15 }],
  ['撒母耳一个人站在路口', 'roads', 9, { go: 1, cx: 190, cy: 150, z: 0.95 }],
]);

const F = FOLK;
const MORE = {
  sammid: { ...FOLK.samuel, hair: '#5a4638', beard: '#6b5546' },
  joel: { ...F.brother, cloth: '#8f6a9a', top: '#8f6a9a', shade: '#6e4f78', sash: '#e0b060', edge: '#f4cf7d' }, abijah: { ...F.brother2, cloth: '#c08a3e', top: '#c08a3e', shade: '#98692a', sash: '#7a2f4a', edge: '#f4cf7d' },
  rich: { ...F.man, cloth: '#3f7f8a', top: '#3f7f8a', shade: '#2e6069', sash: '#f0b451', turban: '#d9b060', edge: '#f4cf7d' }, widow: { ...F.woman, cloth: '#6b6470', top: '#6b6470', shade: '#504a56', sash: '#8d8590', wrap: '#8d8590', band: '#504a56' },
  elderB: { ...F.elder, cloth: '#7a8a6a', top: '#7a8a6a', shade: '#5d6c50', sash: '#c98a4a', wrap: '#e2d6ba', band: '#5d6c50' }, elderC: { ...F.man, cloth: '#a8684a', top: '#a8684a', shade: '#854e36', sash: '#e6d3a0', wrap: '#e6d8b4', band: '#854e36', beard: '#8a8078' },
  aking: { ...F.pharaoh, cloth: '#5f3f8f', top: '#5f3f8f', shade: '#482e6f', sash: '#f0b451', wrap: undefined, band: undefined, crown: 1, beard: '#17131a' },
  dad: { ...F.man, cloth: '#5f8a78', top: '#5f8a78', shade: '#476b5c', sash: '#e6d3a0' }, son: { ...F.servant, cloth: '#e0b060', top: '#e0b060', shade: '#bd8d3d', sash: '#8a5a34' }, girl: { ...F.woman2, cloth: '#d07a5a', top: '#d07a5a', shade: '#ab5d42', sash: '#f4dca0', wrap: '#f0c4a4', band: '#d07a5a' },
};
const ROBE = ['#9a8f7a', '#7a8a6a', '#a8684a', '#5f7f98', '#b98a4a', '#8a6a7a', '#6a7a70', '#c0a070'], WRAP = ['#e6d8b4', '#d8cfb8', '#c9d4e0', '#e2d6ba', '#f0dcb8'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, wheat, dust, ridge, palm, tree, oil, blaze, sheep, donkey, altar, steed, soldier, banner, bush } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  /** 远一点的一个百姓：袍子、头巾；up 举手；step 走路 */
  const folk = (x, y, k, i, { up = 0, step = null, face = 1 } = {}) => put(x, y - (step === null ? 0 : Math.abs(Math.cos(step)) * 1.6), k, () => {
    const c = ROBE[i % 8], w = step === null ? 0 : Math.sin(step) * 5; limb([[-4 - w, -8], [-4 - w, -1]], '#6b4a34', 6); limb([[5 + w, -8], [5 + w, -1]], '#6b4a34', 6);
    poly([[-9, -80], [9, -80], [14 + w * 0.4, -6], [-13 + w * 0.4, -6]], c); limb([[-9, -78], [9, -78]], c, 7); limb([[-11, -46], [11, -46]], 'rgba(60,36,30,.45)', 4.5);
    if (up > 0.05) limb([[8, -76], [lerp(14, 19, up), lerp(-56, -92, up)], [lerp(12, 15, up), lerp(-40, -112, up)]], '#a26a44', 6.5); else limb([[9, -74], [13, -58], [12, -44]], c, 7);
    oval(1, -94, 9, 10.4, '#a26a44'); oval(-2, -97, 10.6, 9, WRAP[i % 5]); poly([[-12, -98], [-3, -94], [-4, -76], [-14, -78]], WRAP[i % 5]);
  }, 0, face);
  /** 两匹马拉的战车，王站在上面，朝右；(x, y) 是车轮着地处 */
  const chariot = (x, y, k, now, go = 1) => put(x, y, k, () => {
    const b = Math.sin(now * 9) * 1.2 * go; steed(112, 0, 1.05, now * 3, '#d9cbb8', '#b9a68e'); steed(98, 6, 1.12, now * 3 + 1); limb([[22, -30], [84, -46]], '#6b4530', 4); limb([[34, -76], [128, -66]], '#4a2f24', 1.6);
    person('aking', 4, -20 + b, { k: 1.02, h1: [30, -54], h2: [24, -50] }); poly([[-26, -22 + b], [-22, -50 + b], [24, -58 + b], [32, -22 + b]], '#b8433a'); limb([[-22, -50 + b], [24, -58 + b], [32, -22 + b], [-26, -22 + b]], '#f0b451', 3);
    g.beginPath(); g.arc(0, -20, 19, 0, TAU); g.strokeStyle = '#7a4a2c'; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 4; n++) { const a = now * 5 * go + (n * Math.PI) / 4; limb([[Math.cos(a) * 18, -20 + Math.sin(a) * 18], [-Math.cos(a) * 18, -20 - Math.sin(a) * 18]], '#7a4a2c', 2.6); } oval(0, -20, 4, 4, '#f0b451');
  });
  const sack = (x, y, k) => put(x, y, k, () => { poly([[-15, 0], [-18, -18], [-8, -32], [8, -32], [18, -18], [15, 0]], '#d9c08c'); poly([[3, 0], [6, -32], [8, -32], [18, -18], [15, 0]], '#c6a970'); limb([[-7, -31], [7, -31]], '#8a6a44', 3); poly([[-6, -33], [6, -33], [9, -41], [-9, -41]], '#c6a970'); });
  const walls = (kind, v, now) => { sky(kind, v, now, { sun: [330, 40, 18], hills: ['#a8b08c', '#8f9a70'] }); };

  // ── 撒母耳的家：门在左，长老们从右边来 ──
  const home = ({ now, p, B }) => {
    const v = cam(p, now); walls(B.set === 'homeWarn' ? 'dawn' : B.set === 'homeCry' ? 'noon' : B.set === 'homeEnd' ? 'dusk' : 'day', v, now); lens(v, 0.6, () => { for (const [x, y, k] of [[300, 208, 0.55], [334, 204, 0.6], [366, 208, 0.5], [402, 206, 0.6]]) house(x, y, k); });
    lens(v, 1, () => {
      flat(216, '#cfae78'); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#c09a63'); tree(-96, 232, 1.4, '#6f8a56', '#587045'); house(24, 232, 2.4); altar(-160, 240, 1); jar(98, 236, 0.9); jar(-44, 240, 1.1);
      const A = p.arr, go = A > 0.02 && A < 0.98, D = lerp(300, 0, A), st = go ? now * 6 : null, L = p.up;
      // 后面的一群
      for (let n = 15; n >= 0; n--) { const r = Math.floor(n / 6), x = 296 + (n % 6) * 31 + r * 13, y = 238 - r * 9; folk(x + D, y, 0.94 - r * 0.07, n * 3 + r, { face: -1, up: cl(L * 1.6 - 0.6 * RN[n]) * (0.86 + 0.14 * Math.sin(now * 5 + n)), step: st === null ? null : st + n }); }
      const tk = Math.sin(now * 2.6) * 3 * p.ask, w = L > 0.4 ? Math.sin(now * 5) * 4 : 0;
      person('elderC', 292 + D, 246, { face: -1, step: st, h1: L > 0.4 ? [22, -108 - w] : undefined }); person('elderB', 256 + D, 249, { face: -1, step: st === null ? null : st + 1, h1: L > 0.4 ? [20, -106 + w] : undefined });
      person('elder', 216 + D, 252, { face: -1, step: st === null ? null : st + 2, lean: 0.05, h1: L > 0.4 ? [24, -104 + w] : p.point > 0.5 ? [30, -82 + tk] : p.ask > 0.4 ? [28, -58 + tk] : [14, -44] });
      // 撒母耳：坐在门边，站起来，转身进去
      const s = 1 - p.stand, a = p.away, wk = a > 0.02 && a < 0.98; if (s > 0.05) box(92, 236, 40, 6, '#8a6242', 2), box(96, 240, 5, 12, '#6b4a30'), box(122, 240, 5, 12, '#6b4a30');
      person('samuel', lerp(118, 26, a), lerp(252, 238, a), { k: lerp(1, 0.94, a), face: a > 0.02 ? -1 : 1, sit: s, seat: 16, step: wk ? now * 5 : null, nod: p.ask > 0.4 || p.point > 0.4 ? 0.12 : a > 0.02 ? 0.3 : 0.05 + 0.2 * L, lean: 0.03, h1: p.warn > 0.4 ? [27, -74 + Math.sin(now * 2.2) * 4] : p.wave > 0.4 ? [32, -66 + Math.sin(now * 2) * 4] : undefined });
      dust(262, now, go ? 0.2 : 0.07);
    });
  };

  /** 夜里的坛 */
  const pray = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [66, 44, 13], hills: ['#2a3058', '#20254a'] }); lens(v, 0.7, () => { for (const [x, y, k, l] of [[330, 214, 0.7, 0], [366, 210, 0.8, 0.5], [402, 214, 0.7, 0]]) house(x, y, k, l, '#4a4766', '#3a3754'); });
    lens(v, 1, () => { flat(218, '#2c2f4c'); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#23263f'); tree(-20, 236, 1.5, '#2b4a4a', '#223c40');
      S.above(196, 230, p.light, now); altar(236, 250, 1.35, now, 9); const r = p.arms;
      person('samuel', 158, 252, { nod: lerp(0.32, -0.3, Math.max(p.head, r)), lean: 0.04, h1: r > 0.3 ? [lerp(12, 24, r), lerp(-44, -92, r) + Math.sin(now * 1.4) * 1.5] : [15, -52], h2: r > 0.3 ? [lerp(10, 16, r), lerp(-44, -96, r)] : [13, -49], rim: 0.5 * p.light, rimC: '255,236,190' }); });
  };

  const king = ({ s, now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [60, 40, 18], hills: ['#b7a486', '#a48f70'] }); lens(v, 1, () => { flat(218, '#d6b27c'); const o = Math.sin(now * 0.6) * 4;
      for (let r = 0; r < 3; r++) for (let n = 0; n < 16; n++) { const x = 176 - n * 24 - r * 10, b = Math.abs(Math.sin(now * 5 + n + r)) * 2; soldier(x, 232 + r * 12 - b, 2.1 + r * 0.25, n % 2 ? '#8c3a34' : '#a5563c', '#a0653f'); }
      for (const x of [10, 100, 170]) banner(x, 228, 92, '#c2413c', now); chariot(226 + o, 256, 1.05, now); for (let n = 0; n < 9; n++) { const u = mod(now * 0.6 + n / 9); oval(230 - u * 170, 258 - u * 12, 16 + u * 20, 6 + u * 5, `rgba(240,216,172,${0.4 * (1 - u)})`); } });
  };

  // ── 一户人家的院子：一趟一趟搬空 ──
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), at = B.at, W = at.startsWith('王的人') ? 1 : at.startsWith('第二次') ? 2 : at.startsWith('第三次') ? 3 : at.startsWith('也要') ? 4 : at.startsWith('驴也') ? 5 : at.startsWith('能带走') ? 6 : 0, t = ramp(s, 1.9, 6.4), late = W >= 3; walls(late ? 'dawn' : 'day', v, now);
    lens(v, 1, () => {
      flat(212, '#c9ac72');
      // 屋后的地：右边麦田，左边葡萄架
      const lost = W > 3 || (W === 3 && t > 0.35); if (W < 6) wheat(262, 700, 220, 34, now, W >= 5 ? 520 : -9999); else for (let x = 262; x < 700; x += 11) limb([[x, 222], [x + 1, 214]], '#b98a48', 2.4);
      for (let n = 0; n < 5; n++) { const x = -250 + n * 46; limb([[x, 224], [x, 178]], '#7a5238', 4); if (n < 4) limb([[x, 180], [x + 46, 180]], '#7a5238', 3); for (let m = 0; m < 3 && n < 4; m++) { oval(x + 8 + m * 15, 182 + (m % 2) * 5, 10, 8, '#5f8a4e'); if (W < 6) oval(x + 12 + m * 14, 196, 4.4, 6.4, '#6a3f72'); } }
      if (W >= 3) for (const [i, x] of [[0, 278], [1, 344], [2, 410], [3, -190], [4, -110]]) { const h = W > 3 ? 1 : ramp(s, 1.2 + i * 0.5, 2.2 + i * 0.5); if (h > 0.05) banner(x, 226, 70 * h, '#8c3a6a', now); }
      poly([[-1500, 256], [300, 250], [1900, 256], [1900, 900], [-1500, 900]], '#b98f5c'); house(56, 234, 2.1); bush(-20, 236, 1, '#6f8a5a'); limb([[214, 238], [330, 238]], '#7a5238', 3); for (let x = 214; x <= 330; x += 29) limb([[x, 244], [x, 226]], '#7a5238', 4);
      if (W < 5) { sheep(238, 248, 1, now, '#f2ead9', 1, 0.8); sheep(284, 250, 1.05, now + 2, '#efe3cc', -1, 0.2); sheep(262, 256, 1, now + 1); donkey(322, 252, 1.1, now, { face: -1 }); }
      const out = (o = 0) => cl(t * 1.0) * 330 + o, going = t > 0.01 && t < 0.99, st = going ? now * 6 : null, come = 1 - ramp(s, 0.1, 1.7), sf = come > 0.01, X = (x) => x + come * 260 + out();
      const guard = (x, y, o = 0) => person('soldier', X(x), y, { face: going ? 1 : -1, step: sf || going ? now * 6 + o : null, h1: going ? undefined : [28, -56] });
      if (W === 0) { person('girl', 172, 250, { face: -1, h1: [24, -42 + Math.sin(now * 2) * 4] }); jar(144, 252, 0.85); person('son', 204, 254, { h1: [30, -54 + Math.sin(now * 2.4) * 5] }); }
      if (W === 1) { person('girl', 158, 250, { h1: t > 0.1 ? [30, -76] : [12, -50] }); person('son', 196 + out(), 254, { face: 1, step: st, nod: 0.12 }); guard(238, 252); guard(166, 258, 1.4); }
      if (W === 2) { person('girl', 184 + out(), 252, { face: going && Math.sin(s * 1.6) > 0.55 ? -1 : 1, step: st, nod: 0.24, h1: [12, -58] }); guard(228, 254); }
      if (W === 3) { person('steward', 236 + come * 200, 254, { face: s > 2 ? 1 : -1, step: sf ? now * 6 : null, h1: [34, -76 + Math.sin(now * 2) * 5] }); person('soldier', 272 + come * 200, 256, { face: 1, step: sf ? now * 6 + 1 : null, h1: [22, -50] }); }
      if (W === 4) { for (const [x, y] of [[158, 252], [184, 256], [170, 262]]) sack(x, y, 0.9); const xx = X(206); person('servant', xx, 256, { face: going ? 1 : -1, step: sf || going ? now * 6 : null, lean: going ? 0.3 : 0.2, h1: [12, -78], h2: [-4, -76] }); if (s > 1.8) sack(xx - 4, 180, 0.85); else sack(206, 260, 0.9); person('steward', X(262), 252, { face: going ? 1 : -1, step: sf || going ? now * 6 + 1 : null, h1: [22, -56] }); }
      if (W === 5) { const q = out(); donkey(318 + q, 252, 1.1, now, { go: going ? 1 : 0 }); for (let n = 0; n < 3; n++) sheep(196 + n * 32 + q * 0.94, 252 + (n % 2) * 6, 1, now + n + (going ? Math.sin(now * 8 + n) : 0)); guard(366, 254); guard(160, 258, 1.2); }
      if (W === 6) { guard(196, 252); guard(118, 258, 1); }
      // 父亲
      const f6 = W === 6; person('dad', f6 ? 156 + out() : W === 4 ? 122 : 118, 251, { step: f6 ? st : null, lean: f6 ? 0.22 : 0.02, nod: f6 ? 0.42 : W >= 3 ? 0.26 : 0.05, h1: f6 ? [15, -44] : W === 1 && t > 0.05 ? [32, -66] : W === 2 && t > 0.05 ? [30, -60] : W === 0 ? [14, -46] : undefined, h2: f6 ? [13, -41] : undefined });
      dust(262, now, going || sf ? 0.2 : 0.06);
    });
  };

  return {
    /** 拉玛的上坡路：老人走走停停 */
    slope({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7), go = Math.sin(s * 1.5) > -0.35; walls('dawn', v, now); lens(v, 0.8, () => { flat(228, '#b99a68'); });
      lens(v, 1, () => { const y = (x) => 262 - (x + 40) * 0.17; poly([[-1500, 262], [-40, 262], [460, 177], [1900, 177], [1900, 900], [-1500, 900]], '#cfae78'); for (const [x, k] of [[60, 1.5], [170, 1.7], [292, 1.6], [404, 1.8]]) house(x, y(x) - 10, k); poly([[-1500, 266], [-40, 266], [470, 181], [1900, 181], [1900, 212], [470, 212], [-40, 296], [-1500, 296]], '#e0c493'); for (let n = 0; n < 12; n++) limb([[-30 + n * 42, y(-30 + n * 42) + 6], [-22 + n * 42, y(-30 + n * 42) + 32]], 'rgba(140,100,60,.4)', 2);
        const x = lerp(168, 232, u * 0.5 + 0.5 * Math.min(1, s / 4)), yy = y(x) + 16; person('samuel', x, yy, { step: go && s < 5.2 ? now * 3.2 : null, lean: 0.2, nod: 0.18, h1: [22, -54] }); S.staff(x + 24, yy + 1, 66); folk(300, y(300) + 14, 0.94, 3, { step: now * 4 }); });
    },
    /** 别是巴的城门：断案的位子 */
    gate({ s, now, p }) {
      const v = cam(p, now), o = p.out, b = p.bag; sky('noon', v, now, { sun: null, hills: ['#c4ab80', '#b39868'] }); lens(v, 1, () => {
        flat(224, '#d8b581'); box(-800, 60, 780, 170, '#c9a878'); box(330, 60, 900, 170, '#c9a878'); for (const x of [-60, 330]) { box(x, 30, 56, 200, '#b8946a', 2); for (let n = 0; n < 6; n++) box(x + 6 + (n % 2) * 14, 48 + n * 30, 26, 4, 'rgba(90,60,40,.25)', 1); } box(-66, 12, 458, 28, '#a88258', 2); poly([[-4, 224], [330, 224], [330, 256], [-60, 262]], 'rgba(90,60,50,.16)');
        box(172, 238, 116, 8, '#8a6242', 2); box(182, 244, 8, 16, '#6b4a30'); box(270, 244, 8, 16, '#6b4a30');
        const wk = o > 0.02 && o < 0.98; person('widow', lerp(98, 16, o), 254, { face: o > 0.02 ? -1 : 1, step: wk ? now * 4 : null, nod: lerp(0.1, 0.42, o), h1: o > 0.1 ? [10, -46] : b > 0.4 ? [14, -46] : [28, -56 + Math.sin(now * 2.4) * 4] });
        person('joel', 208, 254, { face: b > 0.4 && o < 0.5 ? 1 : -1, sit: 1, seat: 18, h1: b < 0.4 ? [18, -34] : undefined, nod: 0.06 }); person('abijah', 252, 254, { sit: 1, seat: 18, face: b < 0.3 ? -1 : 1, nod: 0.08 + 0.12 * b, h1: b > 0.3 ? [lerp(24, 33, b), -42] : undefined });
        person('rich', 326, 254, { face: -1, nod: 0.05 + 0.1 * b, h1: b > 0.2 && o < 0.5 ? [lerp(18, 33, b), -45] : [16, -46] });
        if (b > 0.05) { const x = lerp(306, 289, b), y = 212; oval(x, y + 6, 8, 8.6, '#7a4a30'); poly([[x - 4, y], [x + 4, y], [x + 6, y - 6], [x - 6, y - 6]], '#7a4a30'); limb([[x - 4, y], [x + 4, y]], '#f0b451', 2.2); }
      });
    },
    home, homeTalk: home, homeWarn: home, homeCry: home, homeEnd: home, pray, prayLate: pray, king, kingClose: king,
    /** 出埃及：一长队人跟着前面的光走 */
    exodus({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#8a5f72', '#744e62'] }); lens(v, 1, () => { flat(210, '#c08a5a'); poly([[-1500, 262], [300, 250], [1900, 262], [1900, 900], [-1500, 900]], '#a8744a'); S.above(384, 236, 1, now, '255,226,160'); for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) { const x = 330 - n * 38 - r * 14 + Math.sin(now * 0.4) * 5; if (n === 5 && r === 1) donkey(x, 226 + r * 14, 0.62, now, { load: 1, go: 1 }); else folk(x, 222 + r * 15, (0.42 + r * 0.09) * (n % 4 === 3 ? 0.66 : 1), n * 3 + r, { step: now * 5 + n * 1.7 }); } dust(262, now, 0.2); });
    },
    /** 转过身去，围着一座小小的像 */
    idol({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6f4a68', '#5c3d58'] }); lens(v, 1, () => { flat(214, '#9a6a4c'); S.above(30, 226, 0.5, now); box(256, 214, 52, 34, '#7d6652', 4); box(250, 210, 64, 8, '#9a8068', 2); put(282, 210, 1, () => { limb([[-16, -16], [-16, 0]], '#c98f2f', 5); limb([[12, -16], [12, 0]], '#c98f2f', 5); oval(-2, -22, 21, 10, '#e8b84a'); oval(20, -30, 8, 8, '#e8b84a'); limb([[17, -36], [13, -45]], '#f6dc92', 3); limb([[24, -36], [28, -45]], '#f6dc92', 3); limb([[-22, -24], [-28, -10]], '#c98f2f', 2.4); }); for (const x of [236, 326]) blaze(x, 246, 15, 20, now); const w = Math.sin(now * 2) * 0.1;
        for (const [who, x, y, f, o] of [['man', 196, 250, 1, 0], ['woman', 160, 246, 1, 1], ['man2', 126, 252, 1, 2], ['elderC', 366, 250, -1, 1.5], ['woman2', 402, 246, -1, 0.6]]) person(who, x, y, { face: f, sit: 1, seat: 14, lean: 0.45 + w * Math.sin(o + 1), nod: 0.2, h1: [32, -26], h2: [30, -22] }); for (let n = 0; n < 6; n++) folk(60 - n * 32, 240, 0.8, n, { up: 0.7 + 0.2 * Math.sin(now * 3 + n) }); });
    },
    yard, yardLand: yard, yardEmpty: yard,
    /** 儿子在王的战车前面跑 */
    run({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 40, 18], hills: ['#b7a486', '#a48f70'] }); lens(v, 1, () => { flat(218, '#d6b27c'); for (let n = 0; n < 14; n++) { const x = 1000 - mod(now * 0.16 + n / 14) * 1700; rock(x, 232 + (n % 3) * 26, 0.24); } const q = Math.sin(now * 1.1) * 4; chariot(96, 256, 1, now); person('son', 288 + q, 256, { step: now * 9, lean: 0.24, h1: [22, -62 + Math.sin(now * 9) * 8], h2: [-12, -58 - Math.sin(now * 9) * 8] }); person('servant', 336 - q, 250, { k: 0.97, step: now * 9 + 1.6, lean: 0.22, h1: [22, -62 - Math.sin(now * 9) * 8], h2: [-12, -58] }); for (let n = 0; n < 12; n++) { const u = mod(now * 0.8 + n / 12); oval(280 - u * 330, 258 - u * 16, 12 + u * 22, 5 + u * 7, `rgba(244,224,186,${0.5 * (1 - u)})`); } });
    },
    /** 左边替他耕地，右边替他打兵器 */
    work({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 120, 18], hills: ['#a0788a', '#86647a'] }); lens(v, 1, () => { flat(218, '#a87c4c'); for (let n = 0; n < 7; n++) limb([[-700, 228 + n * 9], [214, 226 + n * 9]], '#8a6038', 3); const q = Math.sin(now * 0.7) * 5;
        for (const [d, y] of [[8, 244], [0, 250]]) put(150 + q + d, y, 1.15, () => { for (const u of [-18, -11, 11, 18]) { const w = Math.sin(now * 3 + u) * 3; limb([[u, -16], [u + w, -1]], '#6f4a34', 5); } oval(0, -28, 26, 13, d ? '#8a5f44' : '#9d6d4c'); oval(27, -34, 10, 8, d ? '#8a5f44' : '#9d6d4c'); limb([[28, -41], [34, -50]], '#f0e3c8', 3); limb([[22, -41], [20, -50]], '#f0e3c8', 3); }); limb([[62 + q, 214], [84 + q, 250], [138 + q, 222]], '#5f4030', 4); person('servant', 46 + q, 252, { step: now * 3, lean: 0.24, h1: [18, -40], h2: [16, -38] });
        box(232, 116, 6, 130, '#6b4a34'); box(420, 116, 6, 130, '#6b4a34'); poly([[218, 120], [326, 88], [440, 120]], '#7a4a3a'); blaze(396, 240, 34, 34, now); box(374, 238, 44, 14, '#6a5a52', 3); box(318, 226, 38, 9, '#5a5f6a', 2); box(328, 234, 18, 18, '#454a54', 2); limb([[312, 225], [362, 225]], '#ffb35a', 3.4); const h = Math.max(0, Math.sin(now * 4)); person('servant', 286, 252, { lean: 0.2, h1: [32, lerp(-36, -84, h)], h2: [30, -30] }); { const x = 286 + 32, y = 252 + lerp(-36, -84, h); limb([[x - 2, y], [x + 14, y + 2]], '#6b4530', 3.4); box(x + 11, y - 5, 9, 14, '#8f9aa4', 2); } if (h < 0.15) for (let n = 0; n < 5; n++) oval(332 + (n - 2) * 7, 216 - RN[n] * 10, 1.6, 1.6, '#ffe19a'); for (const x of [250, 262, 274]) { limb([[x, 246], [x + 4, 150]], '#a87a48', 2.6); poly([[x + 1, 152], [x + 4.4, 138], [x + 8, 152]], '#b8c2ca'); } });
    },
    /** 王宫的厨房 */
    bake({ now, p }) {
      const v = cam(p, now); S.wash(['#6a4434', '#8f6044', '#a8744e']); lens(v, 1, () => { for (let i = 0; i < 26; i++) box(-420 + RN[i] * 1240, 20 + RN[i + 30] * 180, 28, 3.4, 'rgba(40,20,20,.16)', 1); flat(224, '#6f4a38'); glow(310, 190, 190, 0.6, '255,170,90');
        g.beginPath(); g.moveTo(256, 250); g.lineTo(256, 180); g.quadraticCurveTo(312, 104, 372, 180); g.lineTo(372, 250); g.closePath(); g.fillStyle = '#a8644a'; g.fill(); g.beginPath(); g.moveTo(282, 226); g.quadraticCurveTo(312, 160, 344, 226); g.closePath(); g.fillStyle = '#3a1a18'; g.fill(); blaze(313, 226, 42, 30, now); box(250, 226, 128, 8, '#c98a66', 2);
        const q = Math.sin(now * 1.6); person('girl', 210, 254, { lean: 0.12, nod: 0.16, h1: [34 + q * 4, -50], h2: [30 + q * 4, -46] }); limb([[224 + q * 4, 206], [290 + q * 4, 214]], '#6b4530', 3.4); oval(290 + q * 4, 212, 13, 4.6, '#e2b06a');
        box(64, 214, 96, 7, '#8a6242', 2); box(72, 220, 6, 36, '#6b4a30'); box(146, 220, 6, 36, '#6b4a30'); for (const [x, c] of [[80, '#5f8a8f'], [102, '#a86a7a'], [122, '#d9b060']]) jar(x, 214, 0.62, c); for (let n = 0; n < 3; n++) oval(142, 211 - n * 5, 11, 4, n % 2 ? '#c98f4a' : '#e2b06a'); person('woman', 40, 252, { lean: 0.16, nod: 0.2, h1: [32, -46 + q * 3], h2: [28, -44 - q * 3] }); limb([[-300, 96], [160, 96]], '#4a2f28', 4); for (let n = 0; n < 6; n++) jar(-30 + n * 32, 95, 0.55, n % 2 ? '#8f5038' : '#b8653f'); });
    },
    /** 三只碗，一个人 */
    supper({ now, p }) {
      const v = cam(p, now); S.wash(['#33253a', '#5a3d44']); lens(v, 1, () => { for (let i = 0; i < 24; i++) box(-420 + RN[i] * 1240, 20 + RN[i + 30] * 180, 28, 3.4, 'rgba(50,30,30,.2)', 1); flat(222, '#4a333a'); glow(214, 200, 180, 0.5, '255,186,100'); box(306, 104, 60, 120, '#1b2350'); for (let i = 0; i < 7; i++) oval(312 + RN[i] * 46, 110 + RN[i + 8] * 70, 0.9, 0.9, '#e6e8ff');
        poly([[142, 246], [286, 246], [306, 268], [122, 268]], '#8f4a3e'); limb([[122, 268], [306, 268]], '#e0b060', 2); person('dad', 118, 254, { sit: 1, seat: 11, legs: 'cross', nod: 0.4 + Math.sin(now * 0.9) * 0.03, lean: 0.1, h1: [24, -20] }); oil(214, 250, 1.1, now); for (const [x, y] of [[166, 260], [214, 263], [264, 260]]) { oval(x, y, 15, 5, '#7a4630'); poly([[x - 15, y], [x + 15, y], [x + 8, y + 9], [x - 8, y + 9]], '#a8623f'); oval(x, y, 12, 3.4, '#e0bd7c'); } });
    },
    /** 空院子的夜里，他喊，上面没有光 */
    cry({ now, p }) {
      const v = cam(p, now); sky('dark', v, now, { sun: null, hills: ['#1c1a30', '#161428'] }); lens(v, 1, () => { flat(216, '#221e34'); house(64, 236, 2.1, 0, '#4b465e', '#3a364c'); limb([[250, 240], [366, 240]], '#3f3448', 3); for (let x = 250; x <= 366; x += 29) limb([[x, 246], [x, 228]], '#3f3448', 4); const u = Math.sin(now * 1.3) * 3; glow(188, 226, 84, 0.3, '150,160,220'); person('dad', 186, 252, { sit: 1, seat: 15, nod: -0.34, h1: [24, -80 + u], h2: [12, -84 - u] }); for (let n = 0; n < 5; n++) folk(-150 - n * 40, 240, 0.7, n, { up: 0.8 }); });
    },
    /** 米斯巴那一天：天上打雷，敌人自己乱了 */
    thunder({ s, now, p }) {
      const v = cam(p, now), q = mod(s / 2.6), fl = q > 0.42 && q < 0.6 ? 1 - Math.abs(q - 0.48) * 9 : 0, F1 = cl(fl); sky('storm', v, now, { sun: null, hills: ['#2f3a48', '#27303c'] }); glow(320, 30, 330, 0.5 * F1, '220,232,255'); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-160 + n * 90 + Math.sin(now * 0.4 + n) * 8, 26 + (n % 3) * 13, 78, 24, n % 2 ? '#1b2430' : '#222d3a'); if (F1 > 0.05) fade(F1, () => { limb([[322, 40], [306, 82], [326, 92], [302, 146], [318, 152], [300, 204]], '#f2f6ff', 4); limb([[326, 92], [352, 124], [346, 146]], '#dfe8ff', 2.4); }); });
      lens(v, 1, () => { flat(214, '#4a4a48'); poly([[-1500, 262], [300, 252], [1900, 262], [1900, 900], [-1500, 900]], '#3f3e3e'); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const j = Math.sin(now * 5 + n * 2 + r) * 3, u = cl((s - 1.2) / 7) * 60; soldier(262 + n * 20 + r * 8 + u * (0.6 + RN[n + r * 11]), 222 + r * 12 + j * 0.5, 2 + r * 0.2, n % 2 ? '#5d6a78' : '#6b5a5a', '#7d5a48'); }
        for (let n = 0; n < 8; n++) folk(40 - n * 30, 240 + (n % 2) * 8, 0.8, n + 1); altar(176, 250, 1.1, now, 16); person('sammid', 126, 252, { nod: -0.28, h1: [26, -98], h2: [14, -100] }); S.rain(now, 0.22); });
    },
    /** 路口：长老们往四面走散，最后只剩他一个 */
    roads({ now, p }) {
      const v = cam(p, now), G = p.go; sky('dusk', v, now, { sun: [300, 112, 19], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => { flat(176, '#a87a58'); const R = [[[150, 266], [30, 226], [-90, 180]], [[190, 262], [176, 214], [150, 176]], [[214, 262], [262, 216], [268, 176]], [[236, 264], [350, 220], [420, 178]], [[250, 270], [430, 246], [640, 206]]];
        for (const r of R) { const e = []; const f = []; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t, x = u * u * r[0][0] + 2 * u * t * r[1][0] + t * t * r[2][0], y = u * u * r[0][1] + 2 * u * t * r[1][1] + t * t * r[2][1], w = lerp(24, 3, t); e.push([x - w, y]); f.unshift([x + w, y + w * 0.12]); } poly([...e, ...f], '#e0b488'); } poly([[90, 262], [310, 262], [420, 330], [0, 330]], '#e0b488');
        for (const [x, y, k] of [[-86, 180, 0.24], [150, 176, 0.2], [270, 176, 0.22], [424, 178, 0.24]]) { house(x, y, k); house(x + 14, y - 1, k * 1.1); } bush(330, 200, 0.5, '#6f7048'); bush(60, 206, 0.6, '#6f7048'); rock(116, 214, 0.5, '#8a6a58', '#6f5448');
        R.forEach((r, m) => { for (let n = 0; n < 4; n++) { const t = cl(0.06 + G * 0.98 - n * 0.09); if (t > 0.93) continue; const u = 1 - t, x = u * u * r[0][0] + 2 * u * t * r[1][0] + t * t * r[2][0], y = u * u * r[0][1] + 2 * u * t * r[1][1] + t * t * r[2][1]; folk(x + (n % 2 ? 7 : -7) * (1 - t), y + 2, lerp(0.72, 0.1, Math.sqrt(t)), m * 4 + n, { step: now * 5 + n, face: r[2][0] < r[0][0] ? -1 : 1 }); } });
        person('samuel', 122, 268, { k: 1.02, nod: 0.06, h1: [20, -54] }); S.staff(143, 269, 66); });
    },
  };
};
Object.assign(MORE, { steward: { ...F.potiphar, cloth: '#8c3a6a', top: '#8c3a6a', shade: '#6b2a50', sash: '#f0b451', beard: '#17131a' } });

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
