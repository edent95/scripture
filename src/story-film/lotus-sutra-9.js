// 《妙法莲华经》第 9 章，「讲成故事」：富楼那站着不动，佛说出他一直坐在弟子那一排；五百个老弟子得到预言，却来认错；憍陈如讲了衣角里系着宝珠的穷人，那个疙瘩一直硌着他。
// 佛只画光。宝珠是一小颗带金光的蓝白珠子；衣角的结画在穷人腰边垂下来的那一角布上，近景另画（hem）。
import { cl, lerp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 200, cy: 146, z: 0.8, pu: 0, down: 0, side: 0, look: 0, kau: 0, five: 0, hem: 0, glad: 0, time: 0 };
const START = {
  hill: HILL, hillLook: { ...HILL, side: 1, look: 1, cx: 236, cy: 160, z: 1.5 }, hillNames: { ...HILL, side: 1, cx: 120, cy: 176, z: 1.1 },
  hillConf: { ...HILL, side: 2, five: 0, kau: 1, cx: 150, cy: 160, z: 0.95 }, hillTell: { ...HILL, side: 2, five: 1, kau: 2, cx: 214, cy: 186, z: 1.9 }, hillEnd: { ...HILL, side: 2, five: 1, kau: 2, hem: 1, cx: 130, cy: 180, z: 1.4 }, hillBack: { ...HILL, side: 2, five: 1, kau: 3, cx: 200, cy: 170, z: 1.2 },
  past: { cx: 60, cy: 170, z: 1.1 }, land: { cx: 200, cy: 120, z: 0.8, eat: 0 }, ford: { cx: 130, cy: 150, z: 1, d: 0, lead: 0 }, lamps: { cx: 60, cy: 150, z: 1.05, on: 0.12, out: 0 }, lampsLate: { cx: 200, cy: 170, z: 1.2, on: 1, out: 1 },
  feast: { cx: 200, cy: 150, z: 1, sleep: 0, fr: 0, turn: 0 }, feastLate: { cx: 200, cy: 180, z: 1.6, sleep: 1, fr: 2, turn: 0 }, hem: { cx: 200, cy: 146, z: 1, tie: 0 }, leave: { cx: 200, cy: 150, z: 1, shift: 0 }, work: { cx: 200, cy: 150, z: 1, x: 40 }, cold: { cx: 200, cy: 190, z: 1.3, turn: 0 }, meal: { cx: 200, cy: 180, z: 1.6 },
  meet: { cx: 200, cy: 150, z: 1, fx: 460, talk: 0, feel: 0, squat: 0, laugh: 0 }, feel: { cx: 200, cy: 146, z: 1, slide: 0 }, squat: { cx: 200, cy: 170, z: 1.5, fx: 268, talk: 1, feel: 1, squat: 1, laugh: 0 }, open: { cx: 200, cy: 146, z: 1, tie: 1 }, laugh: { cx: 200, cy: 150, z: 1.4, fx: 262, talk: 1, feel: 0, squat: 1, laugh: 0 }, rich: { cx: 300, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['有一个人站了起来，是富楼那', 'hill', 7, { pu: 1, cx: 150, cy: 170, z: 1.35 }],
  ['他一句话也说不出来', 'hill', 6, { cx: 148, cy: 158, z: 2.3 }],
  ['他走到佛面前，俯伏下去', 'hill', 7, { pu: 2, down: 1, cx: 262, cy: 168, z: 1.6 }],
  ['那么他呢？他没有问', 'hill', 6, { cx: 226, cy: 206, z: 2.7 }],
  ['他退到一边站着', 'hill', 7, { down: 0, pu: 2, side: 1, cx: 250, cy: 158, z: 1.7 }],
  ['佛看出了他心里的话', 'hillLook', 7, { cx: 176, cy: 158, z: 1.1 }],
  ['他讲起法来', 'hillLook', 6, { cx: 236, cy: 166, z: 2.4 }],
  ['没有人答得上来', 'hillLook', 6, { cx: 96, cy: 192, z: 1.9 }],
  ['佛说起了过去', 'past', 9, { cx: 560, cy: 166, z: 1.05 }],
  ['那都是富楼那', 'past', 8, { cx: 900, cy: 204, z: 1.8 }],
  ['那时候，大地', 'land', 8, { cx: 210, cy: 96, z: 1.05 }],
  ['那里的人也要吃东西', 'land', 7, { eat: 1, cx: 196, cy: 196, z: 1.9 }],
  ['一群人站在岸边', 'ford', 7, { cx: 150, cy: 160, z: 1.15 }],
  ['有个人水性最好', 'ford', 7, { lead: 1, cx: 190, cy: 180, z: 1.6 }],
  ['我们只是声闻弟子', 'ford', 6, { cx: 176, cy: 176, z: 2.1 }],
  ['来，再走一步', 'ford', 9, { lead: 2, d: 1, cx: 250, cy: 176, z: 1.5 }],
  ['也都会一步步成佛', 'ford', 8, { lead: 3, d: 2, cx: 400, cy: 160, z: 1.05 }],
  ['山上起了一阵低低的说话声', 'hillLook', 7, { look: 2, cx: 102, cy: 196, z: 1.7 }],
  ['还有一千二百位老弟子坐在那里', 'hillNames', 7, { cx: 40, cy: 176, z: 0.95 }],
  ['憍陈如坐在最前面', 'hillNames', 7, { cx: 178, cy: 196, z: 2.6 }],
  ['佛听见了他们心里的话', 'hillNames', 6, { cx: 262, cy: 160, z: 1.5 }],
  ['他后面还有五百位', 'hillNames', 7, { cx: 60, cy: 188, z: 1.5 }],
  ['像一盏灯点着下一盏灯', 'lamps', 9, { on: 1, cx: 520 }],
  ['每一位佛的教法', 'lampsLate', 8, { out: 0, cx: 300, z: 1.05 }],
  ['五百个人都站了起来', 'hillConf', 7, { cx: 128, cy: 176, z: 1.2, five: 1 }],
  ['我们要向您忏悔过错', 'hillConf', 6, { kau: 2, cx: 232, cy: 196, z: 2 }],
  ['他们在半路上坐了下来', 'half', 8, { cx: 230, cy: 150, z: 1.05 }],
  ['憍陈如直起身来', 'hillTell', 6, { cx: 226, cy: 190, z: 2.4 }],
  ['有一个人，到朋友家里去', 'feast', 7, { cx: 200, cy: 160, z: 1.25 }],
  ['他喝醉了，倒在席子上', 'feast', 7, { sleep: 1, cx: 172, cy: 188, z: 1.6 }],
  ['转身去拿了一样东西来', 'feast', 7, { fr: 1, cx: 220, cy: 166, z: 1.3 }],
  ['是一颗宝珠', 'hem', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['他把宝珠包进那个人的衣角', 'hem', 8, { tie: 1, z: 1.05 }],
  ['睡着的人翻了个身', 'feastLate', 7, { turn: 1, cx: 156, cy: 200, z: 2 }],
  ['第二天他起来就走了', 'leave', 9, { shift: 560, cx: 200, cy: 160, z: 1.25 }],
  ['他替人扛东西', 'work', 8, { x: 300, cx: 230, cy: 160, z: 1.2 }],
  ['夜里冷，他把衣服裹紧了睡', 'cold', 8, { turn: 1, cx: 196, cy: 206, z: 2.1 }],
  ['哪一天碗里多了一口饭', 'meal', 6, { cx: 196, cy: 190, z: 2.1 }],
  ['街上有人停下来看着他', 'meet', 8, { fx: 276, cx: 210, cy: 164, z: 1.2 }],
  ['为了找吃穿而受这种苦', 'meet', 6, { talk: 1, cx: 250, cy: 156, z: 1.8 }],
  ['那个人愣住了', 'meet', 6, { cx: 156, cy: 160, z: 2.2 }],
  ['可你从来不去察看', 'meet', 6, { talk: 2, cx: 206, cy: 180, z: 1.6 }],
  ['手顺着衣边慢慢摸过去', 'feel', 8, { slide: 1, z: 1.15 }],
  ['憍陈如讲到这里', 'hillTell', 6, { cx: 240, cy: 180, z: 1.8 }],
  ['带着他们发过心', 'vow', 8, { cx: 220, cy: 150, z: 1.1 }],
  ['憍陈如说。可是当初那个愿', 'hillTell', 6, { cx: 216, cy: 196, z: 2.9 }],
  ['街上那个人蹲了下来', 'squat', 6, { cx: 172, cy: 200, z: 2.1 }],
  ['结松了，光从他的手指缝里', 'open', 8, { tie: 0, z: 1.15 }],
  ['骂着骂着，两个人都笑了', 'laugh', 7, { laugh: 1, cx: 206, cy: 176, z: 1.7 }],
  ['他拿着宝珠进了大城', 'rich', 8, { cx: 226, cy: 160, z: 1.2 }],
  ['有好几个低下头', 'hillEnd', 7, { cx: 90, cy: 200, z: 1.9 }],
  ['佛早就提醒过他们', 'hillEnd', 6, { hem: 0, cx: 240, cy: 160, z: 1.5 }],
  ['那时候没有听懂', 'hillEnd', 6, { glad: 1, cx: 150, cy: 176, z: 1.15 }],
  ['憍陈如慢慢走回自己的座位', 'hillBack', 8, { kau: 4, cx: 176, cy: 176, z: 1.5 }],
  ['还有两个人没有动', 'hillBack', 8, { cx: 412, cy: 192, z: 2.1 }],
]);
Object.assign(START, { half: { cx: 200, cy: 150, z: 0.9 }, vow: { cx: 200, cy: 160, z: 0.95 } });

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, monk, buddha, listeners, sitter, seat, cam, flat, curve, shape, u1, tree, lights } = S;
  const gem = (x, y, k, now, a = 1) => { glow(x, y, 34 * k, 0.85 * a, '255,232,170'); poly([[x - 6 * k, y], [x - 3 * k, y - 6 * k], [x + 3 * k, y - 6 * k], [x + 6 * k, y], [x, y + 7 * k]], '#bfe6f0'); poly([[x - 6 * k, y], [x, y - 1 * k], [x, y + 7 * k]], '#8fc6da'); poly([[x - 3 * k, y - 6 * k], [x + 3 * k, y - 6 * k], [x, y - 1 * k]], '#ffffff'); const q = 0.6 + 0.4 * Math.sin(now * 3); limb([[x - 11 * k * q, y - 9 * k], [x + 11 * k * q, y - 9 * k]], `rgba(255,255,240,${0.7 * a})`, 0.8 * k); limb([[x, y - 9 * k - 11 * k * q], [x, y - 9 * k + 11 * k * q]], `rgba(255,255,240,${0.7 * a})`, 0.8 * k); };
  /** 近景的手：腕在 (x, y)，朝 rot 伸出去；curl 0 摊开 → 1 捏着 */
  const hand = (x, y, k, rot, skin, dark, { curl = 0.4, flip = 1, sleeve } = {}) => put(x, y, k, () => { limb([[-420, 14], [0, 0]], skin, 30); if (sleeve) limb([[-170, 8], [-62, 3]], sleeve, 46); oval(16, 0, 25, 19, skin); for (let n = 0; n < 4; n++) { const y0 = -12 + n * 8, l = [20, 25, 24, 18][n]; limb([[32, y0], [38 + l * 0.6, y0 + curl * 6], [38 + l * (1 - curl * 0.45), y0 + curl * 20]], n % 2 ? skin : dark, 9); limb([[32, y0], [38 + l * 0.6, y0 + curl * 6], [38 + l * (1 - curl * 0.45), y0 + curl * 20]], skin, 7.6); } limb([[10, 14], [26, 26], [42, 24 - curl * 2]], skin, 10); }, rot, flip);
  /** 穷人腰边垂下来的那一角布，上面打着结；face 朝哪 */
  const tail = (x, y, k, now, { face = 1, knot = 1, out = 0, gl = 0 } = {}) => put(x, y, k, () => { const q = Math.sin(now * 1.4 + x) * 1.2; poly([[6, -50], [13, -49], [16 + out * 10 + q, -30], [9 + out * 10 + q, -27]], '#a39d8a'); if (knot) { oval(13 + out * 10 + q, -27, 4.6, 4.2, '#c2bba4'); limb([[10 + out * 10 + q, -28], [16 + out * 10 + q, -26]], '#7f7966', 1.4); poly([[11 + out * 10 + q, -24], [16 + out * 10 + q, -24], [18 + out * 10 + q, -16], [9 + out * 10 + q, -17]], '#a39d8a'); if (gl) glow(13 + out * 10 + q, -27, 14, 0.7 * gl); } }, 0, face);
  const FIVE = [['monk', 20, 244], ['monk4', 62, 250], ['monk2', 106, 243], ['katyayana', 150, 250]];
  const hill = ({ now, p, B }) => {
    const v = cam(p, now); S.peak(v, now, { time: 'day' });
    lens(v, 1, () => {
      const lk = p.look, five = cl(p.five), gl = p.glad;
      listeners(-620, 232, 203, 29, 3, 0.5, now, { lay: 0.16, bow: five * (p.kau < 2.5 ? 0.75 : 0) * (p.hem > 0.5 || gl > 0.3 ? 0.3 : 1) }); listeners(420, 1000, 203, 19, 3, 0.5, now, { face: -1, o: 90 });
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { bright: 1 + gl * 0.25 });
      const back = lk > 1.5 ? 1 : 0;
      FIVE.forEach(([w, x, y], i) => { const turn = back ? (i % 2 ? -1 : 1) : 1, hem = p.hem; monk(w, x, y, { now, face: turn, kneel: five > 0.5 && p.kau < 2.5 && p.kau > 0.5 ? 1 : 0, palm: Math.max(five * (1 - hem), gl), bow: five > 0.5 && p.kau < 1.6 ? 2 * five : 0, nod: hem * 0.5 + (lk > 0.5 && !back ? -0.06 : 0), ...(five > 0.5 && p.kau > 0.5 && p.kau < 1.6 ? { h1: [58, -4], h2: [53, -3] } : {}), ...(hem > 0.5 ? { h1: [20, -20], h2: [12, -16] } : {}) }); });
      const k = p.kau, home = 184, front = 236;
      if (k < 0.5) monk('kaundinya', home, 244, { now, palm: 0 }); else if (k < 2.6) monk('kaundinya', front, 246, { now, kneel: 1, palm: 1 - p.hem, bow: k < 1.5 ? 2 : 0.04, ...(k < 1.5 ? { h1: [58, -4], h2: [53, -3] } : {}), nod: p.hem * 0.4 - 0.05 });
      else { const u = cl(k - 3), x = lerp(front, home - 6, u), go = u > 0.01 && u < 0.985; if (u > 0.985) monk('kaundinya', home - 6, 244, { now }); else person('kaundinya', x, 244, { face: go ? -1 : 1, step: go ? x / 6 : null }); }
      // 富楼那
      const pu = p.pu, st = p.side; if (st > 1.5) monk('purna', -28, 244, { now, palm: 0.5 }); else if (st > 0.5) person('purna', 262 - (1 - st) * 20, 226, { k: 0.94, h1: [19, -66], h2: [18, -64], nod: -0.04, breath: Math.sin(now * 1.3) * 0.5 });
      else if (p.down > 0.35) monk('purna', 236, 246, { now, kneel: 1, palm: 1 - p.down * 0.4, bow: 2.35 * p.down, ...(p.down > 0.8 ? { h1: [62, -4], h2: [57, -3] } : {}) });
      else { const u = cl(pu - 1), x = lerp(150, 236, u); if (pu < 0.12) monk('purna', 150, 240, { now }); else person('purna', x, 240, { sit: 1 - cl(pu * 1.3), seat: 9, step: u > 0.02 && u < 0.98 ? x / 6 : null, h1: [18, -64 + (1 - cl(pu)) * 20], h2: [17, -62 + (1 - cl(pu)) * 20] }); }
      monk('rahula', 440, 244, { now, face: -1, k: 0.92, nod: k > 2.6 ? 0.3 : 0.04 }); monk('ananda', 392, 248, { now, face: -1, nod: k > 2.6 ? 0.34 : 0.04 }); monk('gotami', 492, 244, { now, face: -1 });
    });
    if (p.glad > 0.02) lens(v, 1, () => S.flowers(now, p.glad));
  };
  const cloudsky = (v, now, cs) => S.space(v, now, { cs });
  const river = ({ now, p }) => {
    const v = cam(p, now); S.sky('day', v, now, { sun: [330, 20, 16], hills: ['#9fbcb8', '#7fae92'], y: 176 });
    lens(v, 0.6, () => { flat(172, '#9ec27c'); for (let n = -6; n < 14; n++) tree(n * 74 + RN[n + 20] * 30, 176, 0.5 + RN[n + 30] * 0.2, '#5d9a62', '#47804e'); box(-1600, 176, 3600, 500, '#6fb8c2'); });
    lens(v, 1, () => {
      const bed = (x) => 224 + (x > 170 ? Math.min(1, (x - 170) / 130) * 42 : 0) - (x > 470 ? Math.min(1, (x - 470) / 90) * 42 : 0), far = cl(p.d - 1);
      poly([[-1600, 196], [-200, 200], [90, 206], [178, 226], [240, 252], [300, 270], [470, 270], [560, 226], [640, 208], [1900, 200], [1900, 900], [-1600, 900]], '#cfae78'); poly([[-1600, 196], [-200, 200], [90, 206], [130, 214], [-200, 212], [-1600, 210]], '#8fb56c'); poly([[1900, 200], [640, 208], [600, 216], [1900, 214]], '#8fb56c');
      const walk = (w, x, k, i, moving, o = {}) => person(w, x, bed(x) - (x < 170 ? (170 - x) * 0.04 : 0), { k, step: moving ? now * 4.6 + i : null, ...o });
      const L = p.lead < 1 ? lerp(120, 206, cl(p.lead)) : lerp(lerp(206, 296, cl(p.lead - 1)), 566, cl(p.lead - 2)), mv = p.lead > 0.03 && Math.abs(p.lead - Math.round(p.lead)) > 0.02;
      const back = p.lead > 0.9 && p.lead < 2.4, call = Math.sin(now * 2.4) * 4;
      [['laywoman', 70, 130, 0.9], ['layman', 26, 84, 0.92], ['traveller2', -20, 40, 0.94], ['boy', 104, 168, 0.56]].forEach(([w, x0, gap, k], i) => { const d = p.d, x = d < 1 ? lerp(x0, L - gap * 0.92, cl(d)) : lerp(296 - gap * 0.92, 540 - gap * 0.7, far), m = d > 0.02 && Math.abs(d - Math.round(d)) > 0.02; if (w === 'boy' && d > 0.35) return; walk(w, x, k, i, m, d < 0.1 ? { lean: -0.1, h1: [16, -52], h2: [13, -50], nod: -0.04 } : { h1: [20, -58], h2: [-10, -56] }); if (w === 'layman' && d > 0.35) put(x + 2, bed(x) - 82, 0.54, () => person('boy', 0, 22, { sit: 1, seat: 12, h1: [14, -40] })); });
      walk('guide', L, 1, 9, mv, back && !mv ? { face: -1, h1: [34, -62 + call], h2: [12, -46] } : { h1: [18, -56] });
      const wy = 232;
      poly([[190, wy], [548, wy], [580, 254], [700, 330], [900, 900], [-200, 900], [20, 330], [150, 254]], 'rgba(74,160,178,.82)'); limb([[190, wy], [548, wy]], '#d8f0e8', 2); poly([[190, wy], [150, 254], [20, 330], [-200, 900], [-1600, 900], [-1600, 262], [100, 250], [160, 238]], '#cfae78'); poly([[548, wy], [1900, 246], [1900, 900], [900, 900], [700, 330], [580, 254]], '#cfae78');
      for (let n = 0; n < 22; n++) { const x = 190 + u1(RN[n] + now * 0.02) * 350, y = wy + 6 + RN[n + 40] * 60; if (x > 200 + (y - wy) * 0.1) limb([[x, y], [Math.min(540, x + 18), y]], 'rgba(226,246,240,.6)', 1.6); }
      for (const [x, k] of [[166, 1], [570, 1.1], [600, 0.8], [40, 0.9]]) for (let n = 0; n < 6; n++) curve(n % 2 ? '#6f9f52' : '#5a8a48', 2.2 * k, () => { g.moveTo(x + n * 4, 246); g.quadraticCurveTo(x + n * 5 - 6, 226, x + n * 6 - 12 + Math.sin(now + n) * 2, 208 + RN[n] * 10); });
    });
  };
  const LAMPX = (n) => 30 + n * 96;
  const lampline = ({ now, p }) => { const v = cam(p, now), head = p.on * 9; cloudsky(v, now, ['#10133c', '#34306c', '#7a5486']); lens(v, 1, () => {
    lights(-700, 1500, 96, 70, 2, now, { k: 0.42, a: 0.5 * cl(p.on * 1.2) });
    for (let n = 0; n < 9; n++) { const x = LAMPX(n), on = cl(head - n + 0.4) * (p.out > 0 ? (n < 3 ? 1 - p.out : 1) : 1), y = 214; oval(x, y + 24, 50, 9, 'rgba(236,226,255,.4)'); seat(x, y + 24, 0.6, 1); if (on < 0.98) fade(1 - on, () => oval(x, 172, 7, 10, 'rgba(140,130,190,.5)')); if (on > 0.02) buddha(x, 172, now + n, { r: 12 * (0.5 + 0.5 * on), a: on, still: n % 2 }); for (const q of [-1, 0, 1]) sitter(x + 34 + q * 13, 262 + Math.abs(q) * 4, 0.52, n * 3 + q + 1, { face: -1, bow: n < 3 ? p.out * 0.9 : 0 }); }
    if (p.on < 0.98) { const n = Math.floor(head), u = head - n, x = lerp(LAMPX(n), LAMPX(n + 1), u); oval(x, 168 - Math.sin(u * Math.PI) * 26, 4, 4, '#fff8dc'); glow(x, 168 - Math.sin(u * Math.PI) * 26, 26, 0.9); }
  }); };
  /** 朋友家的夜里：桌上有酒菜，灯 */
  const feast = ({ now, p, s }) => { const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.7 }); lens(v, 1, () => {
    S.lampstand(318, 236, 1.1, now); box(196, 206, 92, 7, '#a5643a', 3); for (const x of [204, 280]) limb([[x, 212], [x, 238]], '#8a4a2a', 5); S.bowl(222, 206, 0.8, 1); S.bowl(250, 206, 0.8, 0); put(272, 206, 0.8, () => { shape('#c98a3c', () => { g.moveTo(-8, 0); g.quadraticCurveTo(-13, -14, -4, -20); g.lineTo(-5, -28); g.lineTo(5, -28); g.lineTo(4, -20); g.quadraticCurveTo(13, -14, 8, 0); }); });
    box(66, 238, 124, 6, '#c2566a', 3); limb([[68, 241], [188, 241]], '#f4cf7d', 1.6);
    const zz = p.sleep; if (zz < 0.5) person('poor', 150, 240, { sit: 1, seat: 9, legs: 'cross', lean: zz * 0.9 + Math.sin(now * 1.2) * 0.04, nod: zz, h1: [34, -46 - 12 * Math.max(0, Math.sin(now * 1.3)) * (1 - zz)], h2: [12, -16] });
    else { const f = p.turn > 0.5 ? -1 : 1; S.sleeper('poor', 128, 239, 1.02, now, f); put(128, 239, 1.02, () => { poly([[14, -6], [30, -8], [36, 3], [20, 5]], '#a39d8a'); if (p.fr > 1.5) { oval(33, 1, 5, 4.4, '#c2bba4'); limb([[30, 0], [36, 2]], '#7f7966', 1.4); glow(33, 1, 16, 0.6); poly([[35, 3], [44, 4], [41, 9]], '#a39d8a'); } }, 0, f); }
    const fr = p.fr; if (fr < 0.02) person('friend', 346, 240, { face: -1, sit: 1, seat: 9, legs: 'cross', h1: [36, -44], h2: [14, -18] }); else if (fr < 1.5) { const x = lerp(372, 236, cl(fr)); person('friend', x, 242, { face: -1, step: fr < 0.97 ? x / 6 : null, h1: [23, -62], h2: [20, -58], nod: 0.18 }); gem(x - 25, 176, 1, now); } else person('friend', 236, 242, { face: -1, nod: 0.26, h1: [10, -46] });
  }); };
  /** 近景：一角旧布、两只手。tie 0 宝珠摊在布上 → 1 包好打了结。night 1 灯下（朋友的手）/ 0 街上（穷人自己的手） */
  const hem = (night) => ({ now, p }) => { const v = cam(p, now), t = p.tie, a = cl(t * 1.6), b = cl(t * 2 - 1); if (night) { S.wash(['#3a1c34', '#7a3a4a', '#b8624a'], 0, 300); lens(v, 0.6, () => { S.oil(330, 96, 2.6, now); box(-1500, 96, 3400, 10, '#5a2a38'); for (let n = 0; n < 9; n++) box(-500 + n * 130, 106, 8, 300, 'rgba(60,24,44,.4)'); }); } else { S.wash(['#8ec4c4', '#e6dcb0', '#e8c48e'], 0, 240); lens(v, 0.4, () => { for (let n = -4; n < 9; n++) S.townhouse(n * 130 - 60, 210, 118, 150, n + 8); flat(208, '#e0bf8c'); }); }
    const sk = night ? '#b07850' : '#94603d', dk = night ? '#8f5e3c' : '#734629', sl = night ? '#58a598' : null;
    lens(v, 1, () => {
      const C = '#9c9683', D = '#7d7765', E = '#b9b29c';
      // 布：从左下铺过来；收紧时四角往中间拢
      shape(D, () => { g.moveTo(-600, 210); g.quadraticCurveTo(0, 176, lerp(120, 170, a), lerp(150, 176, a)); g.lineTo(lerp(300, 216, a), lerp(170, 186, a)); g.quadraticCurveTo(200, 270, 60, 420); g.lineTo(-600, 460); }); shape(C, () => { g.moveTo(-600, 196); g.quadraticCurveTo(0, 166, lerp(112, 168, a), lerp(144, 172, a)); g.lineTo(lerp(310, 214, a), lerp(158, 184, a)); g.quadraticCurveTo(200, 250, 40, 400); g.lineTo(-600, 440); });
      for (let n = 0; n < 6; n++) curve(E, 1.6, () => { g.moveTo(-300 + n * 20, 200 + n * 34); g.quadraticCurveTo(20 + n * 14, 186 + n * 20, 166 + n * 4 * (1 - a), 178 + n * 5); }); for (const [x, y] of [[20, 236], [70, 290]]) { poly([[x, y], [x + 26, y - 4], [x + 30, y + 16], [x + 4, y + 20]], '#857a62'); for (let n = 0; n < 4; n++) limb([[x + n * 8, y - 3], [x + n * 8 + 2, y + 3]], '#5d5648', 1.4); }
      if (t < 0.6) { if (night || t < 0.5) { gem(206, 164 + a * 14, 2.6 - a * 0.9, now, 1); } glow(206, 172, 120, 0.5 * (1 - a)); }
      if (a > 0.05) { const s = lerp(0.4, 1, a); fade(cl(a * 1.6 - 0.3), () => { shape(E, () => { g.moveTo(206 - 30 * s, 190); g.quadraticCurveTo(206 - 34 * s, 158, 206, 154); g.quadraticCurveTo(206 + 36 * s, 158, 206 + 30 * s, 190); g.quadraticCurveTo(206, 214, 206 - 30 * s, 190); }); for (const q of [-16, -4, 9, 20]) curve(D, 2, () => { g.moveTo(206 + q * 0.3, 206); g.quadraticCurveTo(206 + q * 1.4, 186, 206 + q, 164); }); limb([[190, 200], [206, 206], [224, 199]], D, 7); limb([[190, 198], [206, 203], [224, 197]], E, 3.6); poly([[212, 204], [240 + b * 16, 206 + Math.sin(now) * 2], [250 + b * 14, 232], [216, 214]], C); poly([[200, 206], [176 - b * 8, 222], [188, 238], [208, 214]], D); }); glow(206, 180, 60, 0.4 * (1 - b * 0.4)); }
      const w = Math.sin(now * 5) * 2 * (t > 0.03 && t < 0.97 ? 1 : 0), pull = b * 16;
      hand(118 - pull + w, 214 - a * 4, 0.9, -0.18, sk, dk, { curl: 0.35 + a * 0.5, sleeve: sl }); hand(300 + pull - w, 206 - a * 2, 0.9, 0.2, sk, dk, { curl: 0.35 + a * 0.5, flip: -1, sleeve: sl });
      if (!night && t < 0.6) for (let n = 0; n < 7; n++) { const q = -2.7 + n * 0.38; poly([[206, 164], [206 + Math.cos(q) * 230 * (1 - a), 164 + Math.sin(q) * 230 * (1 - a)], [206 + Math.cos(q + 0.1) * 230 * (1 - a), 164 + Math.sin(q + 0.1) * 230 * (1 - a)]], 'rgba(255,248,206,.34)'); }
    }); };
  const street = () => ({ now, p }) => { const v = cam(p, now); S.street(v, now, { deck: 0 }); lens(v, 1, () => {
    S.basket(58, 238, 1, 1); const lau = p.laugh ? Math.sin(now * 9) * 0.05 * p.laugh : 0, fx = p.fx, go = fx > 279;
    if (p.squat > 0.5) { person('poor', 150, 242, { sit: 1, seat: 19, lean: 0.34 - p.laugh * 0.3 + lau, nod: 0.36 - p.laugh * 0.5, h1: [26, lerp(-28, -46, p.laugh)], h2: [23, lerp(-26, -44, p.laugh)] }); if (p.laugh > 0.1) gem(180, 190, 1.1, now); else { oval(178, 214, 4.6, 4.2, '#c2bba4'); poly([[158, 226], [176, 216], [182, 220], [166, 236]], '#a39d8a'); } }
    else { const f = p.talk > 1; person('poor', 150, 242, { nod: f ? 0.34 : 0, lean: 0.06, h1: p.talk > 1.4 ? [16, -34] : [9, -38] }); tail(150, 242, 1, now, { gl: cl(p.talk - 1) }); }
    const wag = Math.sin(now * 5) * 4; person('friend', fx, 242, { face: -1, step: go ? fx / 6 : null, lean: 0.06 + p.laugh * 0.1 + lau, nod: p.laugh * -0.2, h1: go ? undefined : p.laugh > 0.4 ? [18, -58] : p.talk > 1.4 ? [44, -48 + wag * 0.3] : p.talk > 0.4 ? [30, -76 + wag] : [12, -40], h2: p.laugh > 0.4 ? [14, -44] : undefined });
  }); };
  return {
    hill, hillLook: hill, hillNames: hill, hillConf: hill, hillTell: hill, hillEnd: hill, hillBack: hill, ford: river, lamps: lampline, lampsLate: lampline, feast, feastLate: feast, hem: hem(1), open: hem(0), meet: street(), squat: street(), laugh: street(),
    /** 一位佛又一位佛，每一位座前都有他 */
    past({ now, p }) { const v = cam(p, now); cloudsky(v, now, ['#141338', '#3a2c66', '#8a5a80']); lens(v, 1, () => { for (let n = 0; n < 6; n++) { const x = 30 + n * 170; oval(x + 24, 240, 88, 13, 'rgba(236,226,255,.42)'); seat(x + 62, 240, 0.66, 1); buddha(x + 62, 180, now + n, { r: 13 }); for (let q = 0; q < 3; q++) sitter(x - 52 + q * 20, 234, 0.6, n * 3 + q); monk('monk3', x - 34, 248, { now, k: 0.6 }); monk('purna', x + 4, 249, { now, k: 0.66, palm: 0.4 }); monk('monk2', x - 66, 250, { now, k: 0.6 }); glow(x + 4, 214, 26, 0.3); } }); },
    /** 将来的那片大地：平，亮，宫殿浮在空中 */
    land({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [70, 60, 18], hills: null }); lens(v, 0.55, () => { flat(206, '#a9d6cc'); for (let n = -5; n < 12; n++) S.stupa(n * 88, 210, 0.2, now, { shine: 0 }); }); lens(v, 1, () => { flat(222, '#8fc9c4'); for (let n = -14; n < 20; n++) limb([[200 + (n * 60 - 200) * 0.7, 222], [200 + (n * 60 - 200) * 2.6, 420]], '#f0d487', 1.6); for (const y of [222, 234, 252, 280, 320]) limb([[-1500, y], [1900, y]], '#f0d487', 1.6);
      for (const [x, y, k] of [[70, 84, 0.42], [214, 56, 0.6], [352, 92, 0.4], [-120, 70, 0.5], [520, 60, 0.5]]) { const q = Math.sin(now * 0.6 + x) * 2.4; for (const [u, w, h] of [[-34, 38, 11], [0, 54, 15], [36, 38, 11]]) oval(x + u * k * 1.8, y + 4 + q, w * k * 1.6, h * k * 1.6, 'rgba(255,250,240,.86)'); S.mansion(x, y + q, k); }
      S.devas(214, 86, 1, now, 5, 60); const e = p.eat;
      if (e < 0.5) { person('layman', 120, 246, { nod: -0.4, h1: [28, -84] }); person('prince', 176, 250, { nod: -0.34, h1: [20, -62], h2: [18, -60] }); person('layman', 300, 246, { face: -1, nod: -0.4, h1: [26, -88] }); }
      else { for (const [w, x, f] of [['layman', 146, 1], ['prince', 250, -1]]) { person(w, x, 250, { face: f, sit: 1, seat: 9, legs: 'cross', h1: [26, -30], h2: [20, -28] }); glow(x + f * 28, 214, 26, 0.9); oval(x + f * 28, 215, 6, 6, '#fff6d6'); S.bowl(x + f * 28, 231, 0.8, 1); } S.lotus(198, 252, 1); } }); },
    /** 半路上坐下来的人：路还长，前面有光 */
    half({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 0.8, () => { glow(420, 120, 130, 0.9); oval(420, 120, 12, 12, '#fff3cc'); }); lens(v, 1, () => { flat(222, '#a9785c'); poly([[-300, 300], [-300, 262], [80, 244], [250, 236], [360, 214], [420, 190], [430, 192], [390, 222], [300, 246], [180, 268], [60, 300]], '#ecc88e'); monk('monk4', 118, 252, { now, nod: 0.1 }); monk('kaundinya', 168, 250, { now, nod: 0.06 }); monk('monk', 66, 258, { now }); S.cloth(206, 256, 0.8); S.bowl(228, 256, 0.8, 0); S.rock(30, 262, 1.2); S.rock(320, 262, 0.9); }); },
    /** 离开朋友家，一路走远；衣角上的结跟着晃 */
    leave({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', shift: p.shift, harsh: 0 }); lens(v, 1, () => { if (p.shift < 420) { S.mansion(20 - p.shift, 228, 0.9); } const go = p.shift < 552; person('poor', 200, 246, { step: go ? p.shift / 7 : null }); tail(200, 246, 1, now, { gl: 0.9, out: 0.2 + 0.3 * Math.sin(p.shift / 7) }); }); },
    work({ now, p }) { const v = cam(p, now); S.street(v, now, { deck: 0 }); lens(v, 1, () => { for (const [x, y] of [[352, 240], [378, 240], [365, 222]]) put(x, y, 1, () => { oval(0, -10, 15, 11, '#c9a878'); limb([[-4, -20], [4, -20]], '#8a5a34', 3); }); person('steward', 400, 240, { face: -1, h1: [34, -66] }); const go = p.x < 294; person('poor', p.x, 244, { step: go ? p.x / 6 : null, lean: 0.42, nod: -0.1, h1: [12, -84], h2: [0, -84] }); tail(p.x, 244, 1, now, { out: 0.2 }); put(p.x + 2, 164, 1.25, () => { oval(0, -4, 23, 13, '#c9a878'); oval(-4, -8, 16, 8, '#d9ba8c'); limb([[22, -8], [28, -12]], '#8a5a34', 3); }, 0.12); }); },
    cold({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'night', harsh: 1 }); lens(v, 1, () => { S.thorn(92, 246, 1.3, 1); S.rock(290, 246, 1.6, '#57507a', '#443f66'); const f = p.turn > 0.5 ? -1 : 1, sh = Math.sin(now * 17) * 0.7; put(sh, 0, 1, () => { S.sleeper('poor', 196, 250, 1.1, now, f); put(196, 250, 1.1, () => { shape('#8f8a7a', () => { g.moveTo(-26, 0); g.quadraticCurveTo(-24, -24, 0, -22); g.quadraticCurveTo(24, -22, 38, 0); }); curve('#6f6a5c', 2, () => { g.moveTo(-10, -20); g.quadraticCurveTo(0, -10, -2, 0); }); oval(8, -3, 5.4, 4.8, '#c2bba4'); limb([[4, -4], [12, -2]], '#6f6a5c', 1.6); glow(8, -3, 20, 0.75); }, 0, f); }); for (let n = 0; n < 9; n++) { const u = u1(RN[n] + now * 0.3); curve(`rgba(200,214,255,${0.4 * Math.sin(Math.PI * u)})`, 1.6, () => { const x = 420 - u * 520, y = 140 + RN[n + 9] * 90; g.moveTo(x, y); g.quadraticCurveTo(x + 26, y - 6, x + 58, y); }); } }); },
    meal({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'dusk', deck: 0 }); lens(v, 1, () => { person('poor', 180, 246, { sit: 1, seat: 9, legs: 'cross', h1: [24, -40 - 6 * Math.max(0, Math.sin(now * 2))], h2: [20, -34], nod: 0.12 }); tail(176, 262, 0.7, now); S.bowl(206, 214 - 6 * Math.max(0, Math.sin(now * 2)), 0.9, 1); S.basket(116, 248, 0.9); }); },
    /** 近景：手顺着衣边摸过去，停在结上 */
    feel({ now, p }) { const v = cam(p, now); S.wash(['#8ec4c4', '#e6dcb0', '#e8c48e'], 0, 240); lens(v, 0.4, () => { for (let n = -4; n < 9; n++) S.townhouse(n * 130 - 60, 210, 118, 150, n + 8); flat(208, '#e0bf8c'); }); lens(v, 1, () => { shape('#9c9683', () => { g.moveTo(-600, -200); g.lineTo(330, -200); g.quadraticCurveTo(300, 60, 316, 178); g.quadraticCurveTo(120, 214, -600, 200); }); curve('#7d7765', 6, () => { g.moveTo(-600, 198); g.quadraticCurveTo(120, 212, 316, 177); }); for (let n = 0; n < 6; n++) curve('#857f6c', 3, () => { g.moveTo(-40 + n * 60, -200); g.quadraticCurveTo(-60 + n * 62, 40, -30 + n * 58, 196 - n * 2); }); poly([[60, 90], [106, 84], [112, 122], [66, 128]], '#857a62'); for (let n = 0; n < 5; n++) limb([[62 + n * 11, 86], [64 + n * 11, 94]], '#5d5648', 1.8);
      glow(300, 184, 60, 0.35 + 0.5 * p.slide); poly([[296, 190], [276, 226], [306, 236], [318, 194]], '#8a8471'); poly([[306, 192], [330, 222], [350, 208], [320, 186]], '#9c9683'); oval(305, 184, 21, 18, '#b9b29c'); for (const q of [-9, 1, 10]) curve('#7d7765', 2.4, () => { g.moveTo(305 + q, 170); g.quadraticCurveTo(305 + q * 1.6, 184, 303 + q * 0.6, 200); });
      const x = lerp(40, 226, p.slide); hand(x, 216 - p.slide * 10, 1, -0.1, '#94603d', '#734629', { curl: 0.3 + 0.25 * p.slide }); }); },
    /** 很久以前：一团小一点的光走在前面，许多小光点跟着 */
    vow({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#d99a7c'] }); lens(v, 1, () => { poly([[-900, 300], [-900, 256], [0, 244], [220, 226], [330, 190], [372, 150], [384, 152], [356, 204], [270, 250], [80, 290]], 'rgba(255,236,190,.4)'); glow(384, 120, 110, 0.8); oval(384, 118, 9, 9, '#fff6da'); glow(268, 190, 60, 0.6); person('strider', 268, 238, { k: 0.8, step: now * 3, h1: [24, -78], h2: [-8, -50] }); FIVE.forEach(([w, x], i) => person(['layman', 'farmer', 'man', 'priest'][i], 40 + i * 48, 250 - i * 5, { k: 0.72, step: now * 3 + i, h1: [18, -58], h2: [16, -56] })); for (let i = 0; i < 4; i++) { glow(40 + i * 48 + 2, 202 - i * 5, 17, 0.9); oval(40 + i * 48 + 2, 202 - i * 5, 2.8, 2.8, '#fff8dc'); } lights(-600, 30, 246, 34, 2, now, { k: 0.5, a: 0.7 }); }); },
    /** 大城里：换来的房子、粮食、箱子 */
    rich({ now, p }) { const v = cam(p, now); S.manor(v, now, { rich: 1 }); lens(v, 1, () => { for (const [x, i] of [[128, 1], [306, 2], [352, 3]]) S.chest(x, 244, 0.8, i); for (let n = 0; n < 4; n++) put(40 + n * 22, 242 - (n % 2) * 2, 1, () => { oval(0, -11, 13, 12, '#d9ba8c'); limb([[-4, -22], [4, -22]], '#8a5a34', 3); oval(0, -21, 6, 3, '#f3d98c'); }); person('heir', 208, 244, { h1: [30, -62], h2: [-16, -46] }); person('friend', 262, 244, { face: -1, h1: [22, -58] }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
