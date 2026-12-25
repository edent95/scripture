// 《马太福音》第 26 章，「讲成故事」的写法：倒空的玉瓶、三十块银子、同一个盘子、一个钟头、一句口音。
// 看这一夜的人：大祭司院子里一个年轻的看守（虚构，27、28 章还是他），和带着银子的犹大。耶稣只画光，光在 gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { BETHANY, GOSPEL_FOLK, LIGHT, SUPPER, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK, COUNCIL } from './acts-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  walk: { ...C0, u: 0 }, gate: { ...C0, shut: 0, over: 0 }, plot: { ...C0, u: 0 }, beth: { ...C0, wx: -60, pour: 0, spent: 0, mad: 0, sad: 0, reach: 0, gone: 0 }, lane: { ...C0, x: -40, bag: 0 }, deal: { ...C0, jx: 20, n: 0, take: 0 }, ask: { ...C0, u: 0 },
  bowl: { ...C0, u: 0 }, table: { ...C0, br: 1, stop: 0, dip: 1, turn: 0, jud: 0, gb: 0, gc: 0, bread: 1 }, path: { ...C0, vow: 0 }, garden: { ...C0, jx: 150, h: 106, sl: 0, tor: 0, near: 0, up: 0, br: 1 }, arrest: { ...C0, jx: -20, sw: 0, ear: 0, look: 0, low: 0, flee: 0, rope: 0 },
  trial: { ...C0, wit: 0, rise: 0, ask: 0, tear: 0, hit: 0, br: 1, away: 0 }, yard: { ...C0, px: 150, sit: 1, m1: -60, m2: 0, ring: 0, crow: 0, dawn: 0, low: 0 }, out: { ...C0, u: 0 }, hide: { ...C0, u: 0 },
}, [
  ['「过两天就是逾越节，」', 'walk', 7, { u: 1, cx: 200, cy: 150, z: 1.05 }],
  ['城里，大祭司该亚法的院子', 'gate', 8, { shut: 1, cx: 200, cy: 150, z: 1.05 }],
  ['他们在里面商量，要', 'plot', 6, { u: 1, cx: 220, cy: 156, z: 1.5 }],
  ['看守只听见一句', 'gate', 7, { over: 1, cx: 280, cy: 140, z: 1.5 }],
  ['那几天，耶稣住在城外的伯大尼', 'beth', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['一个女人走进来，两只手捧', 'beth', 6, { wx: 92, cx: 100, cy: 168, z: 1.8 }],
  ['她一句话也没有说，把瓶子一倾', 'beth', 8, { wx: 146, pour: 1, cx: 172, cy: 160, z: 2 }],
  ['「何必这样浪费呢？」', 'beth', 6, { mad: 1, spent: 1, cx: 270, cy: 156, z: 1.6 }],
  ['「为什么为难这个女人？」', 'beth', 7, { reach: 1, mad: 0, sad: 0.4, cx: 182, cy: 164, z: 1.7 }],
  ['「她把这香膏倒在我身上', 'beth', 6, { reach: 0.4, cx: 216, cy: 158, z: 1.1 }],
  ['人也要讲述这女人所做的事', 'beth', 6, { reach: 0, sad: 0, cx: 164, cy: 176, z: 2 }],
  ['天黑以后，有个人离开伯大尼', 'lane', 7, { x: 236, cx: 230, cy: 150, z: 1.1 }],
  ['「我把他交给你们，」犹大对祭司长', 'deal', 6, { jx: 150, cx: 200, cy: 152, z: 1.3 }],
  ['他们拿出一架天平', 'deal', 8, { n: 1, cx: 232, cy: 188, z: 2.5 }],
  ['犹大把钱袋塞进衣服里', 'lane', 8, { x: 60, bag: 1, cx: 110, cy: 166, z: 1.7 }, { x: 290, bag: 1 }],
  ['过节的日子到了', 'ask', 7, { u: 1, cx: 200, cy: 154, z: 1.2 }],
  ['到了晚上，耶稣和十二个门徒', 'table', 6, { cx: 200, cy: 156, z: 0.88 }],
  ['嚼着的停了下来', 'table', 6, { stop: 1, cx: 300, cy: 172, z: 1.5 }],
  ['和我一同把手蘸在盘子里', 'bowl', 7, { u: 1, cx: 200, cy: 150, z: 1.15 }],
  ['把人子交出去的那个人有祸了', 'table', 6, { cx: 190, cy: 160, z: 1.2, br: 0.8 }],
  ['只剩犹大还没有问', 'table', 7, { jud: 1, cx: 122, cy: 170, z: 1.8 }],
  ['犹大没有再问。衣服底下', 'table', 6, { jud: 2, cx: 78, cy: 196, z: 3 }],
  ['耶稣拿起饼来，掰开', 'table', 7, { gb: 1, bread: 0, br: 1, stop: 0.3, cx: 200, cy: 194, z: 2.4 }],
  ['他又拿起杯来。', 'table', 7, { gb: 0, gc: 1, cx: 206, cy: 188, z: 2 }],
  ['他们唱了一首赞美诗', 'path', 7, { cx: 190, cy: 142, z: 0.95 }],
  ['「就算所有的人都因为你跌倒', 'path', 5, { vow: 1, cx: 206, cy: 158, z: 1.7 }],
  ['「就在今夜，鸡叫以前', 'path', 5, { vow: 0.5, cx: 240, cy: 158, z: 2 }],
  ['「就算我必须和你一起死', 'path', 6, { vow: 1, cx: 180, cy: 154, z: 1.2 }],
  ['山脚下有个园子', 'garden', 7, { jx: 210, cx: 180, cy: 150, z: 1 }],
  ['他往前走了几步，脸伏在地上', 'garden', 8, { jx: 262, h: 46, br: 0.9, cx: 252, cy: 184, z: 1.9 }],
  ['彼得靠着树坐下来', 'garden', 6, { sl: 0.15, cx: 100, cy: 170, z: 1.9 }],
  ['「怎么，你们连一个钟头', 'garden', 6, { jx: 156, h: 106, br: 1, sl: 1, cx: 116, cy: 162, z: 1.5 }, { sl: 1 }],
  ['耶稣第二次走开', 'garden', 7, { jx: 262, h: 46, br: 0.8, sl: 0.4, cx: 190, cy: 158, z: 1.1 }],
  ['没有用。「他们的眼皮', 'garden', 7, { sl: 1, cx: 60, cy: 182, z: 1.7 }],
  ['「起来，我们走吧！', 'garden', 7, { jx: 176, h: 106, br: 1, tor: 1, up: 1, sl: 0, cx: 100, cy: 142, z: 0.95 }],
  ['带路的是犹大。他后面', 'arrest', 7, { jx: 60, cx: 40, cy: 150, z: 1.1 }],
  ['夜里认人不容易', 'arrest', 5, { jx: 84, cx: 60, cy: 150, z: 2 }],
  ['「拉比，你好！」', 'arrest', 8, { jx: 172, cx: 190, cy: 150, z: 2.4 }],
  ['人都扑了上去', 'arrest', 7, { jx: 74, sw: 1, ear: 1, cx: 250, cy: 156, z: 1.6 }],
  ['「把你的刀收回原处！」', 'arrest', 6, { sw: 2, cx: 310, cy: 196, z: 2 }],
  ['「你以为我不能求我的父', 'arrest', 6, { cx: 214, cy: 126, z: 1.1 }],
  ['看守忍不住抬头看了一眼', 'arrest', 7, { look: 1, cx: 44, cy: 106, z: 1.6 }],
  ['他转向那群人', 'arrest', 7, { look: 0, low: 1, cx: 90, cy: 156, z: 1.7 }],
  ['绳子绕上去了，没有人挣扎', 'arrest', 8, { rope: 1, low: 0, flee: 1, cx: 220, cy: 150, z: 0.95 }],
  ['大祭司的家里灯火通明', 'trial', 7, { cx: 200, cy: 146, z: 0.92 }],
  ['证人上来一个，又上来一个', 'trial', 7, { wit: 1, cx: 90, cy: 156, z: 1.6 }],
  ['「耶稣却不作声。」', 'trial', 7, { wit: 0, rise: 1, ask: 0, cx: 134, cy: 166, z: 2.1 }],
  ['「我指着永活的上帝命令你起誓', 'trial', 7, { ask: 1, cx: 238, cy: 150, z: 1.2 }],
  ['「这是你说的。」耶稣开口了', 'trial', 7, { ask: 0, br: 1.45, cx: 176, cy: 156, z: 1.7 }],
  ['嘶的一声，大祭司', 'trial', 7, { tear: 1, br: 1, cx: 320, cy: 148, z: 2 }],
  ['他们吐他唾沫，用拳头', 'trial', 7, { hit: 1, br: 0.6, away: 1, cx: 110, cy: 160, z: 1.7 }],
  ['外面院子里，差役们围着火', 'yard', 7, { cx: 200, cy: 146, z: 0.92 }],
  ['一个女仆走到他跟前', 'yard', 6, { m1: 96, cx: 128, cy: 160, z: 1.8 }],
  ['彼得站起来，往门口走', 'yard', 6, { px: 330, sit: 0, cx: 280, cy: 154, z: 1.2 }],
  ['门口又有一个女仆', 'yard', 7, { m2: 1, cx: 344, cy: 154, z: 1.9 }],
  ['过了一会儿，人围上来了', 'yard', 7, { ring: 1, cx: 320, cy: 154, z: 1.35 }],
  ['「我不认识那个人！」彼得发起咒', 'yard', 6, { crow: 1, dawn: 0.2, cx: 262, cy: 92, z: 1.7 }],
  ['彼得想起来了。他还说过', 'yard', 6, { crow: 0, ring: 0.3, low: 1, m2: 0, cx: 326, cy: 156, z: 2.3 }],
  ['他冲出门去。年轻的看守', 'out', 8, { u: 1, cx: 190, cy: 154, z: 1.2 }],
  ['天边开始发白', 'hide', 8, { u: 1, cx: 200, cy: 164, z: 1.5 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  watch: robe(ACTS_FOLK.tguard, '#4f7a94', '#3a5d73', { beard: undefined, hair: '#4a2f22', turban: '#e8c06a', sash: '#e8c06a' }),
  jarwoman: robe(FOLK.woman, '#4f8f7a', '#3a6d5c', { wrap: '#d5e8d8', band: '#3a6d5c', sash: '#f0c46a' }), simonl: robe(FOLK.elder, '#a88a6a', '#846a4e', { beard: '#8a8078', wrap: '#e0d0b0', band: '#846a4e' }),
  slave: robe(FOLK.servant, '#c8b184', '#a08b62', { sash: '#5a4a6f', gown: 1 }), wit1: robe(FOLK.man, '#8f6a4a', '#6f5036'), wit2: robe(FOLK.brother2, '#6f7f4f', '#55623a', { turban: '#d8c79a' }), councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2,
  maid2: robe(FOLK.woman2, '#8a6fa0', '#6b547e', { wrap: '#dccfe6', band: '#6b547e' }), warm1: robe(FOLK.man, '#8a6a4a', '#694e35'), warm2: robe(FOLK.brother2, '#6a7a5a', '#4f5c42'), warm3: robe(FOLK.man2, '#8f5a5a', '#6c4242'),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, oil, blaze, jar } = S, { tone, mix } = X, { crowd, little, loaf } = A;
  const wrap1 = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55, rim = { rim: 0.5, rimC: LIGHT.rim };
  const spear = (x, y, f = 1) => { limb([[x + 15 * f, y], [x + 15 * f, y - 124]], '#8a5a34', 2.8); poly([[x + 15 * f - 4, y - 122], [x + 15 * f, y - 138], [x + 15 * f + 4, y - 122]], '#d7dee4'); };
  const guard = (who, x, y, o = {}) => { person(who, x, y, { h1: [15, -60], ...o }); spear(x, y, o.face ?? 1); };
  const brand = (who, x, y, now, o = {}) => { person(who, x, y, { h1: [22, -74], ...o }); A.torch(x + 22 * (o.face ?? 1), y - 66, 0.85, now, 1); };
  const purse = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 11, 10, '#8a5a34'); poly([[-5, -17], [5, -17], [9, -25], [-9, -25]], '#a5763f'); limb([[-6, -17], [6, -17]], '#f0d9a0', 2.4); });
  const alabaster = (x, y, k = 1, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-4, -26); g.lineTo(4, -26); g.quadraticCurveTo(4, -19, 10, -13); g.quadraticCurveTo(13, -3, 6, 0); g.lineTo(-6, 0); g.quadraticCurveTo(-13, -3, -10, -13); g.quadraticCurveTo(-4, -19, -4, -26); g.fillStyle = '#f3ede0'; g.fill(); limb([[-6, -26], [6, -26]], '#e0b060', 2.6); limb([[-8, -9], [0, -12], [8, -8]], '#d3c6ae', 1.6); limb([[-6, -4], [3, -6]], '#e3d8c4', 1.6); }, rot);
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[0, -3], [44, -3], [52, 0], [44, 3], [0, 3]], '#d7dee4'); limb([[0, -8], [0, 8]], '#c9a24a', 3.4); limb([[-14, 0], [-2, 0]], '#6b4530', 5); }, rot);

  const SEATS = [['simonz', -8, 1], ['levi', 26, 1], ['judas', 66, 1], ['james', 100, 1], ['andrew', 130, 1], ['peter', 160, 1], ['john', 244, -1], ['philipg', 276, -1], ['thomas', 308, -1], ['bartholomew', 340, -1], ['jamesalph', 374, -1], ['thaddaeus', 408, -1]];
  /** 大祭司的院子：左边柱廊，后面高墙，右边大门 x = 356 */
  const court = (v, now, { night = 1, dawn = 0, shut = 1 } = {}) => {
    const c = (a, b) => mix(a, b, Math.max(1 - night, dawn)); if (night > 0.5) { sky('night', v, now, { sun: [60, 20, 12], hills: null }); if (dawn > 0.02) fade(dawn, () => sky('dawn', v, now, { hills: null })); } else { sky('day', v, now, { sun: [60, 20, 14], hills: null }); lens(v, 0.5, () => A.holy(130, 96, 0.8, 'day')); }
    lens(v, 0.92, () => { box(-1600, 92, 3600, 190, c('#3f3a66', '#cbb08c')); box(-1600, 84, 3600, 10, c('#5b5688', '#e6d0a8')); for (let r = 0; r < 6; r++) for (let n = -20; n < 30; n++) if ((n * 3 + r) % 4 === 0) box(n * 46 + (r % 2) * 20, 106 + r * 21, 24, 3, c('#2c2850', '#a88c6a')); });
    lens(v, 1, () => { flat(230, c('#38345c', '#c4a880')); for (let n = -14; n < 22; n++) limb([[n * 70, 232], [(n * 70 - 200) * 1.7 + 200, 330]], 'rgba(20,14,40,.2)', 1.5); for (const x of [-190, -92, 6]) A.pillar(x, 234, 150, 20, c('#6a648c', '#efe2c6')); box(-1600, 70, 1620, 18, c('#4a456f', '#dcc79e')); box(310, 96, 96, 140, c('#2c2850', '#a88c6a'), 2); box(318, 104, 80, 132, night > 0.5 ? c('#1b1a3c', '#e6b890') : '#d9c39a'); if (night <= 0.5) crowd(322, 396, 226, 7, now, { k: 1.5, seed: 9, spread: 6 }); const w = lerp(8, 40, shut); for (const f of [-1, 1]) { const x0 = f < 0 ? 318 : 398 - w; box(x0, 104, w, 132, c('#5a4058', '#8a6040')); if (w > 24) for (const y of [128, 208]) box(x0 + 3, y, w - 6, 5, c('#3a2c48', '#5a3f30')); } });
  };
  const yardFire = (now, f = 1) => { glow(196, 224, 200, 0.5 * f, '255,150,70'); for (const [a, b] of [[-15, 10], [15, -10]]) limb([[196 + a, 254], [196 + b, 242]], '#5a3a2a', 6); blaze(196, 250, 32, 42 * f, now, 1); };

  return named(START, {
    walk({ s, now, p }) { const v = cam(p, now), d = s * 6, st = s < 6.9 && p.z < 1.3 ? now * 5 : null, t = st === null ? 42 : d; X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { X.jesus(196 + t, 254, now, { lean: st ? 0.14 : 0 }); [['peter', 252, 2], ['john', 142, 1], ['andrew', 96, 3], ['judas', 48, 4], ['thomas', 2, 5]].forEach(([w, x, n]) => person(w, x + t, 252 + (n % 2) * 6, { step: st === null ? null : st + n, face: st === null && x > 196 ? -1 : 1, breath: br(now, n), nod: st === null ? 0.12 : 0, ...(x > 90 ? rim : {}) })); }); },
    gate({ now, p }) { const v = cam(p, now); court(v, now, { night: 0, shut: p.shut }); lens(v, 1, () => { if (p.shut < 0.98) { person('highpriest', lerp(330, 120, p.shut), 246, { face: -1, k: 1.04, step: now * 5 }); person('elder', lerp(370, 160, p.shut), 250, { face: -1, step: now * 5 + 1 }); } else { person('highpriest', 90, 246, { face: -1, k: 1.04 }); person('elder', 130, 250, { face: -1 }); } person('councillor2', lerp(300, 54, p.shut), 248, { face: -1, step: p.shut < 0.98 ? now * 5 + 2 : null }); guard('watch', 282, 250, { face: p.over > 0.3 ? 1 : -1, nod: p.over > 0.3 ? -0.1 : 0, breath: br(now) }); }); if (p.over > 0.02) lens(v, 0.92, () => { g.save(); g.beginPath(); g.rect(-1600, -100, 3600, 184); g.clip(); crowd(290, 520, 92, Math.round(26 * p.over), now, { k: 1.1, seed: 5, spread: 6 }); for (let n = 0; n < 5; n++) S.banner(300 + n * 40, 92, 40, n % 2 ? '#b8563f' : '#4f7ab0', now, 0.8); g.restore(); }); },
    plot({ now, p }) { const v = cam(p, now); A.council(v, now, { night: 0.25, lamps: 0.6, seated: 0, chair: false }); lens(v, 1, () => { [['highpriest', 226, 1], ['councillor', 180, 1], ['scribe', 138, 1], ['councillor2', 278, -1], ['elder', 318, -1]].forEach(([w, x, f], i) => person(w, x, 246 + (i % 2) * 8, { face: f, k: i ? 1 : 1.04, lean: 0.16 * p.u, nod: 0.12, breath: br(now, i), h1: i === 0 ? [28, -54 + Math.sin(now * 2) * 4] : i % 2 ? [12, -52] : undefined })); }); X.dim(0.16); },
    beth({ now, p, B }) {
      const v = cam(p, now); X.bethany(v, now, { time: 'night', lit: 1, fire: 0.6, open: p.wx < 60 ? 1 : 0.1 }); lens(v, 1, () => {
        const st = going(p, B, 'wx', now, 4.2), m = p.mad, t = Math.sin(now * 5) * 3; person('simonl', 330, 240, { face: -1, sit: 1, seat: 16, breath: br(now, 2) }); person('judas', 366, 252, { face: -1, breath: br(now, 5), h1: m > 0.4 ? [30, -62 + t] : [10, -44] }); person('peter', 262, 240, { face: -1, sit: 1, seat: 16, breath: br(now, 1), h1: m > 0.4 ? [30, -56 - t] : undefined, ...rim }); person('john', 296, 246, { face: -1, sit: 1, seat: 16, breath: br(now, 3), h1: m > 0.4 ? [24, -58 + t] : undefined });
        X.jesus(198, 250, now, { h: LIGHT.sit + 4, bright: 1 + 0.25 * p.pour, lean: -0.12 * p.reach, to: [160, 208], grip: p.reach }); A.table(280, 268, 180); for (const [x, k] of [[216, 0.8], [330, 0.8]]) loaf(x, 245, k); X.cup(256, 246, 0.8); X.cup(300, 246, 0.8);
        const pour = p.pour * (1 - p.spent), wh = pour > 0.05; person('jarwoman', p.wx, 252, { step: st, nod: 0.12 + 0.3 * p.sad, h1: wh ? [lerp(22, 34, pour), lerp(-52, -88, pour)] : [18, -50], h2: wh ? [lerp(18, 28, pour), lerp(-46, -80, pour)] : [16, -42], breath: br(now), ...rim });
        if (wh) { alabaster(p.wx + lerp(22, 38, pour), lerp(206, 160, pour), 0.9, 1.9 * pour); if (pour > 0.8) for (let n = 0; n < 22; n++) { const u = wrap1(now * 0.8 + n / 22); oval(p.wx + 58 + u * 5 + Math.sin(n) * 3, 164 + u * 30, 2.2, 3.4, `rgba(248,214,130,${0.95 * (1 - u * 0.5)})`); } } else alabaster(p.wx + 20, p.pour > 0.5 ? 212 : 208, 0.9, p.pour > 0.5 ? 0.3 : 0);
        if (p.pour > 0.6) for (let n = 0; n < 9; n++) { const u = wrap1(now * 0.1 + n / 9); oval(200 + Math.sin(u * 5 + n * 2) * (30 + u * 90), 190 - u * 110, 10 + u * 14, 4 + u * 3, `rgba(255,226,160,${0.16 * Math.sin(Math.PI * u)})`); }
      });
    },
    lane({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now, 5.4), f = p.bag > 0.5 ? -1 : 1; A.street(v, now, { time: 'night', lit: 0.7 }); lens(v, 1, () => { if (f > 0) guard('watch', 336, 246, { face: -1, breath: br(now, 1) }); fade(0.4, () => oval(p.x - 14 * f, 252, 30, 5, '#0a0a20')); person('judas', p.x, 250, { face: f, step: st, nod: 0.18, lean: 0.06, h1: p.bag > 0.5 ? [9, -48] : undefined }); if (p.bag > 0.5) purse(p.x + 5 * f, 212, 0.62); if (p.bag > 0.5) limb([[p.x - 2, 206], [p.x + 9 * f, 204]], '#a56b45', 6); }); X.dim(0.12, '10,8,30'); },
    deal({ s, now, p, B }) {
      const v = cam(p, now); A.council(v, now, { night: 0.7, lamps: 1, seated: 0, chair: false }); lens(v, 1, () => {
        const j = going(p, B, 'jx', now, 5), n = B.at.startsWith('他们拿出') ? ramp(s, 0.6, 7) : 0, k = Math.round(n * 30), tilt = lerp(0.2, 0, n); guard('watch', 66, 244, { breath: br(now, 4), nod: 0.1 * p.n }); person('pharisee', 338, 236, { face: -1, breath: br(now, 1) }); person('highpriest', 294, 238, { face: -1, k: 1.04, h1: n > 0.02 && n < 0.99 ? [38, -56 + Math.abs(Math.sin(now * 5)) * 12] : [18, -50] }); person('judas', p.jx, 246, { step: j, nod: 0.12, h1: p.n > 0.5 ? [22, -38] : [28, -50], breath: br(now, 3) });
        box(190, 226, 100, 7, '#8a6040', 2); for (const x of [198, 276]) box(x, 233, 6, 26, '#5a3f30'); limb([[238, 226], [238, 164]], '#c9a24a', 4); box(226, 222, 24, 5, '#c9a24a', 2); put(238, 166, 1, () => { limb([[-34, 0], [34, 0]], '#e0b860', 3.6); }, -tilt); const yl = 166 + 34 * Math.sin(tilt), yr = 166 - 34 * Math.sin(tilt); for (const [x, y] of [[204, yl], [272, yr]]) { for (const u of [-12, 12]) limb([[x, y], [x + u, y + 32]], '#c9a24a', 1); poly([[x - 15, y + 32], [x + 15, y + 32], [x + 8, y + 38], [x - 8, y + 38]], '#d9b050'); } box(196, yl + 22, 16, 11, '#6a6a74', 2); for (let q = 0; q < k; q++) { const c = q % 6, r = Math.floor(q / 6); const u = 258 + c * 5.6 + (r % 2) * 0.8, m = yr + 31 - r * 3.6; oval(u, m + 0.9, 3.1, 1.9, '#6f7a86'); oval(u, m, 3.1, 1.7, c % 2 ? '#e8ecee' : '#cdd4da'); } });
    },
    ask({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 1, () => { X.jesus(140, 254, now, { lean: 0.08 }); [['peter', 208, -1], ['john', 246, -1], ['andrew', 288, -1], ['judas', 336, -1]].forEach(([w, x, f], i) => person(w, x, 254 + (i % 2) * 6, { face: f, breath: br(now, i), h1: i === 0 ? [24, -54] : i === 3 ? [8, -44] : undefined, ...(i < 2 ? rim : {}) })); }); },
    table({ now, p }) {
      const v = cam(p, now); X.supper(v, now, { lit: 1, bread: p.bread, cup: 1 - 0.99 * p.gc, guests: () => {
        const q = Math.max(p.gb, p.gc), hold = p.gc > p.gb ? [206, 202] : [200, 210]; X.jesus(200, SUPPER.seat, now, { h: LIGHT.sit + 8, bright: p.br, to: [hold[0] - 11, hold[1]], grip: q, to2: [hold[0] + 11, hold[1]], grip2: q });
        SEATS.forEach(([w, x, f], n) => { const J = w === 'judas', a = p.stop * (J ? 0 : 1), ask = a * (0.5 + 0.5 * Math.sin(now * 1.6 + n * 2.1)); person(w, x, SUPPER.seat, { face: f, sit: 1, seat: 12, breath: br(now, n), nod: J ? lerp(0.08, 0.42, cl(p.jud - 1)) + 0.1 * p.stop : 0.1 - 0.12 * ask, lean: 0.06 + 0.12 * ask + (J ? 0.12 * cl(p.jud) * (1 - cl(p.jud - 1)) : 0), h1: J ? (p.jud > 1.3 ? [6, -20] : p.jud > 0.3 ? [28, -46] : [20, -18]) : ask > 0.4 ? [12, -44] : [21, -18 + Math.sin(now * 3 + n) * 3 * (1 - p.stop)], h2: J && p.jud > 1.3 ? [12, -16] : [14, -16], ...(Math.abs(x - 200) < 80 ? rim : {}) }); });
        if (p.jud > 1.3) purse(70, 226, 0.62); if (p.gb > 0.05) fade(p.gb, () => loaf(200, 212, 1.05, 1)); if (p.gc > 0.05) fade(p.gc, () => X.cup(206, 210, 1.15));
      } });
    },
    /** 桌上那个盘子：几只手往回缩，只有一只还停在边上 */
    bowl({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1.6, 4), t = Math.sin(now * 1.2) * 1.4; S.wash(['#8a5e3c', '#a5764a']); lens(v, 1, () => {
        for (let n = 0; n < 9; n++) limb([[-1600, 20 + n * 34], [1900, 20 + n * 34]], 'rgba(80,44,26,.28)', 1.8); glow(200, 150, 220, 0.5, '255,220,150'); oval(204, 166, 78, 46, 'rgba(50,24,20,.3)'); oval(200, 158, 78, 46, '#b8743f'); oval(200, 154, 66, 37, '#8a4f2a'); oval(200, 156, 60, 32, '#7a5a2c'); for (let n = 0; n < 7; n++) oval(160 + n * 13, 150 + (n % 3) * 8, 4, 2.4, '#a8843f');
        const arm = (x0, y0, x1, y1, c, sk, bread) => { const a = Math.atan2(y1 - y0, x1 - x0); limb([[x0, y0], [lerp(x0, x1, 0.6), lerp(y0, y1, 0.6)]], c, 34); limb([[lerp(x0, x1, 0.6), lerp(y0, y1, 0.6)], [x1, y1]], sk, 19); oval(x1, y1, 14, 12, sk, a); for (let n = 0; n < 4; n++) { const q = a - 0.5 + n * 0.33; limb([[x1 + Math.cos(q) * 8, y1 + Math.sin(q) * 8], [x1 + Math.cos(q) * 20, y1 + Math.sin(q) * 20]], sk, 6); } if (bread) put(x1 + Math.cos(a) * 24, y1 + Math.sin(a) * 24, 1.2, () => { oval(0, 0, 9, 6, '#d9a35c', a); oval(-1, -1, 6, 3.4, '#f0d8a4', a); }); };
        arm(-90, 90, lerp(120, 40, u), lerp(130, 104, u) + t, '#4f7fa0', '#a56b45', 1); arm(480, 70, lerp(286, 360, u), lerp(126, 100, u) - t, '#7fa06a', '#b57c55', 1); arm(130, -80, lerp(172, 156, u), lerp(108, 30, u), '#a8683f', '#a56b45', 1); arm(430, 330, lerp(262, 330, u), lerp(204, 262, u), '#54402a', '#a26a44', 1); arm(20, 340, 128, 208 + t * 0.6, '#8c4550', '#a56b45', 1);
      });
    },
    path({ s, now, p }) { const v = cam(p, now), st = p.vow > 0.05 ? null : now * 4.6, d = st === null ? 34 : s * 5; sky('night', v, now, { sun: [96, 24, 14], hills: ['#262c5c', '#1f2450'], y: 176 }); lens(v, 0.4, () => { box(-1500, 178, 3400, 500, '#1c2148'); A.holy(20, 180, 0.8, 'night'); for (let n = -9; n < 9; n++) A.block(n * 54, 196, 46, 20 + RN[n + 30] * 20, { time: 'night', lit: n % 3 ? 0.7 : 0, seed: n + 20 }); }); lens(v, 0.75, () => { flat(212, '#262d52'); for (const x of [-140, 330, 450]) X.olive(x, 218, 0.9, now, 'night'); }); lens(v, 1, () => { flat(234, '#2f3658'); box(-1600, 240, 3600, 34, '#3f4468'); X.jesus(236 + d, 256, now, { lean: st ? 0.14 : -0.06 }); person('peter', 182 + d, 254, { step: st, h1: p.vow > 0.4 ? [10, -66 + Math.sin(now * 4) * 2] : undefined, h2: p.vow > 0.4 ? [16, -50] : undefined, breath: br(now), lean: 0.08 * p.vow, ...rim }); [['john', 136], ['james', 94], ['andrew', 52], ['thomas', 8], ['levi', -34]].forEach(([w, x], i) => person(w, x + d, 252 + (i % 2) * 7, { step: st && st + i, breath: br(now, i), h1: p.vow > 0.9 && i % 2 === 0 ? [12, -62] : undefined })); }); },
    garden({ now, p }) {
      const v = cam(p, now); X.garden(v, now, { torches: p.tor }); lens(v, 1, () => { X.jesus(p.jx, 248, now, { h: p.h, bright: p.br, lean: p.h < 60 ? 0.7 : 0 }); [['james', 0], ['john', 46], ['peter', 96]].forEach(([w, x], n) => { const u = p.up, k = w === 'peter' && p.sl < 0.9 ? p.sl : p.sl > 0.5 ? 1 : p.sl; person(w, x, 248, { sit: 1 - u, seat: 12, nod: 0.05 + 0.65 * k, lean: -0.14 + 0.4 * k, breath: Math.sin(now * (k > 0.7 ? 0.8 : 1.3) + n) * (0.6 + k), h1: u > 0.5 ? [10, -46] : [21, -20], h2: u > 0.5 ? undefined : [14, -18], ...(Math.abs(p.jx - x) < 80 ? rim : {}) }); }); });
    },
    arrest({ s, now, p, B }) {
      const v = cam(p, now), j = going(p, B, 'jx', now, 5); X.garden(v, now, { torches: 0 }); lens(v, 0.86, () => { for (let n = 0; n < 9; n++) { const x = -190 + n * 26; little(x, 234 + (n % 3) * 3, 2, ['#3f4a6a', '#5a4a5c', '#4a5a5a'][n % 3], { arm: n % 2, skin: '#7a5444' }); if (n % 3 === 0) A.torch(x + 10, 184, 0.7, now, 1); } }); lens(v, 1, () => {
        glow(-20, 160, 190, 0.45, '255,160,80'); const rush = cl(p.sw), rs = rush > 0.02 && rush < 0.98 ? now * 8 : null, tx = lerp(-44, 112, rush), qx = lerp(-4, 158, rush) - 26 * p.rope; brand('tguard', tx, 246, now, { breath: br(now, 1), step: rs }); person('warm1', qx, 244, { h1: [22, -70], breath: br(now, 2), step: rs, lean: 0.12 * rush }); limb([[qx + 22, 176], [qx + 38, 138]], '#7a5436', 5.4);
        X.jesus(222, 248, now, { bright: 1 }); if (p.rope > 0.02) for (const y of [200, 210, 220]) limb([[222 - 17 * p.rope, y - 1], [222, y + 1.4], [222 + 17 * p.rope, y - 1]], '#c9a26a', 3);
        const wx = lerp(44, 172, p.rope); person('watch', wx, 252, { step: p.rope > 0.03 && p.rope < 0.97 ? now * 6 : null, nod: -0.4 * p.look + 0.4 * p.low, breath: br(now), h1: p.rope > 0.5 ? [30, -46] : [16, -44], h2: p.rope > 0.5 ? [24, -40] : [12, -40] }); if (p.rope < 0.5) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(wx + 16, 214 + n * 2, 8, 9, 0, 0, 6.283); g.strokeStyle = '#c9a26a'; g.lineWidth = 2.4; g.stroke(); } else limb([[wx + 28, 206], [205, 208]], '#c9a26a', 3);
        const near = ramp(p.jx, 120, 172); person('judas', p.jx, 250, { step: j, face: p.sw > 0.5 ? 1 : 1, lean: 0.14 * near, h1: p.sw < 0.5 ? [lerp(8, 28, near), lerp(-40, -58, near)] : undefined, breath: br(now, 2), ...(near > 0.5 ? rim : {}) }); if (p.jx < 60) purse(p.jx + 6, 214, 0.5);
        if (p.ear > 0.02) person('slave', 274, 250, { face: -1, nod: 0.36, lean: 0.2, h1: [16, -86], h2: [18, -74], breath: br(now) });
        const fl = p.flee, run = fl > 0.02 ? now * 9 : null; [['peter', 330, 250], ['john', 368, 246], ['james', 402, 252]].forEach(([w, x, y], i) => { const xx = x + fl * (300 + i * 40); if (fl < 0.97) person(w, xx, y, { face: fl > 0.02 ? 1 : -1, step: run && run + i, lean: fl > 0.02 ? 0.2 : 0, breath: br(now, i), h1: i === 0 ? (p.sw > 0.5 && p.sw < 1.5 ? [32, -52] : [14, -44]) : [16, -54] }); }); if (p.sw > 0.4 && p.sw < 1.5 && fl < 0.5) sword(296, 196, 0.8, Math.PI - 0.35); if (p.sw >= 1.5) sword(300, 256, 0.95, 0.06); if (fl > 0.5) { oil(346, 258, 1, now, 0.25); X.cloak(392, 258, 0.6); }
      });
    },
    trial({ s, now, p }) {
      const v = cam(p, now), r = p.rise; A.council(v, now, { night: 0.75, lamps: 1, seated: 8, chair: true }); lens(v, 1, () => {
        person('watch', 82, 250, { breath: br(now), h1: [26, -46], h2: [20, -40], face: p.away > 0.5 ? -1 : 1, nod: p.away > 0.5 ? 0.3 : 0.04 }); limb([[108, 206], [122, 214], [133, 208]], '#c9a26a', 2.8);
        X.jesus(150, 250, now, { bright: p.br }); for (const y of [204, 213]) limb([[134, y], [150, y + 2], [166, y]], '#c9a26a', 2.8);
        const hx = COUNCIL.seat, t = Math.sin(now * 3) * 2; person('highpriest', lerp(hx, hx - 34, r), lerp(COUNCIL.dais, COUNCIL.dais + 4, r), { face: -1, k: 1.06, sit: 1 - r, seat: COUNCIL.sitH, breath: br(now, 1), h1: p.tear > 0.3 ? [14, -62] : p.ask > 0.4 ? [38, -64 + t] : [14, -44], h2: p.tear > 0.3 ? [-14, -58] : undefined, nod: p.ask > 0.4 ? 0.04 : 0 }); if (p.tear > 0.3) { const x = hx - 34, y = COUNCIL.dais + 4; poly([[x - 1, y - 88], [x - 9 * p.tear, y - 66], [x - 2, y - 42], [x + 7 * p.tear, y - 66]], '#a56d47'); for (const f of [-1, 1]) limb([[x + f, y - 88], [x + f * 9 * p.tear, y - 66], [x, y - 42]], '#f4cf7d', 1.8); }
        const w = p.wit; if (w > 0.02) { const q = Math.floor(s / 2.3) % 3, both = s > 4.4; for (const [who, x, o] of both ? [['wit1', 30, 0], ['wit2', -8, 1]] : [[q % 2 ? 'warm3' : 'warm2', 26, 0]]) person(who, x, 254 + o * 4, { h1: [34, -66 + Math.sin(now * 4 + o) * 5], breath: br(now, o) }); }
        if (p.hit > 0.02) { const h = Math.max(0, Math.sin(now * 2.2)); person('warm1', lerp(260, 192, p.hit), 252, { face: -1, lean: 0.1, h1: [lerp(16, 26, h), -66 - h * 8], h2: [16, -48], step: p.hit < 0.97 ? now * 6 : null }); person('tguard', lerp(290, 228, p.hit), 256, { face: -1, h1: [26, -70], nod: -0.1 }); }
      });
    },
    yard({ now, p, B }) {
      const v = cam(p, now); court(v, now, { night: 1, dawn: p.dawn, shut: p.low > 0.5 ? 0.2 : 0.3 }); lens(v, 0.92, () => p.crow > 0.02 && X.rooster(262, 86, 1.25, now, p.crow * (0.6 + 0.4 * Math.sin(now * 3)))); lens(v, 1, () => {
        box(-70, 104, 60, 130, '#ffcf88'); glow(-40, 170, 100, 0.5); X.jesus(-40, 232, now, { h: 92, bright: 0.7 }); yardFire(now, 0.9); const pg = going(p, B, 'px', now, 6), at = p.sit > 0.5; for (const [w, x, f] of [['warm2', 250, -1], ['warm3', 286, -1]]) { const go = p.ring, x1 = lerp(x, w === 'warm2' ? 282 : 254, go); person(w, x1, 248, { face: go > 0.3 ? 1 : f, sit: 1 - go, seat: 16, h1: go > 0.5 ? [32, -70 + Math.sin(now * 4 + x) * 4] : [30, -38], breath: br(now, x) }); } person('warm1', lerp(104, 226, p.ring), 246, { face: 1, sit: p.ring > 0.1 ? 0 : 1, seat: 16, h1: [30, -38], step: p.ring > 0.02 && p.ring < 0.97 ? now * 5 : null, breath: br(now, 7) });
        const mg = going(p, B, 'm1', now, 5); if (p.m1 > -50 && p.px < 200) person('maid', p.m1, 254, { step: mg, h1: mg ? undefined : [34, -72], lean: 0.08 }); if (p.m2 > 0.02) person('maid2', lerp(440, 384, p.m2), 252, { face: -1, h1: [28, -74], h2: [10, -44], step: p.m2 < 0.97 ? now * 5 : null });
        if (at) box(p.px - 17, 238, 36, 10, '#6b4a3a', 2); person('peter', p.px, 256, { face: p.ring > 0.3 && p.low < 0.5 ? -1 : 1, sit: p.sit, seat: 16, step: pg, breath: br(now) * (1 + p.ring), nod: 0.1 + 0.42 * p.low, lean: 0.08 - 0.12 * p.ring, h1: at ? [32, -38] : p.low > 0.5 ? [10, -74] : pg ? undefined : [28, -66 + Math.sin(now * 6) * 3], h2: p.low > 0.5 ? [16, -68] : p.ring > 0.4 ? [22, -58] : undefined, rim: at ? 0.4 : 0, rimC: '255,170,90' });
      });
    },
    out({ s, now }) { const v = cam({ cx: 236, cy: 160, z: 1.35 }, now), u = ramp(s, 0.2, 4.6); sky('night', v, now, { sun: null, hills: ['#3a3566', '#2c2a55'] }); fade(0.5, () => sky('dawn', v, now, { hills: null })); lens(v, 1, () => { box(-1500, 70, 1790, 170, '#4f4870'); box(-1500, 62, 1794, 10, '#6a6290'); for (let n = 0; n < 50; n++) box(-600 + RN[n] * 860, 80 + RN[n + 50] * 140, 26, 9, 'rgba(24,18,50,.2)', 2); flat(238, '#5a5274'); box(204, 100, 78, 140, '#2c2850', 2); box(212, 108, 62, 132, '#e8a868'); glow(243, 180, 90, 0.4); poly([[212, 240], [274, 240], [330, 320], [230, 320]], 'rgba(240,180,110,.16)'); guard('watch', 158, 250, { face: 1, lean: -0.08, breath: br(now), nod: s > 3 ? 0.12 : 0 }); person('peter', lerp(250, 338, u), 260, { step: u < 0.98 ? now * 7 : null, sit: ramp(s, 4.8, 6), seat: 14, nod: 0.5, lean: 0.24, h1: [16, -66 + 40 * ramp(s, 4.8, 6)], h2: [18, -60 + 34 * ramp(s, 4.8, 6)], breath: Math.sin(now * 5) * 1.3 }); }); },
    hide({ s, now, p }) { const v = cam(p, now); S.wash(['#3a3558', '#5a4a68']); lens(v, 1, () => { box(-1500, 196, 3400, 44, '#443c5c'); flat(238, '#51485e'); box(216, 70, 80, 78, '#2c2642', 2); box(223, 77, 66, 64, mix('#4a5590', '#f0b08a', ramp(s, 0, 6))); limb([[256, 77], [256, 141]], '#2c2642', 4); glow(256, 110, 110, 0.35 * ramp(s, 0, 6), '255,190,140'); poly([[223, 148], [289, 148], [220, 260], [110, 260]], `rgba(255,190,150,${0.12 * ramp(s, 0, 6)})`); box(90, 226, 120, 14, '#6b5464', 3); person('judas', 160, 250, { sit: 1, seat: 24, nod: 0.36, lean: 0.24, h1: [18, -32], h2: [12, -30], breath: br(now) }); purse(184, 226, 0.95); jar(330, 240, 1, '#6a4a5a'); }); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
