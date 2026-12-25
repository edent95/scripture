// 约翰福音 19 章（讲成故事）：坐不住的总督，和站在那里的母亲。受难不画人：鞭打画一扇关着的门，山头只有远远三根木头的影子，光暗下去；不画身体，只画裹好的细麻布。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, PRAE, SKULL, TOMB, VAULT, gospelStage } from './gospel-stage.js';

const PRAET = { cx: 180, cy: 150, z: 0.9, pil: 300, turn: -1, arm: 0, up: 0, jx: 460, bow: 0 };
const HALL = { cx: 200, cy: 150, z: 0.9, pil: 222, turn: 1, arm: 0, up: 0, door: 0.6 };
const HILL = { cx: 200, cy: 150, z: 1, dark: 0.15, lit: 0.7 };
/** 十字架脚下：木柱 212，左边是兵，右边是母亲、门徒、她的姐妹和两个马利亚 */
const FOOT = { cx: 200, cy: 150, z: 1, dark: 0.2, br: 0.8, men: 1, lots: 0, up: 0.3, mum: -1, jn: 330, arm: 0, sour: 0, reed: 0, dusk: 0 };
const START = {
  praet: PRAET, praetB: PRAET, passage: { cx: 200, cy: 150, z: 1, nod: 0 }, barrack: { cx: 200, cy: 160, z: 1, go: 0 },
  hall: HALL, hallB: { ...HALL, pil: 112, turn: -1, door: 0 }, voyage: { cx: 200, cy: 150, z: 1, x: 80 },
  seat: { cx: 200, cy: 150, z: 0.8, jx: 200, up: 0, arm: 0, nod: 0 }, road: { cx: 160, cy: 150, z: 0.9, go: 0 },
  hill: HILL, foot: { ...FOOT, cx: 150, cy: 176, z: 1.15 }, desk: { cx: 200, cy: 150, z: 1, pr: 60, on: 0 },
  home: { cx: 150, cy: 150, z: 1, go: 0 },
  late: { ...FOOT, cx: 190, cy: 160, z: 1.2, dark: 0.45, br: 0.7, men: 0, jn: 298, arm: 1, sour: 1 }, duskH: { ...HILL, dark: 0.62, lit: 0 },
  dusk: { ...FOOT, cx: 180, dark: 0.6, br: 0, men: 2, jn: 298, arm: 0.6, up: 0, dusk: 1 }, eve: { cx: 180, cy: 150, z: 0.9, x: 60 },
  spice: { cx: 200, cy: 150, z: 1, x: 40 }, once: { cx: 200, cy: 150, z: 1.1 }, wrap: { cx: 200, cy: 160, z: 1.1, roll: 0 },
  tomb: { cx: 220, cy: 150, z: 0.9, open: 1, in: 0, night: 0 }, tombN: { cx: 220, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['台阶下的人还在喊', 'praet', 7, { cx: 170, cy: 146, z: 0.82 }],
  ['带去鞭打了', 'passage', 7, { nod: 1, cx: 214, cy: 154, z: 1.35 }],
  ['编成一顶冠冕', 'barrack', 6, { cx: 122, cy: 188, z: 2.5 }],
  ['轮流走到他面前', 'barrack', 7, { go: 1, cx: 210, cy: 156, z: 1.1 }],
  ['看见他这个样子，他们总该够了', 'praet', 6, { pil: 262, cx: 250, cy: 142, z: 1.8 }],
  ['我把他带出来给你们', 'praet', 7, { arm: 0.5, jx: 330, cx: 260, cy: 144, z: 1.35 }],
  ['看，这个人', 'praet', 8, { arm: 1, jx: 322, cx: 296, cy: 146, z: 1.9 }],
  ['台阶下静了一下', 'praet', 7, { arm: 0, up: 1, cx: 80, cy: 158, z: 1.4 }],
  ['这是他第三遍说没有罪了', 'praet', 6, { up: 0.3, arm: 1, cx: 196, cy: 144, z: 0.95 }],
  ['领头的人不肯退', 'praet', 7, { arm: 0, up: 0, cx: 96, cy: 160, z: 2 }],
  ['彼拉多听见这几个字', 'praet', 5, { cx: 260, cy: 134, z: 2.6 }],
  ['他转身又进去了', 'hall', 7, { pil: 280, cx: 180, cy: 150, z: 0.95, door: 0.6 }],
  ['耶稣没有回答', 'hall', 6, { turn: -1, door: 0, cx: 224, cy: 152, z: 1.4 }],
  ['彼拉多等了一会儿', 'hall', 5, { cx: 172, cy: 156, z: 2.2 }],
  ['你不知道我有权释放你', 'hall', 7, { arm: 1, cx: 262, cy: 150, z: 1.9 }],
  ['要不是从上面赐给你的', 'hall', 8, { arm: 0, cx: 196, cy: 140, z: 1.25 }],
  ['彼拉多抬头看了看', 'hall', 6, { up: 1, cx: 268, cy: 84, z: 1.5 }],
  ['他真的想放了这个人', 'hallB', 6, { pil: 40, door: 0.8, cx: 90, cy: 150, z: 1.4 }],
  ['外面领头的人换了一句话喊', 'praetB', 7, { up: 1, pil: 330, cx: 130, cy: 150, z: 1.05 }],
  ['就是反对凯撒', 'praetB', 6, { up: 1, cx: 74, cy: 156, z: 1.9 }],
  ['凯撒在海的那一边', 'voyage', 8, { x: 250 }],
  ['在一个叫「铺石地」的地方', 'seat', 8, { cx: 200, cy: 144, z: 0.88 }],
  ['看，你们的王', 'seat', 7, { arm: 1, up: 1, cx: 224, cy: 150, z: 1.3 }],
  ['我要把你们的王钉十字架吗', 'seat', 6, { arm: 0, up: 0, cx: 306, cy: 144, z: 2.1 }],
  ['除了凯撒，我们没有王', 'seat', 6, { cx: 100, cy: 160, z: 2.1 }],
  ['彼拉多没有再问', 'seat', 7, { jx: 20, nod: 0.3, cx: 190, cy: 150, z: 1.05 }],
  ['跑了一早上的总督', 'seat', 7, { jx: -260, nod: 1, cx: 300, cy: 150, z: 1.7 }],
  ['自己背着十字架出来', 'road', 9, { go: 1, cx: 190, cy: 150, z: 1.05 }],
  ['他们就在那里把他钉在十字架上', 'hill', 9, { dark: 0.3, lit: 0.8, cx: 214, cy: 124, z: 1.25 }],
  ['彼拉多写了一块牌子', 'desk', 7, { on: 1, cx: 262, cy: 172, z: 1.7 }],
  ['祭司长又来找他', 'desk', 7, { pr: 130, cx: 190, cy: 150, z: 1.15 }],
  ['我写了的，就写了', 'desk', 5, { pr: 130, cx: 290, cy: 150, z: 2.2 }],
  ['四个兵坐在地上分他的衣服', 'foot', 7, { cx: 128, cy: 180, z: 1.45 }],
  ['翻来翻去找线缝', 'foot', 7, { cx: 92, cy: 212, z: 2.7 }],
  ['我们不要把它撕开', 'foot', 6, { lots: 1, cx: 132, cy: 218, z: 2.4 }],
  ['他们只看着签，不看山上', 'foot', 7, { cx: 200, cy: 158, z: 1.08 }],
  ['一直看着那件里衣', 'foot', 6, { cx: 236, cy: 176, z: 1.75, up: -0.35 }],
  ['她没有坐下，也没有走开', 'foot', 7, { cx: 252, cy: 172, z: 2.2, up: 0.3 }],
  ['她的姐妹陪着她', 'foot', 7, { cx: 330, cy: 170, z: 1.6 }],
  ['耶稣看见了母亲', 'foot', 8, { cx: 272, cy: 148, z: 1.3, br: 1, up: 0.6 }],
  ['母亲转过头', 'foot', 6, { mum: 1, cx: 256, cy: 176, z: 2.3 }],
  ['伸出手臂，让她扶着', 'foot', 6, { arm: 1, jn: 298, cx: 274, cy: 178, z: 2.3 }],
  ['从那时起，那个门徒', 'home', 7, { go: 1, cx: 90, cy: 156, z: 1.3 }],
  ['那里放着一罐酸酒', 'late', 8, { reed: 1, cx: 192, cy: 146, z: 1.35, up: 0.4 }],
  ['耶稣尝了，就说', 'late', 8, { reed: 0, dark: 0.75, br: 0.55, cx: 244, cy: 146, z: 1.4, up: 0.7 }],
  ['交出了灵', 'late', 8, { dark: 1, br: 0, cx: 236, cy: 140, z: 1.25, up: 0 }],
  ['母亲还站在那里', 'late', 8, { cx: 282, cy: 172, z: 2.2, up: 0.3 }],
  ['太阳往西斜了', 'duskH', 7, { cx: 214, cy: 132, z: 1.15 }],
  ['兵走到耶稣那里', 'dusk', 7, { cx: 168, cy: 166, z: 1.6 }],
  ['有一个人在场，都看见了', 'dusk', 6, { cx: 280, cy: 172, z: 2.1 }],
  ['彼拉多门口又来了一个人', 'eve', 6, { cx: 150, cy: 150, z: 1 }],
  ['他走到总督面前', 'eve', 7, { x: 236, cx: 270, cy: 146, z: 1.5 }],
  ['带着没药和沉香调成的香料', 'spice', 7, { x: 210, cx: 204, cy: 160, z: 1.35 }],
  ['当初夜里来见耶稣的那一位', 'once', 7, { cx: 200, cy: 158, z: 1.5 }],
  ['这一回天还亮着', 'wrap', 8, { roll: 1, cx: 200, cy: 180, z: 1.5 }],
  ['园子里有一座新墓', 'tomb', 7, { cx: 230, cy: 146, z: 0.95 }],
  ['安息日快到了', 'tomb', 8, { open: 0, in: 1, cx: 220, cy: 156, z: 1.25 }],
  ['后天，天还黑着的时候', 'tombN', 9, { cx: 240, cy: 148, z: 0.92 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X) {
  const { poly, limb, box, oval, glow, fade, put, blaze, person } = S;
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 捆在光上的绳子；手牵到 (hx, hy) */
  const rope = (x, y, a = 1, hx = null, hy = 0) => fade(a, () => { for (const [o, w] of [[-52, 13], [-47, 14], [-42, 14.5]]) limb([[x - w, y + o - 2], [x, y + o + 2.5], [x + w, y + o - 1]], '#7a5634', 3); if (hx !== null) { const mx = (x + hx) / 2, my = Math.max(y - 47, hy) + 9; limb([[x + (hx > x ? 13 : -13), y - 47], [mx, my], [hx, hy]], '#7a5634', 2.6); } });
  const sword = (x, y, rot, k = 1, sheath = 0) => put(x, y, k, () => { if (sheath < 0.98) { poly([[-2.6, -6], [2.6, -6], [2.2, -46], [0, -52], [-2.2, -46]], '#cfd6de'); limb([[0, -8], [0, -44]], '#8f98a6', 0.9); } if (sheath > 0.02) poly([[-4, -6], [4, -6], [3.4, lerp(-6, -50, sheath)], [-3.4, lerp(-6, -50, sheath)]], '#6b4530'); limb([[-8, -6], [8, -6]], '#c79a4a', 3.4); limb([[0, -5], [0, 6]], '#5a3a28', 4); oval(0, 7.6, 3, 3, '#c79a4a'); }, rot);
  const spear = (x, y, h = 124, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7d5a3e', 2.8); poly([[-4, -h], [4, -h], [0, -h - 17]], '#cfd6de'); }, rot);
  const lantern = (x, y, k, now, on = 1) => { glow(x, y + 9 * k, 58 * k, 0.75 * on, '255,190,100'); put(x, y, k, () => { limb([[0, -7], [0, 0]], '#4a3a34', 1.6); poly([[-7, 1], [7, 1], [5, -4], [-5, -4]], '#5a4438'); box(-6, 1, 12, 16, on > 0.3 ? '#ffd58a' : '#5a4a48', 1); for (const u of [-6, 0, 6]) limb([[u, 1], [u, 17]], '#5a4438', 1.5); box(-8, 16, 16, 3, '#5a4438', 1); }); };
  /** 炭火：一圈石头，红的炭，矮矮的火苗；(x, y) 底边中点 */
  const coals = (x, y, k, now, h = 1) => { glow(x, y - 8 * k, 120 * k, 0.6 * h, '255,130,60'); put(x, y, k, () => { oval(0, 0, 34, 8, '#2a1c22'); for (let n = 0; n < 15; n++) { const u = ((n * 0.618) % 1 - 0.5) * 52, v = (n % 3) * 2.4 - 4, b = 0.5 + 0.5 * Math.sin(now * 1.7 + n * 2.1); oval(u, v - 1, 6, 3.6, '#3a2226'); oval(u, v - 1.6, 4.8, 2.6, `rgb(${Math.round(150 + 100 * b * h)},${Math.round(44 + 74 * b * h)},${Math.round(30 + 24 * b)})`); } }); for (const u of [-14, 0, 13]) blaze(x + u * k, y - 1 * k, 11 * k, (9 + 4 * Math.sin(now * 3 + u)) * k * h, now, 0.8 * h); put(x, y, k, () => { for (let n = 0; n < 7; n++) { const u = -33 + n * 11; oval(u, 6 - Math.abs(n - 3) * 1.3, 7, 4.4, n % 2 ? '#6b5f70' : '#584d60'); } }); };
  /** 在走：这个参数还在变就迈步 */
  const walker = (p, B) => (key, f = 0.14) => (Math.abs((B.p[key] ?? 0) - p[key]) > 0.8 ? p[key] * f : null);
  /** 三四点在走的影子：一行人 */
  return { lit, rope, sword, spear, lantern, coals, walker, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK }), X = gospelStage(S, K), J = bits(S, X), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, oil, jar } = S, { lit, rope, spear, walker } = J;
  /** 搭在光两边的紫袍：中间还是光 */
  const robe = (x, y, now, a = 1) => fade(a, () => { const w = Math.sin(now * 0.9) * 1; for (const f of [-1, 1]) { poly([[x + f * 6, y - 76], [x + f * 17, y - 70], [x + f * 25 + w, y - 3], [x + f * 11 + w, y - 1], [x + f * 9, y - 40]], f < 0 ? '#6d2f7f' : '#813c94'); limb([[x + f * 25 + w, y - 4], [x + f * 11 + w, y - 2]], '#e0b451', 2); limb([[x + f * 14, y - 64], [x + f * 18 + w, y - 8]], '#55246a', 1.6); } limb([[x - 14, y - 72], [x, y - 68], [x + 14, y - 72]], '#e0b451', 2.4); thorns(x, y - 90, 1.05); });
  const thorns = (x, y, k = 1) => put(x, y, k, () => { for (const [o, c] of [[0, '#5a4330'], [1.7, '#7a5e42']]) { g.beginPath(); g.ellipse(0, 0, 14, 5.6, 0.1 * o, 0, 6.283); g.strokeStyle = c; g.lineWidth = 2; g.stroke(); } for (let n = 0; n < 13; n++) { const t = n * 0.483, u = Math.cos(t) * 14, w = Math.sin(t) * 5.6; limb([[u, w], [u * 1.24 + (n % 2 ? 2 : -2), w * 1.3 - 4]], '#5a4330', 1.3); } });

  function praetorium({ now, p, B }) {
    const v = cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 30, chair: 0 }); const W = walker(p, B);
    lens(v, 1, () => {
      const u = p.up, arm = (n) => [lerp(9, 24, u), lerp(-44, -104 + 5 * Math.sin(now * 5 + n), u)];
      person('pharisee', 20, 244, { h1: arm(1) }); person('scribe', 62, 246, { h1: arm(2) }); person('tguard', 138, 247, { h1: arm(4) }); person('highpriest', 102, 248, { h1: u > 0.05 ? arm(3) : [18, -54] });
      if (p.jx < 455) { X.jesus(p.jx, PRAE.dais, now); robe(p.jx, PRAE.dais, now); }
      person('gsoldier', 410, PRAE.dais, { face: -1 }); spear(394, PRAE.dais, 118);
      const a = p.arm; person('pilate', p.pil, PRAE.dais, { face: W('pil') !== null ? (B.p.pil > p.pil ? 1 : -1) : -1, step: W('pil'), h1: [lerp(9, -30, a), lerp(-50, -72, a)], h2: [4, -50], ...lit(p.jx < 380 ? 0.4 : 0) });
    });
  }
  function passage({ now, p }) {
    const v = cam(p, now); S.wash(['#55484a', '#6f5d58'], -100, 230);
    lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#a08a78'); box(-1600, 176, 3600, 56, '#7d3a36'); limb([[-1600, 176], [1900, 176]], '#cfa860', 2.6); X.A.paving(230, '#b5a288', 'dusk', 58);
      box(84, 74, 92, 160, '#cbb798', 2); box(94, 84, 72, 150, '#6d4a34'); for (const u of [112, 130, 148]) limb([[u, 86], [u, 232]], '#523524', 2); for (const y of [112, 200]) limb([[96, y], [164, y]], '#8f7a5a', 4); oval(156, 164, 4, 4, '#c79a4a');
      glow(130, 236, 70, 0.55 + 0.2 * Math.sin(now * 2.3), '255,206,120'); limb([[96, 234], [164, 234]], '#ffe2a0', 3);
      for (const x of [20, 330, 460]) X.A.pillar(x, 236, 330, 24, '#d9cbb2'); person('pilate', 250, 246, { face: 1, nod: 0.45 * p.nod, h1: [9, -52], h2: [5, -50] }); person('gsoldier', 190, 240, { face: 1, h1: [14, -50] }); spear(206, 240, 118); });
  }
  function barrack({ now, p }) {
    const v = cam(p, now); S.wash(['#6f8fa8', '#c9c0a4'], -100, 200);
    lens(v, 0.7, () => { box(-1500, 40, 3400, 300, '#bda88a'); box(-1500, 30, 3400, 12, '#dccaa8'); for (let n = -8; n < 14; n++) { const x = n * 100; g.beginPath(); g.moveTo(x - 28, 220); g.lineTo(x - 28, 140); g.arc(x, 140, 28, Math.PI, 0); g.lineTo(x + 28, 220); g.closePath(); g.fillStyle = '#7d6a5c'; g.fill(); } });
    lens(v, 1, () => { X.A.paving(228, '#cbb48e', 'day', 62); const q = p.go, laugh = (n) => Math.sin(now * 4 + n) * 0.06 * q;
      for (let n = 0; n < 12; n++) limb([[14 + (n % 4) * 9, 246], [6 + n * 5, 224 - (n % 3) * 7]], '#5a4330', 2); // 一堆荆棘
      X.jesus(262, 245, now, { bright: 0.95 }); robe(262, 245, now, q); rope(262, 245, 1 - q);
      person('gsoldier', 356, 241, { face: -1, lean: laugh(1), h1: [18, -60] }); person('tguard', 326, 246, { face: -1, lean: laugh(2) - 0.05, ...lit(0.3) }); person('gsoldier', lerp(182, 210, q), 246, { lean: 0.35 * q * (0.8 + 0.2 * Math.sin(now * 2)), h1: [lerp(-6, 26, q), lerp(-48, -46, q)], h2: [lerp(-12, 22, q), lerp(-46, -40, q)], ...lit(0.4) });
      if (q < 0.9) fade(1 - q, () => { poly([[158, 200], [184, 198], [190, 240], [150, 242]], '#813c94'); limb([[150, 242], [190, 240]], '#e0b451', 2); });
      person('gsoldier', 104, 246, { h1: [lerp(24, 14, q), lerp(-56, -48, q)], h2: [lerp(31, 9, q), lerp(-54, -46, q)], nod: lerp(0.35, 0.02, q) }); if (q < 0.98) fade(1 - q, () => thorns(131, 190 + Math.sin(now * 2), 1)); person('gsoldier', 156, 243, { face: q > 0.5 ? 1 : -1, h1: [15, -52] });
    });
  }
  function hall({ now, p, B }) {
    const v = cam(p, now), W = walker(p, B); S.wash(['#6a5a5c', '#8a766c'], -100, 230);
    lens(v, 0.8, () => { box(-1600, -900, 3600, 1120, '#b8a48e'); box(-1600, 176, 3600, 60, '#8f3f3a'); limb([[-1600, 176], [1900, 176]], '#e0b86a', 3); for (const x of [110, 250, 390, 530, -170, -310]) { box(x - 26, 60, 52, 92, '#a08c78', 2); box(x - 20, 66, 40, 80, '#8a6f62', 1); jar(x, 146, 1.5, '#c98a6a'); } box(-1600, -60, 3600, 40, '#6b4a38'); });
    lens(v, 1, () => {
      for (let n = -12; n < 18; n++) box(n * 62, -34, 22, 30, '#7d5842', 2); box(-1600, -10, 3600, 8, '#d9c4a0');
      const o = lerp(0.1, 1, p.door); box(-78, 74, 100, 160, '#e2d2b4', 2); box(-68, 84, 80, 150, '#5f4640'); box(-68, 84, 80 * o, 150, '#fff0c8'); glow(-28 - 30 * (1 - o), 170, 150 * o + 20, 0.6 * o, '255,236,190');
      X.A.paving(230, '#cdbb9c', 'day', 58); poly([[-68, 234], [-68 + 80 * o, 234], [-10 + 150 * o, 330], [-90, 330]], `rgba(255,236,190,${0.4 * o})`); for (const x of [60, 370, 490]) X.A.pillar(x, 236, 260, 26);
      X.jesus(170, 244, now, { bright: 1 }); robe(170, 244, now);
      const f = W('pil') !== null ? (B.p.pil > p.pil ? 1 : -1) : p.turn > 0 ? 1 : -1, a = p.arm; person('pilate', p.pil, p.pil < 200 ? 256 : 245, { face: f, step: W('pil'), nod: -0.75 * p.up, lean: -0.08 * p.up + 0.08 * a, h1: [lerp(9, 31, a), lerp(-50, -76 + 4 * Math.sin(now * 3), a)], h2: [5, -50], ...lit(p.pil > 200 ? 0.45 : 0) });
    });
  }
  function voyage({ now, p }) { const v = cam(p, now); X.A.voyage(v, now, { time: 'dusk' }); lens(v, 1, () => { X.A.bigship(p.x, 206 + Math.sin(now) * 2, 0.8, { now, time: 'dusk', rot: Math.sin(now * 0.8) * 0.02 }); X.A.swell(now, 0, 'dusk'); }); }

  function seat({ now, p }) {
    const v = cam(p, now); X.praetorium(v, now, { time: 'noon', crowd: 34 });
    lens(v, 1, () => { const u = p.up, arm = (n) => [lerp(9, 24, u), lerp(-44, -104 + 5 * Math.sin(now * 5 + n), u)], away = p.jx < 190, st = away && p.jx > -255 ? now * 6 : null;
      person('pharisee', 24, 244, { h1: arm(1) }); person('scribe', 62, 246, { h1: arm(2) }); person('highpriest', 104, 248, { h1: u > 0.05 ? arm(3) : [16, -56] });
      X.jesus(p.jx, 250, now, { bright: 0.95 }); robe(p.jx, 250, now); person('gsoldier', p.jx + 40, 251, { face: -1, step: st, h1: [20, -50], ...lit(0.4) }); if (away) person('gsoldier', p.jx - 42, 251, { face: -1, step: st, ...lit(0.3) });
      person('gsoldier', 412, PRAE.dais, { face: -1 }); spear(396, PRAE.dais, 118);
      const a = p.arm; person('pilate', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, nod: 0.5 * p.nod, lean: 0.24 * p.nod, h1: a > 0.05 ? [lerp(17, 36, a), lerp(-38, -66, a)] : undefined }); });
  }
  /** 出城的路：城门在左，光自己背着一根木头 */
  function road({ now, p }) {
    const v = cam(p, now), x = lerp(60, 250, p.go), w = p.go > 0.02 && p.go < 0.98 ? x * 0.13 : null; S.sky('noon', v, now, { sun: [330, 10, 14], hills: ['#a89a8c', '#96826e'], y: 184 });
    lens(v, 0.6, () => { S.flat(202, '#b8a274'); for (const q of [330, 460, 590]) X.olive(q, 208, 0.7, now); });
    lens(v, 1, () => { X.A.paving(230, '#cdb68c', 'day', 80); X.stones(-900, 20, 860, 216, 'day', 31); box(-900, 8, 900, 14, '#c9b392', 2); for (let n = 0; n < 16; n++) box(-880 + n * 55, -12, 30, 22, '#b9a68a', 1); box(-60, -40, 26, 276, '#8f8078'); box(34, -40, 30, 276, '#a0958e'); box(-68, -54, 140, 18, '#c9b392', 2); g.beginPath(); g.moveTo(-34, 236); g.lineTo(-34, 110); g.arc(0, 110, 34, Math.PI, 0); g.lineTo(34, 236); g.closePath(); g.fillStyle = '#5f5058'; g.fill(); box(-34, 20, 68, 56, '#978b84');
      X.A.crowd(80, 440, 226, 12, now, { k: 1.1, seed: 5, spread: 6, face: -1 });
      person('gsoldier', x + 108, 246, { step: w }); spear(x + 122, 246, 118);
      X.jesus(x, 250, now, { bright: 0.95, lean: 0.24 }); put(x + 6, 184, 1, () => { box(-76, -5, 150, 10, '#5f4433', 2); limb([[-72, -2], [70, -2]], '#83603f', 2); box(30, -30, 9, 60, '#6b4d39', 2); }, -0.42);
      person('gsoldier', x - 78, 250, { step: w === null ? null : w + 1, h1: [16, -52] }); });
  }

  /** 云盖住太阳：天是阴下来的，不画日食 */
  const cover = (v, now, d, dusk = 0) => lens(v, 0.12, () => { const c = (a) => X.mix(a, dusk ? '#2c1c38' : '#23253f', cl(0.15 + d * 0.75)); for (const [u, w, rx, ry, q] of [[-46, 8, 58, 17, '#b9c0c4'], [40, 10, 66, 18, '#aab2b8'], [-8, -8, 48, 21, '#c6cbcc'], [16, 12, 74, 17, '#9da6ae'], [-20, 14, 60, 13, '#8f98a2']]) oval(330 + u + Math.sin(now * 0.2 + u) * 3, 20 + w, rx, ry, c(q)); });
  /** 山头远景：只在换地方时用；柱子旁边那几个小小的人就是母亲他们 */
  function hill({ s, now, p, B }) {
    const v = cam(p, now), d = p.dark, night = B.set === 'duskH'; X.skull(v, now, { dark: d, time: night ? 'dusk' : 'day', crowd: 6 }); cover(v, now, d, night);
    if (p.lit > 0.01) lens(v, 0.5, () => { glow(258, 112, 130, 0.75 * p.lit, '255,214,130'); glow(258, 112, 54, 0.8 * p.lit, '255,240,196'); });
    lens(v, 0.5, () => { for (const [who, x] of [['magdalene', 299], ['woman', 292], ['woman2', 285], ['john', 277], ['mary', 269]]) person(who, x, 144, { face: -1, k: 0.18 }); });
  }
  /** 十字架脚下，近景：只有柱子的下半截和上面落下来的光；br 光，dark 天黑，men 1 四个兵分衣服 / 2 傍晚来的兵 */
  function foot({ now, p, B }) {
    const L = 212, d = p.dark, dk = p.dusk, b = p.br, dm = (c) => X.mix(c, dk ? '#2c1c38' : '#1b1b36', cl(d * 0.72));
    // 说「看，你的母亲」时，镜头先移到门徒身上，再停在两个人中间
    const q = { ...p, cx: p.cx + (B.set === 'foot' ? 40 * Math.sin(Math.PI * cl(p.arm)) : 0) }, v = cam(q, now);
    S.wash(dk ? ['#3a2340', '#7a3a48', '#b8644a'] : [dm('#6f9bb0'), dm('#a9b9b4'), dm('#dccba0')], -140, 210);
    lens(v, 0.12, () => { for (const [x, y, rx, ry] of [[40, 34, 70, 14], [96, 24, 52, 15], [330, 46, 82, 15], [276, 36, 48, 13], [-90, 58, 60, 11], [480, 64, 66, 12]]) oval(x + Math.sin(now * 0.2 + x) * 3, y, rx, ry, dm('#aab4b8')); });
    lens(v, 0.4, () => { S.ridge(188, 22, dm('#a18d84'), 0.011, 2); box(-1500, 188, 3400, 500, dm('#b09870')); });
    lens(v, 1, () => {
      const F = 250, up = -0.55 * p.up, o = { nod: up };
      poly([[-1500, 238], [40, 226], [360, 224], [1900, 240], [1900, 1300], [-1500, 1300]], dm('#b0946a'));
      for (let n = 0; n < 16; n++) oval(-180 + n * 47, 262 + RN[n] * 34, 5 + RN[n + 3] * 6, 2.4, dm(n % 2 ? '#9a8060' : '#c4a97c'));
      for (const x of [-52, L, 476]) poly([[x - 9, 236], [x + 11, 236], [x - 82, 330], [x - 122, 330]], `rgba(50,34,40,${0.3 - 0.2 * d})`);
      if (b > 0.01) { glow(L, 110, 180, 0.55 * b, '255,222,150'); g.save(); g.translate(L, 240); g.scale(1, 0.2); glow(0, 0, 170, 0.8 * b, '255,232,176'); g.restore(); g.save(); g.translate(L, 30); g.scale(0.6, 1.7); glow(0, 0, 110, 0.95 * b, '255,246,218'); g.restore(); }
      const post = (x, w) => { poly([[x - w, -900], [x + w, -900], [x + w * 1.06, 240], [x - w * 1.06, 240]], dm('#5f4434')); box(x - w, -900, w * 0.6, 1138, dm('#7d5a42')); for (let n = 0; n < 9; n++) limb([[x - w * 0.2 + RN[n] * w, -60 + n * 32], [x - w * 0.1 + RN[n] * w, -42 + n * 32]], dm('#432e24'), 1.8); for (const [a, r] of [[-w - 8, 10], [w + 7, 9], [-3, 11], [w - 6, 8]]) { oval(x + a, 240, r, r * 0.62, dm('#8f7c68')); oval(x + a - 2, 238, r * 0.6, r * 0.3, dm('#b3a08a')); } };
      post(-52, 10); post(476, 10); post(L, 13); if (b > 0.01) { g.save(); g.translate(L, 20); g.scale(0.5, 1.5); glow(0, 0, 100, 0.6 * b, '255,244,214'); g.restore(); }
      if (p.men > 0.5 && p.men < 1.5) {
        X.cloak(182, 256, 0.6); X.cloak(30, 252, 0.6, '#c9b48a', '#a6916a'); person('gsoldier', 160, 247, { face: -1, sit: 1, seat: 8, legs: 'cross', nod: 0.4, h1: [22, -14] }); person('gsoldier', 118, 243, { face: -1, sit: 1, seat: 8, legs: 'cross', nod: 0.35, h1: [18, -20] });
        person('gsoldier', 22, 246, { sit: 1, seat: 8, legs: 'cross', nod: 0.4, h1: [22, -18] }); person('gsoldier', 66, 250, { sit: 1, seat: 8, legs: 'cross', nod: 0.45, h1: [18, -36], h2: [32, -34] });
        // 里衣：白的，从上到下一整片
        const t = Math.sin(now * 1.6) * 0.08 * (1 - p.lots); if (p.lots > 0.6) X.cloak(92, 251, 0.62, '#efe6d2', '#d9ceb4'); else put(lerp(94, 92, p.lots), lerp(212, 246, p.lots), 1, () => { const h = lerp(34, 9, p.lots), w = lerp(12, 26, p.lots); poly([[-w * 0.8, 0], [-w * 1.5, 5], [-w * 1.35, h * 0.4], [-w * 0.86, h * 0.34], [-w, h], [w, h], [w * 0.86, h * 0.34], [w * 1.35, h * 0.4], [w * 1.5, 5], [w * 0.8, 0]], '#efe6d2'); for (const n of [-0.5, 0, 0.5]) limb([[w * n, 6], [w * n * 1.2, h - 3]], 'rgba(150,130,100,.3)', 1); }, t);
        if (p.lots > 0.05) for (let n = 0; n < 4; n++) { const q = Math.abs(Math.sin(now * 2 + n)) * 5 * p.lots; oval(120 + n * 8, 252 - q - (n % 2) * 3, 3.4, 2.6, ['#e9dcc0', '#b8433a', '#5a4a44', '#d9b060'][n]); }
      }
      if (p.men > 1.5) { person('gsoldier', 110, F, { nod: 0.2 }); person('gsoldier', 160, F + 2, { nod: -0.15, h1: [15, -56] }); spear(176, F + 2, 116); }
      if (p.sour > 0.02) fade(p.sour, () => { const u = p.reed, hx = 158, hy = lerp(200, 166, u), ex = lerp(184, 200, u), ey = lerp(196, 50, u); jar(104, 256, 1.25, '#a85c34'); person('gsoldier', 132, 254, { h1: [26, hy - 254], h2: [20, hy - 247], nod: lerp(0.3, -0.4, u) }); limb([[hx - (ex - hx) * 0.3, hy - (ey - hy) * 0.3], [ex, ey]], '#6f7f4a', 3); for (let n = 0; n < 5; n++) { const t = 0.5 + n * 0.08, x = lerp(hx, ex, t), y = lerp(hy, ey, t); limb([[x, y], [x + (n % 2 ? 7 : -7), y - 5]], '#8a9a5a', 2); } oval(ex, ey, 8, 6.4, '#d8b878'); oval(ex - 2, ey + 1.6, 5, 3.4, '#a86a4a'); });
      // 站在柱子旁边的人：母亲离柱子最近，门徒在她身边
      person('magdalene', 450, F, { face: -1, ...o }); person('woman', 414, F + 1, { face: -1, ...o }); person('woman2', 376, F, { face: -1, ...o });
      const a = p.arm, turned = p.mum > 0; person('john', p.jn, F + 1, { face: -1, step: walker(p, B)('jn'), h1: a > 0.02 ? [lerp(8, 25, a), lerp(-44, -52, a)] : undefined, nod: turned ? 0.05 : up });
      person('mary', 262, F + 2, { face: turned ? 1 : -1, nod: turned ? 0.05 : up + 0.05, h1: a > 0.5 && turned ? [13, -52] : [7, -56], h2: a > 0.5 && !turned ? [-8, -50] : [8, -52], rim: 0.35 * b, rimC: LIGHT.rim });
    });
  }
  function desk({ now, p, B }) {
    const v = cam(p, now); S.wash(['#6a5a5c', '#8a766c'], -100, 230);
    lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#b8a48e'); box(-1600, 176, 3600, 56, '#8f3f3a'); limb([[-1600, 176], [1900, 176]], '#e0b86a', 3); box(150, 70, 60, 74, '#a08c78', 2); box(156, 76, 48, 62, '#c9d2c0'); limb([[180, 76], [180, 138]], '#a08c78', 3); X.A.paving(230, '#cdbb9c', 'day', 58); for (const x of [20, 400]) X.A.pillar(x, 236, 330, 26);
      const W = walker(p, B); person('highpriest', p.pr, 246, { step: W('pr'), h1: p.pr > 110 ? [27, -70 + 4 * Math.sin(now * 3)] : [10, -48] }); if (p.pr > 90) person('scribe', p.pr - 40, 245, { step: W('pr') });
      box(318, 208, 40, 8, '#7d5a3e', 2); for (const u of [322, 348]) box(u, 214, 6, 28, '#5f4230'); person('pilate', 334, 242, { face: -1, sit: 1, seat: 30, lean: 0.22, nod: 0.3, h1: [36, -61 + Math.sin(now * 5) * 0.8], h2: [30, -56] });
      box(236, 190, 84, 7, '#9a6d47', 2); for (const u of [242, 308]) box(u, 196, 6, 46, '#6b4a32'); poly([[250, 190], [258, 170], [300, 170], [296, 190]], '#e6d3a8'); limb([[250, 190], [258, 170], [300, 170], [296, 190], [250, 190]], '#8a6a44', 2); for (let n = 0; n < 3; n++) limb([[260 - n * 2, 175 + n * 5], [lerp(262, 290 - n * 5, cl(p.on)), 175 + n * 5]], '#6a3a34', 1.6); limb([[299, 180], [306, 164]], '#3a2a26', 1.8); });
  }
  function home({ now, p, B }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'dusk', lit: 0.8, fire: 0.5, open: 1 });
    lens(v, 1, () => { const x = lerp(-30, 92, p.go), w = p.go < 0.97 ? x * 0.13 : null; person('mary', x, 246, { step: w, nod: 0.25, h1: [9, -50] }); person('john', x + 34, 247, { step: w, h2: [-14, -50], h1: [16, -58] }); });
  }
  function eve({ now, p, B }) {
    const v = cam(p, now), W = walker(p, B)('x'); X.praetorium(v, now, { time: 'dusk', crowd: 0, chair: 0 });
    lens(v, 1, () => { const y = p.x > 200 ? PRAE.dais : lerp(246, PRAE.dais, cl((p.x - 168) / 34)); person('gsoldier', 400, PRAE.dais, { face: -1 }); spear(384, PRAE.dais, 118); person('pilate', 312, PRAE.dais, { face: -1, h1: [18, -56] }); person('arimathea', p.x, y, { step: W, nod: 0.1, h1: [22, -58], h2: [14, -54] }); });
  }
  function spice({ now, p, B }) {
    const v = cam(p, now), W = walker(p, B)('x'); X.road(v, now, { time: 'dusk', city: 1 });
    lens(v, 1, () => { S.donkey(p.x - 88, 256, 1.15, now, { go: W === null ? 0 : 1 }); for (const u of [-106, -78]) { oval(p.x + u, 216, 13, 15, '#b98a5a'); limb([[p.x + u - 6, 204], [p.x + u + 6, 204]], '#6b4a32', 3); } limb([[p.x - 54, 200], [p.x - 18, 208]], '#6b4a32', 1.8); person('nicodemus', p.x, 257, { step: W, h1: [22, -56], h2: [-17, -50] }); jar(p.x + 25, 208, 0.62, '#efe4cc'); });
  }
  function once({ now, p }) {
    // 那一夜在屋顶上（和第 3 章同一个地方）
    const v = cam(p, now); S.sky('night', v, now, { sun: [330, 24, 13], hills: ['#262c5c', '#1f2450'], y: 178 });
    lens(v, 0.6, () => { for (let n = -9; n < 14; n++) X.A.block(n * 88 - 10, 236, 78, 44 + (n * n % 5) * 8, { time: 'night', seed: n + 60, lit: 0 }); });
    lens(v, 1, () => { S.box(-1600, 206, 3600, 900, '#3a3554'); S.box(-1600, 196, 3600, 26, '#4d4668'); S.limb([[-1600, 197], [2000, 197]], '#655c82', 3); S.box(-1600, 222, 3600, 60, '#5a5276'); S.limb([[-1600, 282], [2000, 282]], '#655c82', 4); S.poly([[80, 250], [320, 250], [338, 266], [64, 266]], '#6d4058'); });
    lens(v, 1, () => { oil(212, 256, 1, now); X.jesus(272, 252, now, { h: LIGHT.sit }); person('nicodemus', 146, 252, { sit: 1, seat: 12, lean: 0.24, h1: [28, -34], ...lit(0.5) }); });
  }
  /** 两个人一起把细麻布裹好：只看得见布 */
  function wrap({ now, p }) {
    const v = cam(p, now); X.tomb(v, now, { time: 'dusk', open: 1 });
    lens(v, 1, () => { const e = Math.sin(now * 1.4) * 4; person('arimathea', 128, 246, { lean: 0.42, nod: 0.25, h1: [33, -40 + e * 0.4], h2: [27, -36] }); person('nicodemus', 278, 246, { face: -1, lean: 0.42, nod: 0.25, h1: [33, -40 - e * 0.4], h2: [27, -36] });
      box(138, 224, 130, 24, '#a4927c', 3); box(138, 224, 130, 5, '#c9b69a', 2); poly([[156, 224], [160, 211], [178, 205], [226, 205], [246, 211], [250, 224]], '#f6efdf'); for (let n = 0; n < 7; n++) { const q = 166 + n * 12; if (n / 7 < p.roll + 0.1) limb([[q, 207], [q - 5, 223]], '#cfc3a8', 1.6); } limb([[lerp(166, 244, p.roll), 206], [245, 206 + e * 0.5]], '#fffaf0', 6); glow(203, 212, 60, 0.35, LIGHT.rim);
      jar(112, 258, 0.9, '#efe4cc'); jar(292, 258, 1, '#b8683c'); for (let n = 0; n < 5; n++) oval(180 + n * 12, 256 + (n % 2) * 3, 4, 2.4, n % 2 ? '#8a4a2a' : '#c98a3c'); });
  }
  function tomb({ now, p }) {
    const v = cam(p, now); X.tomb(v, now, { time: 'dusk', open: p.open, glow: 0.12 * p.open });
    lens(v, 1, () => { const q = p.in, push = q > 0.05 && q < 0.95 ? now * 4 : null; if (q > 0.02) { person('arimathea', TOMB.door + 92 * p.open + 54, 250, { face: -1, lean: 0.3, step: push, h1: [30, -66], h2: [28, -50] }); person('nicodemus', 160, 252, { face: 1, nod: 0.4, h1: [9, -52] }); } else { person('arimathea', 150, 250, { h1: [26, -60] }); person('nicodemus', 112, 252); } });
  }
  function tombN({ now, p }) { const v = cam(p, now); X.tomb(v, now, { time: 'night', open: 0 }); }
  return { praet: praetorium, praetB: praetorium, passage, barrack, hall, hallB: hall, voyage, seat, road, hill, duskH: hill, foot, late: foot, dusk: foot, desk, home, eve, spice, once, wrap, tomb, tombN };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
