// 《创世记》第 29 章，「讲成故事」的写法：一个骗过父亲的人来到井边，用七年换一个新娘，天亮才看见不是她；后半章换成利亚，四个儿子，四个名字。
// 利亚的帐篷总在左边、灰绿色，拉结的在右边、赭红色。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const WELL = { cx: 200, cy: 150, z: 1.1, jx: 128, turn: 0, far: 0, come: 0, push: 0, stone: 0, drink: 0, kiss: 0, sob: 0, run: 0, lab: 0, point: 0 };
const YEAR = { cx: 200, cy: 150, z: 1.1, t: 0 };
const YARD = { cx: 200, cy: 150, z: 1, jac: 0, boys: 0, kid: 0, wait: 0, night: 0, run: 0 };
const START = {
  road: { cx: 200, cy: 150, z: 1.1 }, leave: { cx: 170, cy: 150, z: 1.05, go: 0 },
  well: WELL, wellOpen: { ...WELL, come: 1, stone: 1, turn: 1, jx: 212 },
  tale: { cx: 200, cy: 170, z: 1.3, hug: 0 },
  room: { cx: 200, cy: 170, z: 1.2, hear: 0, ask: 0, hands: 0, nod: 0 },
  spring: YEAR, winter: { ...YEAR, t: 0.5 }, lamp: { ...YEAR, t: 0.75 }, grown: { ...YEAR, t: 0.75 },
  plea: { cx: 200, cy: 160, z: 1.3, ask: 0 },
  feast: { cx: 200, cy: 150, z: 1.1, day: 0 }, week: { cx: 200, cy: 160, z: 1.2, day: 1 },
  cross: { cx: 130, cy: 160, z: 1.2, go: 0, flap: 0 },
  morn: { cx: 200, cy: 176, z: 1.5, light: 0, see: 0 },
  court: { cx: 190, cy: 160, z: 1.2, point: 0, low: 0, nod: 0 },
  father: { cx: 200, cy: 170, z: 1.3, touch: 0 },
  brides: { cx: 200, cy: 155, z: 1.1, go: 0 },
  yard: YARD, yard1: { ...YARD, jac: 1, kid: 1, wait: 1 }, yard2: { ...YARD, jac: 1, boys: 2, kid: 3, wait: 1 }, dark: { ...YARD, night: 1, wait: 1, kid: 2 }, dark3: { ...YARD, night: 1, wait: 1, kid: 3 }, yard4: { ...YARD, boys: 4 },
  nest: { cx: 160, cy: 180, z: 1.6, look: 1, kid: 0, up: 0 }, nest1: { cx: 160, cy: 180, z: 1.9, look: 0, kid: 1, up: 0 }, nestLate: { cx: 160, cy: 180, z: 1.5, look: 1, kid: 3, up: 0 },
  empty: { cx: 210, cy: 170, z: 1.2 },
};
export const BEATS = chain(START, [
  ['雅各往东走', 'road', 7, { z: 0.95, cx: 190 }],
  ['他是逃出来的', 'leave', 8, { go: 1, cx: 192, z: 1.12, cy: 150 }],
  ['他还是一个人', 'road', 6, { cx: 206, cy: 184, z: 2.4 }],
  ['野外有一口井', 'well', 7, { z: 0.86, cx: 196, cy: 140 }],
  ['他问那几个牧人', 'well', 6, { cx: 88, cy: 166, z: 1.7 }],
  ['舅舅就住在哈兰', 'well', 5, { jx: 112, cx: 104, cy: 168, z: 2.3 }],
  ['他们往远处一指', 'well', 5, { point: 1, cx: 150, cy: 150, z: 1.15 }],
  ['雅各往那边望', 'well', 7, { turn: 1, point: 0, far: 1, cx: 345, cy: 164, z: 1.4 }],
  ['要等所有的羊群都到齐', 'well', 7, { far: 1, turn: 0, cx: 122, cy: 176, z: 1.65 }],
  ['她已经走到了', 'well', 7, { come: 1, turn: 1, cx: 330, cy: 160, z: 1.5 }],
  ['两只手抵住了那块石头', 'well', 6, { jx: 152, push: 1, cx: 186, cy: 178, z: 2.4 }],
  ['石头动了', 'well', 7, { jx: 212, stone: 1, cx: 206, cy: 158, z: 1.1 }],
  ['他打上水来，给舅舅的羊喝', 'wellOpen', 7, { drink: 1, cx: 262, cy: 190, z: 1.9 }],
  ['然后他亲了拉结，放声哭了', 'wellOpen', 7, { drink: 1, kiss: 1, sob: 1, jx: 306, cx: 314, cy: 164, z: 2 }],
  ['她转身就往家里跑', 'wellOpen', 6, { kiss: 0, sob: 0, run: 1, cx: 330, cy: 146, z: 1.05 }],
  ['拉班也跑来了', 'wellOpen', 7, { lab: 1, cx: 326, cy: 162, z: 1.8 }],
  ['雅各把事情都讲给舅舅听', 'tale', 7, { hug: 1, cx: 196, cy: 180, z: 1.7 }],
  ['有一天拉班说', 'room', 6, { ask: 1, cx: 170, cy: 182, z: 1.7 }],
  ['拉班有两个女儿', 'room', 6, { ask: 0, cx: 212, cy: 146, z: 2.1 }],
  ['大的叫利亚', 'room', 6, { cx: 322, cy: 196, z: 2.2 }],
  ['只有一双手', 'room', 7, { hands: 1, cx: 262, cy: 194, z: 2.6 }],
  ['我把她给你，比把她给别人好', 'room', 5, { hands: 0, nod: 1, cx: 200, cy: 160, z: 1.05 }],
  ['石磨停了一下', 'room', 7, { hear: 1, cx: 330, cy: 210, z: 2.7 }],
  ['第一年，井边的小树', 'spring', 6, { t: 0.02, cx: 176, cy: 196, z: 2 }],
  ['冬天他裹着毯子守夜', 'winter', 6, { cx: 190, cy: 160, z: 1.3 }],
  ['小树长过了他的头顶', 'grown', 8, { t: 1, cx: 186, cy: 144, z: 1.05 }],
  ['他去找拉班', 'plea', 5, { ask: 1, cx: 206, cy: 162, z: 1.7 }],
  ['摆开筵席', 'feast', 7, { z: 0.85, cy: 148 }],
  ['雅各坐在最中间', 'feast', 6, { cx: 196, cy: 178, z: 2.1 }],
  ['拉班牵着女儿穿过院子', 'cross', 7, { go: 0.55, cx: 180, cy: 156, z: 1.05 }],
  ['他牵的是利亚', 'cross', 6, { go: 0.72, cx: 196, cy: 176, z: 2.4 }],
  ['帐帘放了下来', 'cross', 7, { go: 1.4, flap: 1, cx: 290, cy: 160, z: 1.15 }],
  ['一道光从帐帘底下照进来', 'morn', 6, { light: 0.35, cx: 220, cy: 206, z: 1.9 }],
  ['竟是利亚', 'morn', 6, { light: 1, see: 1, cx: 186, cy: 180, z: 1.75 }],
  ['雅各冲出帐篷', 'court', 7, { point: 1, cx: 200, cy: 158, z: 1.4 }],
  ['拉班一点也不慌', 'court', 6, { point: 0.4, cx: 256, cy: 158, z: 2.1 }],
  ['小的，大的。', 'court', 5, { point: 0, low: 1, cx: 156, cy: 160, z: 2.5 }],
  ['伸出手来摸他', 'father', 9, { touch: 1, cx: 230, cy: 194, z: 2 }],
  ['你和这一个过满这七天', 'court', 7, { point: 0, low: 1, nod: 1, cx: 190, cy: 154, z: 1 }],
  ['利亚坐在他身边', 'week', 7, { cx: 222, cy: 172, z: 1.75 }],
  ['拉班把拉结给了他', 'brides', 7, { go: 1, cx: 210, z: 1.2, cy: 156 }],
  ['一个院子，两座帐篷', 'yard', 8, { jac: 1, z: 0.84, cy: 146 }],
  ['耶和华看见利亚不被爱', 'yard', 6, { jac: 1, wait: 1, cx: 92, cy: 158, z: 1.9 }],
  ['她抱着他，在门口等雅各', 'yard1', 7, { kid: 1, cx: 108, cy: 160, z: 1.5 }],
  ['她叫他流便', 'nest', 6, { kid: 0, look: 0, cx: 150, cy: 194, z: 2.5 }],
  ['这个叫西缅', 'nest1', 6, { kid: 1, look: 1, cx: 170, cy: 178, z: 1.5 }],
  ['对面那座帐篷，灯又亮了', 'dark', 5, { cx: 304, cy: 152, z: 1.6 }],
  ['第三个生下来', 'yard2', 8, { cx: 92, cy: 172, z: 1.8 }],
  ['又在门口站到天黑', 'dark3', 7, { cx: 190, cy: 146, z: 0.92 }],
  ['后来，她有了第四个儿子', 'nestLate', 7, { look: 0, cx: 166, cy: 180, z: 1.75 }],
  ['这一回我要赞美耶和华', 'nestLate', 7, { up: 1, cx: 160, cy: 168, z: 1.3 }],
  ['她没有提到丈夫', 'nestLate', 6, { up: 0.6, cx: 152, cy: 198, z: 2.8 }],
  ['四个男孩在院子里又跑又叫', 'yard4', 7, { run: 1, cx: 200, cy: 168, z: 1.2 }],
  ['拉结听着孩子们的声音', 'empty', 9, { cx: 220, cy: 186, z: 1.95 }],
]);

