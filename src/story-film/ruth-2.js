// 《路得记》第 2 章，「讲成故事」的写法：路得跟在别人后面捡麦穗，碰巧走进波阿斯的田；他叫人故意掉下麦穗；晚上她背回一大包。
// 伯利恒在左，田往右铺开，全章一致。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const ROOM = { cx: 200, cy: 164, z: 1.2, night: 0, out: 0, in: 0, open: 0, give: 0, stop: 0, hold: 0, pat: 0, more: 0 };
const FIELD = { cx: 330, cy: 160, z: 1.2, bx: -130, bow: 0, hail: 0, ask: 0, look: 0, warm: 0, light: 0 };
const START = {
  // 同一间屋：早上、当天晚上、收割完以后
  room: ROOM, roomNight: { ...ROOM, night: 1 }, roomTalk: { ...ROOM, night: 1, in: 1, open: 1, hold: 1 }, roomLast: { ...ROOM, night: 1, in: 1, open: 0, more: 1 },
  ripe: { cx: 260, cy: 150, z: 1.3 }, rule: { cx: 150, cy: 170, z: 1.5, on: 0 }, plots: { cx: 200, cy: 150, z: 1.1, u: 0 }, estate: { cx: 200, cy: 150, z: 1.15 },
  field: FIELD, fieldTalk: { ...FIELD, bx: 284, look: 1 }, fieldBow: { ...FIELD, bx: 284, look: 1, bow: 1 },
  water: { cx: 180, cy: 170, z: 1.4 }, past: { cx: 240, cy: 150, z: 1.25 }, nest: { cx: 200, cy: 160, z: 1.2, tuck: 0 },
  meal: { cx: 210, cy: 162, z: 1.15, join: 0, give: 0, keep: 0 }, order: { cx: 200, cy: 158, z: 1.3, pull: 0 },
  drop: { cx: 210, cy: 168, z: 1.3, stand: 0 }, thresh: { cx: 200, cy: 166, z: 1.2 },
  kin: { cx: 200, cy: 158, z: 1.1, back: 0 }, season: { cx: 200, cy: 146, z: 1, cut: 0 }, bare: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['拿俄米的屋子空了十来年', 'room', 6, { cx: 96, cy: 194, z: 2.2 }],
  ['城外，大麦熟了', 'ripe', 6, { cx: 220, z: 0.86, cy: 140 }],
  ['请让我到田里去', 'room', 6, { cx: 186, cy: 162, z: 1.6 }],
  ['以色列人有个规矩', 'rule', 8, { on: 1, cx: 214, cy: 166, z: 1.05 }],
  ['规矩是有的', 'room', 5, { cx: 226, cy: 164, z: 2.5 }],
  ['拿俄米只说了一句', 'room', 6, { cx: 226, cy: 158, z: 1.25, out: 1 }],
  ['路得一个人出了城', 'plots', 7, { u: 0.45, z: 0.95 }],
  ['她走进了其中一块', 'plots', 6, { u: 1, cx: 268, cy: 178, z: 1.9 }],
  ['收割的人弯着腰往前走', 'field', 7, { cx: 420, cy: 152, z: 1.05 }],
  ['她碰巧走进的这块田', 'estate', 7, { cx: 214, cy: 156, z: 1.5 }],
  ['太阳升高了', 'field', 6, { bx: -40, cx: 40, cy: 150, z: 1.1 }],
  ['愿耶和华与你们同在', 'field', 5, { bx: 62, hail: 1, cx: 116, cy: 156, z: 1.7 }],
  ['大家直起腰来', 'field', 5, { cx: 196, cy: 154, z: 1.7 }],
  ['这个人就是波阿斯', 'field', 6, { hail: 0, cx: 230, cy: 144, z: 0.8, ask: 0.2 }],
  ['这个年轻女子是谁家的', 'field', 5, { ask: 1, cx: 48, cy: 152, z: 1.9 }],
  ['路得离得远，听不见', 'field', 6, { look: 1, cx: 326, cy: 166, z: 2.1 }],
  ['她是个摩押女子', 'field', 6, { cx: 38, cy: 162, z: 2.3 }],
  ['她来了，从早晨一直站到现在', 'field', 6, { cx: 200, cy: 152, z: 0.92 }],
  ['波阿斯听完，朝她走了过去', 'field', 7, { ask: 0, bx: 250, cx: 244, cy: 156, z: 1.35 }],
  ['路得攥着手里那把麦穗', 'field', 5, { bx: 284, cx: 334, cy: 180, z: 2.8 }],
  ['我的女儿，你听好了', 'field', 5, { cx: 304, cy: 162, z: 1.9, hail: 0.6 }],
  ['他没有赶她走', 'field', 5, { hail: 0, cx: 334, cy: 158, z: 2.6 }],
  ['他说，他已经吩咐过仆人', 'water', 6, { cx: 150, cy: 184, z: 1.9 }],
  ['水罐就摆在田边', 'water', 6, { cx: 230, cy: 158, z: 1.05 }],
  ['路得伏了下去', 'fieldTalk', 7, { bow: 1, cx: 312, cy: 178, z: 1.7 }],
  ['人家一五一十地告诉了我', 'fieldTalk', 5, { bow: 1, cx: 292, cy: 164, z: 2.1 }],
  ['他都知道。她', 'past', 8, { cx: 190, z: 1.05 }],
  ['路得的脸还贴着地', 'fieldBow', 6, { cx: 326, cy: 220, z: 3 }],
  ['愿你从耶和华以色列的上帝那里', 'fieldBow', 7, { light: 1, cx: 306, cy: 142, z: 0.95 }],
  ['小鸟钻到母鸟的翅膀底下', 'nest', 8, { tuck: 1, cy: 172, z: 1.55 }],
  ['过了一会儿，路得才说出话来', 'fieldBow', 6, { bow: 0, warm: 1, cx: 316, cy: 150, z: 1.9 }],
  ['路得一个人坐在远处', 'meal', 6, { cx: 236, z: 0.9, cy: 148 }],
  ['吃点饼，把你的饼蘸在酸醋里', 'meal', 5, { cx: 150, cy: 168, z: 1.7 }],
  ['她在收割的人旁边坐下', 'meal', 6, { join: 1, give: 1, cx: 206, cy: 182, z: 2.2 }],
  ['她吃饱了，手里还剩下一些', 'meal', 6, { join: 1, give: 0, keep: 1, cx: 250, cy: 206, z: 3 }],
  ['她一走开，波阿斯就把仆人们叫到身边', 'order', 6, { z: 1.05, cy: 150 }],
  ['她就是在麦捆中间捡，也由她', 'order', 6, { cx: 168, cy: 148, z: 2 }],
  ['你们还要从捆里特意抽出一些', 'order', 6, { pull: 1, cx: 200, cy: 184, z: 2.6 }],
  ['下午，地上的麦穗忽然多了起来', 'drop', 7, { cx: 236, z: 1.5 }],
  ['路得捡起来，看了看他的背影', 'drop', 6, { stand: 1, cx: 262, cy: 160, z: 1.35 }],
  ['她一直捡到天黑', 'thresh', 9, { cx: 214, cy: 178, z: 1.6 }],
  ['拿俄米在屋里点着灯', 'roomNight', 6, { cx: 160, cy: 184, z: 1.7 }],
  ['路得走进来，把背上那一大包', 'roomNight', 6, { in: 1, cx: 232, cy: 166, z: 1.35 }],
  ['拿俄米打开一看，愣住了', 'roomNight', 6, { open: 1, cx: 186, cy: 196, z: 2.4 }],
  ['路得又解开衣角', 'roomNight', 6, { give: 1, cx: 202, cy: 192, z: 3 }],
  ['拿俄米一连问了两句', 'roomTalk', 5, { cx: 180, cy: 196, z: 2.1 }],
  ['我今天在一个名叫波阿斯', 'roomTalk', 5, { cx: 240, cy: 194, z: 2.7 }],
  ['拿俄米的手停在了半空', 'roomTalk', 6, { stop: 1, cx: 166, cy: 200, z: 3.1 }],
  ['愿他蒙耶和华赐福', 'roomTalk', 6, { stop: 0, cx: 206, cy: 172, z: 1.15 }],
  ['刚回来的那天，她说上帝', 'roomTalk', 6, { cx: 182, cy: 208, z: 3.4 }],
  ['这个人是我们的近亲', 'roomTalk', 5, { cx: 160, cy: 194, z: 2.4 }],
  ['赎回人，是家族里有责任帮忙', 'kin', 9, { back: 1, z: 0.98 }],
  ['路得说，他还讲了一句话', 'fieldTalk', 5, { hail: 0.7, cx: 296, cy: 156, z: 1.45 }],
  ['你跟着他的女仆们出去才好', 'roomTalk', 6, { pat: 1, cx: 200, cy: 194, z: 2 }],
  ['从那以后，路得天天出去', 'season', 9, { cut: 1, z: 0.9 }],
  ['田里空了，再也没有麦穗', 'bare', 6, { cx: 220, z: 0.85 }],
  ['灯下，拿俄米看了路得很久', 'roomLast', 8, { cx: 192, cy: 188, z: 2 }],
]);

