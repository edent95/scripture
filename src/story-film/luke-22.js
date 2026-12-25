// 路加福音第 22 章「讲成故事」：彼得说他准备好了；天亮以前，他三次说不认识。耶稣只画成一团光
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, SUPPER, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK, AUDIENCE, COUNCIL } from './acts-stage.js';

const EXTRA = {
  ...GOSPEL_FOLK, councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2,
  carrier: { ...FOLK.man, top: '#c9773f', cloth: '#c9773f', shade: '#a05a2c', sash: '#f0e2bd', beard: '#2a1c1a', turban: '#f0e2bd' },
  owner: { ...FOLK.elder, top: '#4f8a7a', cloth: '#4f8a7a', shade: '#3b6b5e', sash: '#e9c27a', wrap: '#efe4c8', band: '#4f8a7a' },
  slave: { ...FOLK.servant, top: '#c8b184', cloth: '#c8b184', shade: '#a08b62', sash: '#5a4a6f', gown: 1, beard: '#1d1518' },
  warm1: { ...FOLK.man, top: '#8a6a4a', cloth: '#8a6a4a', shade: '#694e35' }, warm2: { ...FOLK.brother2, top: '#6a7a5a', cloth: '#6a7a5a', shade: '#4f5c42' }, warm3: { ...FOLK.man2, top: '#8f5a5a', cloth: '#8f5a5a', shade: '#6c4242' },
};
const TABLE = { cx: 200, cy: 170, z: 1, lit: 1, bread: 1, cup: 1, gb: 0, gc: 0, br: 1, half: 0, piece: 0, up: 0, turn: 0, row: 0, hang: 0, sw: 0, jh: 1 };
const YARD = { cx: 200, cy: 160, z: 1, px: 142, sit: 1, pf: 1, turn: 0, mx: 420, mp: 0, two: 0, three: 0, fire: 1, look: 0, crow: 0, dawn: 0, low: 0 };
const START = {
  street: { cx: 200, cy: 150, z: 0.8, wx: 560, px: -160, arm: 0 }, streetIn: { cx: 200, cy: 150, z: 1, wx: 120, px: -10, arm: 0 }, morning: { cx: 180, cy: 150, z: 0.9, wx: 60, go: 0 },
  deal: { cx: 200, cy: 150, z: 0.9, jx: -70, bag: 0, dim: 0 }, lurk: { cx: 200, cy: 150, z: 0.9, go: 0 }, send: { cx: 200, cy: 150, z: 1.1, px: 170 },
  prep: { cx: 200, cy: 150, z: 0.85, lit: 0.05, px: -110 }, table: TABLE, table2: { ...TABLE, bread: 0 }, hands: { cx: 200, cy: 150, z: 1, out: 0 }, sieve: { cx: 200, cy: 150, z: 1.05, go: 0 },
  garden: { cx: 200, cy: 150, z: 0.8, jx: 150, h: 106, ang: 0, sl: 0, br: 1, tor: 0, drop: 0, py: 0 }, arrest: { cx: 160, cy: 150, z: 0.9, jx: -30, sw: 0, ear: 0, lean: 0, go: 0, br: 1 },
  kings: { cx: 200, cy: 150, z: 0.95 }, sent: { cx: 180, cy: 150, z: 1 }, leave: { cx: 180, cy: 146, z: 0.95 },
  hill: { cx: 200, cy: 140, z: 0.9, go: 0 }, yard: YARD, yardLate: { ...YARD, mx: 700, px: 104, fire: 0.45, two: 0 }, mock: { ...YARD, cx: 380, cy: 160, z: 1.2, px: 700, fire: 0.3, dawn: 0.35 },
  gate: { cx: 200, cy: 150, z: 1, px: 120, bow: 0, dawn: 0.3 }, council: { cx: 200, cy: 150, z: 0.9, rise: 0, ask: 0, br: 1 },
};
export const BEATS = chain(START, [
  ['逾越节快到了', 'street', 8, { cx: 170, cy: 150, z: 1.05 }],
  ['圣殿旁边有一间屋子', 'deal', 7, { cx: 260, cy: 154, z: 1.35 }],
  ['这时候有人来敲门', 'deal', 6, { cx: 90, cy: 154, z: 1.4, jx: 90 }],
  ['犹大是来谈一件事的', 'deal', 7, { cx: 206, cy: 166, z: 1.9, jx: 170, bag: 1, dim: 0 }],
  ['从那天起，犹大照样', 'lurk', 7, { cx: 180, cy: 152, z: 1.15, go: 1 }],
  ['宰羊羔的那一天到了', 'send', 7, { cx: 200, cy: 152, z: 1.45 }],
  ['耶稣说，进了城', 'street', 7, { cx: 330, cy: 158, z: 1.25, wx: 340 }],
  ['彼得和约翰进了城门', 'streetIn', 8, { cx: 190, cy: 158, z: 1.2, wx: 250, px: 130 }],
  ['他拐进了一户人家', 'streetIn', 7, { cx: 290, cy: 150, z: 1.5, wx: 640, px: 268, arm: 1 }],
  ['主人把他们领上楼', 'prep', 6, { cx: 190, cy: 160, z: 0.95, px: 90, lit: 0.15 }],
  ['「一切正像耶稣对他们说的」', 'prep', 7, { cx: 236, cy: 166, z: 1.6, px: 226, lit: 1 }],
  ['天黑了。耶稣和十二个使徒', 'table', 7, { cx: 200, cy: 158, z: 0.88 }],
  ['我非常盼望在受苦以前', 'table', 6, { cx: 176, cy: 188, z: 1.9, turn: 1 }],
  ['耶稣接过杯，感谢了', 'table', 7, { cx: 212, cy: 196, z: 2.2, gc: 1, turn: 0 }],
  ['他又拿起饼来，掰开', 'table', 8, { cx: 196, cy: 196, z: 2.6, gc: 0, gb: 1, bread: 0, half: 1 }],
  ['饼从一只手传到另一只手', 'table2', 7, { cx: 130, cy: 190, z: 2.1, piece: 1 }],
  ['吃过饭，耶稣又拿起杯', 'table2', 6, { cx: 214, cy: 186, z: 1.6, gc: 1, piece: 0 }],
  ['那把我交出去的人', 'table2', 6, { cx: 200, cy: 168, z: 1.05, gc: 0, hang: 0.5 }],
  ['大家都低头去看桌子', 'hands', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['是谁？他们你问我', 'hands', 7, { cx: 118, cy: 134, z: 1.9, out: 1 }],
  ['问着问着，话题变了', 'table2', 7, { cx: 290, cy: 172, z: 1.35, row: 1, jh: 0 }],
  ['耶稣说，外族人的君王', 'kings', 7, { cx: 240, cy: 150, z: 1.25 }],
  ['你们中间最大的，要像最年轻的', 'table2', 7, { cx: 200, cy: 196, z: 2.3, row: 0, gb: 1 }],
  ['「西门，西门！」', 'table2', 6, { gb: 0, cx: 172, cy: 182, z: 2, turn: 1 }],
  ['筛麦子的时候，麦粒', 'sieve', 7, { cx: 200, cy: 160, z: 1.35, go: 1 }],
  ['但我已经为你祈求', 'table2', 7, { cx: 174, cy: 186, z: 2.2, turn: 1, gb: 0.5, bread: 0 }],
  ['「主啊，我已经准备好了，」', 'table2', 7, { cx: 178, cy: 146, z: 1.5, up: 1, turn: 1, gb: 0 }],
  ['「彼得，我告诉你，今天鸡还没有叫', 'table2', 7, { cx: 186, cy: 160, z: 1.75, up: 1 }],
  ['耶稣又问大家，从前派他们出去', 'sent', 7, { cx: 200, cy: 152, z: 1.3 }],
  ['现在不一样了，他说', 'table2', 8, { cx: 262, cy: 206, z: 2.4, up: 0, hang: 0, sw: 1 }],
  ['夜里，他们出了城', 'leave', 7, { cx: 215, cy: 146, z: 1.1 }],
  ['「你们要祷告，免得陷入试探。」耶稣说完', 'garden', 7, { cx: 210, cy: 156, z: 1.15, jx: 262, h: 60, sl: 0.1 }],
  ['彼得在树下坐着', 'garden', 6, { cx: 100, cy: 168, z: 1.9, sl: 0.1 }],
  ['「父啊，」他在求', 'garden', 7, { cx: 262, cy: 172, z: 2, h: 60 }],
  ['但是不要成就我的意思', 'garden', 7, { cx: 270, cy: 132, z: 1.3, ang: 1 }],
  ['他极其痛苦，祷告得更加恳切', 'garden', 7, { cx: 262, cy: 206, z: 2.8, ang: 0, drop: 1, br: 0.75 }],
  ['彼得想撑着', 'garden', 7, { cx: 84, cy: 176, z: 1.7, sl: 1, jx: 160, h: 106, drop: 0, br: 0.9 }],
  ['彼得爬起来。山下有火光', 'garden', 7, { cx: 40, cy: 142, z: 0.95, sl: 0, py: 1, tor: 1 }],
  ['火把照亮了一根根树干', 'arrest', 7, { cx: 40, cy: 150, z: 1.15, jx: 30 }],
  ['他等的时候到了', 'arrest', 7, { cx: 170, cy: 158, z: 1.9, jx: 166 }],
  ['我们拿刀砍可以吗', 'arrest', 6, { cx: 258, cy: 176, z: 1.6, sw: 1, ear: 1 }],
  ['耶稣摸了摸那个仆人的耳朵', 'arrest', 7, { cx: 224, cy: 152, z: 2.3, ear: 2, lean: 1 }],
  ['你们带着刀和棍棒出来', 'arrest', 7, { lean: 0, cx: 120, cy: 150, z: 1.05, ear: 3 }],
  ['但现在是你们的时候', 'arrest', 6, { cx: 190, cy: 156, z: 1.7, br: 0.6 }],
  ['他们把耶稣带走了', 'hill', 8, { cx: 215, cy: 150, z: 1.1, go: 1 }],
  ['到了大祭司的家', 'yard', 7, { cx: 200, cy: 146, z: 0.82 }],
  ['火光照着他的脸', 'yard', 6, { cx: 190, cy: 160, z: 1.5, mx: 236 }],
  ['「这个人也是和他一起的。」', 'yard', 5, { cx: 200, cy: 160, z: 1.8, mp: 1 }],
  ['「女人，我不认识他。」', 'yard', 6, { cx: 142, cy: 172, z: 2.4, turn: 1 }],
  ['彼得往旁边挪了挪', 'yard', 7, { cx: 84, cy: 162, z: 1.7, px: 104, turn: 0.2, mp: 0, mx: 440, two: 1 }],
  ['过了大约一个钟头', 'yardLate', 6, { cx: 220, cy: 150, z: 0.95 }],
  ['又有一个人开口，一口咬定', 'yardLate', 7, { cx: 176, cy: 154, z: 1.55, three: 1 }],
  ['「你这个人，我不知道你在说什么！」', 'yardLate', 5, { cx: 110, cy: 146, z: 2, sit: 0, turn: 1, three: 1 }],
  ['鸡立刻叫了', 'yardLate', 6, { cx: 262, cy: 76, z: 2, crow: 1, dawn: 0.25 }],
  ['院子那一头，', 'yardLate', 7, { cx: 268, cy: 156, z: 1, look: 1, crow: 0, turn: 0, three: 0, dawn: 0.3 }],
  ['「今天鸡叫以前，你要三次不认我。」', 'yardLate', 7, { cx: 108, cy: 152, z: 2.6, low: 1, look: 1 }],
  ['他走出院门', 'gate', 7, { cx: 214, cy: 164, z: 1.7, px: 236, bow: 1 }],
  ['那天晚上，耶稣还对他说过', 'gate', 8, { cx: 200, cy: 136, z: 0.85, dawn: 0.8 }],
  ['院子里的看守还没有闹够', 'mock', 7, { cx: 442, cy: 164, z: 1.5 }],
  ['天一亮，长老、祭司长', 'council', 7, { cx: 200, cy: 146, z: 0.92 }],
  ['他们要他说，他是不是基督', 'council', 6, { cx: 256, cy: 148, z: 1.4, ask: 1 }],
  ['但从现在起，人子要坐在', 'council', 6, { cx: 150, cy: 160, z: 1.9, br: 1.3, ask: 0 }],
  ['满屋子的人都站了起来', 'council', 6, { cx: 176, cy: 144, z: 1.1, rise: 1, ask: 1, br: 1 }],
  ['我们还需要什么证词呢', 'council', 6, { cx: 330, cy: 134, z: 1.7, rise: 1, ask: 0 }],
  ['他们押着耶稣出了门', 'morning', 9, { cx: 150, cy: 154, z: 1.15, go: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), X = gospelStage(S, K), A = X.A, { mix, tone } = X, { poly, limb, box, oval, glow, fade, put, wash, lens, person, sky, flat, cam, blaze, jar } = S;
  const going = (p, B, key, now, w = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * w : null), br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  const spear = (x, y, f = 1) => { limb([[x + 15 * f, y], [x + 15 * f, y - 124]], '#8a5a34', 2.8); poly([[x + 15 * f - 4, y - 122], [x + 15 * f, y - 138], [x + 15 * f + 4, y - 122]], '#d7dee4'); };
  const guard = (x, y, o = {}) => { person('tguard', x, y, { h1: [15, -60], ...o }); spear(x, y, o.face ?? 1); };
  const brand = (who, x, y, now, o = {}) => { person(who, x, y, { h1: [22, -74], ...o }); A.torch(x + 22 * (o.face ?? 1), y - 66, 0.85, now, 1); };
  const purse = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 11, 10, '#8a5a34'); poly([[-5, -17], [5, -17], [9, -25], [-9, -25]], '#a5763f'); limb([[-6, -17], [6, -17]], '#f0d9a0', 2.4); });
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[0, -3], [44, -3], [52, 0], [44, 3], [0, 3]], '#d7dee4'); limb([[2, 0], [46, 0]], '#9aa5b0', 1.2); limb([[0, -8], [0, 8]], '#c9a24a', 3.4); limb([[-14, 0], [-2, 0]], '#6b4530', 5); oval(-16, 0, 3.4, 3.4, '#c9a24a'); }, rot);

  const street = ({ now, p, B }) => {
    const v = cam(p, now); A.street(v, now, { time: 'day', open: p.arm }); lens(v, 0.86, () => A.crowd(-260, 560, 226, 16, now, { k: 1.5, seed: 14, spread: 8 }));
    lens(v, 1, () => {
      for (const [x, f] of [[36, 1], [66, 1], [96, 1]]) S.sheep(x, 252, 1, now, '#f2ead9', f, 0); person('farmer', 4, 250, { breath: br(now) }); S.staff(18, 210, -40);
      const w = going(p, B, 'wx', now), q = going(p, B, 'px', now); person('carrier', p.wx, 248, { face: 1, step: w ?? null, h1: [18, -42 + (w === null ? 0 : Math.sin(now * 7))] }); jar(p.wx + 20, 243 + (w === null ? 0 : Math.sin(now * 7)), 0.95, '#b8683c');
      if (p.arm > 0.3) person('owner', 322, 216, { k: 0.96, face: -1, breath: br(now, 1), h1: [22, -56] });
      if (p.px > -150) { person('john', p.px - 44, 250, { step: q === null ? null : q + 1, breath: br(now, 2) }); person('peter', p.px, 252, { step: q, breath: br(now), h1: [lerp(8, 30, p.arm), lerp(-40, -62, p.arm)] }); }
    });
  };
  const SEATS = [['simonz', -8, 1], ['levi', 26, 1], ['judas', 60, 1], ['james', 92, 1], ['andrew', 122, 1], ['peter', 154, 1], ['john', 246, -1], ['philipg', 278, -1], ['thomas', 310, -1], ['bartholomew', 342, -1], ['jamesalph', 374, -1], ['thaddaeus', 408, -1]];
  const table = ({ now, p }) => {
    const v = cam(p, now); X.supper(v, now, { lit: p.lit, bread: p.bread, cup: 1 - 0.99 * p.gc, guests: () => {
      const hold = p.gc > p.gb ? [214, 200] : [194, 212], q = Math.max(p.gc, p.gb); X.jesus(200, SUPPER.seat, now, { h: LIGHT.sit + 8, bright: p.br, to: [hold[0] - 10, hold[1]], grip: q, to2: [hold[0] + 10, hold[1]], grip2: q });
      SEATS.forEach(([who, x, f], n) => {
        const pe = who === 'peter', up = pe ? p.up : 0, r = pe ? 0 : p.row * (0.6 + 0.4 * Math.sin(now * 2.4 + n * 1.9)), w = r * (n % 2 ? 1 : 0.6), face = p.row > 0.5 && n % 3 === 1 ? -f : f;
        let h1 = [lerp(20, 32, w), lerp(-16, -58, w)], h2 = [lerp(13, 24, r), lerp(-15, -34, r)];
        if (pe) { h1 = up > 0.02 ? [lerp(20, 11, up), lerp(-16, -72, up)] : p.piece > 0.02 ? [lerp(20, 18, p.piece), lerp(-16, -36, p.piece)] : h1; if (p.piece > 0.02 && p.piece < 0.9) h1 = [20, -20]; if (p.hang > 0.6) h1 = [6, -40]; }
        if (who === 'andrew' && p.piece > 0.02) h1 = [27, -24];
        person(who, x, SUPPER.seat + (up > 0.5 ? 2 : 0), { face, sit: 1 - up, seat: 12, nod: (pe ? 0.42 - 0.5 * p.turn - 0.1 * up : 0.12) + 0.32 * p.hang, lean: 0.06 + 0.14 * w, breath: br(now, n), h1, h2 });
        if (pe && p.piece > 0.3) A.loaf(x + 18, SUPPER.seat - 34, 0.5);
      });
      if (p.half > 0.05) fade(p.half, () => A.loaf(194, 214, 0.95, 1)); if (p.gc > 0.05) fade(p.gc, () => X.cup(214, 208, 1.1));
    } });
    if (p.sw > 0.02) lens(v, 1, () => fade(p.sw, () => { sword(246, 229, 0.8, 0.05); sword(300, 233, 0.8, -0.08); }));
  };
  const garden = ({ now, p, B }) => {
    const v = cam(p, now); X.garden(v, now, { torches: p.tor });
    lens(v, 1, () => {
      if (p.ang > 0.02) X.angel(322, 214, now, { a: p.ang, h: 104 });
      X.jesus(p.jx, 246, now, { h: p.h, bright: p.br, lean: p.h < 80 ? 0.25 : 0.05 });
      if (p.drop > 0.02) for (let n = 0; n < 7; n++) { const u = (((now * 0.42 + n / 7) % 1) + 1) % 1, x = p.jx - 16 + RN[n + 4] * 38; if (u < 0.75) oval(x, 206 + u * 52, 2, 3, `rgba(255,214,132,${p.drop})`); else oval(x, 245.5, 3 + (u - 0.75) * 15, 1.4, `rgba(255,214,132,${p.drop * (1 - u) * 3.4})`); }
      [['james', 6, 0], ['john', 50, 1], ['peter', 98, 2]].forEach(([w, x, n]) => { const u = w === 'peter' ? p.py : 0, k = p.sl; person(w, x, 246, { face: 1, sit: 1 - u, seat: 12, nod: 0.12 + 0.62 * k, lean: -0.14 + 0.4 * k, breath: Math.sin(now * (k > 0.7 ? 0.8 : 1.3) + n) * (0.6 + k), h1: u > 0.5 ? [10, -44] : [21, -20], h2: u > 0.5 ? null : [14, -18] }); });
    });
  };
  const arrest = ({ s, now, p, B }) => {
    const v = cam(p, now); X.garden(v, now, { torches: 0 }); const j = going(p, B, 'jx', now), d = p.jx * 0.35 - 58;
    lens(v, 1, () => {
      glow(-40, 160, 190, 0.45, '255,160,80'); person('scribe', d - 66, 240, { breath: br(now, 1), step: j }); person('highpriest', d - 30, 242, { k: 1.02, breath: br(now, 3), step: j }); brand('tguard', d + 8, 244, now, { breath: br(now), step: j }); brand('warm1', d - 104, 246, now, { step: j }); guard(d + 46, 248, { step: j });
      const L = [220, 246]; if (p.ear > 0.5) { const e = cl(p.ear - 1), to = [264, 152]; X.jesus(...L, now, { bright: p.br, lean: 0.35 * p.lean, to, grip: p.lean }); } else X.jesus(...L, now, { bright: p.br });
      person('judas', p.jx, 248, { face: 1, step: j, lean: 0.14 * ramp(p.jx, 120, 166), h1: [lerp(8, 27, ramp(p.jx, 120, 166)), lerp(-40, -58, ramp(p.jx, 120, 166))], breath: br(now, 2) });
      // 大祭司的仆人：原来在光的右边，捂着耳朵
      if (p.ear > 0.02) { const e = p.ear, rub = e > 2.4 ? Math.sin(now * 2.6) * 2.4 : 0, hold = e < 1.6 ? 1 : 0, up = e > 2.4 || hold; person('slave', 272, 248, { face: -1, k: 1, nod: hold ? 0.38 : 0.04, lean: hold ? 0.22 : 0, h1: up ? [hold ? 16 : 2 + rub, hold ? -86 : -92 + rub * 0.6] : [15, -44], h2: hold ? [18, -74] : null, breath: br(now) }); }
      person('john', 372, 246, { face: -1, breath: br(now, 5), h1: [18, -56] }); person('peter', 334, 250, { face: -1, breath: br(now, 4), h1: [16, -58], h2: [12, -50] });
      if (p.sw > 0.02) { limb([[262, 256], [312, 254]], 'rgba(20,24,48,.5)', 5); sword(276, 254, 0.95, 0.06); for (let n = 0; n < 7; n++) limb([[270 + n * 8, 260], [272 + n * 8, 250 - (n % 3) * 2]], '#3d4a6a', 1.6); }
    });
    if (p.br < 0.95) X.dim(0.5 * (1 - p.br));
  };
  const nightWall = (now, dawn) => { const c = (a, b) => mix(a, b, dawn); return { c, wall: c('#3f3a66', '#b9957c'), dark: c('#2c2850', '#94735f'), edge: c('#5b5688', '#dcbc98'), floor: c('#38345c', '#a88a72') }; };
  const heaven = (v, now, dawn) => { sky('night', v, now, { sun: [60, 20, 12], hills: null }); if (dawn > 0.02) fade(cl(dawn), () => sky('dawn', v, now, { hills: null })); };
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), { c, wall, dark, edge, floor } = nightWall(now, p.dawn); heaven(v, now, p.dawn);
    lens(v, 0.92, () => { box(-1600, 84, 3600, 200, wall); box(-1600, 76, 3600, 10, edge); for (let r = 0; r < 6; r++) for (let n = -20; n < 30; n++) if ((n * 3 + r) % 4 === 0) box(n * 46 + (r % 2) * 20, 98 + r * 22, 24, 3, dark); for (let n = -8; n < 13; n++) { const x = n * 118 + 40; g.beginPath(); g.moveTo(x - 27, 234); g.lineTo(x - 27, 146); g.arc(x, 146, 27, Math.PI, 0); g.lineTo(x + 27, 234); g.closePath(); g.fillStyle = dark; g.fill(); limb([[x - 32, 146], [x - 32, 232]], edge, 4); limb([[x + 32, 146], [x + 32, 232]], edge, 4); } X.rooster(262, 78, 1.25, now, p.crow * (0.6 + 0.4 * Math.sin(now * 3))); });
    lens(v, 1, () => {
      flat(230, floor); for (let n = -14; n < 22; n++) limb([[n * 70, 232], [(n * 70 - 200) * 1.7 + 200, 330]], 'rgba(20,14,40,.22)', 1.5); for (const y of [250, 280]) limb([[-1600, y], [1900, y]], 'rgba(20,14,40,.2)', 1.5);
      const f = p.fire; glow(196, 224, 210, 0.55 * f, '255,150,70'); g.save(); g.translate(196, 246); g.scale(1, 0.16); glow(0, 0, 200, 0.6 * f, '255,176,90'); g.restore();
      // 院子那一头：被看守着的光
      const m = B.set === 'mock'; X.jesus(428, 244, now, { bright: m ? 0.62 : lerp(0.7, 1.15, p.look), lean: -0.34 * p.look });
      if (m) { const t = Math.sin(now * 2.2); person('tguard', 372, 248, { h1: [30, -66 + t * 4], h2: [20, -40], lean: 0.12, breath: br(now) }); person('warm1', 484, 248, { face: -1, h1: [26, -90 + t * 3], h2: [22, -84 - t * 3], nod: -0.1 }); poly([[452, 158 + t * 3], [464, 154 + t * 3], [468, 180 + t * 4], [455, 184 + t * 2]], '#e6dcc4'); person('warm2', 336, 246, { h1: [18, -70 + t * 2], nod: -0.16, breath: t }); person('tguard', 522, 246, { face: -1, breath: br(now, 2), h1: [16, -62] }); } else { guard(474, 242, { face: -1, breath: br(now, 1) }); guard(514, 246, { face: -1, breath: br(now, 2) }); }
      if (!m) { person('warm2', 290, 242, { face: -1, sit: 1, seat: 18, h1: [32, -40 + Math.sin(now) * 1.5], h2: [27, -34], breath: br(now, 3) }); person('warm3', 322, 246, { face: -1, sit: 1, seat: 18, h1: [30, -38], breath: br(now, 4) }); box(270, 232, 76, 7, '#6b4a3a', 2); }
      for (const [a, b] of [[-15, 10], [15, -10]]) limb([[196 + a, 252], [196 + b, 240]], '#5a3a2a', 6); if (f > 0.05) blaze(196, 248, 34 * (0.6 + 0.4 * f), 46 * f, now, 1);
      if (m) return;
      const mg = going(p, B, 'mx', now); if (p.mx < 430) person('maid', p.mx, 240, { face: -1, step: mg, h1: p.mp > 0.05 ? [lerp(10, 38, p.mp), lerp(-42, -74, p.mp)] : [18, -50], h2: [8, -44], lean: 0.08, breath: br(now, 2) });
      if (p.two > 0.02) person('warm1', lerp(-60, 44, p.two), 246, { step: p.two < 0.97 ? now * 7 : null, h1: [lerp(10, 36, p.two), lerp(-42, -72, p.two)], breath: br(now) });
      if (p.three > 0.02) person('warm3', lerp(300, 236, p.three), 252, { face: -1, step: p.three < 0.97 ? now * 6 : null, h1: [lerp(10, 40, p.three), lerp(-42, -78, p.three)], breath: br(now, 1) });
      const pg = going(p, B, 'px', now), t = p.turn; box(p.px - 17, 238, 36, 8, '#6b4a3a', 2);
      person('peter', p.px, 252, { face: 1, sit: p.sit, seat: 16, nod: 0.12 + 0.3 * t * p.sit + 0.5 * p.low, lean: 0.1 - 0.2 * t, breath: br(now) * (1 + t), h1: p.low > 0.3 ? [lerp(20, 12, p.low), lerp(-40, -66, p.low)] : p.sit > 0.5 ? [lerp(33, 24, t), lerp(-37, -62, t)] : [30, -72 + Math.sin(now * 5) * 2], h2: p.sit > 0.5 ? [lerp(28, 16, t), lerp(-33, -40, t)] : [24, -60 - Math.sin(now * 5) * 2], rim: 0.35 * f, rimC: '255,170,90' });
    });
  };
  return {
    street, streetIn: street, table, table2: table, garden, arrest, yard, yardLate: yard, mock: yard,
    morning: ({ now, p }) => {
      const v = cam(p, now); A.street(v, now, { time: 'dawn', lit: 0.15 }); const x = lerp(-60, 150, p.go), st = p.go < 0.985 ? now * 7 : null;
      lens(v, 1, () => { guard(x + 74, 240, { step: st }); X.jesus(x + 34, 244, now, { bright: 0.85, lean: st ? 0.15 : 0 }); person('highpriest', x - 12, 242, { step: st, breath: br(now) }); guard(x - 52, 244, { step: st }); person('scribe', x - 92, 242, { step: st }); });
    },
    deal: ({ now, p, B }) => {
      const v = cam(p, now); A.council(v, now, { night: 0.7, lamps: 1, seated: 0, chair: false }); const j = going(p, B, 'jx', now);
      lens(v, 1, () => {
        box(-78, 88, 80, 142, '#2a2038', 2); box(-70, 96, 64, 134, '#e6b878'); // 开着的门
        person('pharisee', 352, 220, { face: -1, breath: br(now, 1), h1: [16, -52] }); person('highpriest', 306, 221, { face: -1, k: 1.04, breath: br(now), h1: [lerp(16, 34, p.bag), lerp(-50, -52, p.bag)] }); person('scribe', 262, 238, { face: j === null && p.jx < 100 && p.bag < 0.1 ? 1 : -1, breath: br(now, 2), h1: [22, -58 + Math.sin(now * 2) * 3] });
        if (p.bag > 0.05) { purse(230, 210, 1.05); for (const [x, w] of [[214, 1], [244, 1]]) box(x, 212, 5, 28, '#5a3f30'); box(200, 210, 60, 6, '#8a6040', 2); X.coins(218, 209, 5, 0.8, 26, 3); }
        person('judas', p.jx, 242, { step: j, breath: br(now, 3), nod: 0.1, h1: [lerp(8, 36, p.bag), lerp(-40, -40, p.bag)], h2: [2, -40] });
      });
      if (p.dim > 0.02) { X.dim(0.42 * p.dim, '16,8,30'); lens(v, 1, () => fade(p.dim, () => { for (let n = 0; n < 4; n++) oval(p.jx - 12 - n * 20, 246 + n * 1.5, 30 + n * 9, 5, 'rgba(10,4,20,.4)'); })); }
    },
    lurk: ({ s, now, p }) => {
      const v = cam(p, now), st = s < 6.9 ? now * 6 : null, d = s * 7; X.road(v, now, { time: 'day', city: 1 });
      lens(v, 1, () => { X.jesus(236 + d, 254, now, { lean: 0.12 }); person('john', 192 + d, 250, { step: st }); person('peter', 280 + d, 256, { step: st === null ? null : st + 2 }); person('andrew', 146 + d, 256, { step: st === null ? null : st + 1 }); person('judas', 76 + d * 0.9, 258, { step: st === null ? null : st + 3, nod: 0.12, h1: [7, -46], h2: [2, -45] }); purse(76 + d * 0.9 + 3, 226, 0.5); });
    },
    kings: ({ now, p }) => { const v = cam(p, now); A.audience(v, now, { chair: true }); lens(v, 1, () => { person('ninevehking', AUDIENCE.seat, AUDIENCE.dais, { face: -1, k: 1.05, sit: 1, seat: 29, nod: -0.14, breath: br(now), h1: [34, -60 + Math.sin(now * 1.6) * 3] }); person('servant', 400, 216, { face: -1, breath: br(now, 1), h1: [18, -96], h2: [14, -90] }); limb([[382, 122], [372, 62]], '#8a5a34', 3); for (let n = 0; n < 5; n++) oval(372 + (n - 2) * 9 + Math.sin(now * 1.8) * 5, 46 - (2 - Math.abs(n - 2)) * 7, 6, 21, n % 2 ? '#3f8f8a' : '#5fae9a', (n - 2) * 0.28); [['man', 100, 0], ['man2', 160, 1], ['brother', 44, 2]].forEach(([w, x, n]) => A.bowing(w, x, 246 + (n % 2) * 8, 0.94 + 0.06 * Math.sin(now * 0.9 + n), {})); }); },
    sent: ({ s, now, p }) => { const v = cam(p, now), st = s < 6.9 ? now * 6 : null, d = s * 6; X.road(v, now, { time: 'day', city: 1 }); lens(v, 1, () => { person('andrew', 150 + d, 254, { step: st, h1: [26, -62] }); person('philipg', 200 + d, 258, { step: st === null ? null : st + 2 }); S.staff(150 + d + 26, 196, -58); }); },
    leave: ({ s, now, p }) => { const v = cam(p, now), st = s < 6.9 ? now * 6 : null, d = s * 6; X.road(v, now, { time: 'night', city: 1 }); lens(v, 1, () => { X.jesus(270 + d, 252, now, { lean: 0.14 }); [['peter', 222, 254, 0], ['john', 184, 250, 1], ['james', 144, 256, 2], ['andrew', 104, 251, 3], ['thomas', 64, 256, 4]].forEach(([w, x, y, n]) => person(w, x + d, y, { step: st === null ? null : st + n * 1.3, nod: 0.14 })); }); },
    send: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 1, () => { X.jesus(150, 254, now, { lean: 0.1 }); person('john', 278, 254, { face: -1, breath: br(now, 1) }); person('peter', 226, 256, { face: -1, breath: br(now), h1: [16, -52], h2: [10, -48] }); }); },
    prep: ({ now, p, B }) => {
      const v = cam(p, now), q = going(p, B, 'px', now); X.supper(v, now, { lit: p.lit, bread: 0, cup: 1, guests: () => { person('owner', 330, 236, { face: -1, h1: [26, -62], breath: br(now, 1) }); person('john', p.px - 70, 238, { step: q === null ? null : q + 1, breath: br(now, 2) }); person('peter', p.px, 238, { step: q, lean: 0.22 * ramp(p.px, 180, 226), nod: 0.2 * ramp(p.px, 180, 226), h1: p.px > 180 ? [30, -22] : null, breath: br(now) }); } });
    },
    hands: ({ now, p }) => {
      const v = cam(p, now); wash(['#3a2030', '#4a2834']);
      lens(v, 1, () => {
        box(-1600, 60, 3600, 190, '#a5764a'); for (let n = 0; n < 6; n++) limb([[-1600, 84 + n * 30], [1900, 84 + n * 30]], 'rgba(90,50,30,.25)', 1.6); box(-1600, 250, 3600, 12, '#7d5436'); poly([[60, 60], [340, 60], [370, 250], [30, 250]], '#efe4cc'); for (const u of [70, 236]) limb([[58 - (u - 60) * 0.15, u], [342 + (u - 60) * 0.15, u]], '#5f7fa8', 2.4);
        glow(200, 60, 170, 0.95, '255,232,170'); glow(200, 56, 90, 0.9, '255,250,226');
        const arm = (x0, y0, x1, y1, c, d, sk) => { const a = Math.atan2(y1 - y0, x1 - x0), mx = lerp(x0, x1, 0.55), my = lerp(y0, y1, 0.55); limb([[x0 + 3, y0 + 5], [x1 + 3, y1 + 5]], 'rgba(60,30,30,.25)', 22); limb([[x0, y0], [mx, my]], c, 30); limb([[x0, y0 + 6], [mx - 2, my + 6]], d, 8); limb([[mx, my], [x1, y1]], sk, 17); oval(x1, y1, 13, 11, sk, a); for (let n = 0; n < 4; n++) { const t = a - 0.5 + n * 0.32; limb([[x1 + Math.cos(t) * 8, y1 + Math.sin(t) * 8], [x1 + Math.cos(t) * 21, y1 + Math.sin(t) * 21]], sk, 5.6); } };
        A.loaf(196, 176, 2.3, 1); oval(272, 134, 24, 8, '#b8743f'); oval(272, 133, 18, 5, '#6f7f4a'); X.cup(306, 214, 2); X.cup(92, 226, 2);
        const w = Math.sin(now * 1.1) * 1.4, o = p.out; arm(-60, 200, 72, 200 + w, '#4f7fa0', '#3a617d', '#a56b45'); arm(lerp(66, 60, o), lerp(0, -20, o), lerp(120, 78, o), lerp(128, 6, o), '#8c4550', '#6a333d', '#a56b45'); arm(300, 0, 262, 98 - w, '#54402a', '#3c2d1c', '#a26a44'); arm(470, 150, 334, 176 + w, '#7fa06a', '#617d4f', '#b57c55'); arm(250, 330, 226, 208 - w, '#a8683f', '#83502f', '#a56b45'); arm(100, 340, 134, 236 + w, '#7a5f8f', '#5d486e', '#b07850');
      });
    },
    sieve: ({ now, p }) => {
      const v = cam(p, now); wash(['#c98a52', '#e6b878', '#f3d8a0']);
      lens(v, 1, () => {
        const t = Math.sin(now * 9) * 7 * p.go, r = Math.sin(now * 9) * 0.035 * p.go; box(-1600, 252, 3600, 900, '#a5764a'); poly([[92, 262], [150, 238], [250, 238], [312, 262]], '#d9b060');
        for (let n = 0; n < 44; n++) { const u = (((now * 0.9 + RN[n]) % 1) + 1) % 1, x = 118 + RN[n + 60] * 164 + t; oval(x - (n % 3) * u * 14, 168 + u * 86, 1.7, 2.6, n % 3 ? '#e9c777' : '#f6e6b8', 0.4); }
        put(200 + t, 146, 1, () => { poly([[-104, -12], [104, -12], [92, 20], [-92, 20]], '#8a5a34'); for (let n = 0; n < 26; n++) limb([[-88 + n * 7, 20], [-88 + n * 7, 24]], '#5f3f28', 1.6); oval(0, -12, 104, 25, '#a87444'); oval(0, -11, 94, 20, '#6d4a30'); for (let n = 0; n < 74; n++) { const a = RN[n] * 6.283, q = Math.sqrt(RN[n + 90]) * 0.92, h = Math.abs(Math.sin(now * 9 + n * 1.7)) * 12 * p.go; oval(Math.cos(a) * 88 * q, -11 + Math.sin(a) * 17 * q - h, 4, 2.6, n % 4 ? '#e6bd58' : '#f3d68a', RN[n + 5] * 3); }
          for (const f of [-1, 1]) { limb([[f * 220, 70], [f * 150, 44], [f * 104, 2]], '#b88a5a', 30); limb([[f * 132, 28], [f * 100, 0]], '#a56b45', 17); oval(f * 99, 0, 13, 15, '#a56b45'); } }, r);
      });
    },
    hill: ({ s, now, p }) => {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 24, 14], hills: ['#262c5c', '#1f2450'], y: 170 });
      lens(v, 0.4, () => { box(-1500, 176, 3400, 500, '#1c2148'); A.holy(-10, 178, 0.7, 'night'); for (let n = -12; n < 12; n++) A.block(n * 52, 194, 46, 20 + RN[n + 30] * 20, { time: 'night', lit: n % 3 ? 0.7 : 0, seed: n + 20 }); });
      lens(v, 0.8, () => { poly([[-1500, 226], [40, 224], [180, 204], [330, 168], [470, 140], [1900, 60], [1900, 1100], [-1500, 1100]], '#262d52'); for (const [x, y, k] of [[400, 158, 0.8], [560, 128, 0.9], [700, 110, 0.9]]) X.olive(x, y, k, now, 'night'); const Y = (x) => (x > 330 ? lerp(168, 140, (x - 330) / 140) : x > 180 ? lerp(204, 168, (x - 180) / 150) : lerp(224, 204, cl((x - 40) / 140))), m = s * 5; X.light(196 - m, Y(196 - m) + 6, now, { h: 40, bright: 0.9 }); for (let n = 0; n < 11; n++) { const x = 60 + n * 27 - m + (n > 4 ? 14 : 0), y = Y(x) + 6; A.little(x, y, 1.15, ['#3a3a62', '#4a3f5c', '#2f3a5a'][n % 3], { face: -1, skin: '#7a5444', arm: n % 2 ? 0 : 1, wrap: n % 3 ? null : '#6a6688' }); if (n % 2 === 0) A.torch(x - 7, y - 32, 0.5, now, 1); } });
      lens(v, 1, () => { flat(250, '#1f2546'); poly([[-1500, 262], [240, 256], [420, 236], [1900, 130], [1900, 1100], [-1500, 1100]], '#1f2546'); const x = 352 - s * 4; person('peter', x, 252, { face: -1, k: 1.05, step: s < 7.9 ? now * 4 : null, nod: 0.1, h1: [12, -58], h2: [8, -54] }); });
    },
    gate: ({ now, p, B }) => {
      const v = cam(p, now), { wall, dark, edge, floor } = nightWall(now, p.dawn); heaven(v, now, p.dawn); const q = going(p, B, 'px', now);
      lens(v, 0.4, () => { box(-1500, 186, 3400, 500, mix('#262b55', '#c19a86', p.dawn)); for (let n = -14; n < 20; n++) { const h = 24 + RN[n + 40] * 28; box(n * 62, 196 - h, 58, h + 10, mix(n % 2 ? '#2c3160' : '#323866', n % 2 ? '#cda58c' : '#b98f7a', p.dawn)); } });
      lens(v, 1, () => { box(-1600, 70, 1850, 170, wall); box(-1600, 62, 1856, 10, edge); for (let r = 0; r < 7; r++) for (let n = -8; n < 12; n++) if ((n * 3 + r) % 4 === 0) box(-240 + n * 46 + (r % 2) * 20, 86 + r * 21, 24, 3, dark); box(30, 100, 90, 138, edge, 2); box(39, 110, 72, 128, '#2a1c2c'); glow(75, 190, 100, 0.55, '255,160,80'); poly([[39, 238], [111, 238], [150, 300], [30, 300]], 'rgba(255,170,90,.16)');
        flat(238, floor); for (let n = -14; n < 22; n++) limb([[n * 70, 240], [(n * 70 - 200) * 1.7 + 200, 330]], 'rgba(20,14,40,.2)', 1.5); const b = p.bow, w = Math.sin(now * 4.2) * 1.3 * b; person('peter', p.px, 252, { step: q, face: 1, lean: 0.36 * b, nod: 0.5 * b, breath: w, h1: [lerp(8, 27, b), lerp(-40, -87 + w, b)], h2: [lerp(-5, 24, b), lerp(-40, -80 + w, b)] }); });
    },
    council: ({ now, p }) => {
      const v = cam(p, now); A.council(v, now, { night: 0.12, lamps: 0.5, seated: p.rise > 0.5 ? 0 : 8 }); const u = p.rise;
      lens(v, 0.92, () => { if (u > 0.5) for (let n = 0; n < 8; n++) person(n % 2 ? 'scribe' : 'pharisee', -34 + n * 46, 200 + (n % 2) * 4, { k: 0.74, face: n > 3 ? -1 : 1, breath: br(now, n), h1: n % 3 ? [30, -66 + Math.sin(now * 3 + n) * 4] : [12, -44], lean: 0.08 }); });
      lens(v, 1, () => { guard(66, 244); X.jesus(150, 244, now, { bright: p.br }); person('highpriest', COUNCIL.seat, u > 0.5 ? 220 : COUNCIL.dais, { face: -1, k: 1.03, sit: 1 - u, seat: 29, breath: br(now), h1: p.ask > 0.05 ? [lerp(18, 40, p.ask), lerp(-42, -72, p.ask)] : [20, -46] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
