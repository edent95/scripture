// 约翰福音 16 章（讲成故事）：夜里的街，腓力落在最后。「过不多久」是多久？亮着的一扇窗，天亮时的哭声。耶稣只画成一团光。
import { cl, lerp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const WALK = { cx: 200, cy: 150, z: 1, go: 0, back: 0, down: 0.2, stop: 0, slip: 0 };
const TALK = { cx: 200, cy: 150, z: 1, huddle: 0, jx: 426, turn: 0, no: 0 };
const FORK = { cx: 200, cy: 150, z: 1, near: 0, all: 0, br: 1, look: 0 };
const START = {
  walk: WALK, talk: TALK, near: { ...TALK, huddle: 0.3, jx: 262, turn: 1 },
  wood: { cx: 200, cy: 150, z: 1, load: 0 }, woodwalk: { cx: 120, cy: 160, z: 1.1, go: 0 },
  birth: { cx: 200, cy: 150, z: 0.95 }, dawn: { cx: 180, cy: 150, z: 1, cry: 0 }, joy: { cx: 200, cy: 150, z: 1.1 },
  fork: FORK, alone: { cx: 200, cy: 150, z: 1.3, up: 0 }, city: { cx: 200, cy: 150, z: 1.2 }, gate: { cx: 60, cy: 150, z: 1, go: 0, up: 0 },
};
export const BEATS = chain(START, [
  ['夜深了，街上没有别的人', 'walk', 9, { go: 120, cx: 270, cy: 142, z: 0.95 }],
  ['是为了让你们不至于跌倒', 'walk', 7, { go: 230, slip: 1, cx: 300, cy: 166, z: 1.6 }],
  ['他们经过一座会堂', 'walk', 9, { go: 420, slip: 0, cx: 560, cy: 136, z: 0.95 }],
  ['腓力回过头，又看了一眼', 'walk', 6, { back: 1, cx: 482, cy: 152, z: 1.7 }],
  ['腓力的步子慢了下来', 'walk', 7, { back: 0, go: 470, down: 0.7, cx: 540, cy: 166, z: 2.1 }],
  ['你们当中却没有人问我', 'walk', 7, { go: 640, down: 0.4, cx: 856, cy: 146, z: 1.1 }],
  ['多马看着地上的石板', 'walk', 6, { down: 1, cx: 730, cy: 166, z: 2 }],
  ['是的。腓力的心里', 'walk', 6, { cx: 668, cy: 162, z: 2.6 }],
  ['腓力听糊涂了', 'walk', 6, { down: 0, cx: 706, cy: 158, z: 1.7 }],
  ['耶稣说，他要是不去，那位帮助者', 'walk', 7, { go: 760, cx: 960, cy: 148, z: 1.4 }],
  ['你们现在承受不了', 'walk', 7, { down: 0.6, cx: 900, cy: 156, z: 1.15 }],
  ['天黑了，父亲把一小捆柴', 'wood', 9, { load: 1, cx: 206, cy: 168, z: 1.4 }],
  ['然后他提起灯，走在前面', 'woodwalk', 8, { go: 1, cx: 230, cy: 166, z: 1.35 }],
  ['他要在全部的真理上引导你们', 'walk', 7, { go: 900, down: 0, cx: 1090, cy: 146, z: 1.15 }],
  ['过不多久，你们就看不见我了；', 'talk', 7, { cx: 330, cy: 152, z: 1.3 }],
  ['后面几个人越走越慢', 'talk', 7, { huddle: 1, cx: 116, cy: 160, z: 1.9 }],
  ['一个晚上？一年', 'talk', 6, { cx: 200, cy: 146, z: 1.1 }],
  ['大家看着腓力', 'talk', 7, { no: 1, cx: 104, cy: 160, z: 2.4 }],
  ['前面的脚步停了', 'talk', 7, { no: 0, turn: 1, jx: 262, cx: 190, cy: 154, z: 1.4 }],
  ['但你们的忧愁要变成喜乐', 'near', 6, { cx: 230, cy: 160, z: 1.7 }],
  ['他说到一个女人', 'birth', 9, { cx: 214, cy: 152, z: 1.2 }],
  ['天边发白的时候', 'dawn', 8, { cry: 1, cx: 196, cy: 156, z: 1.45 }],
  ['孩子一生下来，她就', 'joy', 8, { cx: 206, cy: 176, z: 1.75 }],
  ['但我要再见到你们，你们的心', 'near', 7, { cx: 210, cy: 154, z: 1.35 }],
  ['这一句他听懂了', 'near', 6, { cx: 124, cy: 158, z: 2.3 }],
  ['求吧，就会得到', 'near', 6, { huddle: 0, cx: 196, cy: 150, z: 1.15 }],
  ['时候要到，他要把父的事', 'near', 6, { cx: 264, cy: 156, z: 1.9 }],
  ['腓力忘了走路。晚饭的时候', 'near', 8, { no: 0, cx: 150, cy: 158, z: 1.9 }],
  ['这一句不用猜', 'fork', 7, { near: 1, all: 0.6, cx: 210, cy: 156, z: 1.3 }],
  ['他们都抢着说', 'fork', 6, { all: 1, cx: 176, cy: 160, z: 1.7 }],
  ['腓力也跟着说了，声音', 'fork', 6, { cx: 130, cy: 158, z: 2.2 }],
  ['现在你们信了吗', 'fork', 6, { all: 0, cx: 226, cy: 158, z: 1.8 }],
  ['各人回自己的地方去，留下', 'alone', 8, { cx: 200, cy: 140, z: 0.95 }],
  ['巷子在这里分成了几条', 'fork', 7, { look: 1, cx: 190, cy: 136, z: 1 }],
  ['其实我不是独自一人', 'alone', 8, { up: 1.1, cx: 200, cy: 130, z: 1.1 }],
  ['他们都没有走', 'fork', 7, { look: 0, cx: 210, cy: 158, z: 1.55 }],
  ['但你们放心，我已经胜了世界', 'fork', 7, { br: 1.2, cx: 226, cy: 150, z: 1.25 }],
  ['腓力往四下里看', 'city', 7, { cx: 210, cy: 160, z: 0.9 }],
  ['巷子走到了头', 'gate', 9, { go: 1, cx: 200, cy: 138, z: 1 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X, K) {
  const { limb, box, oval, glow, fade, put, poly, lens, person, sky } = S, { g } = K, N = (c) => X.tone(c, 'night');
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 这个参数还在变：在走 */
  const moving = (p, B, key) => Math.abs((B.p[key] ?? p[key]) - p[key]) > 0.8;
  /** 手里端着的小灯，照着自己 */
  const lamp = (x, y, now, k = 0.9) => { S.oil(x, y, k, now); glow(x, y - 8, 70 * k, 0.35); };
  /** 夜里的城：一层一层的屋顶和窗；near 是最近那排屋顶的 y */
  const roofs = (v, now, { time = 'night', lit: l = 1, moon = [300, 6, 14], temple = 1 } = {}) => {
    sky(time, v, now, { sun: moon, hills: ['#262c5c', '#1f2450'], y: 180 });
    if (temple) lens(v, 0.36, () => { box(-1500, 150, 3400, 60, '#343a6a'); X.A.holy(110, 158, 0.86, time); });
    lens(v, 0.55, () => { for (let n = -20; n < 26; n++) X.A.block(n * 58 + (n % 2) * 8, 214, 54, 30 + RN[n + 50] * 34, { time, lit: RN[n + 80] > 0.35 ? l : 0.1, seed: n + 60, dome: n % 5 === 0, door: 1 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 20; n++) X.A.block(n * 84 + 6, 262, 78, 38 + RN[n + 90] * 30, { time, lit: RN[n + 130] > 0.4 ? l : 0.1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
  };
  /** 路边的一间小屋，门口向右；on 0–1 屋里亮；底 (x, y) */
  const cottage = (x, y, k, on, open = 1, time = 'night') => put(x, y, k, () => {
    const c = X.tone('#d8bd92', time), d = X.tone('#b0926a', time), hole = X.mix(X.tone('#3a2a2c', time), '#ffcf82', cl(on));
    box(-62, -92, 124, 92, c); box(34, -92, 28, 92, d); box(-68, -100, 136, 10, d, 2); for (let n = 0; n < 9; n++) box(-58 + RN[n + 20] * 100, -86 + RN[n + 30] * 78, 13, 2.4, 'rgba(90,64,40,.2)', 1);
    box(-48, -70, 20, 22, hole, 2); if (on > 0.05) { glow(-38, -58, 46, 0.5 * on); glow(4, -30, 80, 0.45 * on); }
    box(-18, -66, 44, 66, d, 2); box(-13, -61, 34, 61, hole); if (open < 0.98) box(-13, -61, 34 * (1 - open), 61, X.tone('#7a5236', time));
  });
  return { lit, moving, lamp, roofs, cottage, N, poly, limb, oval, fade, g, person };
}
/** 城墙里面、城门口：左边是城里的屋顶，头上是整片天；门洞 x = 330，看得见外面月光下的山坡。脚底 y = 246 */
function cityGate(S, X, J) {
  const { poly, limb, box, oval, glow, lens } = S, { N } = J;
  return (v, now, { up = 0, moon = [120, 6, 15] } = {}) => {
    S.sky('night', v, now, { sun: moon, hills: null }); if (up > 0.02) S.above(170, 60, up, now);
    lens(v, 0.5, () => { for (let n = -22; n < 8; n++) X.A.block(n * 56, 214, 52, 34 + RN[n + 50] * 40, { time: 'night', lit: RN[n + 80] > 0.62 ? 0.9 : 0.05, seed: n + 60, dome: n % 5 === 0 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 1; n++) X.A.block(n * 88 + 30, 236, 82, 62 + RN[n + 90] * 40, { time: 'night', lit: RN[n + 130] > 0.6 ? 0.9 : 0.05, seed: n + 20, door: 1, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
    lens(v, 1, () => {
      X.A.paving(232, '#a8957e', 'night');
      // 城墙，一块块大石头，墙顶有垛子
      const c = N('#b8a486'); box(236, 10, 1700, 226, c); for (let n = 0; n < 40; n++) box(236 + n * 42, -8, 25, 20, c); box(228, 8, 1700, 8, N('#d8c4a0'));
      for (let r = 0; r < 6; r++) { limb([[236, 48 + r * 34], [1900, 48 + r * 34]], 'rgba(20,18,50,.22)', 1.5); for (let n = 0; n < 24; n++) limb([[262 + n * 70 + (r % 2) * 34, 48 + r * 34], [262 + n * 70 + (r % 2) * 34, 82 + r * 34]], 'rgba(20,18,50,.18)', 1.4); }
      const G = 330, g = X.g0; g.beginPath(); g.moveTo(G - 52, 236); g.lineTo(G - 52, 120); g.arc(G, 120, 52, Math.PI, 0); g.lineTo(G + 52, 236); g.closePath(); g.fillStyle = N('#d8c4a0'); g.fill();
      g.save(); g.beginPath(); g.moveTo(G - 42, 238); g.lineTo(G - 42, 120); g.arc(G, 120, 42, Math.PI, 0); g.lineTo(G + 42, 238); g.closePath(); g.clip(); box(G - 50, 60, 100, 190, '#1a2354'); for (let n = 0; n < 12; n++) oval(G - 40 + RN[n] * 80, 80 + RN[n + 20] * 60, 0.9, 0.9, '#e8e6fa'); poly([[G - 50, 186], [G - 10, 172], [G + 50, 164], [G + 50, 250], [G - 50, 250]], '#2b3566'); for (const [x, k] of [[G - 26, 0.3], [G + 6, 0.34], [G + 32, 0.3]]) X.olive(x, 190, k, now, 'night'); poly([[G - 30, 240], [G + 34, 240], [G + 14, 190], [G + 4, 190]], '#6a6f9c'); g.restore();
    });
  };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, mother: { ...GOSPEL_FOLK.motherlaw, hair: '#2a1c1a', cloth: '#b8705f', shade: '#935446', top: '#b8705f', wrap: '#ecd9c0', band: '#935446' } }), X = gospelStage(S, K), J = bits(S, X, K), { g } = K; X.g0 = g;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S, { lit, moving, lamp, roofs, cottage, N } = J, gateway = cityGate(S, X, J);

  // ── 夜里的街 ──
  const arch = (x, y, w, h, c) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = c; g.fill(); };
  const lane = (v, now) => {
    S.sky('night', v, now, { sun: [150, 8, 14], hills: null });
    lens(v, 0.4, () => { box(-1500, 188, 3400, 900, N('#8d7a68')); for (let n = -16; n < 36; n++) X.A.block(n * 60, 190, 56, 60 + RN[n + 60] * 60, { time: 'night', lit: RN[n + 120] > 0.6 ? 0.8 : 0.05, seed: n + 70, dome: n % 6 === 0 }); });
    lens(v, 1, () => {
      X.A.paving(232, '#a8957e', 'night'); const C = ['#cdb48c', '#bfa27a', '#d8c39c', '#b59a76'];
      for (let n = -9; n < 18; n++) { const x = n * 128 - 30, h = 118 + RN[n + 30] * 62; if (x > 440 && x < 690) continue; box(x, 236 - h, 130, h, N(C[(n + 12) % 4])); box(x - 4, 230 - h, 134, 8, N('#e2cfa8'), 1); for (let q = 0; q < 6; q++) box(x + 8 + RN[q + n + 40] * 96, 246 - h + RN[q + n + 80] * (h - 30), 15, 2.6, 'rgba(20,18,50,.2)'); const on = RN[n + 200] > 0.74; arch(x + 40, 236, 34, 68, N('#5a4438')); box(x + 27, 176, 26, 60, N('#7a5a40')); if (RN[n + 170] > 0.3) { box(x + 84, 150, 20, 24, on ? '#ffcb78' : '#1c2148', 2); limb([[x + 82, 176], [x + 106, 176]], N('#e2cfa8'), 2.4); if (on) glow(x + 94, 162, 46, 0.5); } if (n % 3 === 0) S.jar(x + 112, 238, 0.9, N('#c2713f')); }
      // 会堂：台阶、两根柱子、关着的双扇门
      const Q = 552; box(420, 128, 290, 108, N('#a8916c')); box(416, 121, 298, 8, N('#cdb98f'), 1); box(Q - 104, 44, 238, 192, N('#e2d2b0')); poly([[Q - 116, 46], [Q + 15, 2], [Q + 146, 46]], N('#efe2c6')); box(Q - 112, 44, 254, 9, N('#cdbc98')); for (const x of [Q - 76, Q + 104]) X.A.pillar(x, 230, 170, 20, '#f1e6cc', 'night'); box(Q - 34, 96, 98, 136, N('#cdbc98'), 2); box(Q - 26, 104, 82, 128, N('#7a5236')); limb([[Q + 15, 106], [Q + 15, 230]], '#1c1a34', 2.4); for (const x of [Q - 18, Q + 23]) for (let r = 0; r < 3; r++) box(x, 112 + r * 39, 26, 31, N('#94683f'), 1); for (const x of [Q + 9, Q + 21]) oval(x, 172, 2.6, 2.6, N('#f0c46a')); for (let n = 0; n < 2; n++) { box(Q - 96 - n * 12, 226 + n * 7, 222 + n * 24, 9, N(n ? '#c9b087' : '#e6d6b2')); }
    });
  };
  function walk({ now, p, B }) {
    const v = cam(p, now), G = p.go, on = moving(p, B, 'go'), st = (q) => (on ? now * 6.2 + q : null); lane(v, now);
    lens(v, 1, () => {
      const dn = p.down * 0.36, F = 250; X.jesus(G + 330, F, now, { lean: on ? 0.12 : 0 });
      person('peter', G + 276, F - 2, { step: st(0), nod: dn * 0.6, ...lit(0.5) }); person('john', G + 234, F, { step: st(1.3), nod: dn * 0.6, ...lit(0.4) }); person('thaddaeus', G + 184, F - 2, { step: st(2.4), nod: dn, ...lit(0.3) });
      { const x = G + 98, y = F, sl = Math.sin(Math.PI * cl(p.slip)) ; person('thomas', x, y, { step: st(3), nod: dn * 1.2, h1: [24, -58] }); lamp(x + 25, y - 60, now); void sl; }
      { const b = p.back > 0.5, sl = p.slip; person('philipg', G + 42, F + 1, { face: b ? -1 : 1, step: st(0.8), nod: b ? -0.2 : dn, lean: 0.34 * sl, h1: sl > 0.1 ? [lerp(8, 34, sl), lerp(-42, -56, sl)] : p.down > 0.9 ? [8, -62] : undefined, rim: 0.25, rimC: '255,190,110' }); }
    });
  }
  function talk({ now, p, B }) {
    const v = cam(p, now), W = moving(p, B, 'jx'), h = p.huddle; lane({ ...v, cx: v.cx + 820 }, now);
    lens(v, 1, () => {
      const F = 250, t = p.turn > 0.5; X.jesus(p.jx, F, now, { lean: W ? -0.12 : 0 });
      person('peter', 326, F - 4, { face: t ? -1 : 1, ...lit(0.45) }); person('john', 366, F - 2, { face: t ? -1 : 1, ...lit(0.4) });
      const f = (d) => (t ? 1 : d), hh = h * (t ? 0 : 1), shake = p.no > 0.05 ? 0.16 * Math.sin(now * 5) * p.no : 0;
      person('thaddaeus', lerp(196, 176, h), F - 4, { face: f(-1), nod: 0.24 * hh, lean: 0.14 * hh, h1: hh > 0.5 ? [22, -60] : undefined, ...lit(0.35) });
      person('andrew', lerp(20, 62, h), F - 4, { face: 1, nod: 0.24 * hh, lean: 0.14 * hh, ...lit(0.2) });
      person('thomas', lerp(152, 140, h), F, { face: f(-1), nod: 0.2 * hh, lean: 0.1 * hh, h1: [20, -60], ...lit(0.3) }); lamp(lerp(152, 140, h) + 22 * f(-1), F - 62, now);
      person('philipg', 98, F + 2, { face: 1, nod: 0.18 * hh + shake, h1: p.no > 0.2 ? [22, -66] : t && h < 0.6 ? [10, -58] : undefined, h2: p.no > 0.2 ? [-10, -62] : undefined, rim: t ? 0.5 : 0.3, rimC: LIGHT.rim });
    });
  }
  // ── 打柴的父子 ──
  const sticks = (x, y, k, n, rot = 0.25) => put(x, y, k, () => { for (let q = 0; q < n; q++) { const u = (q % 4) * 5 - 8, w = Math.floor(q / 4) * -5; limb([[u + w * 0.2 - 3, 17 + (q % 3) * 2], [u + 3 + RN[q] * 3, -19 - RN[q + 5] * 6]], q % 2 ? '#8a6040' : '#6f4c34', 4); } limb([[-12, 4], [12, 1]], '#d8b777', 2.4); }, rot);
  const wild = (v, now, dk = 0) => { S.sky(dk ? 'night' : 'dusk', v, now, { sun: null, hills: ['#5a3f62', '#46335a'], y: 190 }); if (dk) fade(0.55, () => box(-1600, 150, 3600, 900, '#141a3c')); lens(v, 0.7, () => { box(-1500, 206, 3400, 900, '#4a3850'); for (const [x, k] of [[-200, 0.8], [-20, 0.7], [160, 0.6], [330, 0.8], [480, 0.7], [640, 0.8]]) X.olive(x, 212, k, now, 'dusk'); }); lens(v, 1, () => { S.flat(230, '#584258'); poly([[-1600, 242], [1900, 242], [1900, 264], [-1600, 264]], '#7d6070'); for (let n = 0; n < 40; n++) { const x = -640 + RN[n] * 1640; limb([[x, 284 + (n % 4) * 6], [x + 1, 274 + (n % 4) * 6]], '#6f566c', 2); } }); };
  function wood({ now, p }) {
    const v = cam(p, now); wild(v, now);
    lens(v, 1, () => { const u = p.load, a = cl(u * 2), b = cl(u * 2 - 1); person('boy', 170, 254, { k: 0.74, nod: 0.1, legs: 'front', h1: [10, -56] }); sticks(156, 206, 0.62, 5); const x = 236; person('farmer', x, 254, { face: -1, lean: lerp(0.1, 0.14, b), h1: b > 0.4 ? [8, -66] : [38, -56], h2: b > 0.4 ? [2, -60] : [30, -50] }); if (b > 0.4) sticks(x + 17, 184, 1.05, 12, -0.2); else sticks(286, 240, 1.05, 12, 1.4); void a; limb([[300, 254], [340, 250]], '#6f4c34', 4); lamp(330, 252, now, 1.1); });
  }
  function woodwalk({ now, p }) {
    const v = cam(p, now); wild(v, now, 1);
    lens(v, 1, () => { const u = p.go, st = u < 0.98 ? now * 5.4 : null, x = lerp(70, 262, u); person('farmer', x, 254, { step: st, lean: 0.14, h1: [28, -58] }); sticks(x - 15, 184, 1.05, 12, 0.2); lamp(x + 29, 194, now, 1.2); g.save(); g.translate(x + 54, 256); g.scale(1, 0.22); glow(0, 0, 60, 0.9); g.restore(); person('boy', x - 62, 255, { k: 0.74, step: st ? st * 1.3 : null, h1: [10, -56], lean: 0.06, rim: 0.4, rimC: '255,190,110' }); sticks(x - 75, 207, 0.62, 5); });
  }
  // ── 亮着的一扇窗 ──
  const hut = (v, now, t) => {
    S.sky(t, v, now, { sun: t === 'night' ? [60, 10, 13] : [-10, 156, 18], hills: null }); const M = (c) => X.tone(c, t);
    lens(v, 0.5, () => { box(-1500, 203, 3400, 900, X.tone('#a8957e', t)); for (let n = -14; n < 20; n++) X.A.block(n * 62, 206, 58, 36 + RN[n + 60] * 44, { time: t, lit: 0, seed: n + 70 }); });
    lens(v, 1, () => { X.A.paving(230, '#b8a283', t); box(190, 70, 260, 166, M('#d8bd92')); box(182, 62, 276, 10, M('#efe2c6'), 2); for (let n = 0; n < 10; n++) box(200 + RN[n + 20] * 230, 82 + RN[n + 30] * 130, 17, 2.6, 'rgba(60,40,50,.18)'); box(204, 122, 56, 112, M('#b0926a'), 2); box(210, 128, 44, 106, M('#7a5236')); for (const x of [221, 232, 243]) limb([[x, 130], [x, 232]], M('#523524'), 1.8); box(300, 118, 78, 56, M('#b0926a'), 2); box(306, 124, 66, 44, '#ffcb78', 1); glow(339, 146, 110, t === 'night' ? 0.6 : 0.3); });
  };
  function birth({ now, p }) {
    const v = cam(p, now); hut(v, now, 'night');
    lens(v, 1, () => { // 窗里：一个弯着腰的帮手的影子，来来回回
      const q = 338 + 10 * Math.sin(now * 0.7); g.save(); g.beginPath(); g.rect(306, 124, 66, 44); g.clip(); poly([[q - 11, 172], [q - 8, 148], [q + 8, 148], [q + 12, 172]], '#8a5a34'); oval(q + 2, 142, 7, 8, '#8a5a34'); g.restore(); limb([[339, 124], [339, 168]], '#8a6040', 2.4);
      const t = now * 0.62, x = 118 + 58 * Math.sin(t); person('hired2', x, 250, { face: Math.cos(t) > 0 ? 1 : -1, step: Math.abs(Math.cos(t)) > 0.25 ? now * 5.4 : null, nod: 0.28, h1: [9, -60], h2: [14, -58] }); S.oil(278, 236, 1.1, now); });
  }
  function dawn({ now, p }) {
    const v = cam(p, now); hut(v, now, 'dawn');
    lens(v, 1, () => { limb([[339, 124], [339, 168]], '#a07850', 2.4); const u = cl(p.cry * 1.5); person('hired2', lerp(80, 166, u), 250, { face: 1, step: u < 0.97 && u > 0.03 ? now * 6 : null, nod: -0.12, h1: [lerp(9, 26, u), lerp(-60, -84, u)], h2: [lerp(14, 20, u), lerp(-58, -88, u)] }); for (let n = 0; n < 4; n++) { const x = 40 + n * 34 + ((now * 12) % 60), y = 60 - n * 9 + Math.sin(now * 3 + n) * 3; limb([[x - 7, y - 4], [x, y], [x + 7, y - 4]], '#4a3a52', 1.8); } });
  }
  function joy({ now, p }) {
    const v = cam(p, now); S.wash(['#b98a68', '#d9b084'], -80, 220);
    lens(v, 1, () => { box(-1600, 190, 3600, 42, '#a87850'); box(-1600, 230, 3600, 900, '#96694a'); for (let n = -14; n < 22; n++) limb([[n * 86, 232], [(n * 86 - 200) * 1.7 + 200, 340]], 'rgba(60,34,34,.2)', 1.5); box(66, 96, 60, 60, '#e2c08f', 2); box(72, 102, 48, 48, '#ffdfae'); glow(96, 126, 150, 0.6, '255,226,170'); poly([[72, 150], [120, 150], [240, 300], [130, 300]], 'rgba(255,232,180,.22)');
      X.A.matt(212, 254, 2); poly([[262, 246], [272, 224], [304, 224], [300, 248]], '#e8dcc6'); S.jar(338, 238, 1.1); X.basin(120, 256, 0.9, now);
      person('mother', 226, 250, { sit: 1, seat: 12, legs: 'cross', nod: 0.42, lean: 0.1, h1: [24, -36], h2: [12, -30] }); { const r = Math.sin(now * 1.2) * 0.05; put(247, 212, 1, () => { oval(0, 0, 17, 9, '#f4ecd9'); limb([[-10, -5], [-4, 7]], '#d6cab0', 1.8); limb([[-2, -8], [5, 7]], '#d6cab0', 1.8); oval(13, -4, 6, 6, '#c48a66'); oval(14, -7.6, 5, 2.6, '#3a2620'); }, -0.2 + r); } oval(246, 220, 4.4, 4.4, '#ad7449');
      person('hired2', 296, 252, { face: -1, sit: 0.7, seat: 26, lean: 0.24, nod: 0.24, h1: [34, -46] }); });
  }
  // ── 巷子分岔的地方 ──
  const forks = (v, now, up = 0) => {
    S.sky('night', v, now, { sun: [330, 4, 13], hills: null }); if (up > 0.02) S.above(212, 150, up, now);
    lens(v, 0.86, () => { box(-1500, 214, 3400, 900, N('#8d7a68')); const C = ['#cdb48c', '#bfa27a', '#d8c39c', '#b59a76', '#cdb48c']; [[-560, 440], [-70, 130], [120, 152], [328, 126], [512, 700]].forEach(([x, w], n) => { const h = 128 + (n % 3) * 26; box(x, 226 - h, w, h, N(C[n])); box(x + w - 18, 226 - h, 18, h, N('#8f7858')); box(x - 5, 220 - h, w + 10, 8, N('#e2cfa8'), 1); for (let q = 0; q < Math.min(9, w / 20); q++) box(x + 8 + RN[q + n * 9] * (w - 40), 238 - h + RN[q + n * 9 + 40] * (h - 40), 15, 2.6, 'rgba(20,18,50,.2)'); if (w < 200) box(x + 30, 134, 18, 22, n === 2 ? '#ffcb78' : '#1c2148', 2); });
      for (const [x, w] of [[-120, 50], [60, 60], [272, 56], [454, 58]]) { box(x, 80, w, 146, '#10142f'); poly([[x, 226], [x + w, 226], [x + w * 0.62, 178], [x + w * 0.38, 178]], '#262c50'); } });
    lens(v, 1, () => X.A.paving(232, '#a8957e', 'night'));
  };
  function fork({ now, p }) {
    const v = cam(p, now), a = p.all; forks(v, now);
    lens(v, 1, () => { const F = 252, wv = (n) => (a > 0.05 ? { h1: [lerp(8, 26, a), lerp(-44, -66 + 6 * Math.sin(now * 3.4 + n), a)] } : {}), lk = (d, n) => (p.look > 0.5 ? (Math.sin(now * 1.3 + n * 2) > 0 ? 1 : -1) : d);
      X.jesus(250, F, now, { bright: p.br }); if (p.br > 1.02) glow(250, 200, 220, 0.5 * (p.br - 1) * 2, '255,226,160');
      person('andrew', 38, F - 4, { face: lk(1, 1), ...lit(0.3), ...wv(1) }); person('thaddaeus', 82, F - 5, { face: lk(1, 2), ...lit(0.35) }); person('peter', 318, F - 4, { face: lk(-1, 3), ...lit(0.5), ...wv(3) }); person('john', 360, F - 2, { face: lk(-1, 4), ...lit(0.45) });
      person('philipg', lerp(120, 182, p.near), F, { face: lk(1, 5), step: p.near < 0.97 ? now * 6 : null, ...lit(0.55), nod: a > 0.6 ? -0.12 : 0, h1: a > 0.05 ? [lerp(8, 24, a), lerp(-44, -88, a)] : undefined }); person('thomas', 132, F + 1, { face: lk(1, 6), h1: [22, -58], ...lit(0.4) }); lamp(132 + 24 * lk(1, 6), F - 60, now);
    });
  }
  function alone({ now, p }) { const v = cam(p, now); forks(v, now, p.up); lens(v, 1, () => { X.jesus(212, 254, now, { bright: lerp(0.85, 1.1, p.up) }); }); }
  function city({ now, p }) { const v = cam(p, now); roofs(v, now, { lit: 0.25 }); }
  function gate({ now, p }) {
    const v = cam(p, now); gateway(v, now, { up: 0.5 * p.up }); const u = p.go, st = u < 0.97 ? now * 6 : null;
    lens(v, 1, () => { const x = (b) => b - 200 * (1 - u); X.jesus(x(216), 252, now, { lean: 0.1 * (1 - u) }); for (const [n, b, y] of [['peter', 160, 250], ['john', 124, 252], ['thomas', 78, 251], ['philipg', 36, 253], ['thaddaeus', -4, 250]]) person(n, x(b), y, { step: st ? st + b : null, nod: -0.1 * u, ...lit(0.4), ...(n === 'thomas' ? { h1: [24, -58] } : {}) }); lamp(x(78) + 25, 191, now); });
  }
  return { walk, talk, near: talk, wood, woodwalk, birth, dawn, joy, fork, alone, city, gate };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