const F = FOLK, MORE = {
  foreman: { ...F.man2, cloth: '#7d6a94', top: '#7d6a94', shade: '#5f4f74', sash: '#d9b060', wrap: '#e2d6ba', band: '#5f4f74', beard: '#2a1c1a' },
  reaper: { ...F.servant, gown: 1, cloth: '#d8c9a8', top: '#d8c9a8', wrap: '#c98a4a', band: '#8a5a34' }, reaper2: { ...F.servant, gown: 1, cloth: '#8a9a8f', top: '#8a9a8f', shade: '#6a7a70', wrap: '#e6d8b4', band: '#6a7a70' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, wheat, dust, ridge, stars, palm, tree, oil, blaze } = S;
  const sack = (x, y, k, open = 0, fill = 1) => put(x, y, k, () => { poly([[-24, 0], [-27, -20 * fill], [-16, -34 * fill], [16, -34 * fill], [27, -20 * fill], [24, 0]], '#d9c08c'); limb([[-24, 0], [24, 0]], '#b8985f', 3); poly([[4, 0], [10, -33 * fill], [16, -34 * fill], [27, -20 * fill], [24, 0]], '#c6a970'); if (open > 0.02) fade(open, () => { oval(0, -34 * fill, 18, 7, '#b8985f'); oval(0, -36 * fill, 15, 7, '#e6bd58'); for (let n = 0; n < 12; n++) oval(-11 + RN[n] * 22, -39 * fill + RN[n + 9] * 6, 1.8, 1.1, '#f6dc92', 0.5); }); if (open < 0.98) fade(1 - open, () => { poly([[-9, -34 * fill], [9, -34 * fill], [13, -44 * fill], [-13, -44 * fill]], '#c6a970'); limb([[-9, -35 * fill], [9, -35 * fill]], '#8a6a44', 3); }); });
  /** 一捆大麦，立着；(x, y) 是底 */
  const sheaf = (x, y, k = 1, rot = 0) => put(x, y, k, () => { for (let n = -4; n <= 4; n++) { limb([[n * 4.4, 0], [n * 1.4, -22], [n * 5, -46 + Math.abs(n) * 1.6]], n % 2 ? '#d8a83e' : '#e6bd58', 3); oval(n * 5.4, -51 + Math.abs(n) * 1.8, 2.8, 6.6, '#f0cf74', n * 0.1); } limb([[-7.4, -22], [7.4, -22]], '#8a5a34', 3.6); }, rot);
  const ear = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[0, 0], [15, 0]], '#d8a83e', 2.2); oval(20, 0, 7, 3, '#f4d67e'); }, rot);
  const handful = (x, y, k = 1, f = 1) => { for (let n = -2; n <= 2; n++) ear(x, y, -Math.PI / 2 + n * 0.17 + f * 0.25, 0.8 * k); };
  const sickle = (x, y, f, a) => put(x, y, 1, () => { g.beginPath(); g.arc(8, 2, 12, Math.PI * 1.05, Math.PI * 2.1); g.strokeStyle = '#8f9aa4'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); limb([[-4, 1], [-5, 9]], '#6b4530', 4); }, a, f);
  const reap = (who, x, y, now, o, k = 1) => { const w = Math.sin(now * 2.2 + o); person(who, x, y, { k, lean: 0.62 + w * 0.08, nod: 0.12, h1: [37 + w * 4, -34 - w * 3], h2: [40, -46] }); sickle(x + (39 + w * 4) * k, y - (32 + w * 3) * k, 1, 0.7 + w * 0.4); };
  const stubble = (x0, x1, y) => { for (let x = x0; x < x1; x += 13) limb([[x, y + RN[Math.abs(x) % 90] * 8], [x + 1, y - 7 + RN[Math.abs(x) % 90] * 8]], '#c79238', 2.2); };
  const pack = (x, y, k, face) => { limb([[x + face * 4 * k, y - 80 * k], [x - face * 18 * k, y - 74 * k]], '#8a6a44', 3 * k); oval(x - face * 24 * k, y - 60 * k, 19 * k, 24 * k, '#d9c08c', face * 0.2); limb([[x - face * 34 * k, y - 74 * k], [x - face * 16 * k, y - 80 * k]], '#8a6a44', 2.4 * k); };

  const field = ({ now, p }) => {
    const v = cam(p, now), D = p.bow, L1 = p.look; sky('day', v, now, { sun: [250, 34, 18], hills: ['#a9b08a', '#98a072'] });
    lens(v, 0.6, () => { for (const [x, y, k] of [[-190, 206, 0.5], [-164, 202, 0.55], [-136, 204, 0.48], [-150, 212, 0.46]]) house(x, y, k); }); lens(v, 0.8, () => { for (let x = -520; x < 1300; x += 10) limb([[x, 222], [x + Math.sin(now + x) * 1.6, 205 + RN[Math.abs(x) % 150] * 5]], '#d9b257', 3); });
    lens(v, 1, () => {
      flat(218, '#d8ae58'); poly([[-1500, 262], [300, 256], [1900, 262], [1900, 900], [-1500, 900]], '#c99b48'); stubble(-420, 420, 232); stubble(-430, 420, 270);
      wheat(400, 1500, 236, 44, now);
      // 田边：水罐、管工的、捆麦子的
      for (const [x, k] of [[-62, 0.9], [-42, 1]]) jar(x, 246, k); for (const x of [118, 252]) sheaf(x, 238, 0.95);
      const bd = Math.sin(now * 1.6) * 0.05, up = p.hail > 0.4 && p.bx < 120 ? 1 : 0; person('woman2', 164, 241, { face: -1, lean: lerp(0.5, 0, up) + bd, h1: up ? [16, -64] : [34, -34] }); if (!up) sheaf(134, 243, 0.8, 0.2); person('reaper2', 214, 242, { face: -1, lean: lerp(0.45, 0, up) - bd, h1: up ? [18, -74] : [33, -34] }); if (!up) sheaf(184, 244, 0.8, -0.2);
      reap('reaper', 452, 244, now, 0); reap('reaper2', 510, 242, now, 1.4); reap('woman', 566, 244, now, 2.6); wheat(486, 1500, 262, 40, now + 1, 500);
      const a = p.ask, tk = Math.sin(now * 2.4) * 3 * a; person('foreman', 12, 249, { h1: a > 0.4 ? [32, -64 + tk] : [14, -50] });
      const moving = p.bx > -125 && Math.abs(p.bx - Math.round(p.bx)) > 0.02; const bf = a > 0.4 ? -1 : 1;
      if (p.light > 0.02) S.above(328, 226, p.light, now);
      if (p.bx > -125) person('boaz', p.bx - 30 * D, 250, { k: 1.06, face: bf, step: moving ? now * 6 : null, lean: 0.08 * D, nod: 0.3 * D, h1: p.hail > 0.3 ? [lerp(8, 30, p.hail), lerp(-42, p.bx < 120 ? -84 : -58, p.hail)] : a > 0.4 ? [16, -58 - tk] : D > 0.4 ? [22, -50] : undefined });
      // 路得
      const w = Math.sin(now * 1.5) * 0.5 + 0.5, st = 1 - L1, rx = 336, s = ramp(D, 0.05, 0.5), b = ramp(D, 0.4, 1);
      person('ruth', rx, 250, { face: L1 > 0.5 ? -1 : 1, sit: s, seat: 15, lean: st * (0.35 + 0.4 * w) + 1.5 * b, nod: 0.12 * st + 0.55 * b + 0.14 * p.warm, h1: b > 0.3 ? [lerp(26, 44, b), lerp(-30, -5, b)] : p.warm > 0.4 ? [9, -64] : L1 > 0.5 ? [16, -54] : [lerp(26, 36, w), lerp(-46, -14, w)], h2: b > 0.3 ? [lerp(22, 38, b), lerp(-26, -5, b)] : L1 > 0.5 ? [13, -50] : [12, -52] });
      if (D < 0.3 && p.warm < 0.4) { if (L1 > 0.5) handful(rx - 17, 197, 1, -1); else handful(rx + 13, 198, 0.9, 1); } if (D >= 0.3 || p.warm >= 0.4) for (let n = 0; n < 4; n++) ear(rx - 60 + n * 5, 262 + (n % 2) * 3, 0.2 - n * 0.12, 0.85);
      for (let n = 0; n < 9; n++) ear(300 + n * 17, 256 + (n % 3) * 6, n * 1.3, 0.6);
    });
  };

  /** 拿俄米的屋子：左边粮缸，中间灯，右边门 */
  const room = ({ now, p }) => {
    const v = cam(p, now), n = p.night > 0.5; S.wash(n ? ['#33253a', '#5a3d44'] : ['#a07a58', '#c79c6e']);
    lens(v, 1, () => {
      for (let i = 0; i < 26; i++) box(-420 + RN[i] * 1240, 20 + RN[i + 30] * 180, 28, 3.4, 'rgba(50,30,30,.14)', 1); flat(222, n ? '#4a333a' : '#96704e'); for (let i = 0; i < 16; i++) oval(-300 + i * 62, 246 + (i % 3) * 14, 18, 2.6, 'rgba(40,24,28,.13)');
      const D = n ? '#1b2350' : '#f7e3ac'; box(290, 96, 74, 130, n ? '#4a333a' : '#8a6242', 3); box(298, 104, 58, 120, D); if (n) { for (let i = 0; i < 7; i++) oval(304 + RN[i] * 46, 110 + RN[i + 8] * 70, 0.9, 0.9, '#e6e8ff'); } else { glow(327, 170, 150, 0.55); poly([[298, 224], [356, 224], [330, 268], [232, 268]], 'rgba(255,236,176,.35)'); wheat(300, 354, 222, 20, now); }
      limb([[120, 96], [196, 96]], n ? '#2c1f2a' : '#6f4a34', 4); for (const x of [136, 158, 180]) jar(x, 95, 0.55, n ? '#8a5038' : '#c2713f');
      // 粮缸：空的；收割以后旁边堆着几袋
      const f = p.more; g.beginPath(); g.moveTo(34, 178); g.lineTo(84, 178); g.quadraticCurveTo(108, 208, 88, 246); g.lineTo(30, 246); g.quadraticCurveTo(10, 208, 34, 178); g.fillStyle = n ? '#8a5038' : '#b86a3e'; g.fill(); oval(59, 178, 26, 7.4, n ? '#5f3428' : '#8a4a2c'); oval(59, 178, 21, 5, f > 0.5 ? '#e6bd58' : '#2a1c22'); limb([[21, 206], [98, 206]], n ? '#b8805a' : '#e0a874', 2.4); if (f < 0.5 && !n) { oval(122, 250, 2, 1.3, '#f0cf74'); oval(128, 253, 2, 1.3, '#f0cf74'); }
      if (f > 0.5) { sack(6, 248, 0.95); sack(-38, 250, 1); sack(-16, 262, 0.9); }
      if (n) { glow(190, 176, 210, 0.5, '255,186,100'); box(186, 196, 8, 32, '#6b4530', 1); limb([[176, 196], [204, 196]], '#8a5a34', 4); oil(188, 194, 1.15, now); }
      const t = Math.sin(now * 1.2) * 0.03;
      if (!n) {
        const u = p.out, rx = lerp(246, 336, u), k = lerp(1, 0.84, u), wk = u > 0.03 && u < 0.97; person('ruth', rx, lerp(250, 228, u), { k, face: u > 0.05 ? 1 : -1, step: wk ? now * 6 : null, h1: u > 0.05 ? undefined : [22, -58 + t * 40] });
        person('naomi', 152, 250, { nod: 0.1 + t, h1: u > 0.3 ? [24, -58] : [13, -44] });
      } else if (f > 0.5) {
        person('naomi', 142, 250, { sit: 1, seat: 12, nod: 0.02 + t }); person('ruth', 250, 252, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.34, lean: 0.14, h1: [22, -26] }); poly([[210, 238], [240, 234], [246, 250], [206, 252]], '#c9704a'); limb([[216, 240], [240, 245]], '#f0d9a0', 2);
      } else {
        const I = p.in, rx = lerp(334, 250, I), k = lerp(0.86, 1, I), y = lerp(230, 250, I), wk = I > 0.03 && I < 0.97, down = ramp(I, 0.8, 1), o = p.open, gv = p.give, hd = p.hold, sp = p.stop, pt = p.pat;
        const nx = lerp(134, 148, o);
        person('naomi', nx, 250, { sit: 1 - o * 0.0, seat: 13, lean: 0.2 * o - 0.06 * sp + 0.12 * pt, nod: (o > 0.5 ? 0.24 * (1 - hd) - 0.02 : 0.05) + t, h1: pt > 0.6 ? [42, -36] : gv > 0.3 || hd > 0.5 ? [lerp(33, 30, sp), lerp(-40, -54, sp) + (sp > 0.5 ? 0 : t * 30)] : o > 0.4 ? [34, -46] : undefined, h2: hd > 0.5 || gv > 0.3 ? [28, -38] : undefined });
        if (down > 0.02) { const Y = 254 - (1 - down) * 50; sack(200, Y, 0.98, o); if (down > 0.9 && o < 0.2) dust(256, now, 0.14); }
        const g1 = gv > 0.3 || hd > 0.5; if (I < 0.8 && I > 0.01) pack(rx, y, k, -1);
        if (I > 0.01) fade(ramp(I, 0, 0.12), () => person('ruth', rx, y, { k, face: -1, step: wk ? now * 6 : null, sit: o, seat: 13, lean: 0.12 * gv + 0.06 * o, nod: 0.08 + 0.2 * pt + t, h1: pt > 0.6 ? [40, -34] : gv > 0.3 && hd < 0.5 ? [38, -40] : o > 0.5 ? [30, -34] : undefined }));
        if (g1) for (let i = 0; i < 8; i++) { const hx = hd > 0.5 ? nx + lerp(33, 30, sp) : lerp(212, 184, 0.8), hy = 250 + (hd > 0.5 ? lerp(-41, -56, sp) : -41); if (!(pt > 0.6)) oval(hx - 5 + RN[i] * 11, hy - 1 + RN[i + 9] * 4, 1.9, 1.3, '#f6d784', i); }
      }
    });
  };

  return {
    room, roomNight: room, roomTalk: room, roomLast: room, field, fieldTalk: field, fieldBow: field,
    /** 城外：大麦熟了 */
    ripe({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [286, 128, 22], hills: ['#a0788a', '#8c6a72'] }); lens(v, 0.7, () => { for (const [x, y, k] of [[-20, 206, 0.8], [30, 200, 0.9], [76, 206, 0.74], [-70, 204, 0.84], [-120, 208, 0.7]]) house(x, y, k); palm(116, 210, 0.7, now); });
      lens(v, 1, () => { flat(212, '#c9963f'); for (const [y, h, o] of [[226, 30, 0], [246, 38, 1], [270, 46, 2], [300, 54, 3]]) wheat(-700, 1200, y, h, now + o); });
    },
    /** 掉在地上的麦穗，留给谁：穷人、寡妇、外来的人 */
    rule({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: ['#b0ac84', '#a09c70'] }); lens(v, 1, () => {
        flat(220, '#d8ae58'); stubble(-420, 900, 236); const x = lerp(250, 372, cl(s / 7)); wheat(410, 1200, 236, 44, now); person('reaper', x, 246, { step: now * 5, h1: [26, -52], h2: [22, -46] }); put(x + 22, 212, 1, () => sheaf(0, 14, 0.8), 0.9);
        for (let n = 0; n < 9; n++) { const q = 90 + n * 27; if (q < x + 14) ear(q, 254 + (n % 3) * 6, 0.3 + n * 0.9, 0.95); }
        const a = (i) => ramp(p.on, 0.25 + i * 0.2, 0.5 + i * 0.2), w = (o) => Math.sin(now * 1.5 + o) * 0.1; fade(a(0), () => person('elder', 40, 247, { lean: 0.6 + w(0), h1: [35, -20] })); fade(a(1), () => person('woman2', 106, 249, { lean: 0.62 + w(1), h1: [35, -18] })); fade(a(2), () => person('ruth', 176, 250, { lean: 0.64 + w(2), h1: [35, -16] }));
      });
    },
    /** 从高处看：一块连着一块的田，一个小小的人走进其中一块 */
    plots({ now, p }) {
      const v = cam(p, now); S.wash(['#8fc0d4', '#dfe3c4', '#c9b878']); lens(v, 0.3, () => ridge(96, 26, '#a9ae88', 0.011, 1)); lens(v, 1, () => {
        flat(92, '#b9a45a'); const C = ['#e0b850', '#cfa644', '#c4b45c', '#e8c868', '#b8a850', '#d8ae4a'], xs = [-700, -420, -190, -20, 120, 262, 420, 640, 1000], at = (x, t) => 200 + (x - 200) * lerp(0.5, 1.45, t), Y = (t) => lerp(94, 330, t * t * 0.75 + t * 0.25);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const t0 = r / 4, t1 = (r + 1) / 4, o = (r % 2) * 46, a = xs[c] + o, b = xs[c + 1] + o; poly([[at(a, t0), Y(t0)], [at(b, t0), Y(t0)], [at(b, t1), Y(t1)], [at(a, t1), Y(t1)]], C[(r * 5 + c * 3) % 6]); limb([[at(a, t0), Y(t0)], [at(b, t0), Y(t0)], [at(b, t1), Y(t1)]], '#a88c3e', 2.6); for (let n = 1; n < 5; n++) { const u = n / 5; limb([[at(lerp(a, b, 0.06), lerp(t0, t1, u)), Y(lerp(t0, t1, u))], [at(lerp(a, b, 0.94), lerp(t0, t1, u)), Y(lerp(t0, t1, u))]], 'rgba(150,110,40,.3)', 1.6); } }
        for (const [x, y, k] of [[18, 118, 0.42], [40, 114, 0.46], [60, 118, 0.4], [30, 124, 0.38], [52, 126, 0.4]]) house(x, y, k);
        poly([[58, 124], [66, 122], [150, 172], [250, 214], [240, 220], [140, 180]], '#ecd9a4'); const u = p.u, x = lerp(66, 276, u), y = lerp(126, 224, u); oval(x, y + 1, 9, 2.4, 'rgba(70,50,20,.25)'); person('ruth', x, y, { k: lerp(0.2, 0.42, u), step: u < 0.99 ? now * 7 : null });
        for (const [q, w] of [[330, 206], [350, 210], [372, 206]]) person(q === 350 ? 'reaper2' : 'reaper', q, w, { k: 0.3, lean: 0.6 + Math.sin(now * 2 + q) * 0.1, h1: [34, -34] });
      });
    },
    /** 波阿斯：大院子、满的仓、替他干活的人 */
    estate({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 17], hills: ['#b8ab84', '#a89a70'] }); lens(v, 0.85, () => { house(80, 226, 2); house(196, 226, 1.7); house(330, 226, 2.1); }); lens(v, 1, () => {
        flat(224, '#d8b581'); for (const [x, k] of [[300, 1], [334, 1.1], [368, 1]]) sheaf(x, 240, k); for (const x of [42, 70]) jar(x, 242, 1.15); const w = ((now * 16) % 520) - 100; person('servant', w, 238, { step: now * 5.5, h1: [18, -72] }); sack(w - 4, 164, 0.62); person('boaz', 214, 250, { k: 1.12, h1: [14, -52] }); person('foreman', 264, 248, { face: -1, nod: 0.2, h1: [22, -52] }); dust(256, now, 0.1);
      });
    },
    /** 田边的水罐；远处的她只敢看 */
    water({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 30, 20], hills: ['#a9b08a', '#98a072'] }); lens(v, 1, () => {
        flat(212, '#d8ae58'); stubble(200, 900, 224); wheat(420, 1200, 224, 34, now); limb([[56, 244], [56, 124]], '#7d5238', 5); limb([[214, 240], [214, 128]], '#7d5238', 5); poly([[34, 128], [52, 116], [218, 118], [240, 134], [214, 138], [56, 136]], '#b8604a'); poly([[34, 246], [236, 246], [250, 262], [20, 262]], 'rgba(70,50,60,.2)');
        for (const [x, k] of [[116, 1.15], [152, 1.25], [190, 1.1]]) { jar(x, 252, k); oval(x, 252 - 30 * k, 6 * k, 1.8 * k, '#7fb8c8'); }
        const q = Math.sin(now * 1.1) * 2; person('servant', 72, 250, { lean: 0.2, h1: [36, -62 + q], h2: [30, -56 + q] }); put(110, 184 + q, 0.7, () => jar(0, 8, 1), 1.9); for (let n = 0; n < 7; n++) { const u = (now * 1.1 + n / 7) % 1; oval(121 + u * 3, 190 + u * 26, 2, 3.4, 'rgba(190,232,244,.95)'); }
        person('ruth', 322, 234, { k: 0.78, face: -1, nod: 0.05, h1: [12, -52] }); handful(312, 194, 0.7, -1);
      });
    },
    /** 她离开的那个家：父母站在门口 */
    past({ s, now }) {
      const u = cl(s / 7.6), v = { cx: lerp(250, 168, u), cy: 152, z: lerp(1.45, 1.05, u) }; sky('dusk', v, now, { sun: [80, 132, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => {
        flat(220, '#a87456'); poly([[-1600, 238], [340, 236], [340, 252], [-1600, 262]], '#dca57c'); house(344, 234, 2, 1); tree(436, 236, 1.1, '#6a6a4a', '#55553c'); person('elder', 296, 240, { face: -1, h1: [24, -78 + Math.sin(now * 2) * 4] }); person('oldmother', 326, 242, { face: -1, nod: 0.3, h1: [8, -62] }); const x = lerp(236, 70, u); person('ruth', x, 248, { face: -1, step: now * 5.4, nod: 0.14 }); oval(x + 20, 188, 12, 15, '#d9c08c'); dust(254, now, 0.12);
      });
    },
    /** 下雨了，小鸟钻到母鸟的翅膀底下 */
    nest({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1, 4.6), br = Math.sin(now * 1.6) * 1.4; S.wash(['#3b4a66', '#66788a', '#93a08e']); lens(v, 0.5, () => { ridge(214, 24, '#56687a', 0.012, 2); }); lens(v, 0.9, () => S.rain(now, 0.4));
      lens(v, 1, () => {
        flat(228, '#6a7352'); for (let n = -6; n < 7; n++) limb([[200 + n * 17, 244], [186 + n * 19, 232 + Math.abs(n) * 0.6]], '#a07c48', 4.4); oval(200, 242, 112, 13, '#8a6a3c'); oval(200, 239, 98, 9, '#b48f54'); glow(206, 214, 70, 0.4, '255,214,150');
        // 母鸟的身子、尾巴、头
        poly([[122, 200], [72, 166], [80, 188], [62, 190], [84, 206], [78, 216], [126, 226]], '#8a6242'); oval(196, 204, 80, 38 + br, '#a87a50'); poly([[238, 196], [256, 146], [286, 142], [292, 168], [278, 216], [240, 226]], '#a87a50'); oval(273, 150, 20, 17, '#a87a50'); poly([[290, 146], [308, 155], [290, 160]], '#e0a040'); oval(279, 147, 2.6, 2.8, '#2a1c1a'); oval(262, 206, 22, 26, '#c49a6c');
        const chick = (x, y, k, hop = 0) => put(x, y - Math.abs(Math.sin(hop)) * 5, k, () => { limb([[-3, -2], [-3, 3]], '#d08a30', 2); limb([[4, -2], [4, 3]], '#d08a30', 2); oval(0, -9, 12, 10, '#f3cf74'); oval(9, -19, 8, 7.6, '#f6da8c'); poly([[16, -20], [22, -17], [16, -15]], '#e08a30'); oval(11, -20, 1.4, 1.5, '#2a1c1a'); poly([[-10, -11], [-2, -13], [-4, -4]], '#e2b85a'); });
        chick(156, 240, 0.95); chick(190, 242, 1); const x = lerp(20, 122, u); if (u > 0.98) chick(122, 241, 0.95); else chick(x, lerp(252, 242, u), 0.95, now * 9);
        // 翅膀盖下来
        const w = lerp(-0.34, 0.02, ramp(s, 3.8, 5.6)); put(236, 184, 1, () => { g.beginPath(); g.moveTo(6, -16); g.quadraticCurveTo(-60, -34, -128, 14); g.quadraticCurveTo(-134, 30, -118, 32); g.quadraticCurveTo(-110, 46, -92, 38); g.quadraticCurveTo(-82, 52, -64, 42); g.quadraticCurveTo(-52, 54, -36, 42); g.quadraticCurveTo(-20, 50, -8, 34); g.quadraticCurveTo(16, 16, 6, -16); g.closePath(); g.fillStyle = '#8a6242'; g.fill(); for (const [a, b] of [[-104, 26], [-78, 32], [-50, 35], [-24, 32]]) limb([[a, b], [a + 34, b - 26]], '#6f4c32', 2.4); limb([[4, -14], [-58, -22], [-120, 14]], '#b98a5c', 3); }, w);
        S.rain(now + 3, 0.28);
      });
    },
    /** 田边树下吃饭 */
    meal({ now, p }) {
      const v = cam(p, now), j = p.join; sky('noon', v, now, { sun: [330, 34, 18], hills: ['#a9b08a', '#98a072'] }); lens(v, 1, () => {
        flat(214, '#c9a452'); wheat(430, 1200, 224, 36, now); stubble(290, 900, 226); poly([[-60, 240], [260, 234], [320, 262], [-100, 280]], 'rgba(60,70,40,.24)'); tree(60, 232, 1.9, '#5f8a4e', '#4c733f'); const t = Math.sin(now * 1.7);
        person('reaper', 64, 244, { sit: 1, seat: 11, legs: 'cross', h1: [18, -44 + t * 6] }); person('woman2', 112, 242, { sit: 1, seat: 11, legs: 'cross', h1: [26, -30] }); person('boaz', 158, 250, { k: 1.05, sit: 1, seat: 11, legs: 'cross', lean: 0.12 * p.give, h1: p.give > 0.3 ? [40, -40] : j < 0.5 && p.z > 1.3 ? [34, -58 + t * 3] : [26, -30] });
        poly([[150, 254], [232, 252], [246, 270], [138, 272]], '#efe3c8'); limb([[138, 272], [246, 270]], '#c9704a', 2.4); for (const [x, y] of [[164, 260], [178, 264], [170, 256]]) { oval(x, y, 10, 4, '#c98f4a'); oval(x, y - 1.2, 8, 2.8, '#e2b06a'); } poly([[198, 256], [226, 256], [219, 266], [205, 266]], '#8a4a34'); oval(212, 256, 14, 3.4, '#5a2436');
        const far = 1 - ramp(j, 0.3, 0.6), nr = ramp(j, 0.4, 0.75); fade(far, () => { person('ruth', 402, 246, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.24 }); handful(384, 226, 0.7, -1); });
        fade(nr, () => { person('ruth', 254, 251, { face: -1, sit: 1, seat: 11, legs: 'cross', lean: 0.12, nod: 0.1 + 0.26 * p.keep, h1: p.give > 0.3 ? [41, -36] : [18, -24 + t * 0.8 * p.keep], h2: p.give > 0.3 ? [36, -32] : [27, -19] }); });
        if (p.give > 0.3) for (let n = 0; n < 9; n++) oval(202 + RN[n] * 13, 204 + RN[n + 9] * 6, 2, 1.4, '#e0a850', n);
        fade(p.keep, () => { poly([[222, 232], [246, 226], [250, 240], [228, 244]], '#e39a72'); poly([[222, 232], [214, 226], [220, 239]], '#c9704a'); for (let n = 0; n < 8; n++) oval(227 + RN[n] * 15, 230 + RN[n + 9] * 6, 1.9, 1.3, '#f6d784', n); });
      });
    },
    /** 波阿斯压低声音吩咐；远处她在捡 */
    order({ now, p }) {
      const v = cam(p, now), q = p.pull; sky('day', v, now, { sun: [80, 40, 18], hills: ['#a9b08a', '#98a072'] }); lens(v, 0.8, () => { for (let x = -520; x < 1300; x += 10) limb([[x, 222], [x + Math.sin(now + x) * 1.6, 205 + RN[Math.abs(x) % 150] * 5]], '#d9b257', 3); });
      lens(v, 1, () => { flat(218, '#d8ae58'); stubble(-420, 900, 236); sheaf(334, 230, 0.6); sheaf(392, 230, 0.6); const w = Math.sin(now * 1.5) * 0.12; person('ruth', 356, 232, { k: 0.56, lean: 0.62 + w, h1: [36, -16] });
        person('reaper2', 256, 247, { face: -1, lean: 0.12, nod: 0.12 }); person('boaz', 146, 250, { k: 1.06, lean: 0.12, h1: q > 0.3 ? [38, -58 + Math.sin(now * 1.8) * 3] : [36, -70] }); person('reaper', 224, 251, { face: -1, lean: 0.14, nod: 0.1, h1: q > 0.3 ? [16, -42] : undefined, h2: [12, -46] }); person('foreman', 98, 248, { nod: 0.12 });
        if (q > 0.02) { put(204, 224, 1, () => sheaf(0, 14, 0.9), -0.12); const y = 190 + Math.sin(now * 1.8) * 3; for (let n = 0; n < 4; n++) ear(188 + n * 1.5, y + n, -0.9 + n * 0.16, 0.95); for (let n = 0; n < 5; n++) { const u = (now * 0.5 + n / 5) % 1; ear(182 + n * 5, 200 + u * 58, n + u * 2, 0.8 * (u < 0.95 ? 1 : 0.01)); } } else sheaf(190, 252, 0.8);
        for (let n = 0; n < 5; n++) ear(168 + n * 9, 262 + (n % 2) * 4, n, 0.7); });
    },
    /** 抱着麦捆的仆人走几步掉一把，她跟在后面 */
    drop({ now, p }) {
      const v = cam(p, now), W = 1200, off = p.stand > 0.5 ? 0 : now * 20, X = (x) => ((((x - off) % W) + W) % W) - 400; sky('noon', v, now, { sun: [70, 70, 19], hills: ['#b8ab80', '#a89a68'] }); lens(v, 1, () => {
        flat(216, '#d2a550'); for (let n = 0; n < 92; n++) { const x = X(n * 13); limb([[x, 236 + (n % 4) * 11], [x + 1, 229 + (n % 4) * 11]], '#b98630', 2.2); } wheat(-700, 1300, 220, 24, now);
        const st = p.stand, sx = lerp(296, 372, st), hop = now * 5.4; person('reaper', sx, 247, { step: hop, h1: [30, -56], h2: [26, -48] }); put(sx + 24, 208, 1, () => { sheaf(0, 18, 0.95); }, 1.1);
        // 从他身后掉下来的
        for (let n = 0; n < 7; n++) { const u = (now * 0.42 + n / 7) % 1; if (u < 0.45) ear(sx - 4 - u * 26, 200 + Math.pow(u / 0.45, 2) * 56, 0.4 + u * 5 + n, 0.9); else ear(sx - 16 - (st > 0.5 ? n * 9 : (u - 0.45) * 170), 258 + (n % 3) * 4, n * 0.9, 0.9 * (u < 0.93 ? 1 : 0.02)); }
        const w = Math.sin(now * 1.5) * 0.5 + 0.5, rx = 172; person('ruth', rx, 250, { step: st > 0.4 ? null : now * 2.6, lean: lerp(0.45 + 0.25 * w, 0, st), nod: 0.04, h1: st > 0.4 ? [17, -56] : [36, lerp(-34, -12, w)], h2: [14, -52] }); handful(rx + 15, 197 + (st > 0.4 ? -2 : 6), 1.05, 1); if (st > 0.4) handful(rx + 19, 197, 1.05, 1);
      });
    },
    /** 天黑了，把麦穗打一遍 */
    thresh({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.5, 8), b = Math.sin(now * 4.4); sky('dusk', v, now, { sun: [76, 158, 20], hills: ['#7f5672', '#6a4862'] }); lens(v, 1, () => {
        flat(216, '#8f6440'); wheat(420, 1200, 224, 34, now); sheaf(338, 236, 0.8); poly([[120, 252], [310, 248], [332, 270], [96, 274]], '#d9c08c'); limb([[96, 274], [332, 270]], '#b8985f', 3);
        poly([[lerp(214, 176, u), 262], [lerp(224, 208, u), lerp(258, 236, u)], [232, lerp(256, 226, u)], [lerp(242, 260, u), lerp(258, 238, u)], [lerp(254, 292, u), 262]], '#e0b04a'); for (let n = 0; n < 24; n++) oval(lerp(222, 184, u) + RN[n] * lerp(20, 98, u), 262 - RN[n + 30] * 16 * u, 2.1, 1.4, '#f6dc92', n);
        const hx = 36, hy = lerp(-88, -48, cl(b * 0.5 + 0.5)), a = lerp(-0.9, 0.42, cl(b * 0.5 + 0.5)); person('ruth', 146, 254, { lean: 0.22 + 0.16 * cl(b * 0.5 + 0.5), nod: 0.14, h1: [hx, hy], h2: [hx - 7, hy + 4] }); limb([[146 + hx - 12, 254 + hy - Math.sin(a) * 14], [146 + hx + Math.cos(a) * 54, 254 + hy + Math.sin(a) * 54]], '#7a4f34', 4);
        for (let n = 0; n < 9; n++) { const q = (now * 0.9 + n / 9) % 1; oval(216 + (n - 4) * 11 * q, 246 - Math.sin(Math.PI * q) * (16 + n * 2), 1.8, 1.3, `rgba(246,220,146,${1 - q})`); }
      });
    },
    /** 赎回人：卖掉的田、黑着的屋；近亲把它买回来，灯又亮了 */
    kin({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 3.2, 6), pay = ramp(s, 1.2, 3); sky('dawn', v, now, { sun: [310, 110, 19], hills: ['#a0788a', '#8c6a72'] }); lens(v, 1, () => {
        flat(218, '#a98250'); poly([[196, 232], [470, 232], [560, 300], [160, 300]], u > 0.5 ? '#b08a48' : '#8a6a4c'); for (let n = 0; n < 7; n++) limb([[212 + n * 40, 234], [186 + n * 56, 298]], '#76583c', 3); house(62, 234, 1.9, u);
        if (u > 0.02) for (let r = 0; r < 3; r++) for (let n = 0; n < 12; n++) { const x = 212 + n * 23 - r * 9 + r * n * 2.6, y = 246 + r * 19, h = 24 * u * (0.8 + RN[n + r * 9] * 0.4); limb([[x, y], [x + Math.sin(now + n) * 2, y - h]], '#d8a83e', 2.6); oval(x + Math.sin(now + n) * 2, y - h - 3, 2.4 * u, 5 * u, '#f0cf74'); }
        for (const x of [190, 474]) rock(x, 238, 0.6); const w = 1 - u; person('kinsman', 214, 246, { h1: [lerp(16, 36, pay), -54], face: 1 }); fade(w, () => { person('stranger', 286, 246, { face: -1, h1: [lerp(16, 34, pay), -50] }); if (pay > 0.4) { oval(251, 193, 8, 9, '#8a5a34'); limb([[246, 185], [256, 185]], '#e0b060', 2.4); } }); person('woman2', 116, 248, { nod: lerp(0.4, 0, u) }); fade(u, () => person('child', 146, 250, { k: 0.56 }));
      });
    },
    /** 一天又一天：太阳起落，大麦、小麦一片片收完 */
    season({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 8.4), d = (u * 4) % 1, low = Math.pow(Math.abs(d - 0.5) * 2, 3); S.wash(['#4f8fc0', '#8fc0d4', '#e6e6c8']); fade(low, () => S.wash(['#4a3560', '#b8646a', '#f4b070'])); lens(v, 0.14, () => { const x = 40 + d * 330, y = 150 - Math.sin(Math.PI * d) * 120; glow(x, y, 110, 0.55); oval(x, y, 17, 17, '#ffeebd'); }); lens(v, 0.4, () => ridge(200, 22, '#98946e', 0.012, 2));
      lens(v, 0.6, () => { for (const [x, y, k] of [[-20, 208, 0.6], [14, 204, 0.66], [44, 208, 0.56]]) house(x, y, k, low); });
      lens(v, 1, () => { flat(214, '#d2a550'); stubble(-420, 900, 232); stubble(-430, 900, 262); const c = lerp(130, 620, u); wheat(-500, 1300, 230, 38, now, c); for (let n = 0; n < 6; n++) if (n / 6 < u) sheaf(-40 + n * 62, 236, 0.7); person('reaper', c - 26, 240, { lean: 0.65 + Math.sin(now * 2.4) * 0.1, h1: [36, -34] }); person('woman', c - 74, 244, { lean: 0.5, h1: [34, -26] }); const x = 110 + Math.sin(u * 9) * 26 + u * 150; person('woman2', x + 56, 247, { lean: 0.55 + Math.sin(now * 1.7) * 0.1, h1: [35, -20] }); person('ruth', x, 252, { lean: 0.58 + Math.sin(now * 1.5) * 0.12, h1: [35, -18] }); wheat(-500, 1300, 288, 42, now + 1, c + 60); });
    },
    /** 收完了：只剩麦茬 */
    bare({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 140, 20], hills: ['#8a5f78', '#7a5268'] }); lens(v, 1, () => { flat(214, '#a9764a'); stubble(-460, 1100, 226); stubble(-470, 1100, 246); stubble(-480, 1100, 270); for (let n = 0; n < 5; n++) { const x = 330 - ((now * 13 + n * 17) % 260), y = 96 + n * 7 + Math.sin(now + n) * 4, f = Math.sin(now * 6 + n) * 4; limb([[x - 7, y - f], [x, y], [x + 7, y - f]], '#4a2f48', 2); } const u = cl(s / 5); person('ruth', lerp(250, 214, u), 250, { face: -1, step: u < 1 ? now * 5 : null, nod: 0.22, h1: [14, -44] }); dust(252, now, 0.14); });
    },
  };
};
Object.assign(MORE, { oldmother: { ...F.sarah, cloth: '#a9824a', top: '#a9824a', shade: '#86652f', sash: '#6b4a30', wrap: '#e6d6b0', band: '#86652f' }, kinsman: { ...F.brother2, cloth: '#5f7f9a', top: '#5f7f9a', shade: '#476279', sash: '#e6d3a0' }, stranger: { ...F.man, cloth: '#9a5f4a', top: '#9a5f4a', shade: '#774634', sash: '#d9b060' } });

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