const F = FOLK, MORE = {
  zilpah: { ...F.woman2, cloth: '#8a8f9a', top: '#8a8f9a', shade: '#6a6f7c', sash: '#d8c79a', wrap: '#cfd2d8', band: '#6a6f7c' }, bilhah: { ...F.woman, cloth: '#a07a5a', top: '#a07a5a', shade: '#7d5c42', sash: '#e6cfa0', wrap: '#dcc4a4', band: '#7d5c42' },
  bride: { ...F.leah, skin: '#e6d9b8', hair: '#e6d9b8', wrap: '#f1e7cc', band: '#c9a04a', far: '#d0c29c' }, jacobesau: { ...F.jacob, cloth: '#a8542f', top: '#a8542f', shade: '#823e22', sash: '#4a2a1c', edge: '#5a3a26' },
  b1: { ...F.child, cloth: '#8a9a4f', top: '#8a9a4f', shade: '#6b7a38', sash: '#e6d3a0' }, b2: { ...F.child, cloth: '#a8504a', top: '#a8504a', shade: '#853a36', sash: '#e6d3a0' }, b3: { ...F.child, cloth: '#5d8a88', top: '#5d8a88', shade: '#456c6a', sash: '#e6d3a0' }, b4: { ...F.child, cloth: '#8f5f86', top: '#8f5f86', shade: '#704868', sash: '#e6d3a0' },
};
/** 孩子的襁褓颜色：流便、西缅、利未、犹大 */
const KID = ['#a9b86a', '#c46a60', '#7aa8a4', '#ab7aa0'];
const mixc = (a, b, k) => `rgb(${a.map((x, i) => Math.round(lerp(x, b[i], cl(k)))).join(',')})`;

