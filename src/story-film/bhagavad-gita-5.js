// 《薄伽梵歌》第 5 章，「讲成故事」的写法：阿周那只想要一个答案，走还是留；听完以后他不再看那条能走开的路，换了一个问题：这颗心怎么坐得住。
// 人是平涂的（people.js），战车是 18 章共用的（gita-stage.js），其余布景只在这一章用。p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const CALM = { ...FIELD, wind: 0.25 };
const START = {
  open: { ...FIELD, wind: 0, touch: 1, lean: 0.62, nod: 0.1, cx: 212, cy: 198, z: 3.2 }, // 接第 4 章最后：手停在弓上，风停着
  field: CALM, self: { cx: 176, cy: 166, z: 2, face: 0, fist: 0 },
  road: { cx: 200, cy: 190, z: 1.5, walk: 0 }, ranks: { cx: 60, cy: 160, z: 1.3, kin: 1 },
  banks: { cx: 90, cy: 176, z: 1.25, go: 0.08, shout: 0, eve: 0 }, woods: { cx: 90, cy: 150, z: 1.1, ghost: 0 },
  pond: { cx: 190, cy: 128, z: 1.05, down: 0, rise: 0 }, orchard: { cx: 60, cy: 150, z: 1.2, night: 0, bind: 0 },
  city: { cx: 200, cy: 190, z: 1.9, shut: 0 }, inner: { cx: -190, cy: 160, z: 1.3, quiet: 0 },
  fog: { cx: 110, cy: 165, z: 1.7, sun: 0, walk: 0 }, five: { cx: 330, cy: 160, z: 1.35, go: 250, bar: 0 },
  feast: { cx: 60, cy: 150, z: 1.25, end: 0 }, flood: { cx: 235, cy: 160, z: 1.2, level: 0, front: -420 },
  hut: { cx: 200, cy: 90, z: 0.75, out: 0, open: 0 },
};
export const BEATS = chain(START, [
  ['阿周那把手从弓上收回来', 'open', 6, { touch: 0, lean: 0.2, nod: 0.4, cx: 188, cy: 178, z: 2.2 }],
  ['两支军队都在等他动手', 'open', 6, { cx: 200, cy: 146, z: 0.72, nod: 0.2 }],
  ['黑天坐在他对面', 'open', 6, { cx: 250, cy: 158, z: 1.9, nod: 0 }],
  ['这两者哪一个更好', 'open', 6, { cx: 184, cy: 158, z: 2.1, palm: 1, nod: -0.02, lean: 0.24 }],
  ['战车后面有一条路', 'road', 8, { cy: 166, z: 1.25, walk: 1 }],
  ['那些脸，是他的堂兄弟', 'ranks', 6, { cx: 205, cy: 156, z: 1.45 }],
  ['舍弃行动和行动瑜伽都能带来至善', 'field', 7, { cx: 214, cy: 156, z: 1.6, tell: 1 }],
  ['该住在哪里，该穿什么衣服', 'field', 6, { cx: 174, cy: 160, z: 2.4, tell: 0, lean: 0.34, nod: -0.12 }],
  ['黑天一样也没有提', 'field', 6, { cx: 256, cy: 152, z: 2.3, lean: 0.15, nod: 0 }],
  ['一条河，两个人各走一边', 'banks', 7, { cx: 250, cy: 156, z: 0.92, go: 0.3 }],
  ['两个人隔着水喊起来', 'banks', 7, { cx: 520, cy: 180, z: 1.4, go: 0.58, shout: 1 }],
  ['在同一个城门口碰上了', 'banks', 8, { cx: 900, cy: 146, z: 1.1, go: 1, shout: 0, eve: 1 }],
  ['我走安静的那一边', 'field', 6, { cx: 128, cy: 140, z: 1.3, nod: 0.3, lean: 0.05 }],
  ['自己走进林子的样子', 'woods', 7, { cx: 165, cy: 172, z: 1.6 }],
  ['叔祖站在火堆那边', 'woods', 8, { cx: 232, cy: 156, z: 1.25, ghost: 1 }],
  ['他还坐在战车上', 'field', 7, { cx: 206, cy: 158, z: 1.75, tell: 0.7, nod: 0.05 }],
  ['手不就脏了吗', 'field', 6, { cx: 186, cy: 184, z: 3.1, palm: 1, nod: 0.5, lean: 0.24, tell: 0 }],
  ['远处有人敲了一下鼓', 'field', 6, { cx: 300, cy: 164, z: 1.25, palm: 0, nod: 0, lean: 0.1, wind: 0.8 }],
  ['一个孩子把一片莲叶', 'pond', 7, { cx: 196, cy: 152, z: 1.45, down: 1 }],
  ['水盖过去，叶子沉在下面', 'pond', 8, { cx: 210, cy: 168, z: 2, rise: 1 }],
  ['把行动托付给梵', 'pond', 7, { cx: 214, cy: 150, z: 2.9, rise: 2 }],
  ['把摘下来的果子分给过路的人', 'orchard', 7, { cx: 130, cy: 164, z: 1.5 }],
  ['另一个人抱着自己的树', 'orchard', 7, { cx: 275, cy: 140, z: 1.02, night: 1 }],
  ['没有人绑他', 'orchard', 7, { cx: 318, cy: 158, z: 1.9, bind: 1 }],
  ['他也数了一个早上', 'field', 6, { cx: 170, cy: 168, z: 2.6, nod: 0.55, lean: 0.3, wind: 0.3 }],
  ['黑天说起一座城', 'city', 8, { cx: 200, cy: 158, z: 0.64 }],
  ['从城门进去，穿过吵闹的街', 'inner', 9, { cx: 270, cy: 156, z: 1.2 }],
  ['他就是真我', 'inner', 7, { cx: 270, cy: 170, z: 2.1 }],
  ['阿周那摸了摸自己的脸', 'self', 6, { cx: 174, cy: 164, z: 2.9, face: 1 }],
  ['做过的事算谁的', 'field', 7, { cx: 222, cy: 156, z: 1.55, tell: 1, nod: -0.05 }],
  ['像有雾的早上', 'fog', 8, { cx: 205, cy: 156, z: 1.25 }],
  ['太阳出来，雾散了', 'fog', 8, { cx: 222, cy: 150, z: 1.2, sun: 1 }],
  ['照亮那至高者', 'fog', 7, { cx: 300, cy: 128, z: 0.8, walk: 1 }],
  ['黑天一口气说了五个', 'five', 9, { cx: 170, cy: 156, z: 1.05, go: 340 }],
  ['一起走到王宫门口', 'five', 8, { cx: 640, cy: 138, z: 0.92, go: 640, bar: 1 }],
  ['一个人坐在路边', 'five', 8, { cx: 1085, cy: 166, z: 1.15, go: 1010, bar: 0 }],
  ['又望了一眼对面的军队', 'field', 6, { cx: 310, cy: 152, z: 1.2, turn: 1, nod: -0.05, lean: 0.12 }],
  ['有人在系腰带', 'ranks', 9, { cx: 440, cy: 162, z: 1.4, kin: 0 }],
  ['梵是无瑕而平等的', 'field', 6, { cx: 236, cy: 160, z: 2, tell: 1, nod: 0.1 }],
  ['阿周那想起宫里的宴会', 'feast', 8, { cx: 205, cy: 146, z: 1.05 }],
  ['天亮的时候，灯一盏一盏地灭了', 'feast', 9, { cx: 232, cy: 198, z: 1.9, end: 1 }],
  ['还有一种快乐', 'field', 7, { cx: 170, cy: 162, z: 2.3, spark: 1, nod: 0.15 }],
  ['捏紧了拳头', 'self', 6, { cx: 186, cy: 178, z: 3, fist: 1 }],
  ['像一个人过河', 'flood', 7, { cx: 150, cy: 150, z: 0.86, level: 1, front: 70 }],
  ['水冲到他的腰', 'flood', 7, { cx: 198, cy: 166, z: 2, front: 900 }],
  ['水退了，他还站在那里', 'flood', 7, { cx: 215, cy: 156, z: 1.15, level: 0 }],
  ['山上有一间小屋', 'hut', 8, { cx: 200, cy: 168, z: 1.3, out: 1 }],
  ['屋里还是亮的', 'hut', 6, { cx: 190, cy: 184, z: 2.2 }],
  ['半夜有人敲门', 'hut', 8, { cx: 272, cy: 176, z: 1.6, open: 1 }],
  ['那样的安宁，不用走很远', 'hut', 7, { cx: 200, cy: 120, z: 0.68 }],
  ['把门一扇一扇关上', 'city', 8, { cx: 290, cy: 166, z: 0.86, shut: 1 }],
  ['街上空了', 'inner', 9, { cx: 170, cy: 156, z: 1, quiet: 1 }],
  ['阿周那听见了自己的呼吸', 'self', 6, { cx: 170, cy: 178, z: 2.5 }],
  ['黑天最后说到了自己', 'field', 7, { cx: 254, cy: 150, z: 2, aura: 1, tell: 1, near: 0.6 }],
  ['黑天是他一个人的朋友', 'field', 6, { cx: 208, cy: 158, z: 1.7, aura: 0.4, tell: 0, nod: -0.05 }],
  ['旗子都在同一阵风里飘', 'field', 8, { cx: 200, cy: 142, z: 0.64, wind: 1, near: 0, aura: 0 }],
  ['弓还在两个人中间', 'field', 6, { cx: 214, cy: 192, z: 2.6, nod: 0.1 }],
  ['他坐直了，想静下来', 'field', 8, { cx: 168, cy: 166, z: 2.5, lean: 0, nod: 0.16, chest: 1, dusk: 0.45 }],
]);

