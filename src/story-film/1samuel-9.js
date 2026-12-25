// 《撒母耳记上》第 9 章，「讲成故事」的写法：高个子扫罗出门找驴，找了三天没找到，差一点就回家；仆人手里的一小块银子让他上了山，山上有人从昨天起就在等他。
// 回家的路在左，苏弗地的城在右边坡上，全章一致。扫罗按 k 1.28 画，肩膀以上高过所有人。上帝只用光。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const TALL = 1.2;
const FORK = { cx: 200, cy: 150, z: 1.1, turn: 0, point: 0, bag: 0, coin: 0, go: 0 }, GATE = { cx: 220, cy: 150, z: 1.1, sx: -90, bow: 0, say: 0, look: 0, light: 0, up: 0 }, HALL = { cx: 200, cy: 150, z: 1, x: -90, seat: 0, dish: 0, eat: 0, call: 0 };
const START = {
  pen: { cx: 200, cy: 150, z: 1.1 }, door: { cx: 200, cy: 150, z: 1.2 }, crowd: { cx: 200, cy: 150, z: 1.4 }, send: { cx: 200, cy: 156, z: 1.3, go: 0 },
  rocks: { cx: 200, cy: 140, z: 1.1 }, lands: { cx: 200, cy: 150, z: 1 }, tracks: { cx: 200, cy: 170, z: 1.4 },
  fork: FORK, forkBag: { ...FORK, turn: 0 }, forkEnd: { ...FORK, coin: 1 }, palmful: { cx: 200, cy: 150, z: 1 },
  slope: { cx: 210, cy: 150, z: 1.05, talk: 0, go: 0 }, gate: GATE, gateLook: { ...GATE, sx: 56 }, gateTalk: { ...GATE, sx: 150 },
  before: { cx: 200, cy: 150, z: 1.1, light: 0 }, flask: { cx: 200, cy: 150, z: 1.1 }, press: { cx: 200, cy: 150, z: 1.05 }, wait: { cx: 200, cy: 150, z: 1.2 }, climb: { cx: 200, cy: 150, z: 1.05 },
  hall: HALL, hallSit: { ...HALL, x: 282, seat: 1 }, hallEat: { ...HALL, x: 282, seat: 1, dish: 1 }, shelf: { cx: 200, cy: 150, z: 1.1 },
  roof: { cx: 200, cy: 150, z: 1.1 }, dawn: { cx: 200, cy: 150, z: 1.1, up: 0 }, edge: { cx: 190, cy: 150, z: 1.05, go: 0, stop: 0, hand: 0 }, edgeEnd: { cx: 190, cy: 150, z: 1.2, go: 1, stop: 1, hand: 0 },
};
export const BEATS = chain(START, [
  ['家里丢了几头驴', 'pen', 7, { cx: 214, cy: 156, z: 1.3 }],
  ['他有个儿子叫扫罗', 'crowd', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['他都要低头', 'door', 6, { cx: 196, cy: 154, z: 1.7 }],
  ['你带一个仆人', 'send', 6, { cx: 190, cy: 158, z: 1.5 }],
  ['扫罗就去了', 'send', 6, { go: 1, cx: 272, cy: 150, z: 1.05 }],
  ['先是以法莲山地', 'rocks', 8, { cx: 220, cy: 130, z: 1.25 }],
  ['沙利沙地，没有', 'lands', 8, { cx: 200, cy: 154, z: 1.15 }],
  ['仆人蹲下来看地上的蹄印', 'tracks', 7, { cx: 214, cy: 186, z: 1.9 }],
  ['走到苏弗地', 'fork', 6, { cx: 190, cy: 150, z: 1.2 }],
  ['免得我父亲不再为驴担心', 'fork', 6, { turn: 1, cx: 172, cy: 162, z: 1.7 }],
  ['他望着坡上的一座城', 'fork', 6, { turn: 1, point: 0.4, cx: 280, cy: 136, z: 1.3 }],
  ['有一位上帝的人', 'fork', 6, { turn: 0, point: 1, cx: 220, cy: 158, z: 1.6 }],
  ['扫罗把袋子翻过来', 'forkBag', 7, { bag: 1, cx: 176, cy: 176, z: 1.9 }],
  ['仆人摊开手', 'palmful', 7, { cx: 206, cy: 156, z: 1.35 }],
  ['扫罗看看银子', 'forkEnd', 6, { coin: 1, cx: 200, cy: 158, z: 1.75 }],
  ['你说得好', 'forkEnd', 6, { coin: 0, go: 1, cx: 260, cy: 146, z: 1.15 }],
  ['几个女孩提着水罐', 'slope', 6, { cx: 214, cy: 152, z: 1.02 }],
  ['先见在这里吗', 'slope', 6, { talk: 1, cx: 190, cy: 160, z: 1.5 }],
  ['快去吧！」', 'slope', 5, { talk: 1, cx: 262, cy: 164, z: 1.9 }],
  ['女孩们你一句我一句', 'slope', 7, { talk: 1, go: 0.5, cx: 250, cy: 136, z: 1.05 }],
  ['扫罗加快了脚步', 'gate', 6, { sx: 30, cx: 190, cy: 152, z: 1.1 }],
  ['老人就是撒母耳', 'gate', 6, { sx: 40, cx: 290, cy: 164, z: 1.9 }],
  ['昨天的这个时候，耶和华', 'before', 8, { light: 1, cx: 206, cy: 138, z: 1.05 }],
  ['你要膏立他', 'flask', 7, { cx: 200, cy: 164, z: 1.6 }],
  ['非利士人一直压着以色列', 'press', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['从昨天等到今天', 'wait', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['比谁都高出一头', 'gateLook', 6, { sx: 96, cx: 150, cy: 146, z: 1.4 }],
  ['这就是我对你说的那个人', 'gateLook', 7, { sx: 110, light: 1, cx: 206, cy: 134, z: 1.05 }],
  ['扫罗走到老人跟前', 'gateTalk', 6, { sx: 196, bow: 1, cx: 246, cy: 160, z: 1.7 }],
  ['我就是先见', 'gateTalk', 5, { sx: 196, bow: 0.5, say: 0.6, cx: 284, cy: 158, z: 2.2 }],
  ['至于你丢了三天的那几头驴', 'gateTalk', 6, { sx: 196, bow: 0, say: 1, cx: 236, cy: 150, z: 1.4 }],
  ['扫罗愣住了', 'gateTalk', 5, { sx: 190, say: 0, cx: 196, cy: 138, z: 2.4 }],
  ['以色列一切所渴望的', 'gateTalk', 7, { say: 1, cx: 238, cy: 154, z: 1.6 }],
  ['扫罗回头看了一眼', 'gateTalk', 5, { say: 0, look: 1, cx: 166, cy: 146, z: 1.6 }],
  ['我不是便雅悯人吗', 'gateTalk', 7, { say: 0, look: 0, up: 1, cx: 220, cy: 150, z: 1.9 }],
  ['领着他往山上走', 'climb', 7, { cx: 214, cy: 146, z: 1.2 }],
  ['厅堂里已经坐了约三十个客人', 'hall', 7, { x: 26, cx: 160, cy: 152, z: 1.1 }],
  ['撒母耳领着他一直往里走', 'hall', 7, { x: 282, cx: 246, cy: 152, z: 1.15 }],
  ['三十个人都转过头来', 'hallSit', 5, { cx: 196, cy: 178, z: 1.45 }],
  ['撒母耳对厨师说', 'hallSit', 6, { call: 1, cx: 262, cy: 156, z: 1.25 }],
  ['厨师端上来一大块腿肉', 'hallSit', 6, { call: 0, dish: 1, cx: 280, cy: 176, z: 1.9 }],
  ['看，这是留下的', 'hallEat', 6, { call: 1, cx: 262, cy: 162, z: 1.5 }],
  ['他还在路上想着回家', 'shelf', 8, { cx: 200, cy: 146, z: 1.25 }],
  ['扫罗吃了', 'hallEat', 6, { eat: 1, call: 0, cx: 286, cy: 170, z: 2.1 }],
  ['坐在房顶上说话', 'roof', 7, { cx: 200, cy: 146, z: 1 }],
  ['灯亮了很久', 'roof', 7, { cx: 200, cy: 170, z: 1.8 }],
  ['天快亮的时候', 'dawn', 7, { up: 1, cx: 200, cy: 152, z: 1.3 }],
  ['三个人往城外走', 'edge', 7, { cx: 190, cy: 150, z: 1.15 }],
  ['你叫那仆人先走在我们前面', 'edge', 6, { stop: 1, cx: 200, cy: 162, z: 1.6 }],
  ['仆人走远了', 'edge', 7, { stop: 1, go: 1, cx: 170, cy: 140, z: 1 }],
  ['你却站在这里', 'edgeEnd', 6, { cx: 256, cy: 152, z: 1.7 }],
  ['扫罗站住了。四下没有别人', 'edgeEnd', 8, { hand: 1, cx: 278, cy: 176, z: 2.05 }],
]);

const F = FOLK;
const MORE = {
  kish: { ...F.elder, cloth: '#7f5a3a', top: '#7f5a3a', shade: '#62432a', sash: '#d9b060', wrap: '#e2d0a8', band: '#7a2f4a', beard: '#b8aea0', hair: '#b8aea0' }, lad: { ...F.servant, gown: 1, cloth: '#7f9a6f', top: '#7f9a6f', shade: '#617a53', sash: '#d9b98a', wrap: '#e6d8b4', band: '#617a53' },
  girl1: { ...F.woman, cloth: '#d0785a', top: '#d0785a', shade: '#a95b41', wrap: '#f0c4a4', band: '#d0785a' }, girl2: { ...F.woman2, cloth: '#5f9a94', top: '#5f9a94', shade: '#467771', wrap: '#bfe0d8', band: '#5f9a94' }, girl3: { ...F.woman, cloth: '#c9a03e', top: '#c9a03e', shade: '#a07c2a', wrap: '#f2dfa6', band: '#a07c2a' },
  cook: { ...F.man, cloth: '#e6dcc4', top: '#e6dcc4', shade: '#c4b896', sash: '#b8433a', turban: '#e6dcc4' },
};
const ROBE = ['#9a8f7a', '#7a8a6a', '#a8684a', '#5f7f98', '#b98a4a', '#8a6a7a', '#6a7a70', '#c0a070'], WRAP = ['#e6d8b4', '#d8cfb8', '#c9d4e0', '#e2d6ba', '#f0dcb8'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, dust, tree, oil, blaze, sheep, donkey, soldier, banner, bush, above } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const folk = (x, y, k, i, { step = null, face = 1, nod = 0, sit = 0 } = {}) => put(x, y - (step === null ? 0 : Math.abs(Math.cos(step)) * 1.6), k, () => {
    const c = ROBE[i % 8], w = step === null ? 0 : Math.sin(step) * 5, d = sit ? 34 : 0; if (sit) { oval(4, -8, 25, 9, c); oval(4, -5, 25, 6, 'rgba(50,30,30,.2)'); } else { limb([[-4 - w, -8], [-4 - w, -1]], '#6b4a34', 6); limb([[5 + w, -8], [5 + w, -1]], '#6b4a34', 6); }
    poly([[-9, -80 + d], [9, -80 + d], [14 + w * 0.4, -6], [-13 + w * 0.4, -6]], c); limb([[-9, -78 + d], [9, -78 + d]], c, 7); if (!sit) limb([[-11, -46], [11, -46]], 'rgba(60,36,30,.45)', 4.5); limb([[9, -74 + d], [14, -58 + d], [sit ? 20 : 12, -44 + d]], c, 7);
    put(0, -78 + d, 1, () => { oval(1, -16, 9, 10.4, '#a26a44'); oval(-2, -19, 10.6, 9, WRAP[i % 5]); poly([[-12, -20], [-3, -16], [-4, 2], [-14, 0]], WRAP[i % 5]); }, nod);
  }, 0, face);
  const saul = (x, y, o = {}) => person('saulyoung', x, y, { ...o, k: TALL * (o.k ?? 1) });
  const town = (x, y, k, lit = 0, c, d) => { for (const [u, w, q] of [[-54, 2, 0.8], [-20, -7, 1], [18, -4, 0.92], [52, 3, 0.78], [0, 8, 0.8], [34, 10, 0.72]]) house(x + u * k, y + w * k, q * k * 0.72, lit, c, d); };
  /** 走过的几块地：0 山地 1 荒坡 2 矮树 */
  const LAND = [['noon', ['#9aa884', '#83926a'], '#b7a068'], ['day', ['#c0a078', '#a88860'], '#d0a870'], ['dusk', ['#7c6a80', '#665670'], '#a8825c']];
  const pace = (x, y, now, o = {}) => { saul(x, y, { step: now * 5, h1: [18, -52], ...o }); S.staff(x + 21.6, y - 2, 88); };
  const roll = (x, y, s = 1) => { limb([[x - 10 * s, y - 66], [x + 8 * s, y - 80]], '#7a5a3a', 2.4); oval(x - 14 * s, y - 60, 10, 13, '#a8885c'); };

  /** 苏弗地的岔路 */
  const fork = ({ now, p }) => {
    const v = cam(p, now), G = p.go, b = p.bag, go = G > 0.02 && G < 0.98; sky('day', v, now, { sun: [70, 44, 17], hills: ['#a8b08c', '#8f9a70'] });
    lens(v, 0.75, () => { poly([[250, 260], [310, 190], [372, 158], [470, 146], [620, 170], [760, 260]], '#a39a6a'); town(410, 156, 0.9); poly([[300, 236], [352, 196], [392, 160], [402, 160], [368, 200], [326, 240]], '#e6d0a0'); });
    lens(v, 1, () => {
      flat(222, '#c9ac72'); poly([[-1500, 236], [150, 244], [300, 224], [330, 226], [250, 272], [100, 276], [-1500, 268]], '#e6d0a0'); bush(20, 232, 0.9); bush(374, 252, 1, '#7f9560'); rock(-30, 246, 0.9);
      const X = G * 120, T = p.turn, tk = Math.sin(now * 2.4) * 3;
      if (b > 0.05) { put(196, 192, 1, () => { poly([[-9, -14], [9, -14], [13, 14], [-13, 14]], '#a8885c'); poly([[2, -14], [9, -14], [13, 14], [4, 14]], '#8f7248'); limb([[-13, 14], [13, 14]], '#6b4a30', 2.4); }); for (let n = 0; n < 7; n++) { const u = mod(now * 0.45 + n / 7); oval(190 + n * 2, 208 + u * 46, 1.7, 1.4, '#e8c68a'); } for (let n = 0; n < 6; n++) oval(184 + n * 5, 258 + (n % 3) * 2, 1.7, 1.2, '#b98a4a'); }
      const c = p.coin; person('lad', 238 + X, 254, { face: go || (p.point > 0.2 && p.point < 0.7) ? 1 : -1, step: go ? now * 5 + 1 : null, nod: c > 0.5 ? -0.16 : p.point > 0.2 && p.point < 0.7 ? -0.12 : -0.14, h1: go ? undefined : c > 0.5 ? [29, -60] : p.point > 0.6 ? [22, -66 + tk] : [12, -48], h2: p.point > 0.6 ? [-30, -86] : undefined }); if (c > 0.5 && !go) { oval(210 + X, 189, 5.4, 4, '#dfe6ea'); oval(209 + X, 188, 2.4, 1.6, '#fff'); glow(210 + X, 189, 20, 0.6, '235,240,255'); } if (go || p.point > 0.2) roll(238 + X, 254, go ? 1 : p.point > 0.6 ? -1 : 1);
      saul(158 + X, 256, { face: T > 0.5 ? -1 : 1, step: go ? now * 5 : null, nod: b > 0.3 ? 0.36 : c > 0.5 ? 0.3 : T > 0.5 ? 0.06 : 0.12, h1: b > 0.3 ? [29, -61] : T > 0.5 ? [30, -56] : c > 0.5 ? [12, -52] : undefined, h2: b > 0.3 ? [27, -57] : undefined });
      dust(266, now, go ? 0.18 : 0.06);
    });
  };

  /** 城门：扫罗从左边进来，撒母耳从右边出来 */
  const gate = ({ now, p, B }) => {
    const v = cam(p, now), x = p.sx, b = p.bow, mv = Math.abs(x - B.p.sx) > 1.5, lk = p.look > 0.5; sky('day', v, now, { sun: null, hills: ['#a8b08c', '#8f9a70'] });
    lens(v, 1, () => {
      flat(222, '#d8b581'); poly([[-1500, 262], [300, 254], [1900, 262], [1900, 900], [-1500, 900]], '#cba56e'); box(-900, 74, 880, 156, '#c9a878'); for (let n = 0; n < 12; n++) box(-880 + n * 76, 62, 40, 14, '#c9a878'); box(-40, 34, 50, 196, '#b8946a', 2); box(-48, 20, 66, 18, '#a88258', 2); box(388, 34, 54, 196, '#b8946a', 2); box(380, 20, 70, 18, '#a88258', 2); box(436, 74, 1200, 156, '#c9a878'); box(-46, 4, 496, 20, '#a88258', 2); for (let n = 0; n < 8; n++) { box(-32 + (n % 2) * 14, 48 + n * 22, 20, 3, 'rgba(90,60,40,.25)', 1); box(398 + (n % 2) * 14, 48 + n * 22, 20, 3, 'rgba(90,60,40,.25)', 1); }
      house(118, 226, 1.2); house(256, 226, 1.35); house(336, 224, 1.1);
      if (p.light > 0.02) above(x + 6, 236, p.light, now);
      folk(44, 236, 0.9, 1, { face: 1 }); folk(12, 238, 0.92, 4, { face: 1 }); folk(352, 236, 0.9, 3, { face: -1 }); folk(376, 240, 0.92, 6, { face: -1 });
      person('lad', x - 60, 250, { step: mv ? now * 6 + 1 : null, nod: 0.04, h1: [14, -50] }); roll(x - 60, 250);
      person('samuel', B.set === 'gate' ? lerp(330, 304, cl((x + 90) / 130)) : 282, 254, { face: -1, step: B.set === 'gate' && mv ? now * 4 : null, nod: -0.12 * (1 - b), h1: p.say > 0.3 ? [28, -66 + Math.sin(now * 2.4) * 4] : [18, -54] }); if (!(p.say > 0.3)) S.staff(B.set === 'gate' ? lerp(330, 304, cl((x + 90) / 130)) - 19 : 263, 255, 72);
      saul(x, 256, { face: lk ? -1 : 1, step: mv ? now * 6 : null, lean: 0.34 * b, nod: 0.12 + 0.3 * b, h1: p.up > 0.4 ? [13, -66] : b > 0.6 ? [26, -44] : undefined, h2: p.up > 0.4 ? [10, -58] : undefined });
    });
  };

  /** 山上的厅堂：客人靠墙坐，最里面是首位 */
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now), x = p.x, seated = p.seat > 0.5, mv = !seated && Math.abs(x - B.p.x) > 1.5, D = p.dish, bring = seated && D > 0.02 && B.set === 'hallSit'; S.wash(['#6f4a3a', '#a07654', '#c99a6a']);
    lens(v, 1, () => {
      for (let i = 0; i < 30; i++) box(-420 + RN[i] * 1240, 0 + RN[i + 30] * 190, 28, 3.4, 'rgba(50,30,30,.14)', 1); for (const q of [-60, 60, 180, 300, 420]) { limb([[q, 224], [q, 30]], '#7d5640', 9); } box(-900, 22, 2600, 14, '#6b4632'); box(-128, 92, 74, 134, '#5a3a30', 3); box(-120, 100, 58, 126, '#f7e3ac'); flat(222, '#96704e'); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#835f40');
      for (const q of [0, 120, 240, 360]) { oil(q, 108, 0.9, now); limb([[q - 8, 110], [q + 10, 110]], '#5a3a30', 3); }
      // 后排、前排的客人：扫罗走到哪，头转到哪
      for (let n = 0; n < 11; n++) { const q = -40 + n * 27; folk(q, 236, 0.78, n * 3 + 1, { sit: 1, face: q < x ? 1 : -1 }); }
      poly([[-60, 238], [330, 238], [340, 250], [-70, 250]], '#8f4a3e'); limb([[-70, 250], [340, 250]], '#e0b060', 2); for (let n = 0; n < 9; n++) { oval(-30 + n * 32, 243, 9, 2.8, n % 2 ? '#c98f4a' : '#7a4630'); }
      if (!seated) { person('samuel', x + 58, 252, { step: mv ? now * 5 : null, h2: [-22, -56], h1: [16, -46] }); person('lad', x - 52, 254, { step: mv ? now * 5 + 1 : null, nod: 0.2 }); const dk = cl((60 - x) / 70); saul(x, 258, { step: mv ? now * 5 : null, nod: 0.18 + 0.3 * dk, lean: 0.12 * dk }); } else {
        box(250, 232, 84, 9, '#b8433a', 3); box(250, 240, 84, 8, '#7a2f3a', 2); const e = p.eat, bite = Math.sin(now * 1.5) * 0.5 + 0.5;
        saul(296, 250, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.16 + 0.12 * e + (D > 0.5 ? 0.06 : 0), h1: e > 0.4 ? [lerp(26, 17, bite), lerp(-22, -58, bite)] : undefined, k: 0.94 }); if (e > 0.4) oval(296 - lerp(26, 17, bite) * TALL * 0.94, 250 + lerp(-22, -58, bite) * TALL * 0.94 - 3, 4.6, 3.6, '#a8603f');
        person('lad', 352, 252, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.1 }); person('samuel', 226, 250, { face: p.call > 0.4 && D < 0.5 ? -1 : 1, sit: 1, seat: 14, legs: 'cross', nod: 0.02, h1: p.call > 0.4 ? [31, -50 + Math.sin(now * 2.4) * 3] : undefined });
        poly([[238, 256], [290, 256], [296, 266], [232, 266]], '#e6d8b4');
        const leg = (lx, ly, k) => put(lx, ly, k, () => { oval(0, 0, 27, 6.4, '#7a4630'); oval(0, -2, 23, 4.6, '#a8623f'); limb([[12, -8], [31, -15]], '#f0e6d0', 4.6); oval(32, -16, 3.4, 3.4, '#f0e6d0'); oval(-2, -9, 18, 9.4, '#a35a38', -0.18); oval(-5, -12, 11, 4.6, '#c67c50', -0.18); });
        const t = bring ? D : 1; if (bring || D > 0.5) { const lx = lerp(120, 264, t), ly = lerp(196, 262, ramp(t, 0.6, 1)); if (bring) person('cook', lx - 34, 256, { step: t < 0.96 ? now * 5 : null, lean: 0.36 * ramp(t, 0.6, 1), h1: [28, lerp(-54, -18, ramp(t, 0.6, 1))], h2: [24, lerp(-52, -16, ramp(t, 0.6, 1))] }); leg(lx, ly, 1); }
      }
    });
  };

  const edge = ({ now, p }) => {
    const v = cam(p, now), G = p.go, st = p.stop, wk = st < 0.96; sky('dawn', v, now, { sun: [92, 150, 20], hills: ['#a0788a', '#86647a'] });
    lens(v, 1, () => {
      flat(206, '#b98f68'); poly([[66, 206], [73, 206], [110, 220], [210, 240], [520, 246], [520, 286], [170, 284], [96, 250], [74, 226]], '#e6c79a'); box(392, 60, 1300, 176, '#c08f6c'); box(384, 50, 1300, 14, '#a87858'); box(420, 130, 46, 106, '#5a3a3a', 3); bush(20, 232, 0.8, '#7f7a58'); rock(346, 250, 0.7, '#9a7a68', '#7d6052');
      const u = G, X = lerp(150, 71, Math.sqrt(u)), Y = lerp(254, 209, u), k = lerp(1, 0.12, Math.pow(u, 0.7)), dx = (1 - st) * 40; person('lad', X + dx, Y, { k, face: G < 0.05 && st > 0.4 ? 1 : -1, step: wk || (G > 0.02 && G < 0.99) ? now * 6 : null, nod: 0.05 });
      const h = p.hand, hx = h > 0.3 ? [9, -58] : undefined; saul(226 + dx, 256, { face: st > 0.6 ? 1 : -1, step: wk ? now * 5 : null, nod: st > 0.6 ? 0.2 : 0.02, h1: [12, -48] });
      person('samuel', 300 + dx, 256, { face: -1, step: wk ? now * 5 + 1 : null, nod: -0.1, h1: h > 0.3 ? hx : st > 0.4 && G < 0.05 ? [34, -62 + Math.sin(now * 2) * 3] : [16, -50] });
      if (h > 0.4) { const q = ramp(h, 0.4, 1) * 3.4; put(289.5, 200 - q, 0.8, () => { poly([[-4, -10], [4, -10], [9, 2], [6, 12], [-6, 12], [-9, 2]], '#c2713f'); limb([[-4.4, -11], [4.4, -11]], '#f0c46a', 3); }); oval(291, 202, 4.4, 4.2, '#a56d47'); glow(289, 192, 26, 0.5 * h); }
      dust(268, now, wk ? 0.16 : 0.05);
    });
  };

  return {
    /** 空了的驴圈 */
    pen({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 128, 19], hills: ['#a0788a', '#86647a'] }); lens(v, 1, () => { flat(216, '#c09a63'); house(34, 232, 2); for (let x = 150; x < 400; x += 34) if (x < 280 || x > 330) limb([[x, 246], [x, 206]], '#7a5238', 5); limb([[150, 214], [286, 214]], '#8a6242', 4); limb([[150, 230], [286, 230]], '#8a6242', 4); limb([[354, 214], [700, 214]], '#8a6242', 4); limb([[354, 230], [700, 230]], '#8a6242', 4); limb([[288, 232], [330, 262]], '#8a6242', 4); limb([[288, 216], [324, 256]], '#8a6242', 4);
        limb([[218, 214], [222, 238], [236, 252], [252, 250]], '#d9b98a', 2.6); for (let n = 0; n < 12; n++) { oval(296 + n * 15, 254 + (n % 2) * 5 - n * 0.4, 3, 1.7, 'rgba(90,60,40,.5)'); } poly([[166, 252], [204, 252], [198, 262], [172, 262]], '#8a5a3c'); oval(185, 252, 18, 3.6, '#d9b45c'); person('kish', 126, 252, { nod: 0.2 + Math.sin(now) * 0.04, h1: [15, -76] }); });
    },
    /** 站在人堆里，肩膀以上高过所有人 */
    crowd({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: ['#b7a986', '#a09468'] }); lens(v, 1, () => { flat(214, '#d2b27c'); for (const [x, k] of [[-70, 1.5], [70, 1.7], [330, 1.6], [450, 1.5]]) house(x, 224, k); for (let n = 0; n < 9; n++) folk(10 + n * 46 + (n % 2) * 6, 236, 0.92, n, { step: now * 3 + n, face: n < 4 ? 1 : -1 }); saul(200, 258, { nod: 0.1, h1: [16, -48 + Math.sin(now * 1.4) * 2] }); for (const [n, x, f] of [[3, 128, 1], [5, 268, -1], [7, 72, 1], [1, 322, -1]]) folk(x, 258, 1, n, { face: f }); });
    },
    /** 自己家的门，要低头才进得去 */
    door({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.6, 4.6), wk = u > 0.01 && u < 0.99, dk = cl(1 - Math.abs(u - 0.42) * 3); S.wash(['#8a6248', '#c09470']); lens(v, 1, () => { flat(236, '#a87c54'); for (let i = 0; i < 30; i++) box(-420 + RN[i] * 1240, 10 + RN[i + 30] * 210, 30, 3.6, 'rgba(80,46,34,.18)', 1); box(146, 116, 92, 130, '#7a5238', 3); box(156, 126, 72, 120, '#f7dfa8'); glow(192, 190, 120, 0.4); limb([[142, 114], [242, 114]], '#6b4530', 10); jar(98, 250, 1.1); jar(286, 248, 0.9); const x = lerp(176, 254, u); saul(x, 256, { step: wk ? now * 4.6 : null, k: 0.98, lean: 0.5 * dk, nod: 0.12 + 0.4 * dk, h2: [-4, -46] }); if (dk > 0.5) dust(118, now, 0.05); });
    },
    /** 基士叫他去；他带着仆人出门 */
    send({ now, p }) {
      const v = cam(p, now), G = p.go, wk = G > 0.02 && G < 0.98; sky('day', v, now, { sun: [330, 40, 17], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(218, '#cfae78'); poly([[90, 262], [1900, 240], [1900, 268], [110, 290]], '#e6d0a0'); house(40, 234, 2.2); tree(430, 232, 1.2, '#6f8a56', '#587045'); jar(92, 240, 0.9); person('kish', 134, 252, { h1: [30, -72 + Math.sin(now * 2.2) * 5], nod: -0.1 }); const X = G * 160; person('lad', 262 + X, 250, { face: wk || G > 0.5 ? 1 : -1, step: wk ? now * 6 + 1 : null }); roll(262 + X, 250, wk || G > 0.5 ? 1 : -1); saul(204 + X, 256, { face: wk || G > 0.5 ? 1 : -1, step: wk ? now * 6 : null, nod: 0.24 * (1 - G), h1: [14, -48] }); });
    },
    /** 以法莲山地：站在石头上望 */
    rocks({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [70, 40, 18], hills: ['#a3b08c', '#8c9b72'] }); lens(v, 0.65, () => S.ridge(214, 34, '#7d8d62', 0.015, 2)); lens(v, 1, () => { flat(236, '#a89a62'); poly([[110, 262], [138, 206], [176, 188], [228, 182], [262, 206], [300, 262]], '#9a8068'); poly([[212, 262], [222, 184], [262, 206], [300, 262]], '#7d6652'); rock(320, 262, 1.2); bush(66, 252, 1.1); bush(372, 248, 1.2, '#7f9560'); const L = Math.sin(s * 0.8); saul(204, 187, { face: L > -0.35 ? 1 : -1, nod: -0.06, h1: [17, -86], h2: [-6, -42] }); person('lad', 96, 256, { h1: [14, -48], nod: -0.16 }); roll(96, 256); for (let n = 0; n < 4; n++) { const x = mod(now * 0.02 + n * 0.23) * 560 - 80, y = 50 + n * 13; limb([[x - 6, y - Math.sin(now * 5 + n) * 3], [x, y], [x + 6, y - Math.sin(now * 5 + n) * 3]], '#5a5a58', 1.8); } });
    },
    /** 一块地又一块地：一直走，天色一直换 */
    lands({ s, now, p }) {
      const v = cam(p, now), half = s > 3.9 ? 1 : 0, [kind, hills, ground] = LAND[half ? 2 : 1], a = 1 - cl(Math.abs(s - 3.9) / 0.35); sky(kind, v, now, { sun: half ? [90, 130, 19] : [250, 34, 17], hills }); lens(v, 1, () => { flat(218, ground); poly([[-1500, 244], [1900, 244], [1900, 270], [-1500, 270]], 'rgba(255,232,190,.35)'); for (let n = 0; n < 16; n++) { const x = 900 - mod(now * 0.045 + n / 16) * 1500, y = 230 + (n % 4 === 3 ? 44 : (n % 3) * 3); if (half ? n % 2 : n % 5 === 0) bush(x, y, 0.8 + RN[n] * 0.5, half ? '#6a6248' : '#a8945c'); else rock(x, y, 0.5 + RN[n + 5] * 0.6, half ? '#8a6a58' : '#b08a64', half ? '#6f5448' : '#94704e'); } pace(222, 256, now, { nod: half ? 0.3 : 0.14, lean: half ? 0.1 : 0.04 }); person('lad', 148, 254, { step: now * 5.6 + 1, nod: half ? 0.3 : 0.1 }); roll(148, 254); dust(262, now, 0.2); });
      if (a > 0) { g.fillStyle = `rgba(30,20,36,${a * 0.8})`; g.fillRect(-1600, -900, 3600, 2200); }
    },
    /** 蹄印：是羊的 */
    tracks({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(212, '#c4a870'); bush(80, 226, 0.9); for (let n = 0; n < 13; n++) { const x = 206 + n * 17, y = 256 - n * 1.8; for (const d of [-2, 2]) oval(x + d, y + (n % 2) * 6, 1.6, 2.8, 'rgba(100,68,40,.75)', 0.2 * d); } sheep(356, 232, 1.15, now, '#f2ead9', -1, 0.7); sheep(396, 236, 1.1, now + 2); saul(134, 256, { nod: 0.34, lean: 0.1, h1: [16, -48] }); const q = Math.sin(now * 1.4) * 3; person('lad', 180, 258, { sit: 1, seat: 17, lean: 0.34, nod: 0.3, h1: [36 + q, -9], h2: [22, -20] }); });
    },
    fork, forkBag: fork, forkEnd: fork,
    /** 摊开的手，手心里一小块银子 */
    palmful({ s, now, p }) {
      const v = cam(p, now), o = ramp(s, 0.4, 2.2); S.wash(['#a8b890', '#c4b884', '#c9ac72']); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-160 + n * 90, 40 + RN[n] * 190, 44, 26, 'rgba(255,246,214,.16)'); }); lens(v, 1, () => { const q = Math.sin(now * 1.2) * 1.4; put(200, 172 + q, 1, () => {
        poly([[70, 10], [300, 60], [300, 150], [40, 60]], '#7f9a6f'); poly([[84, 6], [104, 4], [84, 78], [60, 68]], '#e8cf9a'); poly([[30, -14], [92, 6], [68, 66], [6, 42]], '#94603d'); oval(6, 14, 52, 34, '#94603d', 0.16); const C = lerp(0.35, 1, o);
        for (const [x, y, a, l] of [[-34, -8, -0.42, 48], [-42, 6, -0.16, 56], [-42, 20, 0.08, 54], [-32, 32, 0.32, 44]]) { const ex = x - Math.cos(a) * l * C, ey = y + Math.sin(-a) * -l * C * 0.55 - (1 - o) * 14; limb([[x + 14, y], [ex, ey]], '#94603d', 16); limb([[x + 6, y + 6], [ex + 6, ey + 7]], 'rgba(70,36,22,.25)', 2); oval(ex - 2, ey - 1, 5, 4, '#c08a66'); } limb([[36, -14], [10, -38], [-10, -44 + (1 - o) * 12]], '#94603d', 17); oval(2, 14, 34, 19, '#a8714a', 0.14);
        fade(cl(o * 1.4), () => { glow(0, 6, 60, 0.6, '240,244,255'); poly([[-13, 8], [-9, -4], [2, -9], [13, -4], [15, 6], [7, 14], [-6, 14]], '#cfd8de'); poly([[-9, -4], [2, -9], [6, 0], [-4, 3]], '#f6fafc'); poly([[6, 0], [13, -4], [15, 6], [7, 14]], '#a3aeb6'); const t = Math.pow(cl(Math.sin(now * 1.7)), 8); if (t > 0.05) { limb([[2 - 11 * t, -6], [2 + 11 * t, -6]], '#fff', 1.4); limb([[2, -6 - 11 * t], [2, -6 + 11 * t]], '#fff', 1.4); } }); }); });
    },
    /** 上坡路，提水罐的女孩们 */
    slope({ s, now, p, B }) {
      const v = cam(p, now), T = p.talk, G = p.go, y = (x) => 262 - Math.max(0, x - 40) * 0.12; sky('noon', v, now, { sun: null, hills: ['#a8b08c', '#8f9a70'] }); lens(v, 0.9, () => { town(424, 168, 1.35); box(364, 142, 130, 34, '#c9a878'); }); lens(v, 1, () => {
        poly([[-1500, 262], [40, 262], [460, 212], [1900, 170], [1900, 900], [-1500, 900]], '#bda268'); poly([[-1500, 262], [40, 262], [460, 212], [1900, 170], [1900, 196], [460, 240], [40, 290], [-1500, 290]], '#e6d0a0'); bush(20, 258, 0.9);
        const sx = lerp(lerp(70, 156, T), 330, G), mv = B.p.talk !== undefined && ((T > 0.03 && T < 0.97) || T < 0.5 || (G > 0.02 && G < 0.48)); const gx = (o) => lerp(330 + o, 246 + o, T);
        for (const [who, o, i] of [['girl3', 74, 2], ['girl2', 38, 1], ['girl1', 0, 0]]) { const x = gx(o), up = T > 0.7, tk = Math.sin(now * 3 + i * 2) * 4, pt = up && G < 0.03 && s > 1 + i * 0.7; person(who, x, y(x) + 6, { face: -1, step: up ? null : now * 5 + i, nod: up ? -0.24 : 0, h1: pt ? [18, -72 + tk] : [14, -36], h2: pt && i === 0 ? [-28, -84] : [10, -34] }); jar(x - 15 + (pt ? 28 : 0), y(x) - 16 + (pt ? 20 : 0), 0.62); }
        const l = sx - 62; person('lad', l, y(l) + 6, { step: mv ? now * 5 + 1 : null }); roll(l, y(l) + 6); saul(sx, y(sx) + 8, { step: mv ? now * 5 : null, nod: 0.24 * T * (1 - G * 2), h1: T > 0.6 && G < 0.05 ? [24, -54] : undefined });
      });
    },
    gate, gateLook: gate, gateTalk: gate,
    /** 昨天：树下，光落下来 */
    before({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { flat(218, '#bfa56c'); tree(74, 240, 1.8, '#6f8a56', '#587045'); house(420, 230, 1.7); above(214, 236, p.light, now, '255,246,214'); rock(300, 246, 0.9); person('samuel', 206, 252, { nod: -0.28 * p.light, h1: [20, lerp(-52, -66, p.light)], h2: [14, lerp(-46, -62, p.light)] }); limb([[258, 252], [190, 256]], '#8a5a34', 3); });
    },
    /** 桌上的小油瓶 */
    flask({ now, p }) {
      const v = cam(p, now); S.wash(['#5a4048', '#8a6250', '#a87a58']); lens(v, 1, () => { for (let i = 0; i < 24; i++) box(-420 + RN[i] * 1240, 10 + RN[i + 30] * 180, 30, 3.4, 'rgba(50,30,30,.16)', 1); above(200, 218, 0.8, now); box(-900, 218, 2200, 14, '#8a5a3c'); box(-900, 232, 2200, 300, '#6b4530'); put(200, 219, 1.5, () => { g.beginPath(); g.moveTo(-6, -44); g.lineTo(6, -44); g.quadraticCurveTo(7, -34, 17, -22); g.quadraticCurveTo(22, -4, 10, 0); g.lineTo(-10, 0); g.quadraticCurveTo(-22, -4, -17, -22); g.quadraticCurveTo(-7, -34, -6, -44); g.fillStyle = '#c2713f'; g.fill(); limb([[-15, -18], [15, -18]], '#f0c46a', 2.4); limb([[-7, -45], [7, -45]], '#8f4a2a', 4); poly([[-4, -47], [4, -47], [3, -53], [-3, -53]], '#e6d8b4'); limb([[8, -30], [13, -12]], 'rgba(255,230,190,.5)', 3); }); poly([[262, 218], [322, 218], [316, 206], [268, 206]], '#e6d8b4'); limb([[268, 210], [317, 210]], '#c9b48a', 2); });
    },
    /** 非利士人的岗哨，低着头走过的人 */
    press({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#3a4452', '#303946'] }); lens(v, 1, () => { flat(212, '#5a5650'); poly([[220, 262], [262, 178], [420, 162], [700, 178], [900, 262]], '#494640'); box(300, 96, 74, 84, '#5d564e', 2); for (let n = 0; n < 4; n++) box(298 + n * 21, 86, 14, 12, '#5d564e'); box(328, 142, 18, 38, '#2a2628', 2); banner(338, 88, 54, '#a8433a', now); for (let n = 0; n < 7; n++) { soldier(262 + n * 27, 186 - (n % 2) * 4, 2.2, n % 2 ? '#8a4a3a' : '#7a5a4a', '#a0653f'); } for (let n = 0; n < 9; n++) { const x = 330 - mod(now * 0.03 + n / 9) * 420; folk(x, 252 + (n % 2) * 6, 0.86, n, { face: -1, step: now * 3.4 + n, nod: 0.5 }); oval(x + 14, 252 - 58, 9, 12, '#7a6a52'); } });
    },
    /** 从昨天等到今天：他站着，来往的人一个个走过 */
    wait({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7); S.wash(['#4f8fc0', '#8fc0d4', '#e6e6c8']); fade(cl(1 - Math.abs(u - 0.42) * 4), () => S.wash(['#0b0f2c', '#1a2350', '#3a3f70'])); lens(v, 0.4, () => S.ridge(206, 22, '#7f8a68', 0.012, 2)); lens(v, 1, () => { flat(216, '#cfae78'); house(60, 232, 1.8); house(344, 232, 1.9); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#c09a63'); fade(cl(1 - Math.abs(u - 0.42) * 4) * 0.62, () => box(-1600, 200, 3600, 900, '#1a2146')); for (let n = 0; n < 4; n++) { const x = mod(now * 0.12 + n * 0.27) * 560 - 90; folk(x, 246, 0.9, n * 2, { step: now * 5 + n }); } person('samuel', 200, 258, { face: Math.sin(s * 1.5) > 0 ? 1 : -1, nod: -0.04, h1: [18, -54] }); S.staff(200 + (Math.sin(s * 1.5) > 0 ? 19 : -19), 259, 72); });
    },
    /** 撒母耳领着他上高处 */
    climb({ s, now, p }) {
      const v = cam(p, now), y = (x) => 268 - (x + 20) * 0.2; sky('day', v, now, { sun: [80, 40, 17], hills: ['#a8b08c', '#8f9a70'] }); lens(v, 1, () => { poly([[-1500, 268], [-20, 268], [440, 176], [1900, 176], [1900, 900], [-1500, 900]], '#b7a068'); poly([[-20, 268], [440, 176], [1900, 176], [1900, 196], [440, 200], [-10, 296], [-1500, 296], [-1500, 268]], '#e6d0a0'); house(424, 180, 1.7); S.altar(352, 196, 0.7, now, 22); for (let n = 0; n < 6; n++) { const u = mod(now * 0.12 + n / 6); oval(352 + Math.sin(u * 5 + n) * 7, 160 - u * 90, 5 + u * 10, 4 + u * 7, `rgba(240,234,224,${0.3 * (1 - u)})`); } bush(96, 262, 0.9, '#7f9560'); tree(40, 262, 1.1, '#6f8a56', '#587045'); const o = Math.min(s, 7) * 5; const st = now * 4.6; for (const [w, x] of [['lad', 116], ['saul', 172], ['samuel', 232]]) { const X = x + o, Y = y(X) + 8; if (w === 'saul') saul(X, Y, { step: st, lean: 0.12, nod: 0.16 }); else person(w, X, Y, { step: st + X, lean: 0.12, h2: w === 'samuel' ? [-20, -56] : undefined }); } });
    },
    hall, hallSit: hall, hallEat: hall,
    /** 盖着的那一份；窗外远远的路上，两个小人 */
    shelf({ s, now, p }) {
      const v = cam(p, now); S.wash(['#6f4a3a', '#8f6448']); lens(v, 1, () => { for (let i = 0; i < 24; i++) box(-420 + RN[i] * 1240, 0 + RN[i + 30] * 190, 28, 3.4, 'rgba(50,30,30,.16)', 1);
        g.save(); g.beginPath(); g.rect(112, 58, 176, 104); g.clip(); box(100, 40, 200, 130, '#f3cf9a'); glow(256, 84, 60, 0.6); oval(256, 84, 10, 10, '#ffeebd'); poly([[100, 130], [150, 112], [220, 122], [300, 106], [300, 170], [100, 170]], '#a8a070'); poly([[100, 146], [300, 134], [300, 140], [100, 156]], '#ecd9a4'); const x = lerp(140, 196, cl(s / 8)); saul(x, 147, { k: 0.3, step: now * 5, nod: 0.24 }); person('lad', x - 20, 149, { k: 0.3, step: now * 5 + 1 }); g.restore(); for (const q of [[[108, 54], [292, 54]], [[108, 166], [292, 166]], [[108, 54], [108, 166]], [[292, 54], [292, 166]]]) limb(q, '#5a3a30', 8);
        box(-900, 218, 2200, 12, '#8a5a3c'); box(-900, 230, 2200, 300, '#5f3d2c'); glow(200, 200, 110, 0.4); oval(200, 215, 58, 9, '#7a4630'); oval(200, 212, 52, 6, '#a8623f'); g.beginPath(); g.moveTo(150, 212); g.quadraticCurveTo(160, 172, 200, 170); g.quadraticCurveTo(242, 172, 250, 212); g.closePath(); g.fillStyle = '#efe6d0'; g.fill(); limb([[172, 184], [166, 210]], '#d3c8ac', 2.6); limb([[214, 176], [222, 211]], '#d3c8ac', 2.6); limb([[152, 210], [249, 210]], '#b8433a', 2.6); jar(306, 218, 0.95); jar(98, 218, 0.8); });
    },
    /** 房顶上的夜 */
    roof({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 50, 13], hills: ['#2a3058', '#20254a'] }); lens(v, 0.7, () => { for (const [x, y, k, l] of [[-40, 228, 1, 0], [40, 222, 0.9, 0.6], [330, 224, 1, 0], [410, 230, 1.1, 0.7], [-120, 230, 1.1, 0.6], [500, 226, 1, 0]]) house(x, y, k, l, '#4a4766', '#3a3754'); }); lens(v, 1, () => { box(60, 236, 280, 300, '#4d4560'); box(50, 230, 300, 14, '#645a78', 2); for (let n = 0; n < 9; n++) box(56 + n * 33, 220, 20, 12, '#5a5070', 1); poly([[106, 236], [300, 236], [312, 244], [94, 244]], '#7a3f4a'); person('samuel', 142, 236, { sit: 1, seat: 12, legs: 'cross', h1: [28, -46 + Math.sin(now * 1.6) * 5], nod: 0.03 }); saul(258, 238, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.2 + Math.sin(now * 0.8) * 0.03, k: 0.95 }); oil(196, 234, 1.2, now); });
    },
    /** 天快亮：撒母耳喊睡在房顶上的扫罗 */
    dawn({ now, p }) {
      const v = cam(p, now), u = p.up; sky('dawn', v, now, { sun: [330, 168, 18], hills: ['#8c6a86', '#745672'] }); lens(v, 0.7, () => { for (const [x, y, k] of [[-40, 228, 1], [40, 222, 0.9], [330, 224, 1], [410, 230, 1.1], [-120, 230, 1.1], [500, 226, 1]]) house(x, y, k, 0, '#a8806e', '#8a6660'); }); lens(v, 1, () => { box(40, 236, 320, 300, '#b48a70'); box(30, 230, 340, 14, '#c9a084', 2); limb([[84, 268], [84, 190]], '#6b4530', 4); limb([[108, 268], [108, 190]], '#6b4530', 4); for (let n = 0; n < 5; n++) limb([[84, 198 + n * 14], [108, 198 + n * 14]], '#6b4530', 3); person('samuel', 136, 233, { h1: [28, -72 + Math.sin(now * 3) * 6], nod: 0.1 }); poly([[176, 229], [326, 229], [334, 236], [168, 236]], '#7a3f4a'); const w = ramp(u, 0.45, 0.95); if (w < 0.02) { put(318, 224, TALL * 0.9, () => person('saulyoung', 0, 0, { face: -1 }), -Math.PI / 2 - 0.0); poly([[206, 214], [310, 214], [322, 231], [196, 231]], '#a86a5a'); } else { saul(256, 234, { face: -1, sit: 1, seat: 11, lean: lerp(-0.7, 0, w), nod: lerp(-0.3, 0.14, w), h1: w > 0.8 ? [16, -52] : undefined }); poly([[204, 218], [262, 214], [276, 234], [190, 234]], '#a86a5a'); } });
    },
    edge, edgeEnd: edge,
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