/** 这一家的东西：襁褓、抱孩子、两座帐篷、帐篷里面。30 章同一套 */
const family = (S) => {
  const { person, poly, limb, box, oval, glow, fade, put, wash, lens, tent, oil, flat } = S;
  const baby = (x, y, k, c, face = 1, rot = 0) => put(x, y, k, () => { oval(-3, 1, 16, 8.6, c); poly([[6, -7], [15, -9], [16, 5], [6, 9]], c); oval(13, -3, 7.6, 7.6, c); oval(14.4, -3.4, 5.4, 5.6, '#b57c55'); limb([[-14, -3], [-6, 7]], 'rgba(255,246,220,.5)', 1.8); limb([[-7, -6], [1, 8]], 'rgba(255,246,220,.5)', 1.8); }, rot, face);
  /** 抱着孩子的人；坐着的时候孩子在膝上 */
  const hold = (w, x, y, c, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1, sit = (o.sit ?? 0) > 0.5; person(w, x, y, { h1: sit ? [30, -31] : [27, -60], h2: sit ? [10, -26] : [6, -57], nod: 0.36, ...o }); const by = sit ? -35 : -65; baby(x + f * 15 * k, y + by * k, 0.95 * k, c, f); oval(x + f * 25 * k, y + (by + 6) * k, 4 * k, 3.6 * k, '#ad7449'); };
  /** 利亚的帐篷在左，门朝右；拉结的在右，门朝左 */
  const tentL = (x, y, k, lit) => { tent(x, y, k, lit, '#56604a', '#3f4836'); put(x, y, k, () => limb([[-66, -18], [-30, -26]], '#8fa06a', 2.6)); };
  const tentR = (x, y, k, lit) => { put(x, y, k, () => { tent(0, 0, 1, lit, '#6e4a3e', '#53362e'); limb([[-66, -18], [-30, -26]], '#d9824a', 2.6); }, 0, -1); };
  /** 帐篷里面：垂下来的羊毛布、撑杆、毯子。side 门在哪边 */
  const inside = (v, now, { c = ['#3a2c30', '#6b4a40'], band = '#8fa06a', door = 1, sky = '#2a3158', rug = '#8c3f38', lamp = 1 } = {}) => {
    wash(c); lens(v, 0.85, () => { for (let n = -9; n < 14; n++) { const x = n * 62; limb([[x, -60], [x + 6, 214]], 'rgba(255,220,170,.06)', 9); } const q = [[-1600, -900], [-1600, 40]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 18 + Math.abs(Math.sin((x - 200) * 0.0105)) * -26 + 26]); q.push([1900, -900]); poly(q, c[0]); limb(q.slice(2, -1).map(([x, y]) => [x, y + 7]), band, 3); 
      const dx = door > 0 ? 356 : 44; poly([[dx - 34, 222], [dx - 24, 72], [dx + 22, 68], [dx + 34, 222]], sky); limb([[dx - 36, 222], [dx - 25, 70], [dx + 23, 66], [dx + 36, 222]], c[0], 6); });
    lens(v, 1, () => { flat(216, '#6a4838'); poly([[-10, 226], [410, 226], [470, 276], [-70, 276]], rug); for (let n = 0; n < 12; n++) limb([[6 + n * 36, 229], [-38 + n * 44, 273]], n % 2 ? '#d9a05a' : band, 2); limb([[200, -200], [200, 222]], '#7a5638', 5); if (lamp > 0.02) { glow(200, 150, 190, 0.32 * lamp); limb([[200, 118], [218, 124]], '#7a5638', 3); oil(222, 122, 1, now, lamp); } });
  };
  /** 趴着的羊 */
  const lying = (x, y, k, c = '#efe6d2', face = 1) => put(x, y, k, () => { oval(0, 0, 21, 4, 'rgba(60,40,30,.16)'); for (const [u, w, r] of [[-10, -7, 9], [1, -9, 10], [10, -7, 8]]) oval(u, w, r, r * 0.8, c); oval(19, -13, 5.4, 4.4, '#6a5346'); oval(15, -16, 3, 1.8, '#5a463c', 0.5); }, 0, face);
  return { baby, hold, tentL, tentR, inside, lying };
};

