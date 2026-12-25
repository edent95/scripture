// 《路加福音》第 3 章，「讲成故事」的写法：约翰在约旦河边喊，一个没人肯站在旁边的税吏排在队伍最后；耶稣受洗，天开了；最后是一长串名字。
// 耶稣只画光。河、荒野、监牢在 gospel-stage.js / acts-stage.js，比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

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
/** 还在走就迈步；朝要去的那一边 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const C0 = { cx: 200, cy: 150, z: 1 };

const { START, BEATS: ROWS } = visits({
  powers: { ...C0 }, wild: { ...C0, x: 150, lit: 0, sit: 1, call: 0 }, shore: { ...C0, john: 60, wet: 0, n: 0, tax: -190, sol: -260, red: 0, tell: 0, dip: 0, up: 0, rk: 0, eve: 0, jesus: 420, torn: 0, dove: 0, wring: 0 },
  way: { ...C0, u: 0 }, axe: { ...C0, fire: 0 }, share: { ...C0, u: 0 }, shoe: { ...C0, u: 0 }, thresh: { ...C0, burn: 0 },
  court: { ...C0, go: 0 }, cell: { ...C0, shut: 0 }, names: { ...C0 }, leave: { ...C0, x: 60 },
}, [
  ['那是提庇留作罗马皇帝', 'powers', 8, { cx: 210, cy: 146, z: 1.02 }],
  ['在荒野里临到', 'wild', 7, { lit: 1, cx: 172, cy: 156, z: 1.5 }],
  ['约翰从荒野里走出来', 'shore', 7, { john: 100, cx: 160, cy: 150, z: 1.05 }, { john: -60 }],
  ['人要悔改，他说', 'shore', 7, { john: 190, wet: 1, n: 1, tell: 1, cx: 172, cy: 156, z: 1.5 }],
  ['好几百年以前，先知以赛亚', 'wild', 7, { x: 236, sit: 0, lit: 0.35, call: 1, cx: 214, cy: 146, z: 1.1 }, { x: 236, sit: 0 }],
  ['王还没有到，修路的人先到', 'way', 7, { u: 0.45, cx: 190, cy: 160, z: 1.15 }],
  ['弯曲的要变直', 'way', 6, { u: 1, cx: 216, cy: 146, z: 0.92 }],
  ['这一回，修路的只有一个人', 'wild', 6, { lit: 0, cx: 232, cy: 146, z: 2 }, { x: 236 }],
  ['起先来了三五个人', 'shore', 7, { n: 5, tell: 0, cx: 110, cy: 152, z: 0.98 }],
  ['毒蛇的后代', 'shore', 6, { tell: 1, cx: 178, cy: 156, z: 1.9 }],
  ['人群一下子站住了', 'shore', 6, { red: 1, cx: 44, cy: 158, z: 1.8 }],
  ['他指着河滩上的石头', 'shore', 7, { rk: 1, cx: 56, cy: 196, z: 1.65 }],
  ['他又指着岸上的一棵树', 'axe', 6, { cx: 220, cy: 176, z: 1.75 }],
  ['大家都朝那棵树看', 'axe', 7, { fire: 1, cx: 200, cy: 146, z: 1.02 }],
  ['队伍的最后头站着一个税吏', 'shore', 7, { tax: -196, red: 0, cx: -120, cy: 154, z: 1.4 }, { tax: -230 }],
  ['过了好一会儿，才有人开口', 'shore', 5, { cx: 126, cy: 154, z: 1.35 }],
  ['有个人低头看看自己身上', 'share', 6, { cx: 196, cy: 158, z: 1.45 }],
  ['他把外面那一件脱了下来', 'share', 6, { u: 1, cx: 206, cy: 176, z: 2.1 }],
  ['一个一个地问，轮到了税吏', 'shore', 7, { n: 3, tax: 92, tell: 0, cx: 134, cy: 156, z: 1.6 }, { tax: 20, n: 3 }],
  ['除了规定的数目', 'shore', 5, { tell: 1, cx: 172, cy: 150, z: 2.1 }],
  ['只有这一句。规定的数目', 'shore', 6, { tell: 0.2, cx: 100, cy: 184, z: 2.9 }],
  ['后面挤上来几个当兵的', 'shore', 6, { sol: 30, cx: 90, cy: 154, z: 1.3 }],
  ['税吏走下了河', 'shore', 7, { n: 0, tax: 158, cx: 172, cy: 172, z: 1.9 }],
  ['他沉下去，什么声音', 'shore', 8, { dip: 1, up: 1, cx: 170, cy: 164, z: 2.3 }],
  ['岸上的人越来越多', 'shore', 6, { n: 6, tax: -170, sol: -260, dip: 0, up: 0, tell: 0, cx: 70, cy: 150, z: 1.05 }, { tax: -170, sol: -260, dip: 0, up: 0, n: 6 }],
  ['约翰站在河水里，对所有的人说', 'shore', 6, { tell: 1, cx: 196, cy: 160, z: 1.7 }],
  ['那时候客人进门', 'shoe', 6, { u: 0.4, cx: 200, cy: 152, z: 1.2 }],
  ['我连替他解鞋带都不配', 'shoe', 5, { u: 1, cx: 196, cy: 214, z: 2.9 }],
  ['约翰说，那位的手里拿着一把', 'thresh', 7, { cx: 206, cy: 146, z: 1.05 }],
  ['重的落下来，是麦子', 'thresh', 6, { cx: 226, cy: 176, z: 1.9 }],
  ['把麦子收进他的仓里', 'thresh', 7, { burn: 1, cx: 250, cy: 150, z: 1.1 }],
  ['太阳快下山了，人慢慢散了', 'shore', 7, { n: 0, tell: 0, eve: 1, cx: 210, cy: 146, z: 1.05 }, { n: 0, eve: 1 }],
  ['约翰的话，连分封王希律', 'court', 8, { cx: 200, cy: 150, z: 1.15 }],
  ['河边的人听完', 'court', 5, { cx: 322, cy: 146, z: 2 }],
  ['他在那一切恶事上又加了一件', 'court', 6, { go: 1, cx: 110, cy: 152, z: 1.2 }],
  ['门关上了。那个喊了那么久', 'cell', 7, { shut: 1, cx: 236, cy: 156, z: 1.25 }],
  ['不过那是后来的事', 'shore', 7, { n: 4, eve: 0, john: 236, cx: 120, cy: 150, z: 0.98 }, { eve: 0, john: 236, n: 4 }],
  ['耶稣也来了', 'shore', 7, { jesus: 186, cx: 180, cy: 154, z: 1.35 }, { jesus: 30 }],
  ['他正祷告的时候，天开了', 'shore', 7, { torn: 1, cx: 200, cy: 110, z: 0.92 }],
  ['像鸽子一样降在他身上', 'shore', 7, { dove: 1, cx: 192, cy: 128, z: 1.6 }],
  ['又有声音从天上传来', 'shore', 7, { cx: 200, cy: 140, z: 1.02 }],
  ['河水还在流。岸上', 'shore', 6, { wring: 1, torn: 0.3, cx: 66, cy: 178, z: 1.9 }],
  ['那一年，耶稣「大约三十岁」', 'names', 6, { cx: 130, cy: 156, z: 1.6 }],
  ['约瑟的父亲叫希里', 'names', 8, { cx: 330, cy: 148, z: 0.95 }],
  ['大多数的名字，现在没有人', 'names', 7, { cx: 440, cy: 158, z: 1.6 }],
  ['数到亚伯拉罕，名单没有停', 'names', 8, { cx: 860, cy: 148, z: 1.05 }],
  ['一直数到第一个人', 'names', 7, { cx: 1190, cy: 154, z: 1.4 }],
  ['名单到头了。约旦河边', 'leave', 8, { x: 300, cx: 220, cy: 148, z: 0.96 }],
]);
export const BEATS = ROWS;

const MORE = {
  annas: robe(FOLK.highpriest, '#8a6a9a', '#6a4e78'), herodias: robe(FOLK.vashti, '#5f2f6f', '#472254', { crown: 0, wrap: '#d9a24a', band: '#8c2f3a' }),
  giver: robe(FOLK.brother, '#7a5a8a', '#5d4369', { sash: '#d9b060' }), giver2: robe(FOLK.brother, '#e6d8b4', '#c4b48f', { sash: '#d9b060' }),
  cold: { ...FOLK.elder, top: null, wrap: undefined, cloth: '#a89a80', shade: '#867a64' }, warm: { ...FOLK.elder, top: '#7a5a8a', wrap: undefined, cloth: '#7a5a8a', shade: '#5d4369' },
  owner: robe(FOLK.nicodemus, '#4f7a6a', '#3b5e52'), slave: robe(FOLK.servant, '#b59c74', '#93805c'), thresher: robe(FOLK.brother2, '#c98a4a', '#a26c36', { gown: 0, turban: '#efe2c0' }),
  heli: robe(FOLK.elder, '#7f8f6a', '#62704f'),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar } = S, { tone } = X;
  const rim = { rim: 0.6, rimC: LIGHT.rim }, bankY = (x) => (x < 60 ? 238 : 238 + (x - 60) * 0.3);
  const CROWD = [['man', 88], ['woman2', 52], ['man2', 14], ['elder', -26], ['woman', -64], ['brother', 118]];

  /** 约旦河边：左岸是来的人，约翰站在水里 */
  const shore = ({ now, p, B }) => {
    const v = cam(p, now), time = p.eve > 0.5 ? 'dusk' : 'day', t = Math.sin(now * 1.6), lit = p.jesus < 300, jy = p.wet > 0.5 ? 262 : bankY(p.john);
    // 沉下去再起来：前三秒下去，后面起来
    const dipped = p.dip * (1 - ramp(p.up, 0.55, 0.95)) * 86, inRiver = p.tax > 128;
    const tax = () => { const w = going(p, B, 'tax', now, 5); person('taxman', p.tax, inRiver ? 262 : bankY(p.tax) + Math.max(0, p.tax - 104) * 0.3, { step: w, nod: p.up > 0.8 ? -0.35 : 0.2, h1: p.dip > 0.02 ? [12, -48] : w ? undefined : [16, -44 + t], h2: [10, -44], ...(p.up > 0.8 ? rim : {}) }); };
    X.jordan(v, now, { time, torn: p.torn, crowd: p.eve > 0.5 ? 0 : 12, wade: () => {
      if (lit) X.jesus(p.jesus, 262, now, { h: 104, bright: 1 + 0.35 * p.torn });
      if (p.wet > 0.5) person('baptist', p.john, 262, { face: p.eve > 0.5 ? 1 : -1, nod: p.eve > 0.5 ? -0.05 : p.dip > 0.02 ? 0.25 : 0.05, h1: p.dip > 0.02 ? [30, lerp(-74, -44, cl(dipped / 86))] : lit ? (p.torn > 0.5 ? [14, -52] : [30, -66]) : p.tell > 0.4 ? [32, -80 + t * 3] : [14, -44], h2: p.tell > 0.7 && !lit && p.dip < 0.02 ? [22, -58] : undefined, breath: t * 0.5, ...(lit ? rim : {}) });
      if (inRiver) { g.save(); g.translate(0, dipped); tax(); g.restore(); }
    } });
    lens(v, 1, () => {
      if (inRiver && p.dip > 0.02) for (let n = 0; n < 3; n++) { const u = wrap1(now * 0.5 + n / 3); g.beginPath(); g.ellipse(p.tax, 226, 12 + u * 34, 2 + u * 5, 0, 0, 6.283); g.strokeStyle = `rgba(240,250,250,${0.6 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); }
      if (p.up > 0.75) { glow(p.tax, 120, 90, 0.6, '255,246,214'); for (let n = 0; n < 9; n++) { const u = wrap1(now * 0.8 + RN[n]); oval(p.tax - 12 + RN[n + 9] * 28, 166 + u * 56, 1.3, 2.4, `rgba(236,250,252,${0.9 * (1 - u)})`); } }
      if (p.wet < 0.5) person('baptist', p.john, jy, { step: going(p, B, 'john', now, 5.5), h1: [22, -60] }); if (p.wet < 0.5) limb([[p.john + 23, jy - 78], [p.john + 23, jy]], '#7a5636', 3);
      if (p.torn > 0.05) X.dove(192 + Math.sin(now) * 3, lerp(-30, 142, p.dove), 1, now, p.dove > 0.02 ? 1 : 0);
      for (let i = Math.ceil(p.n) - 1; i >= 0; i--) { if (i === 0 && p.tax > 30 && p.tax < 128) continue; const [w, x] = CROWD[i], wr = p.wring > 0.5 && i < 2; person(w, x, bankY(x) + (i % 2) * 5, { nod: p.red > 0.5 ? (i % 2 ? 0.45 : 0.3) : wr ? 0.4 : p.torn > 0.5 ? -0.25 : 0.03 * t, lean: wr ? 0.16 : 0, h1: wr ? [20, -44 + t * 2] : p.red > 0.5 && i === 0 ? [14, -64] : i % 3 === 1 ? [16, -46] : undefined, h2: wr ? [16, -36] : undefined, breath: Math.sin(now * 1.2 + i) * 0.5, ...(lit ? rim : {}) }); if (wr) { limb([[x + 20, bankY(x) - 42], [x + 22, bankY(x) - 24]], i ? '#437079' : '#a6916a', 6); for (let n = 0; n < 4; n++) { const u = wrap1(now * 0.9 + n / 4); oval(x + 22, bankY(x) - 22 + u * 26, 1.2, 2.2, `rgba(214,240,246,${0.95 * (1 - u)})`); } } }
      if (p.rk > 0.5 && p.red > 0.5) for (let n = 0; n < 8; n++) S.rock(-52 + n * 24 + RN[n] * 8, 256 + (n % 3) * 9, 0.46 + RN[n + 8] * 0.26, n % 2 ? '#b09a82' : '#9c8872', '#7d6a56');
      if (p.sol > -200) for (const [k, dx] of [['gsoldier', 0], ['tguard', -36]]) { const x = p.sol + dx, w = going(p, B, 'sol', now, 6); person(k, x, 244, { step: w, h1: k === 'gsoldier' && !w ? [30, -66] : [16, -46] }); }
      if (!inRiver) { tax(); if (p.tax > 60 && p.tell < 0.5) { X.coins(p.tax + 18, bankY(p.tax) - 46, 3, 0.7, 12, 4); } }
    });
  };

  return named(START, {
    shore,
    powers({ now, p }) {
      const v = cam(p, now); A.audience(v, now, { night: 0 }); lens(v, 1, () => { person('pilate', 330, 214, { face: -1, sit: 1, seat: 27, h1: [22, -40] }); person('herod', 252, 236, { face: -1, h1: [14, -50] }); person('highpriest', 142, 246, { h1: [16, -48] }); person('annas', 92, 248, { nod: 0.1, h1: [18, -52] }); person('gsoldier', 14, 248, { h1: [16, -56] }); limb([[31, 250], [31, 130]], '#5a3d2c', 3); });
    },
    /** 荒野：石头和风，一个人 */
    wild({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 1.5); X.desert(v, now, { time: p.sit > 0.5 ? 'dawn' : 'day', wind: 1 }); lens(v, 1, () => {
        S.above(p.x, 236, p.lit, now); if (p.call > 0.5) S.rock(p.x + 2, 252, 1.9, '#b89a78', '#94795a'); const y = p.call > 0.5 ? 214 : 246;
        if (p.sit > 0.5) { S.rock(p.x - 4, 250, 0.9); person('baptist', p.x, 246, { sit: 1, seat: 16, nod: -0.2 * p.lit, h1: [20, -40], ...(p.lit > 0.3 ? rim : {}) }); } else person('baptist', p.x, y, { lean: -0.06, nod: -0.14 + t * 0.03, h1: [22, -82 + t], h2: [16, -80 + t] });
        S.dust(250, now, 0.22);
      });
    },
    /** 替王修路：坑填平，坡铲掉 */
    way({ now, p }) {
      const v = cam(p, now), u = p.u, h = 1 - u, y = (x) => 236 - h * (26 * Math.sin(x * 0.021 + 0.8) + 15 * Math.sin(x * 0.047)); sky('noon', v, now, { sun: [330, 24, 16], hills: ['#c2ac8c', '#a9946c'] }); lens(v, 0.55, () => { flat(204, '#c9b07c'); if (u > 0.6) fade((u - 0.6) * 2.5, () => { for (let n = 0; n < 7; n++) S.soldier(330 + n * 11, 212, 0.8, '#a8483f', '#a0653f'); S.banner(326, 212, 34, '#6f4f9f', now); S.banner(414, 212, 34, '#6f4f9f', now); }); });
      lens(v, 1, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 12) q.push([x, y(x)]); q.push([1900, 1100]); poly(q, '#c49a68'); limb(q.slice(1, -1), '#e6c894', 5); for (let n = 0; n < 40; n++) { const x = -600 + RN[n] * 1500; oval(x, y(x) + 14 + RN[n + 40] * 50, 6, 2, 'rgba(110,76,48,.25)'); }
        if (u < 0.9) { for (const [x, k] of [[318, 1.1], [360, 0.8]]) S.rock(x, y(x) + 5, k * (1 - 0.6 * u)); }
        for (const [w, x, f, o] of [['hired', 96, 1, 0], ['farmer', 196, -1, 1.6], ['hired2', 268, 1, 3]]) { const s = u > 0.97 ? 0 : Math.sin(now * 2.6 + o), yy = y(x) + 4; person(w, x, yy, { face: f, lean: 0.35 + s * 0.12, h1: [28, -40 - s * 8], h2: [14, -52 - s * 5] }); limb([[x + f * 6, yy - 62 - s * 6], [x + f * 44, yy - 14 - s * 14]], '#7a5636', 3.4); poly([[x + f * 40, yy - 20 - s * 14], [x + f * 56, yy - 12 - s * 14], [x + f * 48, yy + 2 - s * 14], [x + f * 38, yy - 8 - s * 14]], '#8a8f94'); if (s > 0.3) for (let n = 0; n < 4; n++) oval(x + f * (54 + n * 6), yy - 28 - n * 5 * s, 2, 2, '#a57a4c'); }
      });
    },
    /** 只有叶子的树，根上靠着斧头 */
    axe({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 142, 20], hills: ['#8a5f78', '#6f4c66'] }); lens(v, 1, () => { flat(236, '#9a8455'); S.tree(232, 240, 1.95, '#4f7a4a', '#3f6640'); for (const [a, b] of [[-22, 250], [-6, 256], [18, 254], [34, 248]]) limb([[232 + a * 0.3, 232], [232 + a, b]], '#5d3d33', 6);
        limb([[262, 176], [246, 238]], '#a87c4c', 5); poly([[240, 226], [252, 229], [249, 244], [232, 246], [234, 234]], '#aab2b8'); limb([[232, 246], [234, 234]], '#e8eef0', 2.4);
        if (p.fire > 0.02) { for (const [a, b] of [[60, -4], [72, 5], [84, -3]]) limb([[a - 14, 256 + b], [a + 26, 252 - b]], '#6b4530', 7); S.blaze(80, 252, 46, 60 * p.fire, now, p.fire); } for (let n = 0; n < 30; n++) limb([[-500 + n * 42, 262], [-498 + n * 42 + Math.sin(now + n) * 2, 252 - RN[n] * 6]], '#7f7f45', 2); });
    },
    /** 两件衣服，分出一件 */
    share({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * (u > 0.8 ? 1.3 : 9)) * (u > 0.8 ? 0.5 : 0.8), k = ramp(u, 0.15, 0.85), done = k > 0.92; sky('day', v, now, { sun: [70, 36, 16], hills: ['#c2a58c', '#b08f6c'] }); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, '#7fb0ac'); X.ripples(204, 226, now, 'day', 0.5, 24); });
      lens(v, 1, () => { flat(228, '#d3b484'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 240 + RN[n + 40] * 50, 7, 2.2, '#b99a6c');
        person(done ? 'warm' : 'cold', 246 + t, 250, { face: -1, lean: 0.2, nod: done ? -0.1 : 0.35, h1: done ? [14, -52] : [10, -62], h2: done ? [18, -46] : [16, -58] });
        person(k > 0.05 ? 'giver2' : 'giver', 164, 250, { nod: lerp(0.45, 0.05, k), lean: 0.12 * k, h1: k > 0.05 ? [lerp(14, 60, k), -66 - Math.sin(k * 3.1) * 14] : [14, -50], h2: k > 0.05 ? [lerp(10, 46, k), -58] : [10, -46] });
        if (k > 0.05 && !done) { const x = lerp(182, 232, k), y = 186 - Math.sin(k * 3.1) * 14; poly([[x - 14, y], [x + 12, y - 4], [x + 18, y + 40], [x + 4, y + 46], [x - 16, y + 38]], '#7a5a8a'); poly([[x + 2, y - 2], [x + 12, y - 4], [x + 18, y + 40], [x + 4, y + 46]], '#5d4369'); } });
    },
    /** 门口：最低的仆人蹲下去解鞋带 */
    shoe({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 2.4); S.wash(['#c9a883', '#b8906a']); lens(v, 1, () => { box(-1600, 190, 3600, 60, '#a47c58'); for (let n = 0; n < 30; n++) box(-600 + RN[n] * 1600, 30 + RN[n + 30] * 140, 22, 3, 'rgba(90,50,36,.13)'); box(40, 84, 76, 158, '#6b4630', 3); box(48, 92, 60, 150, '#a9d0d4'); box(48, 208, 60, 34, '#cdb287'); flat(238, '#a5805c'); for (let n = -10; n < 20; n++) limb([[n * 74, 239], [(n * 74 - 200) * 1.5 + 200, 330]], 'rgba(70,40,30,.15)', 1.5);
        jar(330, 240, 1); X.basin(150, 268, 0.9, now); box(222, 222, 60, 26, '#7d5a3e', 3); box(218, 216, 68, 8, '#a87c50', 2); person('owner', 256, 250, { face: -1, sit: 1, seat: 32, h1: [18, -46], nod: 0.1 }); person('slave', 178, 254, { sit: 1, seat: 12, legs: 'cross', lean: lerp(0.3, 0.6, u), nod: 0.25, h1: [44, -9 + t * 1.4], h2: [40, -13 - t] });
        // 凉鞋和带子
        poly([[220, 252], [238, 252], [238, 255], [218, 255]], '#5a3626'); limb([[225, 251], [230, 244], [235, 251]], '#5a3626', 1.8); limb([[224, 246], [lerp(228, 218, u), lerp(243, 256 + t, u)]], '#6d4530', 1.8); });
    },
    /** 打谷场：扬起来，风来分 */
    thresh({ now, p }) {
      const v = cam(p, now), s = Math.sin(now * 2.1), up = Math.max(0, s); sky('dusk', v, now, { sun: [80, 138, 20], hills: ['#9a6a72', '#7f5560'] }); lens(v, 0.8, () => { flat(212, '#b58a54'); box(-10, 140, 118, 78, '#c9a070'); poly([[-22, 142], [48, 106], [120, 142]], '#7a4a3a'); box(34, 168, 34, 50, lerp(0, 1, p.burn) > 0.5 ? '#e8c06a' : '#4a332c', 2); });
      lens(v, 1, () => { flat(232, '#c9a062'); oval(210, 256, 190, 20, '#e0c084'); poly([[206, 260], [226, 238], [250, 230], [276, 240], [296, 260]], '#e6b84e'); for (let n = 0; n < 30; n++) oval(214 + RN[n] * 76, 252 - RN[n + 30] * 12 + 4, 2, 1.4, n % 2 ? '#f6d684' : '#c9963a');
        person('thresher', 168, 256, { lean: 0.22 - s * 0.2, nod: -0.1, h1: [36, -58 - up * 30], h2: [18, -48 - up * 22] }); const hx = 216, hy = 206 - s * 28; limb([[176, 222 - s * 12], [hx, hy]], '#7a5636', 3.6); for (const o of [-6, 0, 6]) limb([[hx - 2, hy + 1], [hx + 17, hy - 8 + o]], '#94703f', 2.4);
        for (let n = 0; n < 44; n++) { const u = wrap1(now * 0.55 + RN[n]), heavy = n % 2; if (heavy) oval(232 + RN[n + 50] * 34 + u * 8, 172 - Math.sin(Math.min(1, u * 1.5) * 1.6) * 30 + u * u * 92, 2, 1.6, '#f4cf6e'); else { const x = 236 + u * (150 + RN[n + 60] * 120), y = 166 - Math.sin(u * 2.4) * (34 + RN[n + 80] * 26) + u * 26; limb([[x, y], [x + 5, y - 2]], `rgba(255,240,196,${0.95 * (1 - u)})`, 1.5); } }
        if (p.burn > 0.02) S.blaze(376, 256, 54, 62 * p.burn, now, p.burn); });
    },
    court({ now, p }) {
      const v = cam(p, now), q = p.go, t = Math.sin(now * 2); A.audience(v, now, { night: 0.75, guests: 1 }); lens(v, 1, () => {
        person('herod', 330, 214, { face: -1, sit: 1, seat: 27, lean: 0.1 * (1 - q), h1: q > 0.05 ? [36, -62] : [20, -44] }); person('herodias', 378, 214, { face: -1, sit: 1, seat: 27, h1: [16, -50] });
        const x = lerp(152, 20, q), w = q > 0.01 && q < 0.99 ? now * 5 : null; person('baptist', x, 250, { face: q > 0.05 ? -1 : 1, step: w, h1: q > 0.05 ? [6, -46] : [36, -78 + t * 3], h2: q > 0.05 ? [2, -44] : undefined }); person('gsoldier', lerp(66, x + 34, ramp(q, 0, 0.15)), 254, { face: q > 0.05 ? -1 : 1, step: w, h1: q > 0.05 ? [26, -66] : [14, -50] }); if (q > 0.05) person('tguard', x - 40, 254, { face: -1, step: w, h1: [14, -50] });
      });
    },
    cell({ now, p }) {
      const v = cam(p, now); A.prison(v, now, { open: 1 - p.shut, torch: lerp(1, 0.45, p.shut) }); lens(v, 1, () => { X.A.matt(176, 246, 1, 0, 'night'); person('baptist', 176, 244, { sit: 1, seat: 10, legs: 'cross', nod: 0.15, h1: [20, -30], h2: [14, -26] }); });
    },
    /** 一代一代往上数：每个人的手搭在儿子的肩上 */
    names({ now, p }) {
      const v = cam(p, now), W = ['josephn', 'heli', 'man', 'brother2', 'elder', 'man2', 'brother', 'davidking', 'boaz', 'man', 'brother2', 'judah', 'jacob', 'isaac', 'abraham', 'elder', 'brother', 'man2', 'noah', 'man', 'elder', 'brother2', 'brother', 'abel', 'adam'];
      sky('dusk', v, now, { sun: [250, 142, 22], hills: ['#7d4f70', '#5f4062'] }); lens(v, 1, () => { const y = (x) => 240 - 6 * Math.sin(x * 0.008), q = [[-1500, 1100]]; for (let x = -1500; x <= 2600; x += 25) q.push([x, y(x) - 2]); q.push([2600, 1100]); poly(q, '#7a5a58');
        fade(0.8, () => { poly([[700, 240], [800, 178], [868, 126], [960, 122], [1020, 170], [1120, 240]], '#6b4a62'); put(914, 126, 1.1, () => { poly([[-66, 0], [-74, -26], [74, -26], [66, 0]], '#4a2f33'); box(-48, -48, 96, 24, '#5d3b38'); poly([[-56, -46], [0, -64], [56, -46]], '#3f282e'); box(-7, -42, 14, 16, '#f0b46a'); }); }); S.tree(1262, 240, 1.7, '#4f7a4a', '#3a6040'); for (const [a, b] of [[1238, 100], [1276, 88], [1296, 118]]) oval(a, b, 4, 4, '#d9664a');
        W.forEach((w, i) => { const x = 100 + i * 46; if (Math.abs(x - p.cx) > 640) return; person(w, x, y(x) + 6, { k: 0.95, face: -1, h1: i ? [31, -76 + Math.sin(now * 0.9 + i) * 0.6] : [16, -46], breath: Math.sin(now + i) * 0.4, rim: 0.25, rimC: LIGHT.rim }); });
        X.jesus(48, y(48) + 6, now, { h: 102 }); });
    },
    leave({ now, p, B }) {
      const v = cam(p, now); X.desert(v, now, { time: 'dusk', wind: 1 }); lens(v, 1, () => { for (let n = 0; n < 14; n++) { const x = -90 + n * 26; if (x < p.x - 14) oval(x, 254 + (n % 2) * 5, 5, 1.8, 'rgba(110,64,48,.45)'); } X.jesus(p.x, 250, now, { h: 100, lean: Math.abs(p.x - B.p.x) > 1 ? 0.14 : 0 }); S.dust(262, now, 0.16); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