const HEX = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const p = HEX(a), q = HEX(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(k)))).join(',')})`; };
const mod1 = (x) => ((x % 1) + 1) % 1;

const MORE = {
  thinker: { skin: '#a8714a', hair: '#241b20', top: null, edge: '#dfe6f2', cloth: '#dfe3ec', shade: '#b3bccd', sash: '#6f86ad', robe: 1, bun: 1 },
  inside: { skin: '#ffe6b0', hair: '#f3c873', top: null, edge: '#fff6dc', cloth: '#fff3d2', shade: '#f6d998', sash: '#ffd98a', far: '#f6d998', bun: 1 },
  garlanded: { skin: '#b67a50', hair: '#1d1722', top: '#c98a3c', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', crown: 1, garland: 1 },
  redsol: { skin: '#94603d', hair: '#1d1722', top: '#7d3340', edge: '#d8b777', cloth: '#a5563f', shade: '#7f4030', sash: '#e0a040', turban: '#8f3b38' },
  redsol2: { skin: '#a26a44', hair: '#1d1722', top: '#652836', edge: '#d8b777', cloth: '#8d4a4a', shade: '#6d3838', sash: '#d8b777', beard: '#1d1722', turban: '#b8574a' },
  mahout: { skin: '#8a563a', hair: '#1d1722', top: null, edge: '#d8b777', cloth: '#c9a26a', shade: '#a5824f', sash: '#8f3b38', turban: '#e0a040' },
  lad: { skin: '#b67a50', hair: '#1d1722', top: '#7d3340', edge: '#d8b777', cloth: '#a5563f', shade: '#7f4030', sash: '#e0a040' },
  cook: { skin: '#7d4f3a', hair: '#1d1722', top: null, edge: '#7d6a58', cloth: '#6d6256', shade: '#544b42', sash: '#4a4038' },
  guard: { skin: '#94603d', hair: '#1d1722', top: '#2f5a6b', edge: '#f4cf7d', cloth: '#e0b05a', shade: '#bd8d3d', sash: '#8b3b4a', turban: '#2f5a6b', armour: 1 },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, bow, soldier, banner, tusker, cam, stars, ridge, flat, armies, chariot } = S;
  const SKY = ['#2c2350', '#6b3f73', '#d9785a', '#f7c27a'];
  const cow = (x, y, k, st) => put(x, y, k, () => { const w = Math.sin(st) * 5; for (const [u, c, q] of [[-24, '#cdbba3', w], [20, '#cdbba3', -w], [-17, '#efe3cf', -w], [27, '#efe3cf', w]]) { limb([[u, -30], [u + q * 0.5, -15], [u + q, -2]], c, 7); limb([[u + q, -1], [u + q + 2, -1]], '#5a4038', 5); } limb([[-34, -44], [-42, -30], [-41, -16]], '#cdbba3', 3); oval(-41, -13, 3, 5, '#6a4a3a'); oval(0, -39, 37, 19, '#efe3cf'); oval(14, -53, 11, 9, '#efe3cf'); poly([[22, -52], [40, -68], [48, -58], [32, -32]], '#efe3cf'); oval(47, -62, 12, 8, '#efe3cf', 0.45); oval(55, -57, 5.4, 5, '#d8b8a0', 0.45); limb([[41, -69], [36, -76], [40, -81]], '#7a5a40', 3.4); limb([[47, -70], [50, -76], [51, -81]], '#7a5a40', 3.4); oval(37, -63, 7, 3, '#d9c7ad', 0.6); limb([[27, -55], [35, -36]], '#d9713f', 3); oval(35, -34, 3.4, 3.8, '#f0b451'); });
  const elephant = (x, y, k, st) => put(x, y, k, () => { const w = Math.sin(st) * 6, c = '#7d8496', d = '#666d80'; for (const [u, q, e] of [[-34, d, w], [26, d, -w], [-22, c, -w], [38, c, w]]) { limb([[u, -42], [u + e * 0.6, -20], [u + e, -7]], q, 17); limb([[u + e - 5, -2], [u + e + 6, -2]], '#d8cdbb', 4); } limb([[-52, -72], [-60, -50], [-58, -34]], d, 3.4); oval(0, -66, 54, 33, c); oval(54, -84, 25, 24, c); const t = Math.sin(st * 0.5) * 5; limb([[70, -80], [82, -54], [80 + t, -30], [88 + t, -18]], c, 11); limb([[70, -66], [84, -56], [93, -58]], '#f6eeda', 5); oval(42, -80, 15, 21, d); oval(66, -88, 2, 2, '#2a2a36'); });
  const dog = (x, y, k, st) => put(x, y, k, () => { const w = Math.sin(st * 1.7) * 6; for (const [u, q] of [[-13, w], [11, -w], [-9, -w], [15, w]]) limb([[u, -15], [u + q * 0.4, -7], [u + q, -1]], '#a8703f', 3.6); limb([[-16, -20], [-25, -29], [-23, -36]], '#a8703f', 3.4); oval(0, -19, 18, 7.4, '#b87c48'); limb([[14, -22], [22, -31]], '#b87c48', 8); oval(25, -33, 7.6, 6, '#b87c48'); limb([[30, -31], [36, -29]], '#b87c48', 5); oval(37, -30, 1.8, 1.6, '#2a1a18'); poly([[19, -36], [18, -45], [25, -38]], '#8a5630'); });
  const arch = (x, y, w, h, c) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, TAU); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = c; g.fill(); };
  const garland = (x, y, w, h, a = 1) => fade(a, () => { for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; oval(x + Math.cos(t) * w + (n % 3) * 1.4, y + Math.sin(t) * h, 4.6, 3.2, ['#e8736a', '#f3e6c0', '#f0a848'][n % 3], n); } });
  const field = (o) => S.field(o);
  return {
    open: field, field,
    /** 战车上的近景：手摸到脸、手捏成拳 */
    self({ now, p }) {
      const v = cam(p, now), sh = p.fist * Math.sin(now * 21) * 0.5;
      wash(SKY); lens(v, 0.12, () => glow(300, 138, 190, 0.75, '255,220,150')); lens(v, 0.3, () => { ridge(182, 26, '#8d4c68', 0.011, 1); ridge(188, 14, '#6d3b5c', 0.017, 4); }); lens(v, 0.62, () => { flat(186, '#a8684f'); flat(200, '#935847'); armies(now, 0.3, 0); });
      lens(v, 1, () => { flat(240, '#74433f'); chariot(now, 0.3, () => {
        box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2); person('krishna', 264, 214, { k: 0.84, face: -1, sit: 1, seat: 21, lean: 0.06, nod: 0.06, h1: [17, -33], h2: [14, -30] }); bow(217, 210, 76);
        const quick = Math.sin(now * (p.fist || p.face ? 1.6 : 4.2)), hand = [lerp(lerp(17, 14.5, p.face), 25, p.fist) + sh, lerp(lerp(-25, -57, p.face), -37, p.fist) + sh];
        person('arjuna', 166, 214, { k: 0.92, sit: 1, seat: 13, lean: 0.12 + 0.1 * p.fist, nod: 0.16 + 0.24 * p.fist, breath: quick * (p.fist || p.face ? 0.6 : 1.7), h1: hand, h2: [12, -21] });
        if (p.fist > 0.02) { const x = 166 + hand[0] * 0.92, y = 214 + hand[1] * 0.92; oval(x + 0.6, y, 4.9 * p.fist, 4.5 * p.fist, '#b67a50'); for (let n = 0; n < 3; n++) limb([[x + 1.4, y - 2.4 + n * 2.3], [x + 4.2 * p.fist, y - 2.2 + n * 2.3]], '#8f5c3c', 0.9); }
      }); });
    },
    /** 车后面的路：穿过自己的军队，通到远处的林子；他在心里已经走了上去 */
    road({ now, p }) {
      const v = cam(p, now), cxAt = (u) => 200 + Math.sin(u * 4.4) * 46 * (1 - u) + 8 * u, yAt = (u) => 158 + 172 * (1 - u) ** 2.1, wAt = (u) => 2 + 62 * (1 - u) ** 1.9;
      wash(['#38396a', '#8a7198', '#eec39c']); lens(v, 0.2, () => { for (const [x, y, w] of [[90, 60, 60], [330, 84, 70], [-120, 90, 60], [520, 50, 60]]) oval(x + Math.sin(now * 0.05 + x) * 10, y, w, 5, 'rgba(255,224,196,.35)'); }); lens(v, 0.35, () => ridge(158, 34, '#6f6690', 0.011, 3));
      lens(v, 1, () => {
        for (let n = 0; n < 60; n++) oval(-640 + n * 29 + RN[n] * 12, 150 - RN[n + 60] * 9, 20 + RN[n + 70] * 9, 13 + RN[n + 90] * 6, n % 2 ? '#2f5a4c' : '#3a6b56'); glow(208, 146, 60, 0.55, '255,236,196');
        flat(156, '#a2765c'); flat(200, '#94694f'); flat(246, '#855a45');
        const a = [], b = []; for (let n = 0; n <= 30; n++) { const u = n / 30; a.push([cxAt(u) - wAt(u), yAt(u)]); b.unshift([cxAt(u) + wAt(u), yAt(u)]); } poly([...a, ...b], '#d9b083');
        const u = lerp(0.2, 0.6, p.walk), man = () => person('arjuna', cxAt(u), yAt(u), { k: 0.95 * (1 - u) ** 1.25 + 0.1, face: 1, step: now * 5, a: 0.92 }); let drawn = 0;
        for (let r = 0; r < 11; r++) { const w = 0.94 - r * 0.085, y = yAt(w), k = 0.45 + 2.3 * (1 - w) ** 1.5; if (!drawn && w < u) { man(); drawn = 1; } for (const e of [-1, 1]) for (let n = 0; n < 12; n++) { const i = (r * 12 + n) % 200; soldier(cxAt(w) + e * (wAt(w) + 9 * k + n * 15 * k + RN[i] * 5 * k), y + RN[i + 200] * 4, k, n % 2 ? '#35507f' : '#2a406a', '#c69a74'); } if (r % 3 === 1) for (const e of [-1, 1]) banner(cxAt(w) + e * (wAt(w) + 34 * k), y, 46 * k, '#7fa6dc', now, 0.2); }
        if (!drawn) man();
      });
    },
    /** 对面的军队近看：先是亲人，再是亲人旁边那些他没有看见的人 */
    ranks({ s, now, p, B }) {
      const slide = B.p.kin ? 0 : 330 * ramp(s, 2.6, 7.6), v = cam({ ...p, cx: p.cx + slide }, now);
      wash(SKY); lens(v, 0.12, () => { glow(260, 128, 190, 0.7, '255,220,150'); oval(260, 128, 24, 24, '#ffe9b4'); }); lens(v, 0.3, () => ridge(186, 26, '#8d4c68', 0.011, 6));
      lens(v, 0.7, () => { flat(192, '#a8684f'); for (let r = 0; r < 3; r++) for (let n = 0; n < 46; n++) { const i = r * 46 + n; soldier(-260 + n * 24 + RN[i] * 9, 200 + r * 9, 1.15 + r * 0.12, r % 2 ? '#7d3340' : '#652836', '#b98768'); } for (let n = 0; n < 8; n++) banner(-140 + n * 130, 202, 74, '#e07a62', now, 0.5); });
      lens(v, 1, () => {
        flat(228, '#7d4a42'); const b = (n) => Math.sin(now * 1.4 + n) * 0.5;
        glow(205, 170, 120, 0.4 * p.kin, '255,226,170');
        person('drona', 128, 236, { h1: [24, -44], breath: b(1) }); limb([[152, 236], [151, 146]], '#8a5a34', 3.4); person('duryodhana', 286, 236, { face: -1, k: 1.03, breath: b(2), h1: [11, -47], h2: [8, -47] }); person('bhishma', 208, 238, { k: 1.1, face: -1, breath: b(3) });
        // 系腰带的人
        const t = Math.sin(now * 3) * 4; person('redsol', 440, 238, { nod: 0.4, h1: [13 + t * 0.5, -46], h2: [5 - t * 0.5, -45], breath: b(4) }); limb([[453 + t * 0.5, 192], [458 + t, 206], [454 + t, 216]], '#e0a040', 4); person('redsol2', 498, 234, { k: 0.98, face: -1, h1: [22, -52], breath: b(5) }); limb([[476, 234], [476, 112]], '#d8b777', 2.6); poly([[472, 114], [476, 100], [480, 114]], '#dfe3ec');
        // 给大象喂水的人
        put(690, 238, 1.05, () => elephant(0, 0, 1, now * 0.6), 0, -1); person('mahout', 566, 240, { lean: 0.22, nod: 0.12, h1: [25, -40], h2: [21, -38] }); poly([[580, 190], [608, 190], [604, 208], [585, 208]], '#a5603a'); limb([[580, 190], [608, 190]], '#f0b451', 2.4); oval(594, 190, 12, 2.6, '#9fd3e0');
        // 还没有长胡子的那一个，头盔太大，矛比人高
        person('lad', 800, 240, { k: 0.84, face: -1, h1: [18, -56], nod: 0.06, breath: b(6) }); { const x = 796, y = 240 - 97 * 0.84; poly([[x - 13, y + 5], [x - 11, y - 8], [x - 2, y - 17], [x + 9, y - 9], [x + 12, y + 7], [x + 5, y + 2]], '#b9924e'); limb([[x - 14, y + 5], [x + 5, y + 2], [x + 13, y + 8]], '#f4cf7d', 2.4); } limb([[784, 240], [784, 104]], '#d8b777', 2.8); poly([[780, 106], [784, 90], [788, 106]], '#dfe3ec'); person('redsol2', 866, 238, { k: 1.04, face: -1, breath: b(7) });
      });
    },
    /** 一条河，两个人各走一边，走到同一个城门 */
    banks({ now, p }) {
      const v = cam(p, now), e = p.eve, G = p.go, end = ramp(G, 0.84, 1), up = p.shout;
      wash([mix('#5f9fc4', '#33306a', e), mix('#a9d0d0', '#a8607a', e), mix('#f6e6b8', '#f2a868', e)]); lens(v, 0.3, () => { ridge(150, 34, mix('#7fa8b0', '#6a4a78', e), 0.012, 2); ridge(154, 18, mix('#6f9c8a', '#5a4268', e), 0.019, 5); });
      lens(v, 1, () => {
        flat(146, mix('#86ab68', '#66705a', e)); for (let n = 0; n < 12; n++) tree(-260 + n * 92 + RN[n] * 30, 154, 0.42 + RN[n + 9] * 0.2, mix('#4f8f5f', '#3f5f55', e), mix('#3f7a50', '#344f4a', e));
        limb([[-1500, 163], [770, 163]], mix('#dcc290', '#b08c70', e), 7);
        // 城墙与城门
        box(770, 66, 330, 130, mix('#c98f62', '#8f5a58', e)); for (let n = 0; n < 17; n++) box(770 + n * 20, 56, 12, 12, mix('#c98f62', '#8f5a58', e)); for (const x of [784, 1060]) { box(x - 18, 36, 38, 160, mix('#b57c52', '#7d4c50', e)); box(x - 22, 28, 46, 12, mix('#d9a878', '#a06a62', e)); } for (let n = 0; n < 6; n++) box(810 + n * 42 + (n > 2 ? 12 : 0), 88, 9, 14, mix('#8f5f42', '#ffd98a', e), 4);
        arch(900, 196, 74, 104, mix('#dba46f', '#a8705f', e)); arch(900, 196, 56, 92, mix('#7d5240', '#ffce85', e)); if (e > 0.02) glow(900, 160, 90, 0.6 * e);
        // 水，流进城门下的水洞
        poly([[-1500, 172], [772, 172], [772, 216], [-1500, 220]], mix('#5fa9bf', '#5f5a8f', e)); for (let n = 0; n < 34; n++) { const x = -520 + ((RN[n] * 1300 + now * 26) % 1290), y = 177 + (n % 6) * 6.4; limb([[x, y], [Math.min(770, x + 24 + RN[n + 9] * 20), y]], mix('#a6dbe2', '#e8a890', e), 1.6); }
        poly([[762, 164], [1500, 164], [1500, 224], [762, 224]], mix('#d8c09a', '#a8847a', e)); box(762, 172, 12, 46, mix('#a08a6c', '#7a5f62', e)); arch(768, 216, 10, 34, '#2c3a52');
        poly([[-1500, 218], [762, 215], [1500, 222], [1500, 900], [-1500, 900]], mix('#7a9f5a', '#5a6450', e)); poly([[-1500, 231], [700, 231], [800, 214], [860, 214], [760, 248], [-1500, 248]], mix('#dcc290', '#b08c70', e));
        for (let n = 0; n < 40; n++) { const x = -500 + n * 32 + RN[n] * 18; limb([[x, 222], [x + Math.sin(now + n) * 2, 211 - RN[n + 40] * 7]], mix('#5f8a48', '#4a5a48', e), 2); }
        const X1 = lerp(70, 952, G), X2 = lerp(-30, 846, G), k1 = lerp(0.66, 0.95, end), k2 = lerp(1.05, 0.98, end), y1 = lerp(166, 208, end), y2 = lerp(240, 212, end);
        person('thinker', X1, y1, { k: k1, face: up > 0.5 || end > 0.6 ? -1 : 1, step: end > 0.98 || up > 0.97 ? null : X1 * 0.1, h1: up > 0.3 ? [26, -92 + Math.sin(now * 7) * 4] : end > 0.8 ? [24, -56] : [15, -74], nod: up > 0.3 || end > 0.5 ? 0 : 0.2 });
        person('farmer', X2, y2, { k: k2, face: 1, step: end > 0.98 || up > 0.97 ? null : X2 * 0.09, h1: up > 0.3 ? [28, -92 - Math.sin(now * 7) * 4] : [13, -84], nod: -0.12 * up }); { const y = y2 - 86 * k2, q = Math.sin(X2 * 0.18) * 2; g.beginPath(); g.moveTo(X2 - 44 * k2, y + 6 + q); g.quadraticCurveTo(X2, y - 7, X2 + 44 * k2, y + 6 - q); g.strokeStyle = '#8a5a34'; g.lineWidth = 3.6; g.stroke(); for (const d of [-1, 1]) { const x = X2 + d * 42 * k2, yy = y + 6 - d * q; limb([[x, yy], [x - 9, yy + 26]], '#6d4a30', 1.2); limb([[x, yy], [x + 9, yy + 26]], '#6d4a30', 1.2); poly([[x - 12, yy + 26], [x + 12, yy + 26], [x + 9, yy + 41], [x - 9, yy + 41]], '#b98448'); oval(x, yy + 26, 11, 4.4, d < 0 ? '#e0c060' : '#7fb060'); } }
      });
    },
    /** 他想象自己进了林子；亲人在火堆那边 */
    woods({ now, p }) {
      const v = cam(p, now); wash(['#0a1022', '#142438', '#24433f']); lens(v, 0.25, () => stars(0.6, now));
      lens(v, 0.5, () => { for (let n = 0; n < 34; n++) { const x = -640 + n * 46 + RN[n] * 22; box(x, -300, 9 + RN[n + 30] * 7, 530, n % 2 ? '#1c3340' : '#182c39'); } flat(214, '#1c3234'); });
      lens(v, 1, () => {
        flat(226, '#1d2c2a'); for (const x of [-420, -250, -70, 40, 410, 470, 620, 800]) { poly([[x - 13, 236], [x - 9, -300], [x + 12, -300], [x + 17, 236]], '#101c22'); limb([[x + 8, 40], [x + 42, 6]], '#101c22', 7); } for (let n = 0; n < 22; n++) oval(-540 + n * 66 + RN[n] * 20, -34 + RN[n + 5] * 34, 56, 32, n % 2 ? '#12262a' : '#0f2024');
        blaze(222, 234, 36, 40, now); limb([[202, 236], [242, 231]], '#5d3d33', 6); limb([[204, 231], [241, 236]], '#4a3029', 6);
        person('arjuna', 150, 236, { sit: 1, seat: 12, legs: 'cross', k: 1.02, nod: lerp(0.26, -0.12, p.ghost), lean: lerp(0.06, -0.06, p.ghost), breath: Math.sin(now * 1.3) * 0.5, h1: [20, -21] });
        const a = ramp(p.ghost, 0.35, 1); person('drona', 342, 234, { face: -1, k: 1.02, a: 0.86 * a, rim: 0.6 * a, h1: [15, -44] }); person('bhishma', 288, 236, { face: -1, k: 1.12, a: 0.94 * a, rim: 0.8 * a });
        for (let n = 0; n < 12; n++) { const u = mod1(now * 0.05 + RN[n]), b = Math.sin(now * 2.4 + n * 2); if (b > 0) oval(-20 + RN[n + 20] * 460 + Math.sin(now * 0.7 + n) * 14, 90 + RN[n + 40] * 110 - u * 16, 1.6, 1.6, `rgba(214,240,150,${0.85 * b * (1 - p.ghost * 0.7)})`); }
      });
    },
    /** 池塘的剖面：孩子把莲叶按到水底下，一松手它又浮上来，叶面是干的 */
    pond({ s, now, p, B }) {
      const v = cam(p, now), WL = 162, st = B.p.rise ?? 0, rise = st === 1 ? ramp(s, 1.9, 3.7) : st === 2 ? 1 : 0, hold = st === 1 ? 1 - ramp(s, 1.6, 2.2) : st === 2 ? 0 : p.down, dn = st ? 1 - rise : p.down;
      const wob = st === 1 && s > 3.4 ? Math.sin((s - 3.4) * 5) * 3 * Math.exp(-(s - 3.4)) : Math.sin(now * 1.2) * 0.8, ly = lerp(WL - 3, WL + 27, dn) + wob, lx = 222;
      wash(['#79b7cf', '#bfe0d6', '#f6ecc4']); lens(v, 0.35, () => { ridge(152, 30, '#8fbf9a', 0.012, 1); ridge(158, 14, '#6fa684', 0.02, 4); });
      lens(v, 1, () => {
        { const q = g.createLinearGradient(0, WL, 0, 290); q.addColorStop(0, '#3f9aa0'); q.addColorStop(1, '#1d4f5e'); g.fillStyle = q; g.fillRect(-1500, WL - 2, 3400, 900); } poly([[-1500, 900], [-1500, 236], [-200, 240], [60, 232], [300, 240], [700, 234], [1900, 240], [1900, 900]], '#5a4a3a');
        for (let n = 0; n < 6; n++) { const x = 40 + n * 74; poly([[x + Math.sin(now * 0.3 + n) * 9, WL], [x + 26, WL], [x - 14, 240], [x - 44, 240]], 'rgba(214,246,236,.07)'); }
        const pad = (x, y, r, t = 0) => put(x, y, 1, () => { g.beginPath(); g.moveTo(-r, -5); g.quadraticCurveTo(0, 13, r, -5); g.quadraticCurveTo(r * 0.5, -10, 0, -8); g.quadraticCurveTo(-r * 0.5, -10, -r, -5); g.closePath(); g.fillStyle = '#2f7f54'; g.fill(); oval(0, -4.4, r, 6.2, '#4fae72'); for (let n = -3; n <= 3; n++) limb([[0, -3], [n * r * 0.27, -8 + Math.abs(n) * 0.6]], '#7cc98e', 1); }, t);
        const stem = (x, y, x0) => { g.beginPath(); g.moveTo(x0, 240); g.quadraticCurveTo(x0 - 14, 210, x, y + 4); g.strokeStyle = '#3c7d52'; g.lineWidth = 3.4; g.stroke(); };
        const bloom = (x, y, k) => put(x, y, k, () => { for (const [a, c] of [[-1, '#e58fa8'], [1, '#e58fa8'], [-0.5, '#f1b0c2'], [0.5, '#f1b0c2'], [0, '#fbd3de']]) put(0, 0, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-12, -20, 0, -38); g.quadraticCurveTo(12, -20, 0, 0); g.fillStyle = c; g.fill(); }, a); });
        for (const [x, r] of [[-330, 44], [-190, 34], [-60, 40], [40, 30], [348, 36], [450, 44], [610, 36], [740, 46]]) { stem(x, WL, x + 14); pad(x, WL - 3 + Math.sin(now + x) * 0.8, r); } for (const [x, h] of [[-110, 40], [86, 34], [306, 44], [520, 38]]) { limb([[x + 6, 240], [x, WL - h]], '#3c7d52', 3); bloom(x, WL - h, 0.95); }
        // 孩子站在水里
        const kx = 164, hand = [lerp(34, (lx - 16 - kx), hold), lerp(-72, ly - 7 - 232, hold)]; person('child', kx, 232, { k: 1, lean: 0.06 + 0.24 * hold, nod: 0.3, h1: hand, h2: [14, -50] });
        stem(lx, ly, 246); pad(lx, ly, 46, 0.05 * Math.sin(now) * (1 - dn) + 0.05 * dn);
        if (dn > 0.25) { g.beginPath(); g.ellipse(lx, ly - 6, 42, 6.5, 0.05, Math.PI, TAU); g.strokeStyle = `rgba(236,255,255,${0.9 * dn})`; g.lineWidth = 2; g.stroke(); for (let n = 0; n < 6; n++) { const u = mod1(now * 0.7 + n / 6); oval(lx - 34 + n * 14 + Math.sin(now * 3 + n) * 2, ly - 8 - u * Math.max(0, ly - WL - 6), 1.8, 1.8, `rgba(236,255,255,${0.8 * dn * (1 - u)})`); } }
        g.fillStyle = 'rgba(56,146,156,.34)'; g.fillRect(-1500, WL, 3400, 900); // 水盖在前面
        limb([[-1500, WL], [st || dn > 0.2 ? lx - 46 * (1 - dn) : lx - 46, WL]], 'rgba(226,250,246,.75)', 1.8); limb([[lx + 46 * (1 - dn), WL], [1900, WL]], 'rgba(226,250,246,.75)', 1.8);
        for (let n = 0; n < 3; n++) { const u = mod1(now * 0.3 + n / 3), w = 20 + u * 70; limb([[lx - w - 30, WL + 1.5 + n], [lx - w - 14, WL + 1.5 + n]], `rgba(240,255,252,${0.6 * (1 - u)})`, 1.6); limb([[lx + w + 14, WL + 1.5 + n], [lx + w + 30, WL + 1.5 + n]], `rgba(240,255,252,${0.6 * (1 - u)})`, 1.6); }
        // 水珠往两边滚下去
        const bead = (x, y, r, a = 1) => fade(a, () => { oval(x, y, r, r * 0.86, '#d6f6fa'); oval(x - r * 0.3, y - r * 0.3, r * 0.34, r * 0.26, '#ffffff'); });
        if (st === 1 && s > 3) for (let n = 0; n < 9; n++) { const d = n % 2 ? 1 : -1, u = ramp(s, 3.1 + n * 0.28, 4.3 + n * 0.28), r = lerp(4 + n * 1.5, 49, u); if (u < 0.99) bead(lx + d * r, ly - 11 + u * 3, 4.6 - (n % 3) * 0.8); else { const f = ramp(s, 4.3 + n * 0.28, 4.7 + n * 0.28); if (f < 1) bead(lx + d * 50, ly - 8 + f * 12, 4 * (1 - f)); } }
        if (st === 2) { const u = mod1(now * 0.22), a = u < 0.8 ? 1 : (1 - u) * 5; bead(lx - 14 + 64 * ramp(u, 0.12, 0.7), ly - 12 + 2.4 * ramp(u, 0.12, 0.7) + Math.max(0, u - 0.7) * 40, 4.6, a * ramp(u, 0, 0.1)); }
      });
    },
    /** 两棵果树：一个人分完了回家睡觉，一个人抱着树不敢走 */
    orchard({ now, p }) {
      const v = cam(p, now), N = p.night, home = ramp(N, 0.35, 0.75);
      wash([mix('#5a8fb8', '#0f1434', N), mix('#a9cfc0', '#242a58', N), mix('#f6dca0', '#4a4a72', N)]); lens(v, 0.2, () => { if (N > 0.05) { stars(0.9 * N, now); glow(262, 62, 90, 0.5 * N, '220,226,255'); oval(262, 62, 15, 15, `rgba(238,240,255,${N})`); } }); lens(v, 0.4, () => ridge(200, 30, mix('#7faf96', '#232c4c', N), 0.012, 2));
      lens(v, 1, () => {
        flat(224, mix('#7fa257', '#2a3a44', N)); poly([[120, 262], [180, 236], [214, 226], [226, 226], [230, 240], [220, 300], [90, 300]], mix('#d8bd86', '#4a4a58', N)); hut(216, 228, 0.86, home * (1 - ramp(N, 0.96, 1) * 0.3)); 
        const L1 = mix('#4f9a5e', '#24484a', N), D1 = mix('#3f8450', '#1c3a40', N);
        for (const [tx, m] of [[70, 0], [352, 1]]) { tree(tx, 234, 1.62, L1, D1); for (let n = 0; n < 14; n++) { if (!m && n % 2) continue; const a = n * 2.4, r = 12 + (n % 5) * 9.5, x = tx + Math.cos(a) * r * 1.35, y = 104 + Math.sin(a) * r * 0.8 + Math.sin(now * 1.1 + n) * 0.7; oval(x, y, 5.6, 6.4, mix('#f0953a', '#d98a45', N)); oval(x - 1.6, y - 2, 1.6, 1.8, '#ffd9a0'); } }
        // 左边：分果子
        fade(1 - home, () => { person('farmer', 112, 238, { h1: [32, -52], h2: [18, -40], lean: 0.08 }); poly([[104, 222], [136, 222], [131, 240], [109, 240]], '#a5743f'); for (let n = 0; n < 5; n++) oval(109 + n * 5.6, 221 - (n % 2) * 3, 4.4, 4.8, '#f0953a'); const u = Math.sin(now * 1.4) * 0.5 + 0.5; oval(lerp(146, 158, u), 184, 4.8, 5.2, '#f0953a'); person('woman', 188, 238, { face: -1, k: 0.96, h1: [30, -54] }); person('child', 212, 240, { face: -1, k: 0.62, h1: [13, -64], nod: -0.2 }); oval(202, 199, 4, 4.4, '#f0953a'); });
        // 右边：抱着树，仰着头数
        person('man', 322, 238, { lean: 0.14, nod: -0.42 + 0.1 * Math.sin(now * 0.9), h1: [33, -66], h2: [31, -52], breath: Math.sin(now * 2) * 0.5 }); limb([[343, 186], [361, 182]], mix('#6d4a3a', '#3a3038', N), 0.01);
        if (p.bind > 0.02) { const vine = (pts, u) => { const m = Math.max(2, Math.ceil(pts.length * u)); limb(pts.slice(0, m), '#3f5a34', 5); limb(pts.slice(0, m), '#8fae58', 2.4); }; for (const [x0, dir] of [[354, 1], [322, -1]]) { const q = []; for (let t = 0; t <= 1.001; t += 0.02) { const w = ramp(t, 0.1, 0.35), a = t * 17 * dir + (dir > 0 ? 0 : 2); q.push([lerp(x0, 332 + Math.cos(a) * 27, w), lerp(126, 234, t) + Math.sin(a) * 4 * w]); } vine(q, ramp(p.bind, 0.05, 1)); if (p.bind > 0.9) for (let n = 8; n < q.length; n += 9) oval(q[n][0], q[n][1] - 3, 4.6, 2.6, '#8fae58', n); } }
      });
    },
    /** 九个门的城，从外面看；shut 天黑，门一扇一扇关上 */
    city({ now, p }) {
      const v = cam(p, now), q = p.shut, N = ramp(q, 0, 0.7);
      wash([mix('#5f8fbf', '#0e1230', N), mix('#e0b89a', '#2b2856', N), mix('#f8dca0', '#5a4470', N)]); lens(v, 0.2, () => stars(0.9 * N, now)); lens(v, 0.35, () => ridge(204, 36, mix('#a88a8f', '#25224a', N), 0.01, 2));
      lens(v, 1, () => {
        const C1 = mix('#d99c66', '#5a4260', N), C2 = mix('#c28453', '#4b3654', N), C3 = mix('#eec08a', '#7a5a70', N);
        for (let n = 0; n < 20; n++) { const x = -118 + n * 32, h = 24 + RN[n + 3] * 34; box(x, 128 - h, 30, h + 20, n % 2 ? mix('#e7bd8c', '#54405f', N) : mix('#d6a57a', '#483654', N)); box(x + 11, 136 - h, 7, 9, mix('#8f5f42', '#ffd08a', N * (n % 3 ? 1 - ramp(q, 0.7, 1) : 1)), 3); }
        glow(200, 66, 80, 0.55, '255,236,190'); box(166, 62, 68, 74, mix('#f3dcb4', '#8a6a78', N)); for (let n = 0; n < 5; n++) box(170 + n * 14, 70, 5, 60, mix('#d8b888', '#6d5264', N)); poly([[156, 64], [200, 22], [244, 64]], mix('#b8573f', '#6a3648', N)); limb([[200, 24], [200, 8]], '#f4cf7d', 3); oval(200, 8, 3.6, 3.6, '#f4cf7d'); arch(200, 134, 18, 38, '#ffe6a8');
        flat(228, mix('#b98d62', '#352a40', N)); box(-126, 126, 652, 104, C1); for (let n = 0; n < 33; n++) box(-126 + n * 20, 115, 12, 13, C1); limb([[-126, 136], [526, 136]], C3, 3); for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) box(-120 + n * 27 + (r % 2) * 13, 146 + r * 20, 13, 2, C2);
        for (const e of [-138, 538]) { box(e - 20, 96, 40, 134, C2); box(e - 24, 88, 48, 12, C3); }
        for (let i = 0; i < 9; i++) { const x = 200 + (i - 4) * 68, sh = ramp(q, 0.08 + i * 0.075, 0.3 + i * 0.075); arch(x, 230, 42, 66, C3); arch(x, 230, 32, 58, mix('#6a4238', '#ffc070', N * (1 - sh) * 0.9)); if (sh < 0.98 && N > 0.1) glow(x, 206, 36, 0.4 * N * (1 - sh));
          if (sh > 0.01) { g.save(); g.beginPath(); g.moveTo(x - 16, 230); g.lineTo(x - 16, 188); g.arc(x, 188, 16, Math.PI, TAU); g.lineTo(x + 16, 230); g.closePath(); g.clip(); for (const d of [-1, 1]) { box(d < 0 ? x - 16 : x + 16 - 16 * sh, 168, 16 * sh, 64, '#7a4a3a'); for (let n = 0; n < 3; n++) limb([[x + d * 16, 184 + n * 16], [x + d * (16 - 15 * sh), 184 + n * 16]], '#c98a3c', 2); } limb([[x, 172], [x, 230]], '#3a2230', sh > 0.9 ? 1.6 : 0.01); g.restore(); }
          for (let m = 0; m < 2; m++) { const u = mod1(now * 0.13 + i * 0.37 + m * 0.5), d = (i + m) % 2 ? 1 : -1, go = m ? 1 - u : u, a = Math.min(1, (1 - go) * 4, go * 5) * (1 - ramp(q, 0.02, 0.3)); person(['farmer', 'woman', 'man', 'woman2', 'smith', 'priest', 'child'][(i * 2 + m) % 7], x + d * lerp(30, 0, go), lerp(248, 231, go), { k: lerp(0.52, 0.42, go), face: (m ? d : -d), step: now * 6 + i, a }); } }
      });
    },
    /** 城里：左边是吵闹的街，最里面有一个人坐着 */
    inner({ now, p }) {
      const v = cam(p, now), q = p.quiet, N = q, br = 0.5 + 0.5 * Math.sin(now * 1.05);
      wash([mix('#7fa6c4', '#10122e', N), mix('#e8c8a0', '#2a2650', N), mix('#f6dcae', '#4a3a60', N)]); lens(v, 0.25, () => stars(0.8 * N, now)); lens(v, 0.55, () => { for (let n = 0; n < 26; n++) { const h = 60 + RN[n + 11] * 60; box(-640 + n * 50, 206 - h, 47, h + 30, n % 2 ? mix('#dcae80', '#3a3050', N) : mix('#c9966a', '#322a48', N)); box(-626 + n * 50, 222 - h, 9, 14, mix('#8a5a42', '#241d38', N), 4); } });
      lens(v, 1, () => {
        flat(228, mix('#c79c6e', '#352c44', N));
        // 街：布棚、摊子、来来去去的人
        [[-330, '#c2553f'], [-210, '#e0a040'], [-90, '#3a8f8a']].forEach(([x, c], n) => { limb([[x - 40, 230], [x - 40, 138]], '#7a5038', 3.4); limb([[x + 40, 230], [x + 40, 138]], '#7a5038', 3.4); poly([[x - 50, 146], [x - 38, 124], [x + 38, 124], [x + 50, 146]], mix(c, '#3f3350', N * 0.75)); box(x - 38, 200, 76, 28, mix('#8f5f42', '#40304a', N)); fade(1 - N * 0.9, () => { for (let m = 0; m < 7; m++) oval(x - 30 + m * 10, 197, 5.4, 5.4, ['#f0953a', '#d9583b', '#e7d6ae'][(m + n) % 3]); }); });
        const a = 1 - ramp(q, 0.05, 0.5); if (a > 0.01) { person('woman2', -330, 226, { a, k: 0.9, h1: [22, -52 + Math.sin(now * 3) * 4] }); person('smith', -210, 226, { a, k: 0.92, face: -1, h1: [20, -58 - Math.max(0, Math.sin(now * 6)) * 20] }); person('man', -90, 226, { a, k: 0.9, h1: [24, -48] }); ['farmer', 'woman', 'priest', 'thug', 'child', 'woman2'].forEach((w, n) => { const u = mod1(now * 0.045 + n / 6), d = n % 2 ? 1 : -1, x = lerp(-420, 60, d > 0 ? u : 1 - u); person(w, x, 246 + (n % 3) * 3, { a: a * Math.min(1, u * 8, (1 - u) * 8), k: w === 'child' ? 0.66 : 0.98, face: d, step: now * 6 + n, h1: n % 3 === 0 ? [26, -60] : undefined }); }); }
        // 墙，再往里：安静的院子
        box(92, 74, 24, 158, mix('#e7c79a', '#5a4868', N)); box(86, 66, 36, 10, mix('#f3dcb4', '#7a6480', N)); box(424, 74, 24, 158, mix('#e7c79a', '#5a4868', N)); box(418, 66, 36, 10, mix('#f3dcb4', '#7a6480', N)); poly([[96, 68], [270, 6], [444, 68]], mix('#b8573f', '#5a3048', N)); limb([[96, 68], [270, 6], [444, 68]], '#f4cf7d', 3); box(116, 68, 308, 164, mix('#b5714c', '#4a3a5c', N)); for (const x of [172, 368]) { box(x - 7, 76, 14, 154, mix('#e2b27c', '#6a5470', N)); box(x - 11, 70, 22, 8, '#f4cf7d'); }
        glow(270, 176, 125 + 16 * br, 0.5, '255,226,150'); glow(270, 180, 58 + 9 * br, 0.42, '255,248,220'); poly([[196, 240], [212, 222], [328, 222], [344, 240]], mix('#d08a5a', '#7a4f5a', N)); limb([[212, 222], [328, 222]], '#f4cf7d', 2.6);
        person('inside', 270, 222, { k: 1.1, sit: 1, seat: 11, legs: 'cross', nod: 0.05, breath: br * (q > 0.3 ? 1.6 : 0.6), h1: [20, -18], h2: [-10, -18] });
      });
    },
    /** 有雾的早上：树看着像举着两只手的强盗 */
    fog({ now, p }) {
      const v = cam(p, now), u = p.sun, F = 1 - u, X = lerp(118, 420, p.walk);
      wash([mix('#7f8796', '#4f8fc0', u), mix('#a3a8b0', '#bcd6cf', u), mix('#b9bbbd', '#ffdf9a', u)]); lens(v, 0.12, () => { const y = lerp(210, 92, u); glow(318, y, 60 + 150 * u, 0.3 + 0.6 * u, '255,226,150'); oval(318, y, 24, 24, `rgba(255,240,196,${0.15 + 0.85 * u})`); }); lens(v, 0.35, () => fade(u, () => { ridge(196, 44, '#7fa9b0', 0.011, 2); ridge(204, 20, '#6b9a84', 0.017, 4); }));
      lens(v, 1, () => {
        flat(222, mix('#8f938f', '#86a35c', u)); poly([[-1500, 236], [1900, 232], [1900, 252], [-1500, 260]], mix('#a5a49c', '#dcc08a', u));
        const T = mix('#5a5f68', '#6d4a34', u), LF = mix('#5a5f68', '#4f9a55', u); poly([[284, 238], [291, 178], [290, 150], [312, 150], [312, 180], [322, 238]], T); limb([[293, 158], [272, 142], [266, 108]], T, 10); limb([[309, 158], [332, 142], [338, 106]], T, 10); limb([[301, 152], [301, 128]], T, 9); oval(301, 122, 12, 13, LF); oval(265, 102, 9, 9, LF); oval(339, 100, 9, 9, LF); fade(u, () => { for (const [x, y, r] of [[256, 96, 12], [274, 90, 13], [290, 108, 14], [312, 108, 14], [330, 90, 13], [350, 98, 12], [301, 98, 15], [282, 124, 9], [322, 124, 9]]) oval(x, y, r * 1.15, r, x % 4 ? '#5faa5c' : '#4f9a55'); });
        if (F > 0.02) for (let n = 0; n < 15; n++) oval(-220 + n * 62 + Math.sin(now * 0.25 + n) * 22 + (n % 2 ? 1 : -1) * u * 160, 128 + (n % 5) * 26, 96, 24, `rgba(196,200,204,${0.3 * F})`);
        const calm = u, k = 1.02; person('farmer', X, 244, { k, lean: lerp(-0.12, 0.02, calm), step: p.walk > 0.02 && p.walk < 0.99 ? X * 0.1 : null, h1: [lerp(24, 20, calm), lerp(-62 + Math.sin(now * 9) * 0.8, -48, calm)], h2: [lerp(18, -4, calm), lerp(-52, -42, calm)] }); { const hx = X + lerp(24, 20, calm) * k, hy = 244 + lerp(-62, -48, calm) * k; limb([[hx - lerp(12, 0, calm), hy + lerp(20, 49, calm)], [hx + lerp(18, 0, calm), hy - lerp(40, 34, calm)]], '#8a5a34', 4.4); }
        if (F > 0.02) for (let n = 0; n < 8; n++) oval(-240 + n * 110 + Math.sin(now * 0.3 + n * 2) * 30 - u * 120, 246 + (n % 3) * 9, 110, 13, `rgba(206,210,212,${0.34 * F})`);
        fade(u, () => { for (let n = 0; n < 5; n++) { const x = mod1(now * 0.03 + n * 0.07) * 700 - 100, y = 62 + n * 7, w = Math.sin(now * 6 + n) * 3; limb([[x - 6, y - w], [x, y], [x + 6, y - w]], '#4a5a6a', 1.6); } });
      });
    },
    /** 五个一起走来：王宫门口的卫兵，路边坐着的人 */
    five({ s, now, p, B }) {
      const v = cam(p, now), G = p.go + (B.p.go > 900 ? 345 * ramp(s, 2.6, 7.8) : 0), st = G * 0.09;
      wash(['#4f86b4', '#a9ccc8', '#f8dfa8']); lens(v, 0.3, () => { ridge(196, 36, '#9ab8a8', 0.011, 3); ridge(202, 18, '#86a888', 0.018, 1); });
      lens(v, 1, () => {
        flat(208, '#9aa862'); for (const x of [-190, -60, 110, 250, 1180, 1300]) tree(x, 214, 0.95 + RN[Math.abs(x) % 50] * 0.3, '#4f8f5a', '#417a4c');
        // 王宫
        box(420, 40, 440, 172, '#e0b080'); for (let n = 0; n < 23; n++) box(420 + n * 19.4, 30, 11, 12, '#e0b080'); for (const x of [440, 840]) { box(x - 24, 0, 48, 212, '#cf9a6a'); poly([[x - 32, 2], [x, -34], [x + 32, 2]], '#a8483f'); } box(566, 4, 148, 208, '#d9a574'); poly([[552, 6], [640, -46], [728, 6]], '#a8483f'); limb([[552, 6], [640, -46], [728, 6]], '#f4cf7d', 3.4); arch(640, 212, 92, 150, '#f4cf7d'); arch(640, 212, 80, 142, '#6a3040'); glow(640, 150, 60, 0.6, '255,206,130'); for (const x of [486, 782]) { arch(x, 150, 30, 62, '#a86a50'); arch(x, 150, 22, 54, '#5a3040'); }
        poly([[-1500, 216], [1900, 216], [1900, 252], [-1500, 256]], '#e2c78e');
        // 两个卫兵：一个弯腰请进去，一个把矛横下来拦着
        person('guard', 706, 218, { face: -1, k: 1.04, lean: 0.24 * p.bar, nod: 0.2 * p.bar, h1: [lerp(10, -22, p.bar), lerp(-44, -56, p.bar)] }); person('guard', 560, 218, { face: -1, k: 1.04, h1: [26, -54], lean: 0.08 * p.bar }); { const t = lerp(0, -0.95, p.bar); put(533, 162, 1, () => { limb([[0, 56], [0, -74]], '#8a5a34', 3.4); poly([[-4, -72], [0, -90], [4, -72]], '#e6ebf2'); }, t); }
        if (B.p.go > 900 || G > 800) { tree(1212, 226, 1.6, '#4f8f5a', '#417a4c'); }
        cow(G - 86, 237, 0.98, st); elephant(G - 210, 238, 0.98, st); dog(G - 292, 242, 0.95, st);
        person('cook', G - 342, 242, { k: 1, nod: 0.3, lean: 0.1, step: st, h1: [19, -58] }); limb([[G - 350, 172], [G - 312, 188]], '#6d4a30', 2.6); { const x = G - 318, y = 200; oval(x, y, 11, 9, '#33303a'); box(x - 11, y - 9, 22, 4, '#55505c', 2); limb([[x - 8, y - 8], [x, y - 17], [x + 8, y - 8]], '#55505c', 1.6); }
        person('priest', G, 240, { k: 1.02, step: st, nod: 0.12, h1: [18, -58], h2: [15, -54] }); box(G + 8, 178, 24, 5, '#f3e6c0', 1); box(G + 8, 183, 24, 3, '#b8433a', 1);
        if (B.p.go > 900 || G > 800) person('monk', 1152, 258, { face: -1, k: 1.14, sit: 1, seat: 12, legs: 'cross', nod: 0.02, h1: [18, -20] });
      });
    },
    /** 宫里的宴会；end 天亮，灯灭了，花在地上 */
    feast({ s, now, p, B }) {
      const v = cam(B.p.end ? { ...p, cx: lerp(205, 236, ramp(s, 3, 6)), cy: lerp(142, 200, ramp(s, 3, 6)), z: lerp(1.05, 1.9, ramp(s, 3, 6)) } : p, now), E = p.end, a = 1 - ramp(E, 0.05, 0.5);
      wash([mix('#2a1238', '#5a6684', E), mix('#6a2440', '#8d97ab', E), mix('#a8483a', '#c9c4bd', E)]);
      lens(v, 0.6, () => { for (let n = 0; n < 12; n++) { const x = -430 + n * 100; arch(x, 214, 72, 150, mix('#4a1a38', '#76809a', E)); arch(x, 214, 58, 138, mix('#22103a', '#e8cfae', E)); } });
      lens(v, 1, () => {
        for (const x of [-250, -70, 30, 370, 470, 650]) { box(x - 9, -200, 18, 432, mix('#a8583a', '#8a7a80', E)); box(x - 13, 60, 26, 7, mix('#f4cf7d', '#b8a88e', E)); }
        flat(226, mix('#5a2638', '#77717c', E)); poly([[70, 238], [330, 238], [390, 330], [10, 330]], mix('#a83a3a', '#8a6066', E)); limb([[70, 238], [330, 238]], mix('#f4cf7d', '#b8a88e', E), 3);
        for (let n = 0; n < 11; n++) { const x = -160 + n * 72, y = 74 + (n % 2) * 14, on = 1 - ramp(E, 0.08 + (n % 6) * 0.13, 0.2 + (n % 6) * 0.13); limb([[x, -200], [x, y - 8]], mix('#c98a3c', '#7a706c', E), 1.4); oil(x - 3, y, 1.05, now + n, on); }
        for (let n = 0; n < 9; n++) { const x0 = -210 + n * 90; g.beginPath(); g.moveTo(x0, 34); g.quadraticCurveTo(x0 + 45, 74, x0 + 90, 34); g.strokeStyle = mix('#f0a848', '#8a7a60', E); g.lineWidth = 6; g.stroke(); }
        if (a > 0.01) {
          person('king2', 82, 236, { a, sit: 1, seat: 14, k: 0.98, h1: [24, -34] }); person('woman', 118, 234, { a, k: 0.96, h1: [27, -62 - 4 * Math.sin(now * 5)], h2: [22, -54 + 4 * Math.sin(now * 5)] });
          const t = now * 2.6; person('woman2', 278, 238, { a, k: 1, face: Math.sin(t * 0.5) > 0 ? 1 : -1, lean: 0.12 * Math.sin(t), h1: [30, -78 + 9 * Math.sin(t)], h2: [-26, -72 - 9 * Math.sin(t)], step: t });
          fade(a, () => { box(178, 214, 58, 20, '#c98a3c', 8); }); person('garlanded', 204, 216, { a, k: 1.02, sit: 1, seat: 13, h1: [23, -34], breath: Math.sin(now * 2) * 0.5 });
          person('smith', 336, 238, { a, face: -1, sit: 1, seat: 12, k: 0.98, h1: [27, -30 - 11 * Math.abs(Math.sin(now * 5))], h2: [23, -30 - 11 * Math.abs(Math.cos(now * 5))] }); fade(a, () => { box(288, 212, 40, 22, '#b8433a', 8); oval(290, 223, 6, 12, '#f3e2c0'); oval(326, 223, 6, 12, '#f3e2c0'); });
          fade(a, () => { poly([[132, 246], [178, 246], [170, 254], [140, 254]], '#f0b451'); for (let n = 0; n < 9; n++) oval(139 + (n % 5) * 8, 243 - (n > 4 ? 6 : 0) + (n > 4 ? 0 : 0), 5, 4.4, n % 2 ? '#fbe3b0' : '#e8935a'); });
        }
        if (E > 0.02) { const d = ramp(E, 0.3, 0.8); box(178, 214, 58 * Math.min(1, d + 0.01), 20, `rgba(150,122,110,${d})`, 8); garland(240, 246, 30, 8, d); garland(176, 254, 18, 5, d * 0.9); fade(d, () => { poly([[262, 238], [292, 232], [296, 238], [268, 246]], '#b58a5a'); for (let n = 0; n < 3; n++) oval(300 + n * 11, 244 + (n % 2) * 4, 4.4, 3.6, '#c9a27a'); }); }
        for (let n = 0; n < 20; n++) { if (E < 0.4) { const u = mod1(now * 0.12 + RN[n]); oval(20 + RN[n + 20] * 360 + Math.sin(now + n) * 8, 40 + u * 200, 2.8, 1.7, ['#e8736a', '#f3e6c0', '#f0a848'][n % 3], now + n); } else oval(120 + RN[n + 20] * 210, 240 + RN[n + 44] * 22, 3, 1.5, ['#a8605c', '#c9bd9e', '#b08850'][n % 3], n); }
        if (E > 0.3) for (let n = 0; n < 3; n++) { const u = mod1(now * 0.13 + n / 3); oval(133 + n * 72 + Math.sin(u * 7 + n) * 5, 60 - u * 50, 2 + u * 5, 2 + u * 5, `rgba(230,230,236,${0.3 * (1 - u) * E})`); }
      });
    },
    /** 过河的人；上游的大水下来，他抓住木桩 */
    flood({ now, p }) {
      const v = cam(p, now), l = p.level, sf = (x, o = 0) => { const k = 1 - ramp(x, p.front - 46, p.front + 26), crest = l * 26 * Math.exp(-(((x - p.front + 40) / 34) ** 2)); return lerp(222, 179, l * k) - crest * (p.front < 600 ? 1 : 0) + Math.sin(x * 0.05 - now * 4 + o) * (1.4 + 3.2 * l * k) + Math.sin(x * 0.021 - now * 2.3 + o * 2) * (1 + 3 * l * k) + o * 4; };
      wash([mix('#6f9ab0', '#34384e', l), mix('#c2d2c4', '#6d6870', l), mix('#f4e2b4', '#b08a72', l)]); lens(v, 0.3, () => { ridge(184, 60, mix('#8aa7a0', '#4a4c60', l), 0.012, 1); ridge(194, 26, mix('#6f9880', '#3d4254', l), 0.019, 4); });
      lens(v, 1, () => {
        flat(196, mix('#7f9a62', '#54584e', l)); for (let n = 0; n < 10; n++) tree(-420 + n * 120 + RN[n] * 40, 200, 0.6 + RN[n + 4] * 0.2, mix('#4f8f5a', '#3a4f4a', l), mix('#417a4c', '#30423f', l));
        const band = (o, c, x0 = -1500, x1 = 1900) => { const q = [[x0, 900]]; for (let x = x0; x <= x1; x += x < -300 || x > 700 ? 40 : 8) q.push([x, sf(x, o)]); q.push([x1, sf(x1, o)], [x1, 900]); poly(q, c); };
        band(-2, mix('#6fb0b8', '#7d9294', l)); 
        limb([[164, 262], [164, 146]], '#5d3d33', 9); limb([[164, 146], [164, 152]], '#8a5f45', 9); limb([[159, 196], [169, 199]], '#c9975a', 3);
        if (l > 0.1) for (let n = 0; n < 3; n++) { const x = -420 + mod1(n * 0.33 + 0.1 + now * 0.2) * 1100; if (x < p.front - 60) put(x, sf(x, 3) + 4, 1, () => { limb([[-24, 0], [24, -3]], '#4a3029', 8); limb([[4, -2], [14, -14]], '#4a3029', 4); }, Math.sin(now * 2 + n) * 0.12); }
        const push = l * ramp(p.front, 60, 400); person('man', 200, 252, { k: 1.12, face: -1, lean: lerp(0.02, 0.26, push), nod: 0.18 * push, h1: [lerp(29, 33, push), lerp(-64, -66, push)], h2: [lerp(-4, 31, push), lerp(-44, -52, push)] });
        fade(0.86, () => band(1, mix('#5ba0ac', '#5f7b82', l))); fade(0.9, () => band(4, mix('#4a8f9e', '#4c656e', l)));
        for (let n = 0; n < 34; n++) { const x = -420 + mod1(RN[n] + now * (0.07 + 0.16 * l)) * 1100, o = 1 + (n % 5), y = sf(x, o) + 4 + (n % 4) * 5; limb([[x, y], [x + 16 + 20 * l, y + 0.6]], l > 0.4 ? 'rgba(232,240,238,.6)' : 'rgba(226,248,246,.6)', 1.6); }
        if (l > 0.1) { for (let n = 0; n < 16; n++) { const u = mod1(now * 1.1 + n / 16), x = 166 - u * 26 + (n % 4) * 5; oval(x, sf(160, 1) - Math.sin(Math.PI * u) * (12 + (n % 5) * 5) * push, 2.6 * push * (1 - u * 0.5), 2.6 * push * (1 - u * 0.5), 'rgba(250,244,232,.9)'); } if (p.front < 600) for (let n = 0; n < 26; n++) { const x = p.front - 70 + n * 4 + Math.sin(now * 5 + n) * 4; oval(x, sf(x, 0) - 1 + (n % 3) * 4, 8 + (n % 3) * 3, 6, 'rgba(244,248,246,.92)'); } }
      });
    },
    /** 山上的小屋（剖面）：风吹灭了灯，屋里还是亮的；有人敲门 */
    hut({ now, p }) {
      const v = cam(p, now), O = p.open, out = ramp(p.out, 0.45, 0.62), lit = lerp(0.72, 1, ramp(p.out, 0.6, 1)), gust = Math.sin(Math.PI * cl(p.out * 1.05)), X = lerp(182, 262, ramp(O, 0.05, 0.6)), sit = 1 - ramp(O, 0, 0.2);
      wash(['#070b20', '#141c42', '#2c335e']); lens(v, 0.15, () => stars(1, now)); lens(v, 0.4, () => { ridge(216, 90, '#1a2246', 0.009, 2); ridge(232, 50, '#151c3a', 0.015, 5); });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 420], [-300, 330], [40, 244], [96, 232], [360, 232], [430, 250], [760, 350], [1900, 460], [1900, 900]], '#232a48'); poly([[-1500, 900], [-1500, 470], [-260, 372], [60, 290], [380, 284], [800, 400], [1900, 520], [1900, 900]], '#1b2140');
        const sway = Math.sin(now * 2.2) * (2 + 6 * gust); limb([[34, 246], [40 + sway * 0.4, 190], [50 + sway, 150]], '#151a30', 6); for (const [x, y] of [[44, 150], [64, 158], [40, 174], [60, 140]]) oval(x + sway, y, 17, 10, '#1a2a3c');
        glow(204, 184, 150, 0.5 * lit, '255,206,130'); box(108, 128, 196, 104, '#4a3038'); box(114, 132, 184, 98, mix('#5f3c3c', '#a8704a', lit)); for (let n = 0; n < 5; n++) limb([[114, 148 + n * 18], [298, 148 + n * 18]], mix('#55353a', '#96613f', lit), 1.4);
        box(130, 150, 30, 32, '#141c42', 3); limb([[145, 150], [145, 182]], '#4a3038', 2); limb([[130, 166], [160, 166]], '#4a3038', 2);
        glow(X + 4, 184, 96, 0.85 * lit, '255,226,160'); glow(X + 4, 190, 38, 0.85 * ramp(p.out, 0.6, 1), '255,250,226');
        poly([[84, 136], [204, 70], [326, 136], [312, 138], [204, 82], [98, 138]], '#6a4a3c'); for (let n = 0; n < 13; n++) limb([[204 + (n - 6) * 5, 74 + Math.abs(n - 6) * 2.8], [204 + (n - 6) * 19, 136]], '#80604a', 2.6);
        box(100, 230, 212, 8, '#5a3d38'); limb([[232, 230], [232, 206]], '#8a5f45', 4); limb([[222, 206], [243, 206]], '#8a5f45', 3); oil(230, 204, 0.95, now * (1 + gust * 1.6), 1 - out); if (out > 0.02) for (let n = 0; n < 5; n++) { const u = mod1(now * 0.24 + n / 5); oval(238 + Math.sin(u * 7 + n) * 3 + u * 14, 192 - u * 40, 1.4 + u * 3, 1.4 + u * 3, `rgba(236,226,220,${0.4 * out * (1 - u) * (1 - O * 0.8)})`); }
        // 门在右边
        box(298, 160, 7, 70, '#3a262e'); if (O > 0.02) { box(297, 160, 9, 70, `rgba(255,214,140,${O})`); poly([[305, 230], [305, 168], [420, 214], [430, 250]], `rgba(255,214,140,${0.24 * O})`); poly([[304, 160], [304 + 22 * O, 152], [304 + 22 * O, 238], [304, 230]], '#7a5040'); } else limb([[301, 190], [301, 196]], '#f0b451', 3);
        person('monk', X, 230, { k: 0.94, sit, seat: 12, legs: sit > 0.5 ? 'cross' : 'front', nod: 0.04, breath: Math.sin(now * 1.1) * 0.7, h1: sit > 0.5 ? [19, -20] : [lerp(12, 32, ramp(O, 0.5, 0.9)), -52], step: O > 0.2 && O < 0.6 ? now * 6 : null });
        const c = ramp(O, 0.02, 0.35); person('woman', lerp(420, 352, c), 236, { a: c, face: -1, k: 0.92, h1: [23, -54], lean: 0.08, step: O < 0.4 ? now * 6 : null }); person('child', lerp(450, 380, c), 238, { a: c, face: -1, k: 0.6 });
        for (let n = 0; n < 9; n++) { const u = mod1(now * 0.6 + n / 9), x = -120 + u * 460, y = 120 + (n % 5) * 22; limb([[x, y + Math.sin(u * 9 + n) * 4], [x + 34, y + Math.sin(u * 9 + 1 + n) * 4]], `rgba(206,220,250,${0.55 * gust * Math.sin(Math.PI * u)})`, 1.8); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