const sets = (K) => {
  const S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, sheep, well, blaze, oil, dust, ridge, stars, wash, tree, staff } = S;
  const { hold, tentL, tentR, inside, lying } = family(S);
  const N = (now, i) => Math.sin(now * 1.3 + i) * 0.04;
  const stick = (x, y, h = 100) => limb([[x, y - h], [x, y]], '#7a4f34', 3);
  /** 井口的大石头：r 0 平盖着 → 1 滚到右边立着 */
  const slab = (x, y, r) => { const u = ramp(r, 0, 1), px = x + u * 76, h = lerp(11, 33, u), py = lerp(y - 40, y - 28, u) - Math.sin(u * Math.PI) * 8, a = u * 2.2; oval(px + lerp(0, 7, u), py + lerp(9, 1, u), 40 - u * 6, h, '#6f6258'); if (u < 0.5) box(px - 40, py, 80, 9 * (1 - u), '#6f6258'); oval(px, py, 40 - u * 7, h, '#a3948a'); for (let n = 0; n < 4; n++) { const t = a + n * 1.7; limb([[px + Math.cos(t) * 20, py + Math.sin(t) * h * 0.55], [px + Math.cos(t + 0.35) * 24, py + Math.sin(t + 0.35) * h * 0.62]], '#85776c', 2.4); } };
  const room = (v, now) => { wash(['#7a5640', '#b88a62']); lens(v, 0.85, () => { for (let n = 0; n < 24; n++) box(-400 + RN[n] * 1200, 20 + RN[n + 30] * 170, 26, 3, 'rgba(60,34,30,.13)', 1); box(150, 60, 62, 62, '#cfe0dc', 3); limb([[181, 60], [181, 122]], '#6a4734', 3); limb([[148, 124], [214, 124]], '#6a4734', 5); limb([[20, 92], [118, 92]], '#6f4a34', 5); for (const x of [36, 66, 96]) jar(x, 91, 0.6); box(318, 62, 62, 160, '#f0d59e', 2); limb([[315, 220], [315, 60], [383, 60], [383, 220]], '#6a4734', 6); });
    lens(v, 1, () => { flat(214, '#8e6448'); poly([[56, 226], [330, 226], [372, 272], [14, 272]], '#7f4a3c'); for (let n = 0; n < 8; n++) limb([[74 + n * 34, 229], [40 + n * 42, 269]], '#c9a05a', 2); }); };
  const crowd = (now, x0, y, k, faces, list) => list.forEach((w, i) => person(w, x0 + i * 44 * k, y + (i % 2) * 5, { k, sit: 1, seat: 11, legs: 'cross', face: faces, nod: N(now * 2, i * 2), h1: i % 2 ? [26, -34 + Math.sin(now * 2 + i) * 5] : undefined }));
  const drum = (x, y, k) => put(x, y, k, () => { box(-13, -20, 26, 20, '#8a5436', 3); oval(0, -20, 13, 4.6, '#efe0bd'); limb([[-12, -14], [-4, -2], [4, -14], [12, -2]], '#e0b060', 1.6); });
  const feastBits = (x, y) => { poly([[x - 70, y], [x + 70, y], [x + 84, y + 16], [x - 84, y + 16]], '#b8433a'); limb([[x - 84, y + 16], [x + 84, y + 16]], '#f0c46a', 2.4); for (const [u, c] of [[-46, '#e2b06a'], [-16, '#b06a40'], [16, '#7f8f4a'], [46, '#e2b06a']]) { oval(x + u, y + 8, 13, 4.6, '#7a4a30'); oval(x + u, y + 5.6, 9, 4, c); } };
  /** 几个孩子在院子里跑圈 */
  const runners = (now, n, cx, y, r) => { for (let i = 0; i < n; i++) { const t = now * 0.75 + i * 1.5, c = Math.cos(t); person('b' + (i + 1), cx + Math.sin(t) * r, y + c * 9, { k: 0.62 - i * 0.07, face: c > 0 ? 1 : -1, step: now * 9 + i, h1: [20, -62], lean: 0.14 }); } };

  return {
    /** 一个人往东（右）走，地上的东西往后退 */
    road({ now, p }) {
      const v = cam(p, now), D = 980, X = (x, d) => ((((x - now * 24 * d) % D) + D) % D) - 330; sky('dawn', v, now, { sun: [310, 112, 19], hills: ['#a07890', '#8a6078'] });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.7], [420, 0.9], [760, 0.6]]) bush(X(x, 0.4), 216, k, '#8a7f5a'); });
      lens(v, 1, () => { flat(218, '#bd9468'); poly([[-1600, 236], [2000, 236], [2000, 262], [-1600, 262]], '#dcb98a'); for (let n = 0; n < 14; n++) { const x = X(n * 70, 1); if (n % 3) oval(x, 270 + (n % 4) * 9, 12, 3, '#a1784f'); else rock(x, 232, 0.55); } person('jacob', 190, 250, { step: now * 5.2, lean: 0.08, h1: [26, -52] }); stick(216, 252, 92); dust(256, now, 0.18, '248,220,176'); });
    },
    /** 他离开家的那天：母亲指着东边，哥哥站在远处的坡上 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 140, 20], hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 0.8, () => { poly([[-900, 900], [-240, 214], [-20, 176], [70, 160], [130, 176], [210, 226], [300, 900]], '#7d4f52'); person('esau', 74, 164, { k: 0.66, lean: 0.12, h1: [28, -56], h2: [-10, -40] }); S.heldBow(93, 127, 52); });
      lens(v, 1, () => { flat(222, '#a06c58'); S.tent(172, 238, 1.2, 0.6); const x = lerp(262, 326, p.go); person('rebekah', 226, 244, { h1: [38, -74], lean: 0.08 }); person('jacob', x, 247, { step: p.go > 0.03 && p.go < 0.99 ? now * 6 : null, h1: [24, -52], lean: 0.12, nod: 0.12 }); stick(x + 25, 249, 90); });
    },
    /** 井：石头、牧人、羊；拉结从右边来 */
    well({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 34, 18], hills: ['#b7a894', '#a59377'] });
      const come = p.come, far = p.far;
      lens(v, 1, () => {
        flat(212, '#cdaa70'); for (let n = 0; n < 40; n++) { const x = -280 + RN[n] * 1000, y = 222 + RN[n + 60] * 90; limb([[x, y], [x + 2, y - 6], [x + 5, y]], '#a9925a', 1.6); }
        for (const [x, y, k] of [[-120, 224, 0.8], [-84, 230, 0.9], [-34, 222, 0.8], [118, 218, 0.7], [160, 220, 0.72], [-60, 246, 1], [268, 216, 0.68]]) lying(x, y, k, '#efe6d2', x > 0 ? -1 : 1);
        // 远处来的羊群和她
        const rx = lerp(lerp(560, 420, far), 338, come), rk = lerp(lerp(0.3, 0.42, far), 1, come), ry = lerp(214, 247, come), gone = p.run, st = come < 0.98 ? now * 6 : null;
        if (far > 0.02 && come < 0.98) for (let n = 0; n < 6; n++) oval(rx + 40 * rk + n * 24 * rk + 10, ry - 12 * rk - (n % 3) * 9 * rk, 30 * rk, 12 * rk, 'rgba(246,226,180,.5)');
        if (far > 0.02 || come > 0.02) for (let n = 0; n < 7; n++) { const dk = p.drink, sx = lerp(rx + (46 + n * 25) * rk, 244 + (n % 4) * 32 + (n > 3 ? 14 : 0), n < 4 ? dk : 0), sy = lerp(ry - (n % 3) * 5 * rk, 262, n < 4 ? dk : 0); if (n >= 4 || dk < 0.5) sheep(sx, sy, rk * 0.95, now + n, n === 2 ? '#d9c9a8' : '#f4ecdc', -1); }
        well(200, 240, 1.3); slab(200, 240, p.stone);
        // 牧人
        person('man', 58, 246, { sit: 1, seat: 13, h1: p.point > 0.4 ? [38, -62] : [22, -30], nod: N(now, 1) }); person('man2', 22, 247, { h1: [22, -50], face: 1 }); stick(44, 249, 104); person('servant', -14, 248, { sit: 1, seat: 13, nod: N(now, 4) });
        const jx = p.jx + (p.push > 0.5 && p.stone < 0.05 ? Math.sin(now * 22) * 0.6 : 0), sob = Math.sin(now * 7) * 0.035 * p.sob, pushing = p.push > 0.4 && p.stone < 0.97, pour = p.drink > 0.4 && p.kiss < 0.2 && p.jx < 230;
        if (p.push < 0.3 && p.stone < 0.3) stick(jx - 24 * (p.turn > 0.5 ? -1 : 1), 251, 92); else limb([[70, 262], [156, 266]], '#7a4f34', 3);
        const moving = Math.abs(p.stone - 0.5) < 0.47;
        const rachel = () => { if (gone > 0.97 || (far < 0.02 && come < 0.02)) return; const x = rx + gone * 190; person('rachel', x, ry, { k: rk, face: gone > 0.05 ? 1 : -1, step: gone > 0.05 ? now * 10 : st, lean: gone > 0.05 ? 0.2 : 0.12 * p.kiss, nod: 0.16 * p.kiss, h1: p.kiss > 0.4 ? [26, -62] : gone > 0.05 ? [24, -58] : [22, -52] }); if (gone < 0.05 && p.kiss < 0.4) { limb([[x - 22 * rk, ry], [x - 22 * rk, ry - 104 * rk]], '#8a5a34', 3 * rk); } };
        rachel();
        person('jacob', jx, 249, { face: p.turn > 0.5 || p.push > 0.3 ? 1 : -1, step: moving ? now * 6 : null, lean: pushing ? 0.52 : 0.16 * p.kiss + sob, nod: 0.3 * p.sob + sob, h1: pushing ? [36, -46] : pour ? [30, -44] : p.kiss > 0.4 ? [29, -66] : p.lab > 0.5 ? [30, -64] : p.turn > 0.5 ? undefined : [22, -52], h2: pushing ? [33, -38] : pour ? [26, -34] : undefined });
        if (pour) { put(jx + 34, 214, 0.8, () => jar(0, 0, 1), 1.9); limb([[jx + 52, 216], [jx + 57, 232 + Math.sin(now * 9)], [jx + 58, 252]], '#a9d8e2', 4); }
        if (p.drink > 0.05) fade(p.drink, () => { poly([[250, 254], [390, 254], [380, 270], [260, 270]], '#8a6a4e'); poly([[256, 255], [384, 255], [380, 260], [260, 260]], '#8fc4d2'); for (let n = 0; n < 4; n++) sheep(284 + n * 30, 254 + (n % 2) * 2, 0.95, now + n, n === 2 ? '#d9c9a8' : '#f4ecdc', -1, 1); });
        if (p.lab > 0.02) person('laban', lerp(520, 340, p.lab), 249, { face: -1, step: p.lab < 0.97 ? now * 10 : null, lean: 0.14, h1: [30, -66], h2: [30, -58] });
      });
    },
    get wellOpen() { return this.well; },
    /** 头一个晚上，两个人对着灯说话 */
    tale({ now, p }) {
      const v = cam(p, now); wash(['#4a3230', '#8a5f48']); lens(v, 0.85, () => { box(150, 60, 62, 62, '#1c2450', 3); oval(192, 82, 6, 6, '#f1ecd8'); limb([[181, 60], [181, 122]], '#4a3230', 3); limb([[20, 92], [118, 92]], '#4a3230', 5); for (const x of [36, 66, 96]) jar(x, 91, 0.6, '#9a5a38'); });
      lens(v, 1, () => { flat(214, '#5f4034'); poly([[56, 226], [330, 226], [372, 272], [14, 272]], '#7f4a3c'); glow(196, 200, 190, 0.6); const h = p.hug; person('jacob', 232, 246, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: N(now, 2), h1: [30, -38 + Math.sin(now * 1.7) * 7] }); person('laban', 154, 246, { sit: 1, seat: 11, legs: 'cross', h1: [lerp(20, 32, h), lerp(-24, -40, h)], lean: 0.08 }); oil(194, 252, 1.2, now); person('rachel', 330, 246, { k: 0.94, face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.1 }); person('leah', 62, 246, { k: 0.96, sit: 1, seat: 11, legs: 'cross', nod: 0.12 }); });
    },
    /** 拉班家里：讲工钱；拉结在窗边，利亚在门边磨麦子 */
    room({ now, p }) {
      const v = cam(p, now), m = 1 - p.hear, q = Math.sin(now * 3) * 5 * m; room(v, now);
      lens(v, 1, () => {
        person('rachel', 212, 226, { k: 0.93, face: 1, h1: [16, -56], nod: 0.08 }); jar(227, 184, 0.8);
        person('laban', 116, 250, { sit: 1, seat: 12, legs: 'cross', h1: p.ask > 0.3 || p.nod > 0.3 ? [32, -42 + Math.sin(now * 2) * 3] : [18, -24], nod: 0.14 * p.nod * (1 + Math.sin(now * 3)) });
        person('jacob', 252, 251, { face: -1, sit: 1, seat: 12, legs: 'cross', h1: [lerp(16, 30, p.hands), lerp(-23, -34, p.hands)], h2: [lerp(12, 24, p.hands), lerp(-20, -38, p.hands)], nod: 0.24 * p.hands });
        person('leah', 356, 248, { face: -1, sit: 1, seat: 15, lean: lerp(0.42, 0.24, p.hear), nod: lerp(0.24, 0.12, p.hear), h1: [36 + q, -21], h2: [33 + q, -20] });
        poly([[288, 244], [340, 234], [344, 248], [336, 254], [294, 254]], '#8c7f76'); poly([[288, 244], [340, 234], [343, 239], [291, 249]], '#a3978c'); oval(318 - q, 232 + q * 0.2, 14, 5.6, '#c4b7aa', -0.18); for (let n = 0; n < 7; n++) oval(292 + n * 4, 256 + (n % 2) * 2, 2, 1.4, '#e6bd58'); oval(290, 262, 12, 4, '#f3e6c4');
      });
    },
    /** 七年：井边那棵小树 */
    years({ now, p, B }) {
      const id = B.set, w = id === 'winter', v = cam(p, now); sky(w ? 'night' : id === 'spring' ? 'day' : 'dusk', v, now, { sun: w ? [300, 46, 13] : id === 'spring' ? [310, 40, 18] : [80, 138, 20], hills: w ? ['#2c3160', '#232650'] : id === 'spring' ? ['#9fae94', '#86987a'] : ['#8a6480', '#6d4d6c'] });
      const t = p.t, k = lerp(0.19, 1.5, t);
      lens(v, 0.8, () => { house(352, 214, 0.8, id === 'spring' ? 0 : 1); house(410, 216, 0.95, id === 'spring' ? 0 : 0.8); });
      lens(v, 1, () => {
        flat(218, w ? '#3d4264' : id === 'spring' ? '#a9b070' : '#a97a5a'); tree(150, 238, k, w ? '#35506a' : id === 'spring' ? '#6da85a' : '#4f7f56', w ? '#2b4058' : id === 'spring' ? '#578f4a' : '#3d6a48'); well(66, 240, 1); 
        const n0 = Math.round(lerp(4, 11, t)); for (let n = 0; n < n0; n++) { const x = 238 + (n % 6) * 30 + (n > 5 ? 14 : 0), y = 238 + (n > 5 ? 24 : 0); if (w) lying(x, y, 0.8, '#aeb4d0', n % 2 ? 1 : -1); else sheep(x, y, 0.82, now + n, '#f2ead9', n % 3 ? 1 : -1, n % 2); }
        if (w) { person('jacob', 200, 250, { sit: 1, seat: 12, nod: 0.18, h1: [30, -30] }); poly([[178, 250], [180, 208], [190, 199], [206, 202], [212, 250]], '#8a6a5a'); limb([[180, 212], [212, 240]], '#c9a06a', 2.4); blaze(246, 254, 26, 24, now); for (let n = 0; n < 26; n++) { const y = (((RN[n] * 380 + now * 26) % 380) + 380) % 380 - 110; oval(-160 + RN[n + 40] * 720 + Math.sin(now + n) * 6, y, 1.7, 1.7, 'rgba(236,240,255,.75)'); } }
        else { person('jacob', id === 'spring' ? 186 : 196, 249, { face: id === 'spring' ? -1 : 1, nod: id === 'spring' ? 0.24 : -0.06, h1: [24, id === 'spring' ? -46 : -52] }); stick(id === 'spring' ? 206 : 221, 251, 94); }
      });
    },
    get spring() { return this.years; }, get winter() { return this.years; }, get grown() { return this.years; }, get lamp() { return this.years; },
    /** 日子满了 */
    plea({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 17], hills: ['#a9a08a', '#948a70'] }); lens(v, 1, () => { flat(218, '#c9a470'); house(330, 236, 2.3); bush(20, 232, 0.9); person('laban', 262, 247, { face: -1, h1: [16, -48], h2: [12, -44] }); person('jacob', lerp(120, 176, p.ask), 248, { step: p.ask < 0.95 ? now * 6 : null, h1: [34, -62], lean: 0.1 }); for (let n = 0; n < 4; n++) sheep(20 + n * 28, 250 + (n % 2) * 8, 0.85, now + n, '#f2ead9', 1, n % 2); });
    },
    /** 筵席：夜里（第一晚）和白天（那七天） */
    feast({ now, p }) {
      const v = cam(p, now), d = p.day > 0.5; sky(d ? 'day' : 'night', v, now, { sun: d ? [300, 44, 17] : [330, 40, 12], hills: d ? ['#a9a08a', '#948a70'] : ['#2c3160', '#232650'] });
      lens(v, 0.8, () => { house(20, 214, 1.2, d ? 0 : 1); house(390, 216, 1.3, d ? 0 : 1); if (!d) { limb([[-60, 96], [60, 112], [200, 116], [340, 112], [470, 92]], '#5a4636', 1.6); for (const [x, y] of [[0, 106], [100, 116], [200, 118], [300, 116], [400, 104]]) oil(x, y + 12, 0.8, now + x); } });
      lens(v, 1, () => {
        flat(216, d ? '#c9a470' : '#4a3a4a'); if (!d) glow(200, 236, 260, 0.6, '255,170,90');
        crowd(now, 20, 238, 0.94, 1, ['man', 'elder', 'man2']); crowd(now, 288, 238, 0.94, -1, ['elder', 'man', 'servant']);
        const b = Math.sin(now * 1.2) * 0.04; person('jacob', d ? 176 : 194, 238, { sit: 1, seat: 12, legs: 'cross', nod: d ? -0.02 : b, face: 1, h1: d ? [18, -24] : [24, -42] }); if (!d) { oval(218, 194, 7, 4, '#c98f4a'); poly([[211, 194], [225, 194], [221, 202], [215, 202]], '#b06a40'); }
        if (d) { person('leah', 236, 238, { sit: 1, seat: 12, legs: 'cross', face: -1, nod: 0.34 }); person('rachel', 372, 226, { k: 0.86, face: -1, nod: 0.1, h1: [12, -50] }); }
        feastBits(d ? 206 : 200, 252); person('servant', -40, 262, { sit: 1, seat: 20, h1: [28, -34 + Math.sin(now * 9) * 7], h2: [24, -34 - Math.sin(now * 9) * 7] }); drum(-10, 262, 1.1);
        if (!d) { blaze(100, 274, 40, 34, now); blaze(306, 274, 40, 34, now); }
      });
    },
    get week() { return this.feast; },
    /** 天黑以后穿过院子：拉班提着灯，牵着蒙面纱的女儿 */
    cross({ now, p }) {
      const v = cam(p, now), u = Math.min(1, p.go); sky('night', v, now, { sun: null, hills: ['#1f2450', '#191c40'] });
      lens(v, 0.75, () => { glow(-20, 200, 170, 0.75, '255,160,80'); for (let n = 0; n < 7; n++) { const x = -90 + n * 23; oval(x, 196 - Math.abs(Math.sin(now * 2 + n)) * 2, 5, 6, '#1a1426'); poly([[x - 9, 218], [x - 6, 203], [x + 6, 203], [x + 9, 218]], '#1a1426'); } blaze(-20, 222, 26, 30, now); });
      lens(v, 1, () => {
        flat(216, '#2f2c48'); S.tent; put(420, 238, 2.4, () => { S.tent(0, 0, 1, 0, '#57465a', '#413448'); }, 0, -1);
        const x = lerp(70, 292, u), inn = p.go > 1.02, w = p.go > 0.02 && !inn ? now * 4.4 : null, bx = lerp(x - 38, 366, ramp(p.go, 1, 1.25));
        if (p.go < 1.3) person('bride', bx, 246, { k: 0.97, step: now * 4.4, nod: 0.22, h1: inn ? undefined : [30, -50] });
        const f = p.flap; if (f > 0.02) { const X = (a) => 420 - a * 2.4, Y = (b) => 238 + b * 2.4; poly([[X(-5), Y(lerp(-37, 1, f))], [X(3), Y(-39)], [X(31), Y(-41)], [X(39), Y(lerp(-37, 1, f))]], '#6b5870'); limb([[X(-5), Y(lerp(-37, 1, f))], [X(39), Y(lerp(-37, 1, f))]], '#c9a26a', 2.4); limb([[X(10), Y(-39)], [X(8), Y(lerp(-37, 0, f))]], '#574660', 2); limb([[X(23), Y(-40)], [X(26), Y(lerp(-37, 0, f))]], '#574660', 2); }
        person('laban', x + (inn ? -lerp(0, 40, ramp(p.go, 1, 1.4)) : 0), 247, { face: inn ? -1 : 1, step: w, h1: [30, -62], h2: inn ? undefined : [-9, -50] }); const lx = x + (inn ? -lerp(0, 40, ramp(p.go, 1, 1.4)) - 32 : 32); oil(lx, 183, 1, now);
      });
    },
    /** 早晨：帐篷里，光一点一点照到她身上 */
    morn({ now, p }) {
      const v = cam(p, now), L1 = p.light, see = p.see; inside(v, now, { c: ['#33283a', '#6a5048'], band: '#9a7a5a', sky: mixc([58, 58, 98], [250, 220, 160], L1), rug: '#74404a', lamp: 0 });
      lens(v, 1, () => {
        const ex = lerp(300, 96, L1); poly([[352, 224], [376, 224], [ex + 60, 270], [ex - 20, 270]], `rgba(255,226,160,${0.25 + 0.4 * L1})`);
        poly([[78, 244], [196, 240], [214, 262], [70, 264]], '#c9ab86'); limb([[78, 244], [196, 240]], '#e6d3a8', 3);
        person('leah', 132, 252, { sit: 1, seat: 13, legs: 'cross', nod: 0.4, h1: [19, -26], h2: [14, -24], face: 1, rim: 0.5 * L1, rimC: '255,220,150' });
        if (see > 0.05) person('jacob', lerp(222, 262, see), 251, { face: -1, lean: -0.16 * see, h1: [16, -66], h2: [-16, -44] }); else { poly([[212, 254], [222, 240], [262, 236], [300, 246], [306, 256]], '#5f7f94'); limb([[222, 241], [262, 237], [300, 247]], '#8fb0c2', 2); oval(214, 247, 9, 8, '#2a1c1a'); }
      });
      const { g } = K; g.fillStyle = `rgba(16,12,40,${0.52 * (1 - L1)})`; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 帐篷外：雅各质问拉班 */
    court({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 116, 18], hills: ['#a07890', '#8a6078'] }); lens(v, 0.8, () => house(380, 214, 1.5));
      lens(v, 1, () => { flat(216, '#bd9168'); S.tent(-50, 238, 2.3, 0, '#57465a', '#413448'); person('leah', 46, 243, { k: 0.95, nod: 0.36, h1: [12, -44] });
        for (const [x, y] of [[300, 262], [322, 268], [210, 266]]) { oval(x, y, 9, 3.4, '#8a5436'); } put(338, 262, 0.7, () => jar(0, 0, 1), 1.5); oval(116, 262, 22, 5, '#5a4a48'); limb([[104, 260], [128, 262]], '#2f2628', 4);
        const a = p.point; person('laban', 262, 247, { face: -1, h1: [22, -46 + Math.sin(now * 1.5) * 4 * p.nod], h2: [8, -44], nod: 0.05 + 0.08 * p.nod * Math.sin(now * 2) }); person('jacob', 168, 248, { h1: a > 0.2 ? [lerp(10, 38, a), lerp(-42, -72, a)] : undefined, lean: 0.12 * a, nod: 0.42 * p.low, h2: a > 0.7 ? [16, -56] : undefined }); });
    },
    /** 从前那一天：看不见的父亲伸手摸他，他穿着哥哥的衣服 */
    father({ now, p }) {
      const v = cam(p, now); inside(v, now, { c: ['#1f1a2c', '#4a3440'], band: '#4f8a78', door: -1, sky: '#d9a06a', rug: '#5a3a48', lamp: 0.75 });
      lens(v, 1, () => { box(222, 226, 130, 20, '#7a5a42', 4); poly([[220, 222], [354, 222], [360, 232], [216, 232]], '#c9bda0'); person('isaacold', 276, 224, { face: -1, sit: 1, seat: 4, legs: 'cross', lean: 0.16, nod: -0.1, h1: [lerp(24, 39, p.touch), lerp(-22, -20, p.touch)] }); poly([[284, 227], [354, 227], [352, 213], [320, 207], [290, 214]], '#8a7a8a');
        const jx = 192, tx = 243; person('jacobesau', jx, 252, { sit: 1, seat: 17, lean: 0.12, nod: 0.3, h1: [lerp(30, 38, p.touch), -46] }); for (let n = 0; n < 5; n++) { const u = n / 5; oval(lerp(208, 226, u), lerp(222, 208, u), 6, 5, '#6a4630'); } });
    },
    /** 拉结也嫁过来：两姐妹，两个婢女 */
    brides({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 40, 18], hills: ['#a9a08a', '#948a70'] }); lens(v, 0.85, () => { tentL(10, 222, 1.5, 0); tentR(400, 222, 1.5, 0); });
      lens(v, 1, () => { flat(222, '#c9a470'); person('leah', 92, 246, { nod: 0.3, h1: [12, -44] }); person('zilpah', 58, 248, { k: 0.94, nod: 0.14 }); person('jacob', 188, 247, { h1: [30, -52] }); const x = lerp(290, 238, p.go), w = p.go < 0.96 ? now * 5 : null; person('bilhah', x + 74, 248, { k: 0.94, face: -1, step: w, nod: 0.14 }); person('laban', x + 38, 247, { face: -1, step: w, h1: [26, -58] }); person('rachel', x, 247, { face: -1, step: w, h1: [24, -52] }); });
    },
    /** 一个院子，两座帐篷 */
    yard({ now, p }) {
      const nt = p.night > 0.5, v = cam(p, now); sky(nt ? 'night' : 'dusk', v, now, { sun: nt ? [130, 36, 13] : [200, 128, 20], hills: nt ? ['#2c3160', '#232650'] : ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => {
        flat(214, nt ? '#383a5a' : '#a97a5e'); poly([[60, 250], [340, 250], [420, 300], [-20, 300]], nt ? '#42446a' : '#bd8f6c'); tentL(-20, 236, 2.2, nt ? 0.25 : 0.35); tentR(420, 236, 2.2, 0.55 + 0.45 * p.night);
        if (!nt) { sheep(168, 226, 0.6, now, '#f2ead9', 1, 1); sheep(204, 224, 0.6, now + 2, '#f2ead9', -1, 1); }
        for (let n = 0; n < 5; n++) oval(182 + n * 10, 262 + (n % 2) * 3, 6, 3.6, '#6a5a58'); if (nt) glow(202, 258, 46, 0.4, '255,140,80');
        const jx = lerp(150, 306, p.jac); if (p.jac > 0.01 && p.jac < 1.01) { person('jacob', jx, 250, { k: 0.95, step: p.jac < 0.97 ? now * 5 : null, h1: [24, -52] }); stick(jx + 23, 251, 88); }
        if (p.jac > 0.4 && !nt) person('rachel', 344, 247, { k: 0.93, face: -1, h1: [24, -54] });
        const who = Math.round(p.kid); if (p.boys > 1.5 && !p.run) { person('b1', 122, 256, { k: 0.62, face: -1, h1: [22, -60] }); person('b2', 144, 262, { k: 0.5, sit: 1, seat: 12, legs: 'cross', face: -1, h1: [22, -20 + Math.sin(now * 3) * 4] }); }
        if (who > 0 || p.kid > 0.5) hold('leah', 84, 248, KID[Math.max(0, who - 1)], { k: 0.97, nod: p.wait > 0.5 ? 0.02 : 0.05 }); else person('leah', p.run > 0.5 ? 66 : 80, 248, { k: 0.97, nod: 0.1 + 0.16 * p.wait, h1: [12, -46] });
        if (p.run > 0.05) runners(now, 4, 214, 262, 96);
      });
    },
    get yard1() { return this.yard; }, get yard2() { return this.yard; }, get dark() { return this.yard; }, get dark3() { return this.yard; }, get yard4() { return this.yard; },
    /** 利亚的帐篷里：抱着刚生下来的孩子。look 1 望着门外，0 低头看孩子 */
    nest({ now, p }) {
      const v = cam(p, now), n = Math.round(p.kid), late = n > 2; inside(v, now, { c: ['#2f3230', '#66604a'], band: '#a9b86a', door: 1, sky: '#262c58', rug: '#5f6f4a', lamp: 1 });
      lens(v, 0.85, () => { put(356, 204, 0.62, () => { poly([[-26, 12], [-20, -16], [0, -26], [22, -14], [28, 12]], '#4a3034'); box(-8, -10, 14, 22, '#ffc476', 2); glow(0, 0, 40, 0.7 * lerp(0.3, 1, p.look)); }); });
      lens(v, 1, () => {
        S.above(150, 226, p.up * 0.85, now); if (late) { [['b1', 40, 0.62], ['b2', 74, 0.54]].forEach(([w, x, k]) => person(w, x, 256, { k, sit: 1, seat: 12, legs: 'cross', nod: 0.3 })); put(268, 258, 1, () => { oval(0, -6, 26, 9, '#7a5a42'); oval(0, -9, 23, 7, '#e6d8ba'); }); oval(256, 247, 7, 7, '#2a1a18'); poly([[262, 243], [288, 246], [290, 254], [260, 254]], KID[2]); }
        hold('leah', 140, 252, KID[n], { sit: 1, seat: 13, legs: 'cross', nod: lerp(0.5, -0.02, p.look), k: 1.05 });
      });
    },
    get nest1() { return this.nest; }, get nestLate() { return this.nest; },
    /** 拉结的帐篷里：外面孩子跑来跑去的影子，她的膝上是空的 */
    empty({ now, p }) {
      const v = cam(p, now); inside(v, now, { c: ['#4a2f2c', '#b06a48'], band: '#e8a060', door: -1, sky: '#f4b878', rug: '#7f3f34', lamp: 0 });
      lens(v, 0.9, () => { for (let i = 0; i < 12; i++) { const u = ((((now * 0.03 * (1 + (i % 3) * 0.12) + i / 12) % 1) + 1) % 1), x = -500 + u * 1400, k = 0.44 - (i % 4) * 0.04; put(x, 214, k, () => { const st = Math.sin(now * 9 + i) * 12, c = '#7d4a38'; oval(8, -86, 15, 15, c); poly([[-9, -72], [11, -72], [13, -34], [-11, -34]], c); limb([[0, -36], [st, -2]], c, 8); limb([[2, -36], [-st, -2]], c, 8); limb([[6, -66], [28, -78 + st]], c, 7); limb([[0, -66], [-20, -56 - st]], c, 7); }, 0.16); } });
      lens(v, 1, () => { glow(230, 220, 130, 0.25, '255,190,120'); person('rachel', 232, 252, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.42, k: 1.05, h1: [25, -18], h2: [19, -15] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
