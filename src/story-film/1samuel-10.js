// 《撒母耳记上》第 10 章，「讲成故事」的写法：油倒在扫罗头上，路上三件事一一应验；叔叔来问，他只说了驴；抽签抽中了他，他躲在行李堆里；有人喊万岁，有人没有喊，他不作声。
// 三个记号先在撒母耳嘴里出现一次（淡淡的，里面没有扫罗），再真的遇见一次。扫罗按 k 1.28 画。上帝只用光。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const TALL = 1.2;
const OIL = { cx: 220, cy: 150, z: 1.1, kneel: 0, pour: 0, kiss: 0, say: 0 }, HILL = { cx: 200, cy: 150, z: 1.05, join: 0, light: 0, seen: 0, down: 0 }, UNCLE = { cx: 200, cy: 156, z: 1.2, near: 0, ask: 0, say: 0 }, KING = { cx: 200, cy: 150, z: 1.1, rise: 1, cheer: 0, show: 0 };
const START = {
  bottle: { cx: 200, cy: 150, z: 1.2 }, oil: OIL, oilTalk: { ...OIL, kneel: 1, pour: 0, z: 1.5 },
  tombDream: { cx: 200, cy: 150, z: 1.1 }, oakDream: { cx: 200, cy: 150, z: 1.05 }, hillDream: { ...HILL, down: 0.3 }, gilgal: { cx: 200, cy: 150, z: 1.05 },
  part: { cx: 220, cy: 150, z: 1.1, go: 0, heart: 0 }, tomb: { cx: 200, cy: 150, z: 1.1 }, oak: { cx: 200, cy: 150, z: 1, give: 0 }, oakEnd: { cx: 200, cy: 150, z: 1.4, give: 1 }, walk: { cx: 200, cy: 150, z: 1 },
  hill: HILL, hillSeen: { ...HILL, down: 1, join: 1, light: 0.4, seen: 1 }, saying: { cx: 200, cy: 156, z: 1.2 }, high: { cx: 200, cy: 150, z: 1.1 },
  uncle: UNCLE, assembly: { cx: 200, cy: 150, z: 1, say: 0 }, shard: { cx: 200, cy: 150, z: 1.1 }, lots: { cx: 200, cy: 150, z: 1.05 }, seek: { cx: 200, cy: 150, z: 1.1 },
  ask: { cx: 200, cy: 150, z: 1.1, light: 0 }, bags: { cx: 200, cy: 160, z: 1.1, found: 0 }, bagsMind: { cx: 200, cy: 170, z: 1.5, found: 0 },
  king: { ...KING, rise: 0 }, kingUp: KING, scroll: { cx: 200, cy: 150, z: 1.1 }, home: { cx: 200, cy: 150, z: 1.15 }, road: { cx: 200, cy: 150, z: 1.05 }, scoff: { cx: 310, cy: 164, z: 1.8 },
  gifts: { cx: 200, cy: 150, z: 1.05, look: 0 }, night: { cx: 200, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['是一小瓶油', 'bottle', 6, { cx: 200, cy: 158, z: 1.5 }],
  ['他跪下来', 'oil', 6, { kneel: 1, cx: 218, cy: 158, z: 1.4 }],
  ['油倒下来', 'oil', 7, { pour: 1, cx: 212, cy: 170, z: 2.4 }],
  ['撒母耳亲了他', 'oil', 7, { pour: 0, kiss: 1, cx: 222, cy: 160, z: 1.7 }],
  ['扫罗跪着没有动', 'oilTalk', 6, { cx: 196, cy: 176, z: 2.2 }],
  ['会遇见三件事', 'oilTalk', 5, { say: 1, cx: 226, cy: 150, z: 1.25 }],
  ['会有两个人对他说', 'tombDream', 6, { cx: 200, cy: 156, z: 1.3 }],
  ['第二件，在他泊的橡树那里', 'oakDream', 6, { cx: 190, cy: 152, z: 1.15 }],
  ['第三件，会有一班先知', 'hillDream', 7, { down: 0.75, cx: 210, cy: 146, z: 1.2 }],
  ['还有一句，是叫他等的', 'gilgal', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['扫罗转过身，往回走', 'part', 6, { go: 0.45, cx: 200, cy: 152, z: 1.15 }],
  ['就在他转身的时候', 'part', 7, { go: 0.7, heart: 1, cx: 150, cy: 158, z: 1.7 }],
  ['真的站着两个人', 'tomb', 7, { cx: 196, cy: 154, z: 1.2 }],
  ['真的来了三个人', 'oak', 7, { cx: 214, cy: 152, z: 1.15 }],
  ['递过来两个饼', 'oak', 7, { give: 1, cx: 184, cy: 170, z: 1.9 }],
  ['一件一件，都对上了', 'walk', 6, { cx: 200, cy: 152, z: 1.2 }],
  ['他听见了琴声', 'hill', 7, { down: 0.6, cx: 210, cy: 146, z: 1.1 }],
  ['上帝的灵猛地降在扫罗身上', 'hill', 8, { down: 1, join: 1, light: 1, cx: 190, cy: 146, z: 1.25 }],
  ['那里有人从小就认识他', 'hillSeen', 6, { cx: 330, cy: 158, z: 1.6 }],
  ['又有人接着问', 'hillSeen', 6, { cx: 246, cy: 150, z: 1.1 }],
  ['旁边一个人回了一句', 'hillSeen', 6, { seen: 2, cx: 352, cy: 156, z: 1.9 }],
  ['后来这成了一句俗话', 'saying', 7, { cx: 200, cy: 160, z: 1.35 }],
  ['扫罗一个人上了高处', 'high', 7, { cx: 200, cy: 146, z: 1.2 }],
  ['你们上哪里去了', 'uncle', 6, { ask: 1, cx: 200, cy: 158, z: 1.3 }],
  ['我们看见驴不见了', 'uncle', 6, { ask: 0, say: 1, cx: 226, cy: 154, z: 1.6 }],
  ['叔叔往前凑了一步', 'uncle', 6, { near: 1, ask: 1, say: 0, cx: 206, cy: 158, z: 1.9 }],
  ['还有油的气味', 'uncle', 5, { ask: 0, cx: 238, cy: 134, z: 3 }],
  ['他明明白白地告诉我们', 'uncle', 6, { say: 1, cx: 212, cy: 156, z: 1.6 }],
  ['作王的事，他没有说', 'uncle', 6, { say: 0, cx: 266, cy: 152, z: 1.35 }],
  ['都叫到米斯巴', 'assembly', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['可是你们今天厌弃了你们的上帝', 'assembly', 7, { say: 1, cx: 116, cy: 146, z: 1.7 }],
  ['底下的人低着头', 'assembly', 6, { say: 0, cx: 274, cy: 158, z: 1.5 }],
  ['那就抽签', 'shard', 7, { cx: 200, cy: 154, z: 1.35 }],
  ['十二个支派，一个一个', 'lots', 7, { cx: 200, cy: 150, z: 1 }],
  ['便雅悯的家族，又轮着', 'lots', 7, { cx: 200, cy: 154, z: 1.2 }],
  ['圈子越来越小', 'lots', 7, { cx: 200, cy: 162, z: 1.5 }],
  ['大家转过头去找', 'seek', 7, { cx: 200, cy: 152, z: 1.25 }],
  ['那个人到这里来了没有', 'ask', 6, { cx: 196, cy: 152, z: 1.3 }],
  ['看哪，他藏在行李堆里', 'ask', 6, { light: 1, cx: 220, cy: 138, z: 1.05 }],
  ['一个大个子蹲在中间', 'bags', 7, { cx: 200, cy: 184, z: 1.8 }],
  ['抽到谁，他早就知道', 'bagsMind', 6, { cx: 206, cy: 196, z: 2.5 }],
  ['还是比包袱高出一截', 'bagsMind', 5, { cx: 200, cy: 160, z: 1.05 }],
  ['脚步声跑过来了', 'bags', 7, { found: 1, cx: 206, cy: 162, z: 1.35 }],
  ['慢慢直起身子', 'king', 7, { rise: 1, cx: 200, cy: 150, z: 1.3 }],
  ['你们看见耶和华所拣选的这个人没有', 'kingUp', 7, { show: 1, cx: 176, cy: 146, z: 1.6 }],
  ['愿王万岁', 'kingUp', 6, { show: 0, cheer: 1, cx: 200, cy: 142, z: 0.95 }],
  ['肩膀上还沾着草', 'kingUp', 6, { cheer: 1, cx: 206, cy: 140, z: 2.3 }],
  ['写在书卷上', 'scroll', 7, { cx: 204, cy: 164, z: 1.5 }],
  ['只有基比亚的老房子', 'home', 7, { cx: 200, cy: 156, z: 1.4 }],
  ['有一队勇士跟着他走', 'road', 7, { cx: 190, cy: 152, z: 1.2 }],
  ['也有几个无赖站在路边', 'scoff', 7, { cx: 226, cy: 158, z: 1.25 }],
  ['别人都来送礼物', 'gifts', 7, { cx: 214, cy: 154, z: 1.15 }],
  ['扫罗却不作声', 'gifts', 6, { look: 1, cx: 120, cy: 146, z: 2 }],
  ['他还没有打过一仗', 'night', 9, { cx: 200, cy: 146, z: 1.05 }],
]);

const F = FOLK;
const MORE = {
  kish: { ...F.elder, cloth: '#7f5a3a', top: '#7f5a3a', shade: '#62432a', sash: '#d9b060', wrap: '#e2d0a8', band: '#7a2f4a', beard: '#b8aea0', hair: '#b8aea0' }, lad: { ...F.servant, gown: 1, cloth: '#7f9a6f', top: '#7f9a6f', shade: '#617a53', sash: '#d9b98a', wrap: '#e6d8b4', band: '#617a53' },
  uncle: { ...F.elder, cloth: '#5f7a8a', top: '#5f7a8a', shade: '#48606e', sash: '#d9b060', wrap: '#d8cfb8', band: '#48606e', beard: '#9a9086', hair: '#9a9086' },
  seer1: { ...F.man, cloth: '#d9c9a0', top: '#d9c9a0', shade: '#b8a77c', sash: '#8a5a7a' }, seer2: { ...F.brother2, cloth: '#a87a8f', top: '#a87a8f', shade: '#865d70', sash: '#e6d3a0' }, seer3: { ...F.man2, cloth: '#7fa0a8', top: '#7fa0a8', shade: '#5f7f88', sash: '#e0b060', wrap: '#e6e0cc', band: '#5f7f88' }, seer4: { ...F.brother, cloth: '#c98f4a', top: '#c98f4a', shade: '#a57034', sash: '#6b4a30' },
  scoff1: { ...F.nabal, cloth: '#5a4a5f', top: '#5a4a5f', shade: '#443848', sash: '#a8543a' }, scoff2: { ...F.simeon, cloth: '#7a5a3a', top: '#7a5a3a', shade: '#5c4228', sash: '#3f5f6f', turban: '#8a4a3a' }, brave1: { ...F.barak, gown: 1 }, brave2: { ...F.joshua, gown: 1, turban: '#a8843f' },
};
const ROBE = ['#9a8f7a', '#7a8a6a', '#a8684a', '#5f7f98', '#b98a4a', '#8a6a7a', '#6a7a70', '#c0a070'], WRAP = ['#e6d8b4', '#d8cfb8', '#c9d4e0', '#e2d6ba', '#f0dcb8'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, dust, tree, oil, sheep, bush, above, altar } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const folk = (x, y, k, i, { step = null, face = 1, nod = 0, sit = 0, up = 0 } = {}) => put(x, y - (step === null ? 0 : Math.abs(Math.cos(step)) * 1.6), k, () => {
    const c = ROBE[i % 8], w = step === null ? 0 : Math.sin(step) * 5, d = sit ? 34 : 0; if (sit) { oval(4, -8, 25, 9, c); oval(4, -5, 25, 6, 'rgba(50,30,30,.2)'); } else { limb([[-4 - w, -8], [-4 - w, -1]], '#6b4a34', 6); limb([[5 + w, -8], [5 + w, -1]], '#6b4a34', 6); }
    poly([[-9, -80 + d], [9, -80 + d], [14 + w * 0.4, -6], [-13 + w * 0.4, -6]], c); limb([[-9, -78 + d], [9, -78 + d]], c, 7); if (!sit) limb([[-11, -46], [11, -46]], 'rgba(60,36,30,.45)', 4.5); if (up > 0.05) limb([[8, -76], [lerp(14, 19, up), lerp(-56, -92, up)], [lerp(12, 15, up), lerp(-40, -112, up)]], '#a26a44', 6.5); else limb([[9, -74 + d], [14, -58 + d], [sit ? 20 : 12, -44 + d]], c, 7);
    put(0, -78 + d, 1, () => { oval(1, -16, 9, 10.4, '#a26a44'); oval(-2, -19, 10.6, 9, WRAP[i % 5]); poly([[-12, -20], [-3, -16], [-4, 2], [-14, 0]], WRAP[i % 5]); }, nod);
  }, 0, face);
  const saul = (x, y, o = {}) => person('saulyoung', x, y, { ...o, k: TALL * (o.k ?? 1) });
  /** 说中的事：先淡淡地演一遍 */
  const haze = (now) => { g.fillStyle = 'rgba(250,232,196,.42)'; g.fillRect(-1600, -900, 3600, 2200); for (let n = 0; n < 14; n++) oval(((RN[n] * 460 + now * 6) % 460) - 30, 20 + RN[n + 20] * 230, 1.6, 1.6, 'rgba(255,250,230,.8)'); };
  const loaf = (x, y, k = 1) => { oval(x, y, 11 * k, 5 * k, '#b9783a'); oval(x, y - 1.4 * k, 9 * k, 3.4 * k, '#e2b06a'); };
  const sacks = (x, y, k, c = '#c9a878', d = '#a8885c') => put(x, y, k, () => { poly([[-24, 0], [-28, -20], [-16, -36], [15, -37], [28, -20], [24, 0]], c); poly([[4, 0], [10, -36], [15, -37], [28, -20], [24, 0]], d); limb([[-14, -36], [14, -37]], '#6b4a30', 3); limb([[-26, -18], [27, -19]], 'rgba(80,50,34,.4)', 2.4); });

  const oilS = ({ now, p, B }) => {
    const v = cam(p, now), n = p.kneel, P = p.pour, talk = B.set === 'oilTalk', kz = p.kiss, hold = !talk; sky('dawn', v, now, { sun: [84, 142, 20], hills: ['#a0788a', '#86647a'] });
    lens(v, 1, () => {
      flat(206, '#b98f68'); poly([[66, 206], [73, 206], [110, 220], [210, 240], [520, 246], [520, 286], [170, 284], [96, 250], [74, 226]], '#e6c79a'); box(392, 60, 1300, 176, '#c08f6c'); box(384, 50, 1300, 14, '#a87858'); box(420, 130, 46, 106, '#5a3a3a', 3); bush(20, 232, 0.8, '#7f7a58'); rock(346, 250, 0.7, '#9a7a68', '#7d6052');
      const hx = 206; saul(196, 256, { sit: n, seat: lerp(47, 15, n), nod: lerp(0.18, 0.3, n), h1: [lerp(12, 20, n), lerp(-48, -28, n)], h2: [lerp(9, 17, n), lerp(-46, -25, n)] });
      const sx = lerp(300, 246, n), up = n * (1 - kz); person('samuel', lerp(sx, 238, kz), 256, { face: -1, step: n > 0.05 && n < 0.95 ? now * 4 : null, lean: 0.42 * kz, nod: 0.2 * kz + 0.1 * n, h1: P > 0.05 || (up > 0.6 && hold) ? [34, -104] : kz > 0.4 ? [24, -62] : p.say > 0.4 ? [26, -88 + Math.sin(now * 2.2) * 4] : [12, -56], h2: kz > 0.4 ? [20, -58] : undefined });
      if (n > 0.6 && kz < 0.3 && hold) { const jx = sx - 33, jy = 153; put(jx, jy, 0.72, () => { poly([[-4, -10], [4, -10], [9, 2], [6, 12], [-6, 12], [-9, 2]], '#c2713f'); limb([[-4.4, -11], [4.4, -11]], '#f0c46a', 3); }, -lerp(0.4, 2.2, P)); }
      if (P > 0.3 || kz > 0 || talk) { const a = talk ? 1 : Math.max(ramp(P, 0.3, 0.9), kz); if (P > 0.3) limb([[207, 160], [205, 166 + 2 * Math.sin(now * 5)]], '#f0c050', 3); fade(a, () => { limb([[hx - 4, 163], [hx - 14, 172], [hx - 16, 186]], '#e8b84a', 2.6); limb([[hx - 2, 162], [hx + 4, 166], [hx + 5, 173]], '#f0c860', 2.2); }); for (let m = 0; m < 4; m++) { const u = mod(now * 0.5 + m / 4); if (P > 0.3) oval(hx - 14 + m * 2, 188 + u * 14, 1.7, 2.6, `rgba(240,196,84,${1 - u})`); } glow(hx, 166, 44, 0.4 * a); }
      dust(268, now, 0.05);
    });
  };

  const tombS = (dream) => ({ s, now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [320, 40, 17], hills: ['#b0ac84', '#98966c'] }); lens(v, 1, () => {
      flat(216, '#cbb078'); poly([[-1500, 250], [1900, 246], [1900, 274], [-1500, 280]], '#e6d0a0'); tree(372, 236, 1.2, '#7f8f5a', '#667548'); for (const [x, y, w, h, c] of [[222, 210, 36, 26, '#a08c78'], [254, 206, 40, 30, '#b09c86'], [290, 212, 32, 24, '#a08c78'], [236, 188, 36, 24, '#b09c86'], [268, 184, 34, 26, '#a4907c'], [254, 122, 24, 68, '#c0ac94']]) box(x, y, w, h, c, 5); box(266, 124, 12, 64, '#a4907c', 5); bush(212, 238, 0.7);
      const f = Math.sin(now * 2.4) * 4; person('man', 196, 250, { face: -1, h1: [30, -62 + f] }); person('brother2', 234, 254, { face: -1, h1: dream ? [14, -46] : [28, -78 - f] }); if (!dream) { const x = lerp(60, 112, ramp(s, 0, 2.4)); saul(x, 258, { step: s < 2.4 ? now * 5 : null, nod: 0.18, h1: [14, -48] }); person('lad', x - 56, 254, { step: s < 2.4 ? now * 5 + 1 : null }); } }); if (dream) haze(now);
  };
  const oakS = (dream) => ({ s, now, p, B }) => {
    const v = cam(p, now), G = dream ? 0 : p.give, walk = !dream && B.p.give < 0.5; sky('noon', v, now, { sun: [60, 36, 17], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => {
      flat(216, '#bda968'); poly([[-1500, 250], [1900, 246], [1900, 274], [-1500, 280]], '#e6d0a0'); poly([[318, 244], [330, 130], [364, 130], [380, 244]], '#6b4a34'); limb([[340, 140], [286, 92]], '#6b4a34', 13); limb([[352, 136], [412, 88]], '#6b4a34', 13); for (const [x, y, r, c] of [[270, 84, 44, '#4f7043'], [424, 80, 46, '#4f7043'], [312, 50, 50, '#5f8450'], [382, 46, 52, '#5f8450'], [346, 88, 46, '#567a49']]) oval(x, y, r * 1.15, r * 0.86, c); poly([[200, 252], [470, 246], [500, 262], [190, 266]], 'rgba(60,70,40,.24)');
      const u = walk ? lerp(70, 0, ramp(s, 0, 3)) : 0, st = walk && s < 3 ? now * 5 : null; for (const [x, y, c] of [[318, 252, '#8a6a50'], [342, 258, '#e6dcc6'], [366, 252, '#5a463c']]) sheep(x + u, y, 0.62, now + x, c, -1); person('reuben', 300 + u, 250, { face: -1, step: st, h1: [16, -50] }); person('judah', 256 + u, 253, { face: -1, step: st === null ? null : st + 1, lean: 0.12 * G, h1: G > 0.3 ? [38, -62] : [20, -52], h2: [14, -48] }); person('brother', 220 + u, 246, { face: -1, k: 0.97, step: st === null ? null : st + 2, h1: G > 0.3 ? [16, -46] : [28, -74 + Math.sin(now * 2.6) * 4] }); if (G < 0.5) { loaf(236 + u, 198); loaf(238 + u, 193); loaf(235 + u, 188); } else loaf(243 + u, 202);
      { const x = 236 + u, y = 186; oval(x, y, 10, 16, '#7a4a34', 0.2); limb([[x - 4, y - 16], [x - 8, y - 24]], '#7a4a34', 5); limb([[x + 6, y - 14], [x - 12, y - 2]], '#d9b98a', 1.6); }
      if (!dream) { saul(148, 258, { nod: 0.16 + 0.16 * G, h1: G > 0.3 ? [28, -52] : [14, -48], h2: G > 0.3 ? [24, -49] : undefined }); person('lad', 88, 254, {}); if (G > 0.6) { loaf(187, 188, 1.05); loaf(189, 182, 1.05); } } }); if (dream) haze(now);
  };

  // ── 弹琴的先知从山上下来 ──
  const harp = (x, y, k, now) => put(x, y, k, () => { g.beginPath(); g.moveTo(-8, 16); g.quadraticCurveTo(-18, -10, -6, -26); g.quadraticCurveTo(8, -28, 18, -18); g.lineTo(-4, 18); g.closePath(); g.fillStyle = 'rgba(255,240,200,.25)'; g.fill(); limb([[-8, 16], [-13, -6], [-6, -26]], '#8a5a2c', 4.4); limb([[-6, -26], [18, -18]], '#8a5a2c', 4); limb([[18, -18], [-6, 17]], '#a8743c', 2.6); for (let n = 0; n < 5; n++) limb([[-11 + n * 1.2, -12 + n * 5], [12 - n * 3.6, -18 + n * 5.4 + Math.sin(now * 20 + n) * 0.5]], '#f6e6bc', 1); });
  const lyre = (x, y, k) => put(x, y, k, () => { oval(0, 10, 11, 8, '#a8743c'); limb([[-8, 6], [-12, -16]], '#8a5a2c', 3.4); limb([[8, 6], [12, -16]], '#8a5a2c', 3.4); limb([[-15, -16], [15, -16]], '#8a5a2c', 3.4); for (const u of [-5, 0, 5]) limb([[u, -15], [u, 8]], '#f6e6bc', 1); });
  const drum = (x, y, k, now) => put(x, y, k, () => { oval(0, 0, 13, 14, '#8a5a2c'); oval(-1.6, 0, 10.6, 11.6, '#f0dfba'); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.25) * 12.4, Math.sin(n * 1.25) * 13.4, 2, 2, '#e8b84a'); }, Math.sin(now * 6) * 0.12);
  const hillS = (dream) => ({ s, now, p, B }) => {
    const v = cam(p, now), D = p.down, J = p.join, L = p.light; sky(dream ? 'day' : 'dusk', v, now, { sun: dream ? null : [70, 128, 19], hills: dream ? ['#a8b08c', '#8f9a70'] : ['#8a5f80', '#75506f'] }); const G1 = dream ? '#b7a868' : '#a9804e', G2 = dream ? '#e6d0a0' : '#dba878';
    lens(v, 0.8, () => { poly([[150, 260], [260, 176], [350, 112], [430, 104], [560, 150], [760, 260]], dream ? '#93a06a' : '#8a6250'); altar(410, 108, 0.6); house(462, 124, 0.7); });
    lens(v, 1, () => {
      flat(222, G1); poly([[180, 262], [300, 206], [420, 150], [1900, 150], [1900, 900], [140, 900]], G1); poly([[-1500, 250], [150, 250], [250, 232], [340, 188], [420, 150], [452, 150], [380, 206], [280, 262], [160, 282], [-1500, 282]], G2);
      const at = (o) => { const x = lerp(392, 176, D) + o, y = x > 250 ? lerp(238, 166, cl((x - 250) / 170)) + 12 : 252; return [x, y]; };
      const b = Math.sin(now * 3); [['seer4', 108, 1.8], ['seer3', 72, 1.2], ['seer2', 36, 0.6], ['seer1', 0, 0]].forEach(([w, o, q], i) => { const [x, y] = at(o); const sway = Math.sin(now * 3 + q) * 0.06; person(w, x, y, { face: -1, step: B.p.down !== D || D < 0.98 ? now * 4 + q : null, lean: sway, nod: -0.06 + sway, h1: i === 3 ? [20, -52 + b * 3] : i === 2 ? [22, -66] : i === 1 ? [13, -80] : [19, -50 + b * 2], h2: i === 3 ? [14, -62] : i === 2 ? [16, -60 + b * 6] : i === 1 ? [17, -76] : [15, -60] }); if (i === 3) harp(x - 15, y - 62, 0.9, now); if (i === 2) drum(x - 25, y - 68, 0.8, now); if (i === 1) limb([[x - 9, y - 84], [x - 32, y - 72]], '#c9a05a', 3.4); if (i === 0) lyre(x - 17, y - 58, 0.85); });
      if (!dream) { above(118, 236, L, now); const sx = lerp(70, 118, ramp(J, 0, 0.5)), h = ramp(J, 0.4, 1), sw = Math.sin(now * 2.6) * 0.07 * h; saul(sx, 258, { step: J < 0.45 && J > 0.01 ? now * 5 : null, nod: lerp(0.1, -0.24, h) + sw, lean: sw, h1: h > 0.3 ? [lerp(12, 26, h), lerp(-50, -92, h) + Math.sin(now * 2.6) * 4] : undefined, h2: h > 0.3 ? [lerp(8, -16, h), lerp(-50, -90, h) - Math.sin(now * 2.6) * 4] : undefined, rim: 0.6 * L, rimC: '255,232,170' }); person('lad', 12, 254, { nod: -0.1, h1: J > 0.5 ? [16, -64] : undefined }); }
      if (p.seen > 0.5) { poly([[250, 262], [1900, 250], [1900, 900], [230, 900]], G1); const t = Math.sin(now * 2.4) * 3, an = p.seen > 1.5; person('woman', 292, 262, { face: -1, h1: [14, -76] }); person('man2', 326, 266, { face: an ? 1 : -1, h1: an ? [14, -50] : [34, -76 + t], nod: 0.04 }); person('elder', 366, 266, { face: -1, h1: an ? [28, -70 + t] : [12, -52] }); person('woman2', 402, 264, { face: -1, h1: [12, -72] }); }
    }); if (dream) haze(now);
  };

  const uncleS = ({ now, p }) => {
    const v = cam(p, now), n = p.near, t = Math.sin(now * 2.4) * 3; sky('dusk', v, now, { sun: [76, 140, 19], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => {
      flat(216, '#a97c56'); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#96694a'); house(376, 236, 2.2, 1); jar(306, 244, 0.95); for (const x of [-50, -16, 18, 52]) limb([[x, 244], [x, 210]], '#6b4530', 4); limb([[-60, 218], [60, 218]], '#6b4530', 3.4); limb([[-60, 232], [60, 232]], '#6b4530', 3.4); S.donkey(-12, 246, 0.95, now, { face: 1 }); S.donkey(28, 250, 1, now + 2, { face: 1 });
      person('uncle', lerp(148, 178, n), 254, { lean: 0.14 * n, nod: -0.12, h1: p.ask > 0.4 ? [30, -62 + t] : [14, -48] }); person('lad', 294, 252, { face: -1, nod: p.say < 0.4 && n > 0.5 ? -0.1 : 0.1, h1: [14, -48] });
      const hold = n > 0.5 && p.say < 0.4 && p.ask < 0.4; saul(238, 256, { face: -1, nod: hold ? 0.3 : 0.18, h1: p.say > 0.4 ? [28, -56 - t] : hold ? [11, -52] : undefined }); if (hold) { const q = 0.6 + 0.4 * Math.sin(now * 2); limb([[238, 130], [245, 132], [249, 142]], `rgba(240,200,90,${0.7 * q})`, 2.4); glow(248, 140, 26, 0.5 * q); }
    });
  };

  /** 米斯巴：撒母耳站在高一点的石头上，全体百姓在右 */
  const mass = (now, x0, rows, cols, y0, o = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < cols; n++) { const i = r * cols + n; folk(x0 + n * 25 + (r % 2) * 12, y0 + r * 13, 0.66 + r * 0.08, i * 3 + r, { face: o.face ?? -1, nod: o.nod ?? 0, up: o.up ? cl(o.up * 1.5 - RN[i] * 0.5) * (0.84 + 0.16 * Math.sin(now * 6 + i)) : 0 }); } };
  const crowdS = (light) => ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: null, hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => { flat(206, '#cfb27a'); if (light) above(120, 226, p.light, now); poly([[40, 262], [62, 232], [100, 222], [146, 230], [168, 262]], '#9a8068'); poly([[112, 262], [122, 226], [146, 230], [168, 262]], '#7d6652'); mass(now, 188, 4, 13, 212, { nod: p.say > 0.3 || light ? 0 : 0.34 }); mass(now, -330, 3, 12, 214, { face: 1, nod: p.say > 0.3 || light ? 0 : 0.34 }); const t = Math.sin(now * 2.2) * 4; person('samuel', 104, 226, { nod: light ? -0.3 : 0.04, face: 1, h1: light ? [24, -92] : p.say > 0.4 ? [34, -72 + t] : [20, -56], h2: light ? [12, -96] : undefined }); });
  };

  const lotsS = ({ s, now, p, B }) => {
    const v = cam(p, now), at = B.at, stg = at.startsWith('十二') ? 0 : at.startsWith('便雅悯的') ? 1 : 2; sky('noon', v, now, { sun: null, hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => {
      flat(200, '#cfb27a'); const N = [12, 8, 5][stg], pick = [7, 5, 2][stg], u = cl(s / 5), cur = Math.min(pick, Math.floor(u * (pick + 1))), done = s > 5;
      for (let i = 0; i < N; i++) { const row = stg === 2 ? 0 : i % 2, c = stg === 2 ? i : Math.floor(i / 2), W = [66, 92, 58][stg], x = 200 + (c - ([5, 3, 4][stg]) / 2) * W + row * 22, on = i === cur ? 1 : 0, fw = stg === 2 ? 0 : on * 14, y = (stg === 2 ? 240 : 224 + row * 30) + fw, k = stg === 2 ? 0.94 : 0.62 + row * 0.08;
        if (on) { g.save(); g.translate(x, y); g.scale(1, 0.3); glow(0, 0, stg === 2 ? 54 : 58, done ? 0.95 : 0.55, '255,240,180'); g.restore(); glow(x, y - 40, 54, done ? 0.5 : 0.25, '255,240,180'); }
        fade(done && !on ? 0.45 : 1, () => { if (stg === 2) { if (i !== pick) folk(x, y, k, [1, 4, 0, 6, 3][i], { face: x < 200 ? 1 : -1, nod: done ? 0.16 : 0 }); } else { const m = stg ? 3 : 4; for (let n = 0; n < m; n++) folk(x + (n - (m - 1) / 2) * 13, y + (n % 2) * 5, k, i * 2 + n, { face: 1 }); } }); }
    });
  };

  const bagsS = ({ s, now, p, B }) => {
    const v = cam(p, now), f = p.found, mind = B.set === 'bagsMind', run = B.p.found > 0.5; sky('day', v, now, { sun: [330, 40, 17], hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => {
      flat(212, '#c9ac72'); if (!run) lens({ cx: 200, cy: 138, z: 1 }, 1, () => { for (let n = 0; n < 9; n++) folk(300 + n * 17, 218, 0.4, n, { face: 1 }); for (let n = 0; n < 9; n++) folk(-120 + n * 17, 218, 0.4, n + 2, { face: -1 }); });
      for (const [x, y, k, c, d] of [[96, 236, 1.2, '#a8785a', '#87593f'], [146, 234, 1.25, '#8a9a8f', '#6a7a70'], [262, 234, 1.3, '#c9a878', '#a8885c'], [314, 238, 1.2, '#8f6a4a', '#6f4e34']]) sacks(x, y, k, c, d); for (let n = 0; n < 16; n++) limb([[150 + n * 7, 256 + (n % 3) * 3], [158 + n * 7, 250 + (n % 4) * 3]], '#d8b45c', 2);
      const r = ramp(f, 0.55, 1); saul(202, 256, { sit: 1 - r, seat: lerp(13, 47, r), lean: lerp(0.46, 0.1, r), nod: lerp(mind && B.p.cx > 203 ? 0.5 : 0.42, 0.24, r), h1: r > 0.3 ? [26, -56] : [27, -20], h2: r > 0.3 ? [-14, -52] : [25, -15] }); for (const [x, y] of [[199, 199], [204, 194], [195, 205]]) if (r < 0.2) limb([[x, y], [x + 7, y - 4]], '#e6c468', 2);
      if (run) { const q = lerp(150, 0, ramp(s, 0, 2.2)), st = s < 2.2 ? now * 8 : null, pl = ramp(s, 2.2, 3); person('man', 254 + q, 256, { face: -1, step: st, lean: 0.12, h1: pl > 0.2 ? [30, -58] : [26, -70] }); person('brother', 150 - q, 256, { step: st, lean: 0.12, h1: pl > 0.2 ? [32, -58] : [26, -70] }); person('man2', 292 + q * 1.2, 252, { face: -1, step: st === null ? null : st + 1, h1: [28, -72] }); }
      for (const [x, y, k, c, d] of run ? [[84, 266, 1.1, '#c0a070', '#9d8052'], [330, 268, 1.15, '#a8785a', '#87593f']] : [[118, 268, 1.2, '#c0a070', '#9d8052'], [166, 272, 1, '#a8785a', '#87593f'], [250, 272, 1.05, '#8a9a8f', '#6a7a70'], [298, 268, 1.25, '#c9b48a', '#a6916a']]) sacks(x, y, k, c, d); if (!run) put(60, 262, 1, () => { poly([[-24, 0], [-14, -26], [12, -26], [26, 0]], '#7a4a34'); limb([[-14, -26], [12, -26]], '#e0b060', 3); });
    });
  };

  const kingS = ({ now, p, B }) => {
    const v = cam(p, now), r = p.rise, C = p.cheer; sky('noon', v, now, { sun: [60, 36, 17], hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => {
      flat(204, '#cfb27a'); mass(now, -260, 3, 38, 210, { face: 1, up: C }); glow(204, 150, 110, 0.35 * r);
      const st = 1 - r; saul(204, 254, { nod: lerp(0.62, 0.12, r), lean: 0.5 * st, h1: [12, -46], k: 1.04 }); const bx = 204 - 13 * TALL; if (r > 0.9) for (const [x, y, a] of [[bx + 2, 147, -0.4], [bx + 6, 151, 0.2], [212, 148, -0.5], [210, 152, 0.3]]) limb([[x, y], [x + 9 * Math.cos(a), y + 9 * Math.sin(a)]], '#f0cc6a', 2.4);
      person('samuel', 138, 256, { nod: -0.1, h1: p.show > 0.4 ? [34, -84 + Math.sin(now * 2) * 3] : [16, -50] }); const t = Math.sin(now * 6) * 5 * C; person('man', 262, 258, { face: -1, nod: -0.12, h1: C > 0.4 ? [16, -112 + t] : [12, -48], h2: C > 0.4 ? [10, -110 - t] : undefined }); person('woman2', 296, 260, { face: -1, nod: -0.12, h1: C > 0.4 ? [18, -110 - t] : [12, -56] }); person('brother2', 96, 260, { nod: -0.12, h1: C > 0.4 ? [18, -112 - t] : undefined }); person('elder', 332, 262, { face: -1, nod: -0.1, h1: C > 0.4 ? [18, -108 + t] : [13, -46] });
    });
  };

  return {
    /** 一只手托着小油瓶 */
    bottle({ now, p }) {
      const v = cam(p, now); S.wash(['#6a4a72', '#d98a68', '#f6c890']); lens(v, 0.3, () => { glow(150, 190, 150, 0.6); oval(150, 200, 22, 22, '#ffe6b0'); S.ridge(218, 24, '#86647a', 0.012, 2); }); lens(v, 1, () => put(204, 186 + Math.sin(now * 1.2) * 1.4, 1, () => { glow(-4, -40, 100, 0.5); poly([[44, 6], [260, 50], [260, 130], [30, 44]], '#e9e2d0'); poly([[44, 6], [60, 8], [46, 52], [30, 44]], '#6f8fb0'); poly([[4, 0], [52, 8], [40, 42], [-6, 26]], '#a56d47'); g.beginPath(); g.moveTo(-14, -82); g.lineTo(6, -82); g.quadraticCurveTo(8, -62, 24, -42); g.quadraticCurveTo(34, -8, 14, 4); g.lineTo(-22, 4); g.quadraticCurveTo(-42, -8, -32, -42); g.quadraticCurveTo(-16, -62, -14, -82); g.fillStyle = '#c2713f'; g.fill(); limb([[-29, -34], [21, -34]], '#f0c46a', 3.4); limb([[-15, -84], [7, -84]], '#8f4a2a', 6); limb([[12, -56], [21, -28]], 'rgba(255,230,190,.5)', 4); for (const [x, y] of [[-30, -4], [-33, 8], [-29, 20]]) limb([[4, y + 6], [x, y]], '#a56d47', 13); limb([[14, 8], [26, -22]], '#a56d47', 14); }));
    },
    oil: oilS, oilTalk: oilS, tombDream: tombS(true), tomb: tombS(false), oakDream: oakS(true), oak: oakS(false), oakEnd: oakS(false), hillDream: hillS(true), hill: hillS(false), hillSeen: hillS(false),
    /** 吉甲：河边的坛，太阳一天一天过去 */
    gilgal({ s, now, p }) {
      const v = cam(p, now), d = mod((Math.min(s, 8.99) / 9) * 7), dk = Math.pow(Math.abs(d - 0.5) * 2, 4); S.wash(['#4f8fc0', '#a8c8cc', '#ecdcb4']); fade(dk, () => S.wash(['#141a3a', '#4a3a66', '#a86a66'])); lens(v, 0.2, () => { const x = 20 + d * 360, y = 160 - Math.sin(Math.PI * d) * 124; glow(x, y, 100, 0.55); oval(x, y, 16, 16, '#ffeebd'); }); lens(v, 0.4, () => S.ridge(196, 24, '#9a8a78', 0.012, 2)); lens(v, 1, () => { flat(208, '#c4a870'); poly([[-1500, 214], [1900, 206], [1900, 226], [-1500, 236]], '#5f9ab0'); for (let n = 0; n < 14; n++) { const x = -260 + n * 62 + Math.sin(now + n) * 6; limb([[x, 224], [x + 18, 223]], 'rgba(240,250,250,.5)', 1.8); } S.palm(66, 240, 0.9, now); S.palm(350, 236, 0.8, now + 1); altar(214, 256, 1.5, now, 0); for (let n = 0; n < 7; n++) { const on = n <= Math.floor((Math.min(s, 8.99) / 9) * 7); oval(272 + n * 11, 262, 4, 3, on ? '#7d6652' : 'rgba(90,70,50,.18)'); } fade(dk * 0.5, () => box(-1600, 200, 3600, 900, '#1a2146')); }); haze(now);
    },
    /** 转身：他往左走，撒母耳留在右边 */
    part({ now, p }) {
      const v = cam(p, now), G = p.go, H = p.heart, wk = G > 0.02; sky('day', v, now, { sun: [70, 60, 18], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(210, '#c4a870'); poly([[-1500, 244], [520, 244], [520, 282], [-1500, 280]], '#e6d0a0'); box(392, 60, 1300, 176, '#c9a878'); box(384, 50, 1300, 14, '#a88258'); bush(30, 232, 0.9); person('samuel', 300, 254, { face: -1, h1: [18, -54] }); S.staff(281, 255, 72); const x = lerp(236, 116, G); if (H > 0.02) above(x, 236, 0.55 * H, now); saul(x, 256, { face: -1, step: wk ? now * 5 : null, nod: lerp(0.1, -0.02, H), rim: 0.7 * H, rimC: '255,222,150' }); if (H > 0.02) { const q = 0.75 + 0.25 * Math.sin(now * 3); glow(x - 2, 178, 30, H * q, '255,214,120'); oval(x - 3, 178, 3.4 * H, 3.8 * H, '#ffeeb8'); } });
    },
    /** 一直往前走 */
    walk({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 110, 20], hills: ['#8a6a80', '#75566f'] }); lens(v, 1, () => { flat(216, '#b08a5c'); poly([[-1500, 244], [1900, 244], [1900, 276], [-1500, 276]], '#dfb98a'); for (let n = 0; n < 15; n++) { const x = 800 - mod(now * 0.05 + n / 15) * 1300; if (n % 3) rock(x, 232 + (n % 4) * 3, 0.5 + RN[n] * 0.4, '#94745e', '#775a48'); else bush(x, 230, 0.8 + RN[n] * 0.5, '#7a744e'); } saul(212, 256, { step: now * 5.6, nod: 0.02, h1: [20, -50] }); loaf(237, 189, 1); loaf(236, 184, 1); person('lad', 138, 254, { step: now * 6 + 1, h1: [16, -50] }); dust(264, now, 0.18); });
    },
    /** 俗话：大个子铁匠抱着小鼓唱歌，邻居笑他 */
    saying({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 4); sky('noon', v, now, { sun: null, hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => { flat(218, '#d2b27c'); for (const [x, k] of [[20, 2], [160, 1.8], [330, 2.1], [470, 2]]) house(x, 230, k); jar(96, 242, 1); person('scoff2', 172, 256, { k: 1.12, lean: t * 0.05, nod: -0.16 + t * 0.05, h1: [22, -66], h2: [18, -60 + t * 7] }); drum(172 + 28, 256 - 76, 0.86, now); const h = Math.sin(now * 5) * 0.05; person('woman', 262, 254, { face: -1, nod: 0.06 + h, h1: [11, -72] }); person('woman2', 300, 256, { face: -1, nod: 0.06 - h, h1: [30, -72 + t * 2] }); person('child', 232, 260, { face: -1, k: 0.6, step: now * 5, h1: [18, -84] }); });
    },
    /** 高处，只有他一个 */
    high({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 50, 13], hills: ['#33305a', '#28264c'] }); lens(v, 0.5, () => S.ridge(226, 20, '#24224a', 0.02, 3)); lens(v, 1, () => { poly([[-1500, 262], [40, 250], [130, 214], [290, 210], [380, 246], [1900, 262], [1900, 900], [-1500, 900]], '#3a3352'); altar(250, 218, 1.05, now, 8); const x = lerp(120, 178, ramp(s, 0, 2.6)); saul(x, 222, { step: s < 2.6 ? now * 4 : null, nod: -0.1, h1: [14, -50] }); });
    },
    uncle: uncleS, assembly: crowdS(false), ask: crowdS(true),
    /** 从罐里摸出一块陶片 */
    shard({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1.4, 4); S.wash(['#a8b890', '#d0bc88', '#cfb27a']); lens(v, 1, () => { box(-900, 236, 2200, 400, '#a88858'); put(200, 262, 1, () => { g.beginPath(); g.moveTo(-36, -96); g.lineTo(36, -96); g.quadraticCurveTo(82, -58, 50, 0); g.lineTo(-50, 0); g.quadraticCurveTo(-82, -58, -36, -96); g.fillStyle = '#c2713f'; g.fill(); limb([[-64, -52], [64, -52]], '#e9b478', 4); oval(0, -96, 38, 9, '#8f4a2a'); oval(0, -96, 31, 6, '#3a1f1a'); }); const y = lerp(172, 104, u); g.save(); g.beginPath(); g.rect(-900, -400, 2200, 566); g.clip(); limb([[340, y - 90], [262, y - 50], [214, y - 8]], '#e9e2d0', 34); limb([[232, y - 26], [208, y + 2]], '#a56d47', 22); for (const o of [-9, -1, 7]) limb([[210 + o * 0.6, y], [200 + o, y + 22]], '#a56d47', 8); put(199, y + 32, 1, () => { glow(0, 0, 44, 0.8 * u); poly([[-13, -10], [9, -13], [15, 3], [3, 14], [-12, 8]], '#e2b98a'); poly([[9, -13], [15, 3], [3, 14], [4, 0]], '#c2935f'); limb([[-7, -3], [3, -5]], '#8a3a2a', 2.4); limb([[-5, 4], [2, 2]], '#8a3a2a', 2.4); }); g.restore(); if (u < 0.4) oval(200, 166, 31, 3, 'rgba(58,31,26,.4)'); });
    },
    lots: lotsS,
    /** 大家东张西望 */
    seek({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => { flat(206, '#cfb27a'); for (let r = 0; r < 2; r++) for (let n = 0; n < 22; n++) folk(-220 + n * 38 + r * 16, 216 + r * 14, 0.66 + r * 0.1, n * 3 + r, { face: Math.sin(now * 1.3 + n * 1.9 + r) > 0 ? 1 : -1 }); const F1 = (o) => (Math.sin(now * 1.2 + o) > 0 ? 1 : -1); person('samuel', 200, 256, { face: F1(0), h1: [18, -54] }); S.staff(200 + 19 * F1(0), 257, 72); person('man', 118, 258, { face: F1(2), h1: [15, -86] }); person('woman', 286, 258, { face: F1(1), h1: [15, -84] }); person('elder', 72, 260, { face: F1(3.4) }); person('kish', 330, 260, { face: F1(4.4), h1: [30, -56] }); });
    },
    bags: bagsS, bagsMind: bagsS, king: kingS, kingUp: kingS,
    /** 写书卷 */
    scroll({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.6, 6.5); S.wash(['#4a3a44', '#6f5048', '#8f6a54']); lens(v, 1, () => { for (let i = 0; i < 24; i++) box(-420 + RN[i] * 1240, 0 + RN[i + 30] * 190, 28, 3.4, 'rgba(40,24,28,.18)', 1); flat(222, '#5f4238'); above(306, 236, 0.4, now); glow(150, 176, 150, 0.6, '255,190,110'); person('samuel', 246, 254, { face: -1, sit: 1, seat: 22, lean: 0.26, nod: 0.3, h1: [lerp(48, 30, mod(u * 4)), -46 + Math.sin(now * 9) * 1], h2: [36, -44] }); box(128, 214, 112, 8, '#8a6242', 2); box(138, 222, 7, 38, '#6b4a30'); box(224, 222, 7, 38, '#6b4a30'); oil(140, 212, 0.9, now); poly([[158, 208], [222, 208], [228, 215], [152, 215]], '#f0e3c4'); poly([[158, 208], [222, 208], [222, 180], [158, 180]], '#f0e3c4'); limb([[156, 180], [224, 180]], '#b98d5a', 5); for (let r = 0; r < 4; r++) { const w = cl(u * 4 - r); if (w > 0) for (let m = 0; m < 6 * w; m++) limb([[216 - m * 9, 188 + r * 5], [211 - m * 9, 188 + r * 5]], '#5a3a34', 1.6); } });
    },
    /** 老房子，进门还是要低头 */
    home({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.8, 5.4), dk = cl(1 - Math.abs(u - 0.78) * 3.2); sky('dusk', v, now, { sun: [66, 132, 19], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => { flat(222, '#a97c56'); box(196, 84, 240, 150, '#c99a72'); box(186, 74, 260, 16, '#a87858', 2); box(330, 84, 106, 150, '#a87c5a'); box(256, 134, 62, 100, '#ffcf82', 3); limb([[250, 132], [324, 132]], '#7a4a34', 7); glow(286, 186, 90, 0.5); poly([[256, 234], [318, 234], [300, 266], [196, 266]], 'rgba(255,214,140,.35)'); jar(216, 240, 0.95); sheep(70, 248, 1, now); sheep(104, 252, 1, now + 2, '#efe3cc', 1, 0.8); const x = lerp(150, 284, u); saul(x, lerp(254, 236, u), { k: lerp(1, 0.86, u), step: u > 0.01 && u < 0.99 ? now * 4 : null, lean: 0.4 * dk, nod: 0.12 + 0.42 * dk }); });
    },
    /** 勇士跟着他 */
    road({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 50, 18], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(214, '#c4a870'); poly([[-1500, 240], [1900, 240], [1900, 278], [-1500, 278]], '#e6d0a0'); for (let n = 0; n < 12; n++) { const x = -500 + mod(now * 0.045 + n / 12) * 1300; if (n % 3) rock(x, 230, 0.6 + RN[n] * 0.4); else tree(x, 230, 0.7, '#6f8a56', '#587045'); } glow(270, 190, 120, 0.35); saul(140, 256, { face: -1, step: now * 5, nod: 0.06 }); [['brave1', 212, 254], ['brave2', 250, 258], ['brother2', 288, 253], ['brave1', 326, 258], ['brave2', 364, 254]].forEach(([w, x, y], i) => { person(w, x, y, { face: -1, step: now * 5 + i * 1.3, h1: [15, -56] }); limb([[x - 15, y], [x - 15, y - 122]], '#8a5a34', 2.6); poly([[x - 19, y - 121], [x - 15, y - 136], [x - 11, y - 121]], '#b8c2ca'); }); dust(266, now, 0.2); });
    },
    /** 路边抱着手看的人 */
    scoff({ s, now, p }) {
      const v = cam(p, now), x = lerp(170, 104, cl(s / 7)); sky('day', v, now, { sun: null, hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(210, '#c4a870'); poly([[-1500, 226], [1900, 226], [1900, 250], [-1500, 250]], '#e6d0a0'); house(420, 226, 1.8); saul(x, 240, { k: 0.8, face: -1, step: now * 5 }); for (let n = 0; n < 5; n++) folk(x + 56 + n * 24, 238 + (n % 2) * 3, 0.78, n * 2, { face: -1, step: now * 5 + n }); const t = Math.sin(now * 2.2) * 0.04; person('scoff1', 268, 260, { face: -1, nod: -0.12 + t, h1: [8, -58], h2: [15, -60] }); person('scoff2', 312, 262, { face: -1, nod: t, h1: [30, -70 + Math.sin(now * 2.4) * 4] }); person('simeon', 352, 260, { face: -1, nod: -0.06 - t, h1: [8, -58], h2: [15, -60] }); });
    },
    /** 送礼物的人；空着手的三个人 */
    gifts({ now, p }) {
      const v = cam(p, now), L = p.look; sky('day', v, now, { sun: [330, 36, 17], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(216, '#c9ac72'); house(24, 234, 2.2); saul(112, 256, { nod: 0.1, h1: [12, -48] }); jar(156, 262, 0.9); put(182, 264, 1, () => { poly([[-15, -14], [15, -14], [10, 0], [-10, 0]], '#a8743c'); for (let n = 0; n < 5; n++) oval(-10 + n * 5, -16 - (n % 2) * 3, 4, 4, n % 2 ? '#8a3a5a' : '#d9a03e'); }); sheep(150, 246, 0.9, now); person('woman', 214, 254, { face: -1, lean: 0.24, nod: 0.2, h1: [32, -44], h2: [28, -42] }); loaf(182, 209); loaf(184, 204); person('elder', 250, 252, { face: -1, lean: 0.06, h1: [22, -54], h2: [18, -52] }); jar(229, 200, 0.5); person('scoff1', 316, 256, { face: -1, nod: -0.1, h1: [8, -58], h2: [15, -60] }); person('scoff2', 350, 258, { face: -1, nod: 0.02, h1: [-10, -45] }); person('simeon', 382, 256, { face: -1, nod: -0.08, h1: [8, -58], h2: [15, -60] }); });
    },
    /** 夜里，他一个人站在家门外 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 50, 13], hills: ['#2a3058', '#20254a'] }); lens(v, 1, () => { flat(216, '#2c2f4c'); house(300, 238, 2.1, 1, '#4a4766', '#3a3754'); for (const x of [20, 54, 88]) limb([[x, 246], [x, 212]], '#3f3a56', 4); limb([[-300, 220], [92, 220]], '#3f3a56', 3.4); limb([[-300, 234], [92, 234]], '#3f3a56', 3.4); S.donkey(28, 248, 1, now, { face: 1, c: '#5f5a72' }); saul(178, 256, { face: -1, nod: -0.02 + Math.sin(now * 0.8) * 0.03, h1: [13, -46] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
