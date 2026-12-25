// 《撒母耳记下》第 9 章，「讲成故事」的写法：大卫起过誓要善待约拿单的家；那个瘸了两只脚的儿子以为自己是来受死的，结果在王的桌边有了一个位子。
// 镜头：p 里的 cx、cy、z。王宫在 david-stage.js，人物长相在 bible-stage.js 的 FOLK，这里只加几个大臣和几件道具。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const MORE = { ...DAVID_FOLK, davidhunted: { ...FOLK.david, cloth: '#5f7484', top: '#5f7484', shade: '#475966', sash: '#8a6a44' }, lord1: { ...FOLK.elder, cloth: '#6f7f8f', top: '#6f7f8f', shade: '#55636f', band: '#55636f' }, lord2: { ...FOLK.brother, cloth: '#8a5a6a', top: '#8a5a6a', shade: '#6b4350' }, lord3: { ...FOLK.brother2 }, mica: { ...FOLK.child, cloth: '#c9a87a', top: '#c9a87a', shade: '#a58658', sash: '#7a2f4a' }, meph5: { ...FOLK.child, cloth: '#8f8a6a', top: '#8f8a6a', shade: '#6f6b50', sash: '#7a2f4a' }, nurse: { ...FOLK.woman }, son: { ...FOLK.absalom, crown: 0 }, son2: { ...FOLK.child, cloth: '#7f6fa8', top: '#7f6fa8', shade: '#615388', sash: '#f0b451' } };
const NO = -900, GOLD = '#f0b451', WOOD = '#8a5a34', WOOD2 = '#6b4530';
const COURT = { cx: 200, cy: 140, z: 1, zx: NO, mx: NO, down: 0, up: 0, talk: 0, lean: 0, look: 0, bow: 0, ztalk: 0, lords: 1 };
const YARD = { cx: 200, cy: 150, z: 1, men: 520, ride: 0, go: 0, nod: 0 };
const TABLE = { cx: 200, cy: 150, z: 1, mx: -120, sit: 0, pass: 0 };
const C = (cx, cy, z, q) => ({ cx, cy, z, ...q });
const START = {
  court: COURT, courtB: COURT, ziba: { ...COURT, zx: -40 }, zibaB: { ...COURT, zx: 196 },
  meph: { ...COURT, mx: -46 }, mephB: { ...COURT, mx: 176, down: 1, up: 0.9 }, both: { ...COURT, mx: 128, zx: 20 }, bothB: { ...COURT, mx: 128, zx: 206 },
  play: C(200, 160, 1), gil: C(200, 150, 1), field: C(200, 150, 1), fieldB: C(200, 150, 1.3), front: C(200, 150, 1, { x: 30 }), send: C(160, 160, 1.2, { x: 210 }),
  nurse: C(200, 150, 0.9, { x: 0 }), valley: C(200, 140, 1, { x: 700 }), valleyB: C(300, 160, 1.2, { x: 360 }),
  yard: YARD, yardB: { ...YARD, men: 330 }, hunt: C(200, 130, 0.8, { x: 0 }), huntB: C(200, 150, 1.2),
  home: C(200, 160, 1.1, { run: 0 }), land: C(200, 130, 0.9), plough: C(200, 150, 0.9), lane: C(200, 150, 1),
  table: TABLE, tableB: { ...TABLE, mx: 118, sit: 0 }, tableC: { ...TABLE, mx: 118, sit: 1 }, sauls: C(210, 150, 1), roof: C(200, 150, 0.9, { x: 420 }),
};
export const BEATS = chain(START, [
  ['这一阵没有仗打', 'court', 6, C(196, 140, 0.82)],
  ['墙上挂着他的琴', 'play', 8, C(214, 166, 1.35)],
  ['死在同一天，同一座山上', 'gil', 7, C(206, 168, 1.3)],
  ['约拿单求过他一件事', 'field', 8, C(206, 160, 1.55)],
  ['大卫作王好些年了', 'courtB', 6, C(306, 150, 1.75, { lean: 0.25 })],
  ['扫罗家还有剩下的人吗', 'courtB', 6, C(250, 146, 1.2, { talk: 1, lean: 0 })],
  ['殿里的人你看我', 'courtB', 7, C(78, 156, 1.55, { talk: 0, look: 1 })],
  ['大卫把话说完', 'courtB', 7, C(306, 146, 2.1, { talk: 1, look: 0 })],
  ['有人想起了洗巴', 'front', 6, C(176, 150, 1.15, { x: 128 })],
  ['洗巴被带进殿里', 'ziba', 7, C(214, 150, 1.05, { zx: 196 })],
  ['我要向他施行上帝那样的慈爱', 'ziba', 7, C(296, 146, 1.75, { talk: 1 })],
  ['洗巴先看了看王的脸', 'ziba', 5, C(204, 158, 2.3, { talk: 0 })],
  ['还有约拿单的一个儿子', 'ziba', 6, C(220, 156, 1.6, { ztalk: 1 })],
  ['大卫的身子往前探', 'ziba', 5, C(300, 146, 2.2, { lean: 1, ztalk: 0 })],
  ['那孩子五岁那年', 'nurse', 9, C(230, 160, 1.4, { x: 1 })],
  ['「他在哪里？」王问', 'zibaB', 5, C(262, 146, 1.35, { talk: 1, lean: 0.6 })],
  ['看哪，他在罗底巴', 'valley', 8, C(300, 130, 1.5)],
  ['大卫没有再问', 'send', 6, C(110, 160, 1.15, { x: 60 })],
  ['罗底巴，玛吉家的院子', 'yard', 7, C(196, 146, 0.95)],
  ['他叫米非波设', 'yard', 7, C(150, 172, 2)],
  ['几个人牵着驴停在门口', 'yard', 6, C(246, 156, 1.15, { men: 330 })],
  ['王为什么现在想起他来', 'yard', 5, C(152, 164, 2.6, { nod: 1 })],
  ['祖父追杀过大卫', 'hunt', 7, C(220, 140, 1.05, { x: 1 })],
  ['没有人能抱着他逃', 'yard', 7, C(158, 204, 3)],
  ['他被扶上了驴', 'yardB', 8, C(322, 156, 1.25, { ride: 1, go: 1 })],
  ['路很长。先下到河谷', 'valleyB', 8, C(130, 150, 1.15, { x: 96 })],
  ['从门口到宝座只有几十步', 'meph', 9, C(110, 150, 1.15, { mx: 176 })],
  ['他把拐杖放下', 'meph', 7, C(212, 164, 1.6, { down: 1 })],
  ['他能看见的，只有眼前', 'meph', 6, C(212, 214, 2.9)],
  ['「米非波设！」王叫', 'meph', 5, C(302, 144, 2, { talk: 1 })],
  ['他没有抬头', 'meph', 5, C(206, 206, 1.9, { talk: 0 })],
  ['看着地上那两根拐杖', 'meph', 6, C(262, 172, 1.4, { lean: 1 })],
  ['「不要怕，」大卫说', 'meph', 7, C(300, 150, 2.3, { lean: 0.7, talk: 1 })],
  ['父亲出去打仗，就没有回来', 'home', 7, C(212, 172, 1.6, { run: 1 })],
  ['所有的田地都还给你', 'land', 7, C(230, 140, 1.05)],
  ['你要永远在我的桌上吃饭', 'mephB', 6, C(254, 156, 1.35, { talk: 1, lean: 0.4 })],
  ['米非波设又拜了下去', 'mephB', 7, C(206, 200, 2, { up: 0, talk: 0 })],
  ['当年他被扫罗追得满山跑', 'huntB', 8, C(190, 160, 1.6)],
  ['王把洗巴又叫了来', 'both', 7, C(226, 146, 1.1, { zx: 206, talk: 1 })],
  ['一个要撑着拐杖站起来的人', 'both', 6, C(134, 186, 2.5, { talk: 0 })],
  ['你要为他耕种这块地', 'both', 6, C(270, 150, 1.6, { talk: 1 })],
  ['洗巴有十五个儿子', 'plough', 8, C(190, 160, 1.25)],
  ['地里的收成，给', 'bothB', 6, C(300, 144, 2, { talk: 1 })],
  ['洗巴低下头', 'bothB', 6, C(212, 164, 2, { bow: 1, talk: 0 })],
  ['米非波设要坐在那张桌子旁边', 'bothB', 6, C(140, 154, 1.9, { bow: 0 })],
  ['就在耶路撒冷住下了', 'lane', 7, C(196, 162, 1.3)],
  ['到了吃饭的时候', 'table', 7, C(206, 146, 0.92)],
  ['门外响起拐杖的声音', 'table', 7, C(66, 156, 1.4, { mx: -40 })],
  ['也有一个位子空过', 'sauls', 8, C(224, 168, 1.5)],
  ['大卫把一盘饼推到他面前', 'tableB', 7, C(160, 172, 1.8, { sit: 1, pass: 1 })],
  ['桌布垂到地上', 'tableB', 7, C(204, 164, 1.1, { pass: 0 })],
  ['桌子底下，他两只脚', 'tableB', 6, C(104, 216, 2.4)],
  ['第二天，他的位子还在那里', 'tableC', 7, C(180, 150, 1.25)],
  ['田野里起过的那个誓', 'fieldB', 6, C(210, 140, 0.95)],
  ['后来，约旦河东边又传来', 'roof', 8, C(226, 152, 1.25, { x: 288 })],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, put, wash, lens, person, tree, cam, flat, sky, house, jar, bush, rock, donkey, soldier } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5;
  const grass = (y0, now, c, n0 = 80) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1500, y = y0 + RN[n + 90] * 60, w = Math.sin(now * 1.4 + x * 0.02) * 3; limb([[x, y], [x + w, y - 9 - RN[n + 180] * 6]], c, 1.8); } };
  /** 拐杖：底在 (x, y)，顶上一根横木顶在腋下 */
  const crutch = (x, y, rot = 0, h = 78) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], WOOD2, 3.4); limb([[-7, -h - 1], [7, -h + 1]], WOOD, 4.6); limb([[-1, -h + 32], [6, -h + 32]], WOOD, 3.6); }, rot);
  /** 撑着两根拐杖站着 / 走的米非波设；step 走路的相位 */
  const lame = (x, y, now, { face = 1, step = null, nod = 0.1, k = 1 } = {}) => { const q = step === null ? 0 : Math.sin(step), a = 15 + q * 9, b = 4 + q * 11; put(x, y, k, () => crutch(b - 14, 0, 0.1 + q * 0.05), 0, face); person('mephibosheth', x, y, { k, face, lean: 0.12 + Math.max(0, q) * 0.05, nod, step: step === null ? null : 0.32 * q, breath: br(now), h1: [a + 1, -47], h2: [b - 3, -46] }); put(x, y, k, () => { crutch(a - 3, 2, -0.06 + q * 0.05); oval(a + 1, -46, 4, 4, FOLK.mephibosheth.skin); }, 0, face); };
  /** 跪着的人：hu 0 伏在地上 → 1 直起上身 */
  const kneel = (who, x, y, hu, now, face = 1) => person(who, x, y, { face, sit: 1, seat: 15, legs: 'cross', lean: lerp(1.42, 0.14, hu), nod: lerp(0.42, -0.1, hu), h1: [lerp(47, 20, hu), lerp(-3, -27, hu)], h2: [lerp(43, 15, hu), lerp(-3, -24, hu)], breath: br(now) });
  const laid = (x, y) => { for (const [o, r] of [[0, 1.5], [6, 1.62]]) put(x + o, y + o * 0.9, 1, () => { limb([[0, 0], [0, -74]], WOOD2, 3.6); limb([[-7, -75], [7, -73]], WOOD, 4.6); }, r); };
  /** 骑驴的人 */
  const rider = (x, y, k, now, go, face) => { donkey(x, y, 1.25 * k, now, { face, go }); person('mephibosheth', x - 4 * face * k, y - 24 * k, { k: 0.95 * k, face, sit: 1, seat: 24, nod: 0.14, breath: br(now), h1: [25, -36] }); };
  const ox = (x, y, k, now, c, d) => put(x, y, k, () => { for (const [u, q, n] of [[-22, d, 0], [18, d, 1], [-16, c, 2], [24, c, 3]]) { const w = Math.sin(now * 4 + n * 1.7) * 6; limb([[u, -30], [u + w * 0.4, -15], [u + w, -2]], q, 7); } oval(0, -38, 34, 15, c); poly([[14, -52], [34, -58], [40, -34], [20, -26]], c); oval(43, -45, 12, 9, c); oval(52, -41, 5, 5.6, d); limb([[38, -53], [43, -63], [50, -65]], '#efe2c4', 3); limb([[-33, -42], [-40, -18]], d, 3); });
  /** 山坡上的城，远看 */
  const city = (x, y, k, t = (c) => c) => put(x, y, k, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 7 - r; n++) D.block(-96 + n * 30 + r * 16, -r * 22, 0.8, { w: 30 + RN[n + r * 9] * 12, h: 24 + RN[n + r * 7 + 40] * 14, t }); box(-120, -4, 230, 18, t('#c9ab7c')); for (let n = 0; n < 12; n++) box(-120 + n * 20, -10, 12, 8, t('#c9ab7c')); });

  const court = ({ s, now, p, B }) => {
    const v = cam(p, now); D.hall(v, now, {});
    lens(v, 1, () => {
      const L = p.look, wag = Math.sin(now * 1.6) * 0.06;
      person('guard', 412, 214, { face: -1, breath: br(now, 5) }); limb([[398, 214], [398, 100]], WOOD2, 3); poly([[394, 102], [398, 84], [402, 102]], '#d5dadb');
      if (p.lords > 0.5) { const back = p.mx > -800 || p.zx > -800; const X = back ? [[-20, 'lord2'], [14, 'lord1'], [48, 'lord3']] : [[34, 'lord2'], [78, 'lord1'], [122, 'lord3']]; X.forEach(([x, who], i) => person(who, x, 234, { k: 0.97, face: L > 0.5 && i !== 0 ? -1 : 1, nod: 0.05 + (L > 0.5 ? wag * (i - 1) : 0), breath: br(now, i), h1: L > 0.5 && i === 1 ? [18, -56] : null })); }
      const t = p.talk; person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.04 + 0.34 * p.lean, nod: 0.05 + 0.08 * p.lean, breath: br(now, 1), h1: t > 0.02 ? [lerp(17, 36, t), lerp(-43, -62 - Math.sin(now * 1.8) * 2, t)] : null });
      if (p.zx > -800) { const w = moving(p.zx, B.p.zx), b = p.bow; person('ziba', p.zx, 243, { face: 1, step: w ? now * 5.4 : null, breath: br(now, 2), lean: 0.05 + 0.5 * b, nod: 0.05 + 0.2 * b, h1: w ? null : p.ztalk > 0.02 ? [lerp(16, 32, p.ztalk), lerp(-48, -60, p.ztalk)] : [16, -47], h2: w ? null : [14, -45] }); }
      if (p.mx > -800) { const w = moving(p.mx, B.p.mx), d = p.down; if (d < 0.5) lame(p.mx, 246, now, { step: w ? now * 3.6 : null, nod: 0.1 + d * 0.5 }); else { laid(p.mx - 34, 254); kneel('mephibosheth', p.mx, 247, Math.max(p.up, 1 - (d - 0.5) * 2), now); } }
    });
  };
  const field = (alone) => ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [250, 132, 20], hills: ['#8a5a74', '#6d4a66'], y: 200 });
    lens(v, 0.8, () => { for (const [x, k] of [[350, 0.8], [400, 1], [-60, 0.9]]) tree(x, 214, k, '#5a5f4a', '#474c3e'); });
    lens(v, 1, () => { flat(212, '#8a8252'); poly([[-1500, 238], [1900, 228], [1900, 1100], [-1500, 1100]], '#776f47'); grass(230, now, '#a39a60'); rock(300, 238, 2, '#a88f8a', '#7f6a6c');
      if (!alone) { person('jonathan', 182, 242, { face: 1, breath: br(now), h1: [25, -52] }); person('david', 232, 242, { face: -1, breath: br(now, 1), h1: [25, -52], h2: [22, -47] }); } grass(254, now, '#b4aa6c', 46); });
  };
  const valley = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [250, 40, 15], hills: ['#a9b596', '#98a684'], y: 170 });
    lens(v, 0.8, () => { poly([[-1500, 300], [-1500, 150], [-120, 140], [-40, 122], [60, 124], [150, 164], [250, 186], [330, 300]], '#a5996a'); city(-30, 134, 0.62); poly([[190, 300], [250, 196], [330, 158], [420, 150], [1900, 160], [1900, 400]], '#b0a070'); house(340, 162, 0.62, 0, '#d2b88f', '#b2966d'); tree(372, 162, 0.42, '#6f8a5a', '#58734a'); bush(306, 172, 0.5); });
    lens(v, 1, () => {
      poly([[-1500, 214], [1900, 206], [1900, 1100], [-1500, 1100]], '#b7a56c'); poly([[-1500, 232], [180, 226], [1900, 236], [1900, 262], [260, 256], [-1500, 266]], '#5f9db0'); for (let n = 0; n < 16; n++) { const x = -300 + n * 60 + Math.sin(now + n) * 5; limb([[x, 240 + (n % 3) * 6], [x + 22, 240 + (n % 3) * 6]], 'rgba(235,248,248,.5)', 1.6); }
      if (p.x < 600) { const go = moving(p.x, B.p.x); person('guard', p.x - 64, 246, { k: 0.8, face: -1, step: now * 5, h1: [12, -50] }); limb([[p.x - 54, 206], [p.x - 32, 196]], '#e9dcc0', 1.6); rider(p.x, 248, 0.86, now, 1, -1); person('runner', p.x + 62, 246, { k: 0.8, face: -1, step: now * 5 + 2 }); if (go || 1) box(p.x - 90, 247, 176, 9, 'rgba(95,157,176,.75)', 4); }
      poly([[-1500, 270], [1900, 262], [1900, 1100], [-1500, 1100]], '#a5935c'); for (let n = 0; n < 44; n++) { const x = -300 + n * 21, h = 16 + RN[n] * 20, w = Math.sin(now * 1.2 + n) * 3; if (RN[n + 60] > 0.4) { limb([[x, 274], [x + w, 274 - h]], '#7a8a4e', 2.2); oval(x + w, 272 - h, 2.2, 5, '#8c6a44'); } }
    });
  };
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [300, 40, 14], hills: ['#b5ac86', '#a59a70'], y: 190 });
    lens(v, 1, () => {
      flat(222, '#cfb27e'); box(-1500, 182, 1770, 44, '#d2b88f'); box(-1500, 178, 1770, 7, '#e6d3aa', 1); for (let n = 0; n < 30; n++) box(-300 + RN[n] * 550, 190 + RN[n + 30] * 26, 18, 5, 'rgba(120,86,50,.2)', 2); box(258, 160, 16, 66, '#c2a679', 2); box(380, 160, 16, 66, '#c2a679', 2); box(396, 182, 1600, 44, '#d2b88f'); box(396, 178, 1600, 7, '#e6d3aa', 1);
      box(-130, 74, 170, 156, '#d8bd92'); box(-138, 66, 186, 12, '#a98a60', 1); box(-60, 126, 50, 104, '#5a4030', 3); box(-6, 112, 24, 26, '#5a4030', 2); jar(56, 232, 0.9); jar(76, 234, 0.7, '#c98a4a');
      tree(170, 232, 1.75, '#5f8a58', '#4d7549'); oval(168, 240, 90, 8, 'rgba(70,60,30,.18)');
      box(118, 218, 60, 8, '#b09570', 2); box(124, 224, 9, 16, '#97805c'); box(162, 224, 9, 16, '#97805c');
      if (p.ride < 0.4) { put(116, 240, 1, () => crutch(0, 0, -0.16)); put(126, 242, 1, () => crutch(0, 0, -0.1)); person('mephibosheth', 146, 240, { face: 1, sit: 1, seat: 24, lean: 0.06, nod: 0.08 + 0.26 * p.nod, breath: br(now) }); }
      const g = p.go * ramp(s, 1.2, 7.5) * 80, w = moving(p.men, B.p.men), m = p.men;
      if (p.ride > 0.4) { person('mica', 226, 240, { k: 0.6, face: 1, breath: br(now, 2), h1: s > 3 ? [14, -96 - Math.sin(now * 4) * 5] : [18, -58] }); person('lord3', 192, 240, { face: 1, breath: br(now, 1), nod: 0.12 }); rider(m + g, 246, 1, now, g > 1 && s < 7.5, 1); person('guard', m + 74 + g, 244, { face: 1, step: g > 1 && s < 7.5 ? now * 4.6 : null, h2: [-12, -50] }); limb([[m + 60 + g, 196], [m + 44 + g, 190]], '#e9dcc0', 1.8); }
      else { donkey(m + 62, 244, 1.25, now, { face: -1, go: w }); person('guard', m, 244, { face: -1, step: w ? now * 5 : null, breath: br(now, 1), h1: w ? null : [22, -56] }); person('runner', m + 118, 242, { face: -1, step: w ? now * 5 + 1 : null, breath: br(now, 2) }); }
    });
  };
  const hunt = (hid) => ({ s, now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [80, 36, 15], hills: ['#c9a27a', '#b88f66'], y: 170 });
    lens(v, 1, () => {
      if (hid) { poly([[-1500, 1100], [-1500, 90], [60, 84], [260, 100], [420, 86], [1900, 96], [1900, 1100]], '#c29a6c'); for (let n = 0; n < 9; n++) { const x = (((n * 46 + now * 16) % 640) + 640) % 640 - 120; soldier(x, (x < 60 ? 85 : x < 260 ? lerp(84, 100, (x - 60) / 200) : lerp(100, 86, Math.min(1, (x - 260) / 160))) + 3 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 1.7, '#8c3a34', '#8f5a3a'); }
        poly([[-1500, 1100], [-1500, 130], [40, 122], [90, 150], [120, 240], [280, 240], [310, 146], [380, 124], [1900, 130], [1900, 1100]], '#a87f56'); poly([[92, 152], [310, 146], [280, 240], [120, 240]], '#4a3530'); poly([[92, 152], [310, 146], [296, 176], [106, 178]], '#6b4d3d'); box(-1600, 238, 3600, 900, '#b98f62');
        person('davidhunted', 186, 242, { face: 1, sit: 1, seat: 12, lean: 0.24, nod: -0.24 + Math.sin(now * 0.8) * 0.05, breath: Math.sin(now * 4) * 0.8, h1: [25, -30], h2: [20, -27] }); rock(262, 246, 1.5, '#9c754f', '#7d5c3e'); rock(116, 246, 1.1, '#9c754f', '#7d5c3e');
      } else { const y = (x) => 214 - x * 0.12 + Math.sin(x * 0.017) * 9, q = []; for (let x = -1500; x <= 1900; x += 25) q.push([x, y(x)]); poly([...q, [1900, 1100], [-1500, 1100]], '#b98f62'); const o = s * 9; const dx = 318 + o; person('david', dx, y(dx) + 2, { k: 0.62, face: 1, step: now * 9, lean: 0.26, h1: [16, -54], h2: [-10, -48] });
        const kx = 96 + o * 1.3; person('saul', kx, y(kx) + 3, { k: 0.8, face: 1, step: now * 8, lean: 0.2, h1: [30, -62] }); limb([[kx - 12, y(kx) - 38], [kx + 62, y(kx) - 58]], '#7a5030', 2.6); for (let n = 0; n < 12; n++) { const x = kx - 34 - n * 19 - (n % 2) * 6; soldier(x, y(x) + 5 + (n % 2) * 9 + Math.abs(Math.sin(now * 6 + n)) * 2, 2.5, n % 3 ? '#8c3a34' : '#6b2b28', '#a0653f'); } for (let n = 0; n < 6; n++) oval(kx - 60 - n * 34, y(kx - 60 - n * 34) + 12, 24, 6, 'rgba(240,214,170,.4)'); for (const [x, k] of [[40, 0.8], [380, 1.1], [470, 0.7]]) rock(x, y(x) + 30, k, '#a87f56', '#8a6644'); }
    });
  };
  const fields = (busy) => ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 14], hills: ['#a9b57f', '#93a468'], y: 170 });
    lens(v, 0.8, () => { for (let r = 0; r < 4; r++) { const y = 172 + r * 15; poly([[-1500, y], [100, y - 6 + r * 2], [420, y + 5], [1900, y - 2], [1900, 700], [-1500, 700]], ['#c4b665', '#9fae60', '#d3b45c', '#a89a58'][r]); limb([[-1500, y], [100, y - 6 + r * 2], [420, y + 5], [1900, y - 2]], '#8a7a4c', 2); } for (const [x, y, k] of [[70, 172, 0.5], [106, 175, 0.42], [330, 188, 0.5]]) house(x, y, k); for (const x of [150, 176, 204, 232]) tree(x, 178, 0.36, '#6f8a5a', '#58734a'); });
    lens(v, 1, () => {
      if (!busy) { flat(236, '#b3a158'); S.wheat(-300, 700, 262, 40, now); return; }
      flat(226, '#8f6a45'); for (let r = 0; r < 6; r++) limb([[-1500, 238 + r * 9], [1900, 236 + r * 9]], r % 2 ? '#7a5838' : '#a57e54', 3);
      for (let n = 0; n < 9; n++) { const x = -40 + n * 52; person(['runner', 'lord3', 'lord2'][n % 3], x + Math.sin(now * 0.8 + n) * 5, 230 + (n % 2) * 3, { k: 0.42, face: n % 2 ? -1 : 1, lean: 0.35 + 0.25 * Math.sin(now * 2 + n), h1: [26, -26], h2: [22, -24] }); }
      const x = 150 + ((now * 5) % 60); ox(x + 84, 256, 0.98, now, '#8a5638', '#6c4029'); limb([[x + 62, 220], [x + 4, 238]], WOOD2, 4); limb([[x - 16, 212], [x + 2, 242], [x + 20, 254]], WOOD, 4.4); poly([[x + 12, 250], [x + 28, 260], [x + 10, 260]], '#8f9aa0'); person('ziba', x - 40, 258, { face: 1, step: now * 4, lean: 0.24, h1: [23, -47], h2: [20, -44] });
      person('runner', x - 96, 260, { k: 0.95, face: 1, step: now * 3, h1: [30, -46 - Math.abs(Math.sin(now * 3)) * 20] }); for (let n = 0; n < 5; n++) { const u = (((now * 0.9 + n / 5) % 1) + 1) % 1; oval(x - 62 + u * 22, 214 + u * u * 42, 1.7, 1.7, '#f0cf74'); }
    });
  };
  const table = (time) => ({ s, now, p, B }) => {
    const v = cam(p, now); D.hall(v, now, { time, seat: 0, lamps: time === 'dusk' ? 1 : 0, rug: 0 });
    lens(v, 1, () => {
      const w = moving(p.mx, B.p.mx), st = p.sit; for (const x of [58, 118, 196, 268, 330]) D.stool(x, 242);
      const eat = (o) => [lerp(19, 14, 0.5 + 0.5 * Math.sin(now * 1.1 + o)), lerp(-44, -62, Math.max(0, Math.sin(now * 1.1 + o)))];
      person('amnon', 58, 242, { face: 1, sit: 1, seat: 26, breath: br(now, 1), h1: eat(0) });
      if (st < 0.5) lame(p.mx, 240, now, { step: w ? now * 3.6 : null }); else person('mephibosheth', 118, 242, { face: 1, sit: 1, seat: 26, breath: br(now), nod: 0.06, h1: [25, -44], h2: [20, -42] });
      person('davidking', 196, 242, { face: p.mx < 60 ? 1 : -1, sit: 1, seat: 26, breath: br(now, 2), lean: 0.04 + 0.16 * p.pass, h1: [lerp(24, 36, p.pass), -45] });
      person('son', 268, 242, { face: -1, sit: 1, seat: 26, breath: br(now, 3), h1: eat(2) }); person('son2', 330, 242, { k: 0.84, face: -1, sit: 1, seat: 31, breath: br(now, 4), h1: eat(4) });
      D.table(28, 252, 336); if (st > 0.5) { const px = lerp(176, 146, p.pass > 0.02 ? ramp(s, 1, 3) : 1); oval(px, 212, 16, 3.4, '#f7ecd0'); for (const u of [-7, 1, 8]) oval(px + u, 208, 6, 4, '#c98a4a'); put(82, 256, 1, () => crutch(0, 0, 0.06, 62)); put(94, 257, 1, () => crutch(0, 0, -0.05, 62)); }
    });
  };
  return {
    court, courtB: court, ziba: court, zibaB: court, meph: court, mephB: court, both: court, bothB: court, field: field(0), fieldB: field(1), valley, valleyB: valley, yard, yardB: yard, hunt: hunt(0), huntB: hunt(1), land: fields(0), plough: fields(1), table: table('dusk'), tableB: table('dusk'), tableC: table('day'),
    /** 从前：弹琴的少年和拿着矛的王 */
    play({ s, now, p }) {
      const v = cam(p, now); wash(['#3b3040', '#5d4650', '#7d5f58']);
      lens(v, 1, () => { box(-1600, 236, 3600, 700, '#4a3638'); for (let r = 0; r < 7; r++) for (let n = -9; n < 18; n++) box(n * 62 + (r % 2) * 30, 6 + r * 32, 56, 27, 'rgba(255,226,190,.06)', 3); glow(200, 150, 170, 0.35, '255,190,120'); D.lampstand(196, 238, 100, now);
        box(84, 212, 46, 26, WOOD2, 3); box(78, 136, 10, 102, WOOD2, 3); box(76, 132, 14, 8, GOLD, 2); const grip = ramp(s, 3, 5); limb([[150, 238], [150 - grip * 8, 106]], '#7a5030', 3.4); poly([[145 - grip * 8, 108], [149 - grip * 9, 88], [155 - grip * 8, 108]], '#d5dadb'); person('saul', 112, 240, { face: 1, sit: 1, seat: 29, lean: 0.05 + 0.12 * grip, nod: 0.12, breath: br(now), h1: [lerp(24, 33, grip), lerp(-40, -62, grip)] });
        D.stool(290, 240); person('davidboy', 290, 240, { face: -1, sit: 1, seat: 26, breath: br(now, 1), nod: 0.2, h2: [24, -60] }); D.harp(262, 200, 1.05, -0.08); const q = Math.sin(now * 5) * 5; limb([[284, 194], [264 + q, 184]], FOLK.davidboy.skin, 5); oval(264 + q, 184, 4, 4, FOLK.davidboy.skin); });
    },
    /** 基利波山：倒下的矛和盾 */
    gil({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 17], hills: ['#6a3f63', '#50325a'], y: 206 });
      lens(v, 1, () => { poly([[-1500, 1100], [-1500, 262], [40, 236], [170, 206], [260, 210], [420, 244], [1900, 264], [1900, 1100]], '#4a3350'); poly([[-1500, 1100], [-1500, 290], [80, 262], [230, 238], [420, 262], [1900, 290], [1900, 1100]], '#3a2742');
        const spear = (x, y, rot) => put(x, y, 1, () => { limb([[-60, 0], [58, 0]], '#8a5a3c', 3.6); poly([[56, -5], [80, 0], [56, 5]], '#c9ced6'); }, rot); spear(196, 232, 0.12); spear(238, 226, 2.86); put(196, 212, 1, () => { oval(0, 0, 25, 27, '#8f4a3a'); oval(0, 0, 18, 20, '#a8604a'); limb([[-18, 0], [18, 0]], GOLD, 3); limb([[0, -20], [0, 20]], GOLD, 3); }, 0.5); put(262, 224, 1, () => { poly([[-15, 0], [15, 0], [15, -8], [8, -4], [0, -16], [-8, -4], [-15, -8]], GOLD); }, 0.35); for (let n = 0; n < 30; n++) { const x = -100 + RN[n] * 640, w = Math.sin(now * 1.6 + n) * 4; limb([[x, 268 + RN[n + 30] * 20], [x + w, 254 + RN[n + 30] * 20]], '#6a4a62', 2); } });
    },
    front({ now, p, B }) {
      const v = cam(p, now); D.front(v, now, { open: 1 }); lens(v, 1, () => { const w = moving(p.x, B.p.x); person('guard', p.x + 46, 246, { face: 1, step: w ? now * 5 + 1 : null, breath: br(now, 1), h2: [-12, -52] }); person('ziba', p.x, 246, { face: 1, step: w ? now * 5 : null, breath: br(now), nod: 0.1 }); person('guard', 304, 236, { face: -1, breath: br(now, 2) }); limb([[290, 236], [290, 126]], WOOD2, 3); });
    },
    send({ now, p, B }) {
      const v = cam(p, now); D.front(v, now, { open: 0.7 }); lens(v, 1, () => { const w = moving(p.x, B.p.x); donkey(p.x + 58, 250, 1.25, now, { face: -1, go: w }); person('guard', p.x, 250, { face: -1, step: w ? now * 5 : null, breath: br(now), h2: [-14, -50] }); limb([[p.x + 14, 200], [p.x + 26, 196]], '#e9dcc0', 1.8); person('runner', p.x + 116, 250, { face: -1, step: w ? now * 5 + 2 : null, breath: br(now, 1) }); });
    },
    /** 奶妈抱着五岁的孩子逃 */
    nurse({ s, now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: ['#6b2f38', '#4a2230'], y: 196 });
      lens(v, 0.8, () => { for (const [x, k] of [[-40, 1], [30, 1.3], [96, 1]]) house(x, 214, k, 0, '#7a4a44', '#5c3638'); for (let n = 0; n < 6; n++) { const u = (((now * 0.1 + n / 6) % 1) + 1) % 1; oval(20 + n * 12 + u * 40, 130 - u * 120, 12 + u * 22, 9 + u * 14, `rgba(50,26,36,${0.5 * (1 - u)})`); } });
      lens(v, 1, () => { flat(216, '#6a3a38'); poly([[-1500, 240], [1900, 230], [1900, 1100], [-1500, 1100]], '#55302f'); const x = lerp(120, 262, ramp(s, 0, 8)); for (let n = 0; n < 5; n++) oval(x - 24 - n * 15, 246 - n * 2, 9 - n, 4, `rgba(220,160,120,${0.5 - n * 0.09})`); person('nurse', x, 246, { face: 1, step: now * 10, lean: 0.3, nod: -0.05, h1: [28, -56], h2: [26, -44] });
        put(x + 24, 184, 1, () => { oval(-2, 6, 15, 10, FOLK.mephibosheth.cloth, -0.5); limb([[8, 8], [18, 16 + Math.sin(now * 10) * 3]], FOLK.child.skin, 5); limb([[4, 12], [12, 21 - Math.sin(now * 10) * 3]], FOLK.child.skin, 5); oval(-11, -8, 7.6, 7.6, FOLK.mephibosheth.hair); oval(-8, -7, 5.8, 6.4, FOLK.child.skin); limb([[-16, 8], [2, 10]], FOLK.woman.skin, 6.5); }); for (const [a, b] of [[330, 0.8], [30, 0.6]]) rock(a, 262, b, '#7a4a42', '#5c3634'); });
    },
    /** 五岁以前：他还能跑，跑去找父亲 */
    home({ s, now, p }) {
      const v = cam(p, now); wash(['#c08a52', '#dba868', '#efc98a']);
      lens(v, 1, () => { box(-1600, 238, 3600, 700, '#a87846'); for (let n = 0; n < 30; n++) box(-400 + RN[n] * 1300, 20 + RN[n + 30] * 190, 26, 5, 'rgba(130,84,40,.16)', 2); box(214, 84, 84, 154, '#fdf0c4', 4); poly([[214, 238], [298, 238], [270, 300], [90, 300]], 'rgba(255,248,210,.4)'); box(206, 78, 8, 160, WOOD); box(298, 78, 8, 160, WOOD); box(206, 74, 100, 8, WOOD);
        jar(80, 238, 0.95); const r = ramp(s, 0.3, 3), x = lerp(120, 206, r); person('jonathan', 252, 244, { face: -1, sit: 0.72, seat: 24, lean: 0.24, breath: br(now), h1: [32, -44], h2: [30, -36] }); person('meph5', x, 246, { k: 0.58, face: 1, step: r < 0.99 ? now * 10 : null, lean: 0.1, breath: br(now, 1), h1: [28, -70], h2: [26, -62] }); });
    },
    lane({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 14], hills: ['#a9b596', '#8c9f78'], y: 170 }); lens(v, 0.6, () => D.town(v, 212, {}));
      lens(v, 1, () => { flat(226, '#cbb084'); box(226, 70, 1700, 164, '#dcc7a0'); box(218, 62, 1720, 12, '#bfa67c', 1); for (let n = 0; n < 24; n++) box(236 + RN[n] * 420, 84 + RN[n + 30] * 130, 30, 14, '#e6d5b2', 3); box(262, 116, 56, 118, '#5a4030', 3); box(344, 112, 30, 34, '#5a4030', 2); poly([[252, 104], [330, 104], [340, 116], [244, 116]], '#3f6f9f'); jar(240, 236, 0.85);
        lame(178, 246, now, { face: 1, nod: 0.16 }); person('mica', 222, 246, { k: 0.6, face: -1, breath: br(now, 1), h1: [24, -66] }); person('ziba', 296, 240, { face: -1, breath: br(now, 2), h1: [22, -46], h2: [20, -42] }); box(262, 186, 24, 18, '#a8703c', 4); for (const u of [266, 273, 281]) oval(u, 186, 5, 4, '#e6bd58'); bush(96, 240, 0.9); });
    },
    /** 扫罗的桌边：空着的位子 */
    sauls({ s, now, p }) {
      const v = cam(p, now); wash(['#4a5560', '#66727a', '#7d8885']);
      lens(v, 1, () => { box(-1600, 236, 3600, 700, '#54423f'); for (let r = 0; r < 6; r++) for (let n = -9; n < 18; n++) box(n * 62 + (r % 2) * 30, 44 + r * 32, 56, 27, 'rgba(255,240,214,.055)', 3); poly([[56, 34], [162, 34], [158, 186], [60, 186]], '#7a2f4a'); for (const x of [196, 330]) { limb([[x, -400], [x, 74]], '#3a2f2c', 1.6); S.oil(x, 86, 0.95, now); }
        box(84, 212, 50, 26, WOOD2, 3); box(78, 142, 10, 96, WOOD2, 3); box(76, 138, 14, 8, GOLD, 2); limb([[158, 238], [158, 112]], '#7a5030', 3.4); poly([[153, 114], [158, 94], [163, 114]], '#d5dadb'); person('saul', 112, 240, { face: 1, sit: 1, seat: 29, lean: 0.12, breath: br(now), h1: [40, -58] });
        glow(248, 196, 64, 0.36, '255,226,170'); D.stool(248, 240); box(233, 212, 30, 6, '#3f6f9f', 3); D.stool(346, 240); person('jonathan', 346, 240, { face: -1, sit: 1, seat: 26, breath: br(now, 1), nod: 0.2 }); D.table(140, 248, 230, { cloth: 0 }); });
    },
    roof({ now, p, B }) {
      const v = cam(p, now); D.roof(v, now, { time: 'dusk', couch: 1 }); lens(v, 1, () => { const w = moving(p.x, B.p.x); person('davidking', 214, ROOF.floor + 4, { face: 1, breath: br(now) }); person('runner', p.x, ROOF.floor + 6, { face: -1, step: w ? now * 8 : null, lean: w ? 0.16 : 0.2 + Math.sin(now * 4) * 0.02, breath: w ? 0 : Math.sin(now * 5), h1: w ? null : [24, -56] }); });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
