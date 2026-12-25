// 尼希米记第 2 章「讲成故事」：王问他为什么愁；两封信；夜里骑着牲口看断墙；「我们起来建造吧」
import { lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';
import { NEH_FOLK, nehemiahStage } from './nehemiah-stage.js';

const EXTRA = { ...PERSIA_FOLK, ...NEH_FOLK, ahas: FOLK.artaxerxes, queenp: { ...FOLK.vashti, cloth: '#3f7a8f', top: '#3f7a8f', shade: '#2e5c6d' }, governorw: { ...FOLK.elder, cloth: '#6f5a8f', top: '#6f5a8f', shade: '#54436f', sash: '#e0b060', turban: '#e6d3a0', wrap: 0 } };
const C = { cx: 200, cy: 144, z: 1 };
const HA = { ...C, cup: 0, sad: 0, look: 0, ask: 0, pray: 0, talk: 0, bow: 0, drink: 0 };
const WN = { ...C, mx: -260, on: 1, touch: 0, nx: 0 };
const PL = { ...C, talk: 0, lift: 0, up: 0, hush: 0 };
const START = {
  hall: HA, hallFear: { ...HA, cup: 1, sad: 1, look: 1 }, hallAsk: { ...HA, cup: 1, sad: 1, look: 1 }, hallPray: { ...HA, cup: 1, sad: 1, look: 1 }, hallGo: { ...HA, cup: 1, look: 1, talk: 1 },
  yard: { ...C, k: 0 }, past: { cx: 230, cy: 130, z: 1 }, hallBreath: { ...HA, cup: 1, sad: 1, look: 1, cx: 262, cy: 146, z: 1.6 }, desk: { cx: 200, cy: 170, z: 1.5, seal: 0 }, forest: { cx: 160, cy: 110, z: 0.8, fell: 0 },
  road: { cx: 260, cy: 140, z: 0.9, go: 0 }, office: { ...C, give: 0 }, terrace: { cx: 160, cy: 130, z: 0.9, turn: 0 }, map: { cx: 200, cy: 130, z: 1, go: 0 },
  arrive: { cx: 60, cy: 130, z: 0.85, mx: -200 }, street: { ...C, nx: 40 }, night: { ...C, out: 0 }, hooves: { cx: -160, cy: 200, z: 1.9, mx: -170 },
  valley: { cx: 80, cy: 130, z: 0.8, mx: -190 }, stones: { cx: 160, cy: 110, z: 1.5, mx: 30 }, dung: { ...WN, cx: 40, cy: 140, z: 0.9 }, touch: { ...WN, mx: 118, on: 0, nx: 208, cx: 200, cy: 160, z: 1.3 }, pool: { cx: 80, cy: 140, z: 0.85, mx: -170, on: 1 }, stand: { cx: 200, cy: 160, z: 1.6, mx: 96, on: 0 }, climb: { cx: 60, cy: 150, z: 1.1, mx: 130 }, back: { ...WN, cx: 200, cy: 140, z: 1, mx: 30 },
  square: PL, squareNear: { ...PL, cx: 180, cy: 170, z: 2, talk: 1 }, tell: { cx: 200, cy: 150, z: 1.8, k: 0 }, bend: { cx: 160, cy: 180, z: 1.9, lift: 0 }, rise: { ...PL, talk: 0 },
  out: { cx: 40, cy: 140, z: 0.85, laugh: 0, point: 0, nx: 236, nf: -1, ans: 0, b: 0.06 }, outNear: { cx: -20, cy: 160, z: 1.6, laugh: 1, point: 0, nx: 236, nf: -1, ans: 0, b: 0.06 }, answer: { cx: 220, cy: 160, z: 1.7, laugh: 0, point: 1, nx: 236, nf: -1, ans: 0, b: 0.06 }, first: { cx: 200, cy: 180, z: 1.7, laugh: 0, point: 0, nx: 246, nf: -1, ans: 0, b: 0.06 },
};
export const BEATS = chain(START, [
  ['四个月过去了', 'yard', 7, { k: 1, cx: 220, cy: 150, z: 1.2 }],
  ['他拿起酒来，递给王', 'hall', 8, { cx: 262, cy: 146, z: 1.2, cup: 1 }],
  ['脸上不能有愁容', 'hall', 7, { cx: 110, cy: 146, z: 1.25, cup: 1 }],
  ['他没有藏住', 'hallFear', 6, { cx: 244, cy: 156, z: 2.5, look: 0 }],
  ['王没有喝', 'hallFear', 7, { cx: 322, cy: 140, z: 2.2, look: 1 }],
  ['一定是你心里有愁事', 'hallFear', 6, { cx: 288, cy: 146, z: 1.6, ask: 1 }],
  ['非常害怕', 'hallFear', 8, { cx: 220, cy: 134, z: 0.72, ask: 0, sad: 1.4 }],
  ['愿王万岁', 'hallAsk', 6, { cx: 262, cy: 150, z: 1.5, bow: 1 }],
  ['我怎么能不满面愁容呢', 'hallAsk', 8, { cx: 240, cy: 152, z: 2.1, bow: 0, talk: 1 }],
  ['他没有说那座城叫什么名字', 'map', 7, { cx: 200, cy: 130, z: 1.3, go: 1 }],
  ['那你要求什么', 'hallPray', 7, { cx: 306, cy: 142, z: 1.9, ask: 1 }],
  ['等的就是这一句', 'past', 6, { cx: 210, cy: 170, z: 1.7 }],
  ['我就向天上的上帝祈祷', 'hallBreath', 7, { cx: 244, cy: 146, z: 3, pray: 1 }],
  ['求王派我到犹大', 'hallBreath', 8, { cx: 268, cy: 150, z: 1.6, pray: 0, talk: 1, sad: 0 }],
  ['王后坐在王的旁边', 'hallGo', 6, { cx: 378, cy: 140, z: 1.8, talk: 0 }],
  ['什么时候回来？」', 'hallGo', 7, { cx: 300, cy: 146, z: 1.3, ask: 1 }],
  ['尼希米给了王一个日期', 'hallGo', 6, { cx: 244, cy: 156, z: 2.2, ask: 0, talk: 1 }],
  ['他没有谢了恩就退下去', 'hallGo', 6, { cx: 256, cy: 140, z: 0.85, talk: 0 }],
  ['他要一封信', 'desk', 8, { cx: 206, cy: 178, z: 2.3 }],
  ['替王看管园林的亚萨', 'forest', 8, { cx: 220, cy: 130, z: 1, fell: 1 }],
  ['王都答应了', 'desk', 7, { cx: 236, cy: 180, z: 1.7, seal: 1 }],
  ['王派了军官和骑兵', 'road', 9, { cx: 130, cy: 150, z: 1.15, go: 1 }],
  ['他就把王的信交上去', 'office', 7, { cx: 216, cy: 158, z: 1.6, give: 1 }],
  ['一个是和伦人参巴拉', 'terrace', 8, { cx: 200, cy: 150, z: 1.4 }],
  ['他们不高兴，只为一件事', 'terrace', 7, { cx: 214, cy: 156, z: 2.2, turn: 1 }],
  ['他到了耶路撒冷', 'arrive', 8, { cx: 190, cy: 140, z: 1, mx: 120 }],
  ['人们看着这个从王宫里来的人', 'street', 8, { cx: 200, cy: 156, z: 1.3, nx: 200 }],
  ['在一个夜里，他起来了', 'night', 7, { cx: 270, cy: 160, z: 1.5, out: 1 }],
  ['蹄子踩在石头上', 'hooves', 7, { cx: 74, cy: 196, z: 1.9, mx: 70 }],
  ['沿着墙走', 'valley', 9, { cx: 190, cy: 130, z: 0.9, mx: 210 }],
  ['现在他自己看见了', 'stones', 8, { cx: 200, cy: 170, z: 1.5, mx: 60 }],
  ['他到了粪厂门', 'dung', 8, { cx: 210, cy: 140, z: 1.1, mx: 118 }],
  ['手指黑了', 'touch', 7, { cx: 226, cy: 176, z: 3, touch: 1 }],
  ['再往前是泉门和王池', 'pool', 8, { cx: 190, cy: 154, z: 1.15, mx: 96 }],
  ['他下来，站在石头堆前面', 'stand', 8, { cx: 210, cy: 128, z: 0.8 }],
  ['他没有就这样回去', 'climb', 9, { cx: 280, cy: 130, z: 0.95, mx: 400 }],
  ['官员们不知道他去了哪里', 'back', 7, { cx: 260, cy: 150, z: 1.2, mx: 300 }],
  ['后来，他把人叫到一起', 'square', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['我们现在遭的难', 'square', 7, { cx: 224, cy: 156, z: 1.6, talk: 1 }],
  ['他说的是我们', 'squareNear', 6, { cx: 252, cy: 158, z: 2.5 }],
  ['不要再受羞辱了', 'squareNear', 7, { cx: 190, cy: 140, z: 0.95, talk: 1.6 }],
  ['大家看着那些石头', 'squareNear', 6, { cx: 100, cy: 172, z: 1.7, talk: 0, hush: 1 }],
  ['王的那只酒杯', 'tell', 8, { cx: 200, cy: 140, z: 1.2, k: 1 }],
  ['搬起了一块石头', 'bend', 7, { cx: 150, cy: 182, z: 2.1, lift: 1 }],
  ['我们起来建造吧', 'rise', 8, { cx: 180, cy: 140, z: 1, up: 1 }],
  ['他们嘲笑这些搬石头的人', 'out', 8, { cx: -10, cy: 150, z: 1.2, laugh: 1 }],
  ['你们做的这是什么事', 'outNear', 6, { cx: -20, cy: 156, z: 2, point: 0 }],
  ['下一句就不好笑了', 'outNear', 7, { cx: 24, cy: 152, z: 2.4, laugh: 0, point: 1 }],
  ['这句话能要人的命', 'desk', 8, { cx: 200, cy: 184, z: 2.8, seal: 0 }],
  ['王的信就在尼希米手里', 'answer', 7, { cx: 230, cy: 176, z: 2.7 }],
  ['天上的上帝会使我们成功', 'answer', 8, { cx: 220, cy: 136, z: 1.2, ans: 1 }],
  ['你们在耶路撒冷没有份', 'answer', 7, { cx: 130, cy: 140, z: 0.9, ans: 1 }],
  ['第一块石头已经放好了', 'first', 8, { cx: 156, cy: 190, z: 1.9, nx: 222 }],
  ['墙外的三个人没有走', 'first', 7, { cx: 60, cy: 130, z: 0.7 }],
]);

const sets = (K) => {
  const S = bibleStage(K, EXTRA), E = estherStage(S, K), J = nehemiahStage(S, K), { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S;
  const moving = (p, B, key) => Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2, stride = (p, B, key, now) => (moving(p, B, key) ? now * 7 : null);
  const hall = ({ now, p }) => {
    const v = cam(p, now); E.hall(v, now);
    lens(v, 1, () => {
      for (const [w, x] of [['noble', 60], ['noble2', 106], ['memucan', 12]]) person(w, x, 233, { k: 0.95, face: 1, breath: Math.sin(now + x) * 0.5 }); E.guard(-60, 231, { k: 0.95 }); person('youth2', 154, 232, { k: 0.93, h1: [17, -46], h2: [20, -44] }); E.wineJar(172, 206, 0.6);
      const kx = HALL.seat, ky = HALL.dais, q = p.cup, give = Math.min(1, q);
      person('queenp', HALL.queen, HALL.dais, { face: -1, sit: 1, seat: 27, nod: p.ask * 0.06, breath: Math.sin(now * 1.1) * 0.5 });
      const own = give > 0.85, kh = own ? [27, -48] : [lerp(20, 33, give), lerp(-34, -50, give)];
      person('ahas', kx, ky, { k: 1.06, face: -1, sit: 1, seat: 29, lean: 0.12 * p.look, nod: 0.04 + 0.08 * p.look, h1: kh, h2: p.ask ? [lerp(12, 36, p.ask), lerp(-30, -62 + Math.sin(now * 2) * 2, p.ask)] : null, breath: Math.sin(now * 1.2) * 0.5 });
      if (own) E.goblet(kx - kh[0] * 1.06, ky + kh[1] * 1.06 + 1, 1.05, 0);
      const sad = p.sad, t = p.talk, pr = p.pray, j = sad > 1 ? Math.sin(now * 22) * 0.8 : 0, hold = [lerp(24, 40, give), lerp(-52, -68, give)];
      person('nehemiah', 246, 233, { k: 1.04, face: 1, lean: 0.5 * p.bow + 0.05 * sad, nod: 0.08 + 0.34 * Math.min(1, sad) * (1 - 0.6 * t) + 0.3 * p.bow + 0.12 * pr, h1: !own ? hold : pr ? [lerp(8, 13, pr), lerp(-40, -54, pr)] : t ? [lerp(8, 27, t), lerp(-42, -58 + Math.sin(now * 2) * 2, t)] : sad ? [14 + j, -45] : null, h2: own && (pr || (sad && !t)) ? [pr ? 10 : 10 - j, pr ? -52 : -43] : null, breath: Math.sin(now * (sad ? 2.4 : 1.3)) * (0.5 + 0.5 * sad) });
      if (!own) E.goblet(246 + hold[0] * 1.04, 233 + hold[1] * 1.04 + 1, 1.05, 0);
    });
    if (p.pray > 0.02) E.dim(0.3 * p.pray);
  };
  const night = 'night';
  /** 山坡上的断墙，下面是溪谷里的路 */
  const slope = (v, now) => { J.backdrop(v, now, night, 'out', 130); const t = J.tone(night);
    lens(v, 0.8, () => { J.city(v, 0.8, 96, { time: night, ruin: 0.55, lit: 0.12, u: 0.55 }); poly([[-1600, 104], [2000, 104], [2000, 700], [-1600, 700]], t('#a08a66')); J.run(v, 0.8, { foot: 112, u: 0.62, build: 0, time: night });
      for (let n = -14; n < 26; n++) { const x = n * 46 + RN[(n + 40) % 90] * 26, y = 126 + RN[(n + 60) % 90] * 74, k = 0.5 + (y - 112) / 110; J.stone(x, y, k, t('#a8927a'), t('#8d7864')); } for (let n = -9; n < 18; n++) J.pile(n * 70 + 14, 118 + (n % 2 ? 8 : 0), 44, 18, t, n + 30); });
    lens(v, 1, () => { S.ridge(230, 9, t('#b39b76'), 0.02, 2); for (let n = -10; n < 18; n++) S.bush(n * 66 + 20, 238, 0.5 + RN[(n + 30) % 90] * 0.3, t('#75824f')); S.flat(238, t('#bda47c')); }); };
  const few = (x, y, now, go) => { person('youth', x - 74, y, { k: 0.97, step: go ? now * 7 : null }); person('hanani', x - 112, y + 3, { k: 0.97, step: go ? now * 7 + 1.5 : null }); };
  const ride = (p, B, x, y, now, o) => { const go = moving(p, B, 'mx') ? 1 : 0; few(x, y, now, go); J.mule('nehemiah', x, y + 4, now, { go, o }); };
  const wallNight = ({ now, p, B }) => { const v = cam(p, now); J.wall(v, now, { time: night, build: 0 }); lens(v, 1, () => { if (p.on) ride(p, B, p.mx, 242, now, { nod: -0.05 }); else { few(p.mx + 10, 242, now, 0); S.donkey(p.mx, 246, 1.42, now); const q = p.touch; person('nehemiah', p.nx, 240, { k: 1.04, h1: [lerp(8, 27, q), lerp(-42, -57, q)], nod: 0.1 }); if (q > 0.6) for (const [a, b] of [[27, -58], [30, -55], [25, -54]]) oval(p.nx + a * 1.04, 240 + b * 1.04, 1.8, 1.8, '#1d181b'); } }); J.night(night, 0.14); };
  const poolSet = ({ now, p, B }) => { const v = cam(p, now), t = J.tone(night); J.wall(v, now, { time: night, build: 0, rubble: 1 });
    lens(v, 1, () => { oval(20, 268, 190, 17, t('#cbb08a')); oval(20, 268, 178, 14, '#26396e'); limb([[30, 264], [90, 264]], 'rgba(230,232,250,.5)', 2.4); limb([[44, 271], [76, 271]], 'rgba(230,232,250,.35)', 2); J.pile(300, 246, 250, 130, t, 9); J.pile(238, 250, 130, 56, t, 21); J.beam(262, 200, 84, -0.5, t('#2f2628'), t('#1f181b')); if (p.on) ride(p, B, p.mx, 242, now, { nod: 0.05 }); else { S.donkey(p.mx - 60, 246, 1.42, now); person('youth', p.mx - 130, 242, {}); person('nehemiah', p.mx + 34, 244, { k: 1.04, nod: -0.12, h1: [9, -44], h2: [6, -42], breath: Math.sin(now * 1.3) * 0.8 }); } }); J.night(night, 0.12); };
  const PEOPLE = [['priestj', 176], ['nobleman', 138], ['official', 100], ['mason', 60], ['woman2', 22], ['porter', -18], ['mason2', -56], ['man', -96], ['levite', -136]];
  const square = ({ now, p }) => { const v = cam(p, now); J.plaza(v, now, { build: 0, gate: 'burnt' });
    lens(v, 1, () => { PEOPLE.forEach(([w, x], i) => person(w, x, 240 + (i % 3) * 6, { face: 1, k: 1, nod: 0.32 * p.hush, breath: Math.sin(now * 1.2 + i) * 0.6, h1: p.up ? [lerp(8, 22, p.up), lerp(-42, -96 + Math.sin(now * 5 + i) * 5, p.up)] : null, h2: p.up && i % 2 ? [lerp(4, 14, p.up), lerp(-42, -90, p.up)] : null })); J.pile(216, 246, 40, 22, undefined, 4); J.stone(214, 252, 0.9, '#a8927a', '#8d7864');
      const t = Math.min(1, p.talk), wide = Math.max(0, p.talk - 1); person('nehemiah', 262, 243, { face: -1, k: 1.05, nod: -0.03, h1: t ? [lerp(8, 28, t), lerp(-42, -62 - 24 * wide + Math.sin(now * 2) * 3, t)] : null, h2: wide ? [-20, -72] : null, breath: Math.sin(now * 1.4) * 0.7 }); person('hanani', 306, 241, { face: -1 }); person('youth', 340, 244, { face: -1 }); }); };
  const outside = ({ now, p, B }) => { const v = cam(p, now); J.wall(v, now, { build: p.b, time: 'day' });
    lens(v, 1, () => { const L = p.laugh, T = (o) => Math.sin(now * 9 + o) * L; [['geshem', -104, 0], ['tobiah', -56, 2], ['sanballat', -6, 4]].forEach(([w, x, o], i) => person(w, x, 242 + (i === 1 ? 5 : 0), { k: 1.04, face: 1, lean: -0.1 * L + 0.02 * T(o), nod: -0.16 * L + 0.05 * T(o), breath: T(o) * 1.4, h1: i === 2 && p.point ? [lerp(8, 34, p.point), lerp(-42, -72, p.point)] : L ? [lerp(8, 14, L), lerp(-42, -46, L)] : null, h2: i === 1 && L ? [lerp(4, 30, L), lerp(-42, -66, L)] : null }));
      S.donkey(-168, 246, 1.2, now, { load: 1 });
      J.stone(120, 240, 1.25); J.stone(150, 240, 1.25, '#e8d2a8', '#cbb082'); J.stone(135, 220, 1.25);
      J.kneel('mason', 184, 242, { face: -1, lean: 0.24, nod: 0.12, h1: [30, -56], h2: [26, -52] }); person('porter', 392, 240, { face: -1, h1: [18, -44], h2: [14, -42] }); J.stone(372, 206, 0.9);
      const a = p.ans, st = stride(p, B, 'nx', now); person('nehemiah', p.nx, 244, { face: st !== null ? -1 : p.nf, k: 1.05, step: st, nod: a ? -0.06 : 0.12, h1: a ? [lerp(16, 24, a), lerp(-46, -78, a)] : [16, -46], breath: Math.sin(now * 1.4) * 0.7 }); if (p.point && a < 0.5) J.letter(p.nx - 19, 193, 0.95, 0, 0.5); }); };
  return {
    hall, hallFear: hall, hallAsk: hall, hallPray: hall, hallGo: hall, hallBreath: hall, dung: wallNight, touch: wallNight, back: wallNight, pool: poolSet, stand: poolSet, square, squareNear: square, rise: square, out: outside, outNear: outside, answer: outside, first: outside,
    /** 宫里的花园，花开了 */
    yard({ now, p }) { const v = cam(p, now); E.garden(v, now, { time: 'day', lit: 0 }); lens(v, 1, () => { for (const x of [60, 200]) { S.tree(x, 232, 1.05, '#e8a6b0', '#d98c9c'); } for (let n = 0; n < 14; n++) { const u = (((now * 0.07 + RN[n]) % 1) + 1) % 1; oval(20 + RN[n + 20] * 300 + Math.sin(now + n) * 8, 110 + u * 130, 2.4, 1.6, '#f3c2c9', now + n); } person('nehemiah', 268, 246, { k: 1.03, nod: 0.24, h1: [22, -50], h2: [18, -46] }); E.wineJar(292, 212, 0.8); }); },
    past({ now, p }) { const v = cam(p, now); E.garden(v, now, { time: 'night', lit: 0 }); lens(v, 1, () => { J.kneel('nehemiah', 210, 246, { k: 1.05, face: -1, nod: 0.3, lean: 0.12, h1: [17, -66], h2: [14, -63], breath: Math.sin(now * 1.3) * 0.8 }); }); },
    /** 他心里的那座城：酒杯上面的影子 */
    map({ now, p }) { const v = cam(p, now); J.wall(v, now, { time: 'dusk', build: 0, view: 'out' }); lens(v, 1, () => { for (const [x, h] of [[118, 30], [160, 38], [200, 28]]) { g.beginPath(); g.moveTo(x - 15, 246); g.lineTo(x - 15, 246 - h * 0.6); g.quadraticCurveTo(x - 13, 246 - h, x, 246 - h); g.quadraticCurveTo(x + 13, 246 - h, x + 15, 246 - h * 0.6); g.lineTo(x + 15, 246); g.closePath(); g.fillStyle = '#a07a72'; g.fill(); limb([[x + 6, 246 - h * 0.8], [x + 9, 248]], '#7f5d5c', 5); } for (let n = 0; n < 9; n++) S.bush(78 + n * 18, 250, 0.24, '#8a7a58'); }); J.night('dusk', 0.12); },
    /** 书记写信；王的印 */
    desk({ now, p }) { const v = cam(p, now); E.hall(v, now, { queen: 0, seat: false }); lens(v, 1, () => { const q = p.seal, X = 210; box(X - 70, 200, 140, 8, '#8a5434', 2); limb([[X - 70, 201], [X + 70, 201]], '#f0b451', 2); for (const u of [-62, 56]) box(X + u, 208, 7, 32, '#6d3f28'); person('scribe', X - 46, 240, { sit: 1, seat: 26, lean: 0.28, nod: 0.2, h1: [44 + Math.sin(now * 5) * 3 * (1 - q), -46 + Math.cos(now * 9) * (1 - q)], h2: [30, -43] });
      if (q < 0.5) { E.scroll(X + 6, 192, 0.85, 1); limb([[X - 1, 192], [X + 8, 176]], '#5a3626', 1.8); } else { J.letter(X - 4, 194, 1.1, 0, 0.1); J.letter(X + 26, 194, 1.1, 0, -0.1); }
      if (q > 0.02) { person('nehemiah', 292, 242, { face: -1, k: 1.03, lean: 0.12, nod: 0.12, h1: [lerp(8, 44, q), lerp(-40, -46, q)] }); } oval(X + 52, 198, 8, 3, '#c98a3c'); box(X + 46, 190, 12, 8, '#c2713f', 2); }); },
    forest({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { hills: ['#a9b89c', '#7f9a78'], sun: null, y: 190 }); lens(v, 0.6, () => { J.span(v, 0.6, 62, (x, n) => E.cypress(x, 216, 1.1 + RN[((n % 50) + 50) % 50] * 0.4, '#5f9170', '#477558')); S.flat(214, '#93ab74'); }); lens(v, 1, () => { S.flat(230, '#a9b982'); for (const [x, k] of [[-150, 1.5], [-40, 1.8], [330, 1.7], [450, 1.5]]) { box(x - 9 * k, 120, 18 * k, 116, '#7a4f38', 3); box(x + 2 * k, 120, 7 * k, 116, '#5f3b2a', 2); for (const [u, w, r] of [[-34, 110, 30], [34, 106, 30], [0, 84, 36], [-14, 116, 28], [20, 122, 28]]) oval(x + u * k * 0.8, w - 20 * (k - 1), r * k * 0.9, r * 0.6 * k * 0.9, u ? '#3f7050' : '#4f8560'); }
      for (let n = 0; n < 5; n++) J.beam(180 + (n > 2 ? 0 : 0), 236 - n * 11, 120 - n * 4, 0); person('youth2', 92, 242, { k: 1, lean: 0.3 * p.fell, h1: [30, -50], h2: [26, -46] }); person('porter', 268, 242, { face: -1, lean: 0.3 * p.fell, h1: [30, -50], h2: [26, -46] }); J.beam(180, 188, 132, 0); }); },
    /** 骑兵护送，过大河 */
    road({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 128, 17], hills: ['#b08a92', '#a07a78'], y: 180 }); lens(v, 0.7, () => { S.ridge(206, 14, '#d0a478', 0.012, 2); box(-1600, 208, 3600, 22, '#6fa6b4'); for (let n = -14; n < 24; n++) limb([[n * 54 + Math.sin(now + n) * 5, 214 + (n % 3) * 4], [n * 54 + 22 + Math.sin(now + n) * 5, 214 + (n % 3) * 4]], 'rgba(240,248,250,.5)', 1.8); for (const x of [-190, -20, 210, 420]) S.palm(x, 212, 0.62, now); }); lens(v, 1, () => { S.flat(230, '#e0bd8c'); const x0 = lerp(300, 70, p.go), c = 0.92;
      [[0, 'horseman'], [150, 'nehemiah'], [262, 'horseman'], [366, 'horseman'], [470, 'horseman']].forEach(([o, w], i) => { const x = x0 + o - 40, b = Math.sin(now * 9 + i) * 1.2; put(x, 246 + (i % 2) * 5, 1, () => { S.steed(0, 0, c, now, i === 1 ? '#c99a6a' : ['#8a5a40', '#f0e8da', '#6b4a3c'][i % 3], i === 1 ? '#a67a4e' : ['#6d4430', '#d3c8b8', '#533728'][i % 3]); person(w, -2, -40 + b, { k: 0.95, sit: 1, seat: 16, h1: w === 'horseman' ? [17, -58] : [25, -36] }); if (w === 'horseman') J.spear(15, -96 + b, 104); }, 0, -1); }); for (let n = 0; n < 10; n++) oval(x0 + n * 60 + ((now * 30) % 60), 252, 22, 4, 'rgba(240,214,170,.4)'); }); },
    office({ now, p }) { const v = cam(p, now); wash(['#8f6a5a', '#c99c72', '#e8cfa0']); lens(v, 0.7, () => { for (const x of [-420, -260, -100, 60, 220, 380, 540, 700]) { box(x, 60, 110, 170, '#a9d3d2', 4); S.palm(x + 60, 226, 0.7, now); } J.span(v, 0.7, 160, (x) => E.column(x + 40, 236, 236, 17)); }); lens(v, 1, () => { S.flat(230, '#c49a72'); limb([[-1600, 231], [2000, 231]], '#8a5a48', 3); box(262, 226, 160, 16, '#a8433a', 2); box(300, 190, 50, 46, '#8a5434', 4); person('governorw', 322, 236, { face: -1, sit: 1, seat: 44, k: 1.04, h1: [lerp(24, 46, p.give), lerp(-58, -66, p.give)], lean: 0.1 * p.give }); person('nehemiah', 210, 242, { k: 1.04, lean: 0.1 * p.give, h1: [lerp(16, 44, p.give), lerp(-48, -66, p.give)] }); J.letter(lerp(232, 262, p.give), lerp(190, 172, p.give), 1.05, 0, 0.3); for (const x of [110, 150]) { person('horseman', x, 240, { h1: [15, -58] }); J.spear(x + 15, 192, 106); } person('scribe', 384, 240, { face: -1, h1: [16, -46] }); }); },
    /** 参巴拉的露台，看得见南边的山 */
    terrace({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [90, 140, 18], hills: ['#8a5a74', '#6f4a66'] }); lens(v, 0.6, () => { S.ridge(214, 16, '#5f4358', 0.014, 1); }); lens(v, 1, () => { S.flat(230, '#8f6250'); box(-1600, 196, 3600, 8, '#c99a78'); for (let n = -30; n < 50; n++) box(n * 26, 204, 11, 26, '#b08064', 3); box(330, 20, 500, 212, '#a87058'); box(320, 10, 520, 14, '#c99a78'); box(368, 84, 60, 146, '#3f2438'); poly([[368, 84], [398, 84], [388, 228], [368, 228]], '#7a2f4a'); S.oil(300, 194, 1.2, now, 1); const t = p.turn;
      person('sanballat', 180, 240, { k: 1.06, face: -1, nod: -0.02, h1: [9, -45], h2: [6, -42], breath: Math.sin(now * 1.8) * 0.9 }); person('tobiah', 236, 243, { k: 1.03, face: -1, lean: 0.12 * t, h1: [lerp(8, 30, t), lerp(-42, -64 + Math.sin(now * 3) * 3, t)] }); J.letter(t < 0.5 ? 228 : 205, lerp(200, 180, t), 0.8, 0.9, 0.2); }); },
    arrive({ now, p, B }) { const v = cam(p, now), go = moving(p, B, 'mx') ? 1 : 0; J.wall(v, now, { time: 'dusk', build: 0 }); lens(v, 1, () => { J.mule('nehemiah', p.mx, 246, now, { go }); for (const [o, w] of [[-90, 'horseman'], [-134, 'horseman'], [-178, 'youth'], [-216, 'hanani']]) { person(w, p.mx + o, 244, { step: go ? now * 7 + o : null, h1: w === 'horseman' ? [15, -58] : null }); if (w === 'horseman') J.spear(p.mx + o + 15, 190, 106); } person('elder', 296, 238, { face: -1 }); person('woman', 338, 240, { face: -1 }); person('child', 318, 243, { face: -1, k: 0.56 }); }); J.night('dusk'); },
    street({ now, p, B }) { const v = cam(p, now); J.street(v, now, { time: 'day', ruin: 0.75 }); lens(v, 1, () => { [['woman2', 20, 1], ['man2', 78, 1], ['nobleman', 292, -1], ['official', 332, -1], ['woman', 380, -1]].forEach(([w, x], i) => person(w, x, 234, { k: 0.97, face: p.nx > x ? 1 : -1, nod: 0.03, breath: Math.sin(now + i) * 0.5, h1: i === 2 ? [27, -58] : null })); person('child', 112, 238, { k: 0.55, face: p.nx > 112 ? 1 : -1 }); person('nehemiah', p.nx, 246, { k: 1.05, step: stride(p, B, 'nx', now), nod: -0.04 }); }); },
    /** 半夜从屋里出来 */
    night({ now, p }) { const v = cam(p, now), q = p.out; J.street(v, now, { time: night, ruin: 0.7, lit: 0 }); lens(v, 1, () => { if (q < 0.99) glow(318, 190, 60, 0.4 * (1 - q)); person('youth', 196, 242, { nod: 0.05 }); person('hanani', 160, 245, {}); S.donkey(240, 246, 1.42, now, { face: -1 }); person('nehemiah', lerp(318, 292, q), lerp(228, 243, q), { face: -1, k: 1.04, step: q > 0.02 && q < 0.98 ? now * 6 : null, h1: [22, -52] }); }); J.night(night, 0.14); },
    hooves({ now, p, B }) { const v = cam(p, now), t = J.tone(night); J.street(v, now, { time: night, ruin: 1, lit: 0 }); lens(v, 1, () => { ride(p, B, p.mx, 244, now); for (let n = 0; n < 16; n++) oval(-240 + n * 34, 254 + (n % 3) * 7, 8, 3, t('#a8927a')); }); J.night(night, 0.1); },
    valley({ now, p, B }) { const v = cam(p, now); slope(v, now); lens(v, 1, () => ride(p, B, p.mx, 246, now, { nod: -0.18 })); J.night(night, 0.1); },
    stones({ now, p, B }) { const v = cam(p, now); slope(v, now); lens(v, 1, () => { ride(p, B, p.mx + 120, 246, now, { nod: -0.25 }); J.stone(262, 256, 1.5, J.tone(night)('#a8927a'), J.tone(night)('#8d7864')); J.pile(310, 254, 70, 34, J.tone(night), 2); }); J.night(night, 0.1); },
    climb({ now, p, B }) { const v = cam(p, now); slope(v, now); lens(v, 1, () => { const x = p.mx, y = lerp(250, 206, ramp(x, 130, 400)); poly([[60, 262], [470, 200], [900, 196], [900, 330], [60, 330]], J.tone(night)('#bda47c')); put(x, y, 1, () => ride(p, B, 0, 0, now, { nod: -0.1 }), -0.13); }); J.night(night, 0.1); },
    /** 他讲给大家听的：王的手和酒杯 */
    tell({ now, p }) { const v = cam(p, now); E.hall(v, now); lens(v, 1, () => { S.above(236, 210, 0.55 * p.k, now); person('queenp', HALL.queen, HALL.dais, { face: -1, sit: 1, seat: 27 }); person('ahas', HALL.seat, HALL.dais, { k: 1.06, face: -1, sit: 1, seat: 29, h1: [27, -48], h2: [36, -64] }); E.goblet(HALL.seat - 28.6, 164, 1.05, 0); person('nehemiah', 236, 234, { k: 1.04, h1: [26, -58], nod: 0.1 }); }); },
    bend({ now, p }) { const v = cam(p, now), q = p.lift; J.plaza(v, now, { build: 0, gate: 'burnt' }); lens(v, 1, () => { [['official', 30], ['woman2', 74], ['nobleman', 262], ['priestj', 304]].forEach(([w, x], i) => person(w, x, 236, { k: 0.97, face: x < 150 ? 1 : -1, nod: 0.14, breath: Math.sin(now + i) * 0.5 })); J.pile(214, 244, 60, 30, undefined, 7); const h = [lerp(34, 23, q), lerp(-9, -58, q)]; person('mason', 150, 246, { k: 1.06, lean: lerp(1.05, -0.06, q), sit: 0.35 * (1 - q), seat: 34, h1: h, h2: [h[0] - 5, h[1] + 2] }); J.stone(150 + h[0] * 1.06 + 8, 246 + h[1] * 1.06 + 3, 1.05, '#b9a386', '#97836c'); fade(q, () => glow(182, 184, 40, 0.2)); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
