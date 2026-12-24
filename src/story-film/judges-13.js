// 《士师记》第 13 章故事版的画面：天使向玛挪亚的妻子显现，参孙出生。
// 光照第 9 章开头：玛挪亚 = 橙，他的妻子 = 淡紫蓝，参孙 = 嫩黄绿（小小一点，慢慢长大），以色列人 蓝白，非利士人 红。
// 天使 = 带细光芒的亮光（和耶和华没有轮廓的金光分得开）；耶和华的灵 = 金光和散点，没有形状。不画坛上的祭牲，只画火。
import { GOLD, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { MANOAH, MOTHER, SAMSON, STONE, WOOD } from './judges-9.js';
import { mizpah } from './judges-11.js';

const HAIR = '226,206,196';
const RND = (() => { const r = seeded(1313); return Array.from({ length: 900 }, () => r()); })();

/** 琐拉、小山羊、磐石坛：第 14、15 章也用 */
export function zorah(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = mizpah(K), { blaze, fade, hill, shape, village } = S;
  /** 小山羊，朝右；dir -1 朝左 */
  const kid = (x, y, k, now, { dir = 1, walk = 0, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); for (const [e, p] of [[-12, 0], [-8, 2], [8, 1], [12, 3]]) seg(e, -13, e + Math.sin(now * 7 + p) * 3 * walk, 0, HAIR, 1, 2.4); shape([[-16, -25], [0, -29, 13, -26], [18, -19, 13, -12], [0, -9, -13, -12], [-19, -18, -16, -25]]); g.closePath(); fill('#6a5a60'); ink(HAIR, 1, 1.3); shape([[-16, -25], [-21, -28, -19, -33]]); ink(HAIR, 1, 1.8); shape([[9, -24], [12, -35, 18, -38], [26, -37, 31, -30], [28, -27, 22, -27], [19, -20, 14, -15]]); g.closePath(); fill('#6a5a60'); ink(HAIR, 1, 1.3); seg(18, -38, 15, -43, GOLD, 1, 1.8); seg(21, -38, 19, -43, GOLD, 1, 1.8); shape([[14, -34], [8, -34, 6, -29]]); ink(HAIR, 1, 2); ell(23, -33, 1, 1); fill('#fff'); }));
  /** 田里的一块平磐石；火从上面烧起来 */
  const rock = (x, y, k, now, { f = 0, h = 60 } = {}) => { at(x, y, 0, () => { g.scale(k, k); path([[-74, 5], [-68, -10], [-52, -13], [-46, -24], [-18, -23], [-8, -27], [30, -25], [46, -22], [52, -9], [70, -6], [78, 5], [30, 8], [-20, 7]]); g.closePath(); fill('#414862'); ink(STONE, 1, 1.4); path([[-46, -24], [-40, -15], [-6, -17], [4, -13], [40, -15], [46, -22]]); ink(STONE, 0.6, 1); path([[-52, -13], [-40, -15]]); ink(STONE, 0.4, 1); path([[40, -15], [52, -9]]); ink(STONE, 0.4, 1); for (const [a, b, c, d] of [[-34, -8, -20, 0], [10, -10, 18, 0], [36, -8, 44, -2]]) seg(a, b, c, d, STONE, 0.4, 1); }); if (f > 0) blaze(x, y - 22 * k, 46 * k, h, now, f, 7); };
  /** 琐拉：山上的小城 */
  const zor = (now, lit = 0.8) => { hill(60, 116, 170, 206, '#22305a'); village(60, 156, 0.46, lit, now, 0.25); };
  return { ...S, kid, rock, zor };
}

export const BEATS = [
  { at: '交在非利士人（住在西边海岸的民族）手里四十年', set: 'forty', dur: 7, p: {} },
  { at: '他的妻子不能生育', set: 'barren', dur: 7, p: {} },
  { at: '耶和华的使者（天使）向那女人显现', set: 'appear', dur: 7, p: {} },
  { at: '酒和烈酒都不可喝，', set: 'wine', dur: 6.5, p: {} },
  { at: '剃刀不可碰他的头', set: 'razor', dur: 7, p: {} },
  { at: '有一个上帝的人来到我这里', set: 'tell', dur: 7, p: {} },
  { at: '再到我们这里来', set: 'pray', dur: 7, p: {} },
  { at: '那女人坐在田里的时候', set: 'field', dur: 7, p: {} },
  { at: '女人急忙跑去', set: 'run', dur: 6.5, p: {} },
  { at: '「是我。」', set: 'iam', dur: 7, p: {} },
  { at: '凡从葡萄树出来的', set: 'vine', dur: 7, p: {} },
  { at: '我们好为你预备一只小山羊', set: 'kid', dur: 7, p: {} },
  { at: '它是奇妙的', set: 'name', dur: 7, p: {} },
  { at: '在磐石上献给耶和华', set: 'offer', dur: 7, p: {} },
  { at: '在坛上的火焰里升上去了', set: 'ascend', dur: 8, p: {} },
  { at: '就脸伏在地上', set: 'fall', dur: 7, p: {} },
  { at: '我们一定要死', set: 'die', dur: 6.5, p: {} },
  { at: '要是耶和华想要杀我们', set: 'reason', dur: 7, p: {} },
  { at: '给他起名叫参孙', set: 'birth', dur: 7, p: {} },
  { at: '孩子长大了', set: 'grow', dur: 7, p: {} },
  { at: '在玛哈尼但', set: 'stir', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = zorah(K), { angel, blaze, booth, bowl, curve, dot, fade, haze, house, jar, kid, lamp, mat, motes, oliveT, one, prints, road, rock, scene, shape, smoke, spots, town, tufts, village, vineT, wheat, words, zor } = S;
  const man = (x, y, r = 9, now = 0, a = 1) => one(x, y, MANOAH, r, a, now), wife = (x, y, r = 8.5, now = 0, a = 1) => one(x, y, MOTHER, r, a, now), son = (x, y, r, now, a = 1) => one(x, y, SAMSON, r, a, now);
  return {
    forty({ now, s }) {
      sky(1); S.land(188); town(-60, 204, 0.6, now, { lit: 0.9 }); const t = ramp(s, 0, 6); haze(lerp(-60, 170, t), 210, 200, 70, 0.7, FOE); for (const [x, y, k, e] of [[120, 196, 0.34, 0.1], [226, 204, 0.4, 0.4], [340, 196, 0.36, 0.7]]) village(x, y, k, 0.8 - 0.5 * cl(t * 3 - (x - 80) / 130), now, e); spots(0, 0, 175, 24, 40, 3).forEach(([u, v]) => { const x = 220 + u, q = cl(t * 1.7 - (x - 40) / 560); dot(lerp(x - 330, x, q), 234 + v, 4, FOE); }); for (const [x, y] of [[104, 206], [120, 210], [214, 214], [234, 216], [328, 206], [350, 208]]) dot(x, y, 3.4, LAMP, 0.8);
    },
    barren({ now, s }) {
      sky(0.95); S.land(190); const t = ramp(s, 0, 5.4); house(306, 210, 1.05, now, { lit: 0.8 }); house(84, 208, 0.95, now, { lit: 0.9 }); const h = ramp(s, 0.4, 3); [[40, 226], [56, 232]].forEach(([x, y]) => dot(x, y, 6.4, LAMP)); for (let n = 0; n < 5; n++) { const q = t * 14 + n * 1.3; dot(104 + Math.cos(q) * 30, 246 + Math.sin(q) * 9 - Math.abs(Math.sin(q * 2)) * 5, 3.4, LAMP); } man(286, 236, 9, now); wife(320, 238, 8.5, now, 1 - 0.3 * h); S.tears(320, 246, 262, now, 0.7 * h); // 隔壁有孩子跑来跑去，这家只有两个人
    },
    appear({ now, s }) {
      scene(0.3, 194); tufts(216, 60, now, 60); oliveT(60, 226, 0.95, now); const t = ramp(s, 0.2, 3.8); wife(124, 240, 8.5, now); angel(270, lerp(90, 196, t), now, lerp(0.2, 1, t), 1.05); haze(200, 236, 130, 30, 0.7 * t); words(256, 206, 140, 236, now, '255,240,200', ramp(s, 3, 4.6), 14, 14);
    },
    wine({ now, s }) {
      scene(0.25, 194); const t = ramp(s, 0.6, 4.4); wife(92, 238, 8.5, now); angel(92, 120, now, 0.8, 0.7); const X = lerp(0, 60, t); fade(1 - 0.55 * t, () => { jar(228 + X, 254, 44, 1); bowl(276 + X, 252, 1.25, 1); at(186 + X, 248, 0, () => { S.bunch(0, -12, 1.5); }); jar(322 + X, 256, 32, 1); }); // 酒坛、葡萄、碗退到一边去
    },
    razor({ now, s }) {
      sky(1); S.land(204); haze(210, 220, 150, 40, 0.6); at(lerp(170, 86, ramp(s, 0.4, 4.2)), 248, -0.12, () => { path([[-58, -9], [-52, -13], [8, -12], [8, 0], [-46, 1]]); g.closePath(); fill('#a8743c'); ink('250,214,150', 1, 1.3); seg(-46, 1, 8, 0, '255,244,214', 1, 2); seg(-50, -8, 6, -7.4, '120,78,38', 0.8, 1); g.beginPath(); g.roundRect(8, -12, 40, 9, 3); fill('#5c4028'); ink(WOOD, 1, 1.2); for (let n = 0; n < 6; n++) seg(13 + n * 5, -12, 11 + n * 5, -3, WOOD, 0.8, 1.2); }); // 铜剃刀退开
      const t = ramp(s, 1, 5); haze(268, 206, 70, 60, t, SAMSON); son(268, 222, lerp(3, 7, t), now, 0.3 + 0.7 * t); angel(268, 96, now, 0.75, 0.75); motes(268, 210, 8, 60, Math.PI, TAU, now, t, { n: 16 });
    },
    tell({ now, s }) {
      scene(0.25, 194); house(110, 214, 1.25, now, { lit: 0.8 }); const P = curve([400, 236], [330, 258], [260, 236], [200, 240]), t = ramp(s, 0, 2.4), [x, y] = P(t); prints(P, t, MOTHER, 1, 0.08); man(138, 236, 9, now); wife(x, y - 4, 8.5, now); words(188, 228, 150, 230, now, MOTHER, ramp(s, 2.2, 3.2), 8, 8); fade(0.6 * ramp(s, 1.4, 3.6), () => { angel(292, 120, now, 1, 0.8); dot(250, 140, 5, MOTHER); }); // 半透明的：她说的那个人
    },
    pray({ now, s }) {
      sky(1); S.land(200); house(320, 216, 1, now, { lit: 0.6 }); man(150, 240, 10, now); wife(286, 240, 7, now, 0.8); const t = ramp(s, 0, 4.6); for (let n = 0; n < 22; n++) { const q = (((now * 0.13 + n / 22) % 1) + 1) % 1; ell(150 + (RND[n] - 0.5) * lerp(8, 60, q), lerp(226, 40, q), 2, 2); fill(`rgba(${MANOAH},${Math.sin(Math.PI * q) * cl(t * 3)})`); } S.glow(150, 0, now, ramp(s, 2.4, 6), 1.2);
    },
    field({ now, s }) {
      scene(0.5, 190); wheat(204, 26, now, { n: 160 }); const t = ramp(s, 0, 4); wife(214, 244, 8.5, now); angel(lerp(380, 292, t), lerp(110, 200, t), now, lerp(0.3, 1, t), 1.05); house(-10, 200, 0.5, now, { lit: 0.7 }); man(26, 204, 5, now); wheat(262, 40, now, { n: 60, k: 1.1, a: 0.9 });
    },
    run({ now, s }) {
      scene(0.5, 188); house(64, 208, 1.05, now, { lit: 0.7 }); man(96, 230, 9, now); wheat(200, 20, now, { n: 120, x0: 190, x1: R }); angel(388, 196, now, 0.9, 0.8); const P = curve([350, 238], [280, 268], [200, 232], [124, 238]), t = ramp(s, 0, 3), [x, y] = P(t); prints(P, t, MOTHER, 1.1, 0.06); for (let n = 1; n < 9; n++) { const [u, v] = P(Math.max(0, t - n * 0.02)); ell(u, v - 5, 4 - n * 0.35, 4 - n * 0.35); fill(`rgba(${MOTHER},${(0.5 - n * 0.05) * (t < 1 ? 1 : 0)})`); } wife(x, y - 5, 8.5, now); words(118, 228, 102, 226, now, MOTHER, ramp(s, 3, 3.8), 6, 8);
    },
    iam({ now, s }) {
      scene(0.45, 190); wheat(204, 22, now, { n: 150 }); angel(296, 198, now, 1, 1.1 + 0.15 * ramp(s, 3.6, 5)); const t = ramp(s, 0, 2.6); wife(lerp(90, 210, t), 246, 8.5, now); man(lerp(30, 158, t), 242, 9, now); prints((u) => [lerp(20, lerp(30, 158, t), u), 254], 1, MANOAH, 1, 0.1); words(170, 234, 270, 206, now, MANOAH, ramp(s, 2, 2.8) * (1 - ramp(s, 3.8, 4.6)), 10, 10); words(274, 206, 172, 236, now, '255,240,200', ramp(s, 3.8, 4.8), 8, 6);
    },
    vine({ now, s }) {
      scene(0.45, 190); vineT(300, 252, 1.35, now); const t = ramp(s, 0.4, 4.6); wife(lerp(228, 120, t), 246, 8.5, now); prints((u) => [lerp(232, lerp(228, 126, t), u), 256], 1, MOTHER, 1, 0.14); man(84, 244, 9, now); angel(100, 130, now, 0.9, 0.85); words(104, 148, lerp(200, 124, t), 232, now, '255,240,200', 1, 12, 12); // 她从葡萄树旁走开
    },
    kid({ now, s }) {
      scene(0.4, 192); house(40, 210, 0.9, now, { lit: 0.7 }); const t = ramp(s, 0, 3.4), x = lerp(20, 140, t); kid(x + 36, 256, 0.95, now, { walk: t < 1 ? 1 : 0 }); man(x, 240, 9, now); wife(x - 30, 246, 8, now); angel(310, 190, now, 1, 1.05); rock(236, 220, 0.5, now); const q = ramp(s, 3, 5.4); words(296, 200, 240, 206, now, '255,240,200', q, 10, 8); S.glow(236, 30, now, q * 0.7, 0.8);
    },
    name({ now, s }) {
      sky(1); S.land(206); const t = ramp(s, 1.2, 5.4); haze(260, 150, 260, 200, 0.7 * t); angel(270, 180, now, 1, lerp(0.95, 1.5, t)); man(120, 242, 9, now); wife(86, 248, 8, now); words(132, 234, 238, 190, now, MANOAH, 1 - ramp(s, 2, 3.4), 12, 10); for (let n = 0; n < 90; n++) { const a = RND[n] * TAU, d = lerp(40, 70 + RND[n + 100] * 330, t), y = 180 + Math.sin(a) * d * 0.7 - 20 * t; if (y < 204) { ell(270 + Math.cos(a) * d, y, 1.5, 1.5); fill(`rgba(255,240,200,${t * (0.6 + 0.4 * Math.sin(now * 2 + n))})`); } } // 名字没有说出来，光散满了天
    },
    offer({ now, s }) {
      sky(0.9); S.land(196); const f = ramp(s, 0.6, 3.6); haze(222, 200, 150, 90, 0.8 * f, '255,180,100'); rock(222, 246, 1.05, now, { f, h: lerp(20, 78, f) }); bowl(144, 254, 1, 1); man(92, 240, 9, now); wife(62, 246, 8, now); angel(338, 196, now, 1, 0.9); smoke(222, 150, 120, now, 0.5 * f);
    },
    ascend({ now, s }) {
      sky(1); S.land(200); const f = ramp(s, 0, 2.6), t = ramp(s, 1, 6.6), H = lerp(70, 250, f); haze(222, 130, 110, 190, f, '255,196,120'); rock(222, 254, 1.05, now); for (const [w, h, c] of [[30, H, 'rgba(216,96,52,0.8)'], [21, H * 0.86, 'rgba(244,158,76,0.85)'], [11, H * 0.7, 'rgba(255,228,150,0.9)']]) { const E = (e) => Array.from({ length: 26 }, (_, m) => { const u = m / 25; return [222 + Math.sin(u * 7 - now * 4) * 7 * u + e * w * (1 - u) ** 0.55 * (1 + 0.22 * Math.sin(u * 19 - now * 6 + e)), 232 - u * h]; }); path([...E(-1), ...E(1).reverse()]); g.closePath(); fill(c); } blaze(222, 234, 54, 52, now, 0.95, 7); const y = lerp(180, 34, t); motes(222, y + 20, 10, 90, 0.4, Math.PI - 0.4, now, 1, { n: 26 }); angel(lerp(300, 222, ramp(s, 0, 1.4)), y, now, 1, 1); man(92, 244, 9, now); wife(60, 250, 8, now);
    },
    fall({ now, s }) {
      sky(1); S.land(200); rock(222, 246, 1.05, now, { f: 0.5 * (1 - ramp(s, 1, 5)) + 0.12, h: lerp(50, 14, ramp(s, 0, 4)) }); smoke(222, 210, 170, now, 0.45); S.glow(222, -30, now, 1 - ramp(s, 0.6, 5) * 0.8, 1); const t = ramp(s, 0.2, 2); for (const [x, c, r] of [[104, MANOAH, 9], [66, MOTHER, 8]]) { const y = lerp(238, 262, t); haze(x, 268, 34, 7, 0.9 * t, c); haze(x, y, 34, 24, 0.7, c); ell(x, y, r * (1 + 0.1 * t), r * (1 - 0.12 * t)); fill(`rgba(${c},1)`); } // 两点光贴在地上
    },
    die({ now, s }) {
      sky(1); S.land(200); rock(300, 246, 0.95, now); smoke(300, 212, 130, now, 0.35); const f = ramp(s, 0.4, 3.4), j = Math.sin(now * 16) * 1.6 * f; wife(196, 244, 8.5, now); man(140 + j, 246, 9 - f, now, 1 - 0.3 * f); words(150, 238, 186, 240, now, MANOAH, 1, 9, 16);
    },
    reason({ now, s }) {
      sky(1); S.land(200); const t = ramp(s, 0.4, 5); S.glow(300, 70, now, 0.8 * ramp(s, 0, 2.4), 0.9); rock(300, 246, 0.95, now, { f: 0.7, h: 46 }); smoke(300, 200, 130, now, 0.4); wife(196, 244, 9.5, now); haze(180, 240, 90, 50, 0.6 * t, MOTHER); words(186, 236, 150, 240, now, MOTHER, 1, 10, 10); man(136, 246, lerp(7.5, 9.5, t), now, lerp(0.45, 1, t));
    },
    birth({ now, s }) {
      S.room(now, { FY: 214, door: 330, open: 1 }); lamp(60, 200, now, 1, 1.2); mat(196, 252, 150, 1); const t = ramp(s, 0.2, 3.2); haze(200, 236, lerp(20, 130, t), lerp(16, 90, t), 0.8 * t, SAMSON); son(200, 236, lerp(1.5, 5.6, t), now, t); wife(168, 230, 9, now); man(lerp(330, 236, ramp(s, 0, 2.4)), 232, 9, now);
    },
    grow({ now, s }) {
      scene(0.5, 192); zor(now); S.ground(206, '#172241'); house(120, 226, 0.7, now, { lit: 0.8 }); wife(96, 244, 7.5, now); man(140, 246, 8, now); const t = ramp(s, 0, 5.6), P = curve([164, 252], [220, 270], [270, 236], [330, 242]); S.glow(lerp(200, 330, t), 60, now, 0.9 * ramp(s, 1, 4), 1); for (let n = 0; n < 5; n++) { const q = n / 4; if (t > q) { const [x, y] = P(q); ell(x, y - 5, 3 + n * 1.6, 3 + n * 1.6); fill(`rgba(${SAMSON},0.28)`); } } const [x, y] = P(t); prints(P, t, SAMSON, 1, 0.07); haze(x, y - 5, 70, 56, t, SAMSON); son(x, y - 5, lerp(4, 11, t), now);
    },
    stir({ now, s }) {
      sky(1); S.land(192); zor(now, 0.5); village(400, 186, 0.36, 0.5, now, 0.7); S.ground(204, '#172241'); for (const [x, y, k] of [[96, 226, 0.8], [152, 218, 0.7], [296, 220, 0.75], [350, 230, 0.9]]) booth(x, y, k, 0.6); const t = ramp(s, 0.2, 3.4), sh = Math.sin(now * 5) * 3 * t; haze(-60, 190, 140, 50, 0.8, FOE); for (let n = 0; n < 60; n++) { const q = (((now * 0.32 + RND[n]) % 1) + 1) % 1, y = 90 + RND[n + 60] * 170 + Math.sin(q * 6 + n) * 8, x = lerp(430, -30, q); seg(x, y, x + 10 + RND[n + 120] * 14, y - 1.5, GOLD, 0.6 * t * Math.sin(Math.PI * q), 1.3); } S.glow(222, 232, now, t, 0.8); son(222 + sh, 240, 11, now); tufts(250, 30, now, 30);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
