// 《以斯帖记》第 2 章，「讲成故事」的写法：一个被带走的孤女坐上了那把空椅子，没有人知道她是谁；门口坐着的那个人知道。
// 人物长相在 bible-stage.js 的 FOLK（戴冠以后用 estherqueen），王宫在 esther-stage.js。女孩见王只画她傍晚从一道门出去、早上从另一道门回来。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { COURT, FLOOR, GATE, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const START = {
  // 大殿：walk 以斯帖走到哪；how 决定演哪一场
  hall: { cx: 200, cy: 148, z: 0.85, turn: 0, tell: 0, crown: 0, walk: -180 },
  home: { cx: 190, cy: 170, z: 1.2 }, march: { cx: 200, cy: 160, z: 1 }, street: { cx: 200, cy: 164, z: 1, go: 0 },
  // 女院外面：mx 末底改走到哪，shut 门关上多少
  court: { cx: 150, cy: 150, z: 0.9, mx: 80, shut: 1, sun: 0 },
  // 女院里的房间：hx 希该走到哪
  room: { cx: 200, cy: 158, z: 1, hx: 40, leaf: 0 },
  walk: { cx: 200, cy: 160, z: 1 }, gate: { cx: 200, cy: 150, z: 0.9, lean: 0 }, book: { cx: 200, cy: 170, z: 1.2, shelf: 0 },
};
export const BEATS = chain(START, [
  ['怒气会过去', 'hall', 7, { cx: 300, cy: 150, z: 1.15 }, 'alone'],
  ['他想起瓦实提', 'hall', 7, { turn: 1, cx: 386, cy: 160, z: 1.9 }, 'alone'],
  ['侍候他的年轻人看在眼里', 'hall', 7, { turn: 0, tell: 1, cx: 246, cy: 164, z: 1.45 }, 'ask'],
  ['各省都派官员去找', 'street', 7, { go: 1, cx: 190, cy: 160, z: 1 }, 'order'],
  ['书珊城里住着一个犹大人', 'home', 6, { cx: 150, cy: 180, z: 1.9 }, 'alone'],
  ['他家是从很远的地方来的', 'march', 8, { cx: 215, cy: 158, z: 1.05 }],
  ['她没有父亲，也没有母亲', 'home', 7, { cx: 186, cy: 186, z: 2 }, 'child'],
  ['女孩长大了', 'home', 6, { cx: 200, cy: 174, z: 1.55 }, 'grown'],
  ['王的命令就在这时候传到', 'home', 6, { cx: 214, cy: 160, z: 1.2 }, 'knock'],
  ['一家一家的女孩被带走', 'street', 8, { go: 1, cx: 190, cy: 172, z: 1.35 }, 'taken'],
  ['末底改跟在后面', 'court', 8, { shut: 1, mx: 40, cx: 80, cy: 172, z: 1.4 }, 'follow'],
  ['女院里到处是女孩', 'room', 7, { hx: 96, cx: 180, cy: 164, z: 1.05 }, 'row'],
  ['希该一个一个看过去', 'room', 7, { hx: 170, cx: 200, cy: 172, z: 1.75 }, 'row'],
  ['香膏先给她', 'room', 7, { cx: 214, cy: 168, z: 1.25 }, 'gifts'],
  ['人人都对她好', 'room', 6, { cx: 236, cy: 152, z: 2.5 }, 'gifts'],
  ['她没有说自己是犹大人', 'home', 7, { cx: 188, cy: 164, z: 2.1 }, 'hush'],
  ['宫女替她梳头', 'room', 7, { cx: 356, cy: 174, z: 2.1 }, 'comb'],
  ['从这天起，女院的院子前面', 'court', 8, { mx: 150, cx: 130, cy: 160, z: 1.1 }, 'pace'],
  ['他进不去', 'court', 7, { mx: 150, cx: 222, cy: 140, z: 1.5 }, 'stand'],
  ['在这里，见王之前', 'room', 6, { cx: 150, cy: 146, z: 1.3 }, 'months'],
  ['六个月用没药油', 'room', 10, { leaf: 1, cx: 116, cy: 134, z: 1.9 }, 'months'],
  ['轮到谁，谁就可以挑', 'room', 7, { cx: 206, cy: 176, z: 1.6 }, 'gold'],
  ['晚上，她从这道门走出去', 'court', 7, { cx: 190, cy: 168, z: 1.35 }, 'out'],
  ['早晨，她回来', 'court', 8, { cx: 470, cy: 164, z: 1.25 }, 'in'],
  ['王要是没有叫她的名字', 'court', 7, { cx: 560, cy: 148, z: 1.6 }, 'shut'],
  ['以斯帖站在窗前', 'court', 7, { cx: 286, cy: 98, z: 3 }, 'watch'],
  ['箱子都打开了', 'room', 7, { cx: 214, cy: 186, z: 1.7 }, 'choose'],
  ['以斯帖转过头去问希该', 'room', 6, { cx: 190, cy: 166, z: 2.1 }, 'askh'],
  ['他说什么，她就带什么', 'room', 6, { cx: 214, cy: 170, z: 1.3 }, 'plain'],
  ['她走过长长的廊子', 'walk', 8, { cx: 215, cy: 166, z: 1.15 }],
  ['那是冬天，亚哈随鲁作王', 'hall', 8, { walk: 20, cx: -30, cy: 154, z: 1.0 }, 'enter'],
  ['王看见了她', 'hall', 7, { walk: 196, cx: 262, cy: 160, z: 1.4 }, 'enter'],
  ['他拿起王后的冠冕', 'hall', 8, { walk: 250, crown: 1, cx: 274, cy: 146, z: 2.2 }, 'crown'],
  ['那把椅子不再空着了', 'hall', 7, { cx: 392, cy: 160, z: 1.8 }, 'queen'],
  ['王摆了大酒席', 'hall', 7, { cx: 210, cy: 150, z: 0.86 }, 'party'],
  ['满殿的人都看着新王后', 'hall', 7, { cx: 424, cy: 146, z: 2.6 }, 'party'],
  ['末底改坐在王的门口', 'gate', 7, { cx: 176, cy: 156, z: 1.05 }, 'busy'],
  ['以斯帖戴着冠冕', 'room', 7, { cx: 206, cy: 168, z: 1.7 }, 'royal'],
  ['王有两个守门的太监', 'gate', 7, { lean: 1, cx: 198, cy: 174, z: 1.7 }, 'plot'],
  ['这件事，被坐在门口的末底改', 'gate', 7, { lean: 1, cx: 128, cy: 172, z: 1.75 }, 'hear'],
  ['王要是死了', 'gate', 6, { cx: 100, cy: 166, z: 2.7 }, 'think'],
  ['他把话送到了王后那里', 'room', 7, { cx: 214, cy: 166, z: 1.8 }, 'word'],
  ['以斯帖去见王', 'hall', 7, { tell: 1, cx: 362, cy: 154, z: 2 }, 'warn'],
  ['一查，是真的', 'gate', 8, { cx: 90, cy: 160, z: 1.1 }, 'led'],
  ['宫里有一本', 'book', 8, { cx: 150, cy: 174, z: 1.5 }, 'write'],
  ['墨干了，书卷起来', 'book', 8, { shelf: 1, cx: 316, cy: 142, z: 1.9 }, 'shelf'],
  ['没有人赏他什么', 'gate', 9, { cx: 170, cy: 150, z: 0.95 }, 'end'],
].map(([at, set, dur, q, how]) => [at, set, dur, { ...q, how: how ?? '' }]));

const CAST = {
  girl1: { ...PERSIA_FOLK.maid, cloth: '#c9704a', top: '#c9704a', shade: '#a35434', bun: 0 }, girl2: { ...PERSIA_FOLK.maid, cloth: '#7f9f5a', top: '#7f9f5a', shade: '#617f42', skin: '#9a623f' }, girl3: { ...PERSIA_FOLK.maid, cloth: '#8f7ab8', top: '#8f7ab8', shade: '#6d5a94', hair: '#5a3222', bun: 0 },
  golden: { ...PERSIA_FOLK.lady2, wrap: '#ffdf95', band: '#c4822c', sash: '#fff1c4' },
  estherhair: { ...PERSIA_FOLK.esthergirl, wrap: undefined },
  boyservant: { ...PERSIA_FOLK.eunuch, cloth: '#8fa9b8', top: '#8fa9b8', shade: '#6d8796', wrap: undefined, sash: '#f0b451' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, ...CAST }), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, oil } = S;
  const GIRLS = ['girl1', 'girl2', 'girl3', 'maid', 'maid2'];
  const br = (now, i = 0) => Math.sin(now * 1.1 + i) * 0.5;
  /** 在 (s 从 a 到 b) 之间从 x0 走到 x1；返回 [位置, 走路的相位或 null] */
  const go = (s, now, x0, x1, a, b, sp = 5.4) => [lerp(x0, x1, cl((s - a) / (b - a))), s > a && s < b ? now * sp : null];
  const chest = (x, y, k, silver = 0) => put(x, y, k, () => { poly([[-24, -24], [-28, -44], [20, -44], [24, -24]], '#6d4530'); glow(0, -26, 36, 0.4, silver ? '225,236,250' : undefined); for (const [u, w] of [[-15, -25], [-5, -28], [6, -27], [15, -25], [0, -23]]) oval(u, w, 7, 5, silver ? (u % 2 ? '#f4f8fb' : '#cdd6de') : u % 2 ? '#ffdf95' : '#f0b451'); box(-25, -24, 50, 24, '#8a5a34', 2); for (const u of [-16, 14]) box(u, -24, 4, 24, '#f0b451'); });

  return {
    hall({ s, now, p, B }) {
      const v = cam(p, now), H = B.p.how, night = H === 'alone' || H === 'ask' ? 0.55 : 0, queen = H === 'queen' || H === 'party' || H === 'warn'; E.hall(v, now, { night, seat: true });
      lens(v, 1, () => {
        if (H === 'party') { ['noble', 'noble2', 'officer0', 'memucan', 'woman2', 'noble', 'man2', 'lady2', 'noble2', 'elder'].forEach((w, i) => person(w === 'officer0' ? 'guard' : w, 206 - i * 34, 238 + (i % 2) * 6, { nod: 0.05 * Math.sin(now + i), breath: br(now, i), ...(i % 2 ? {} : { h1: [28, -64 + Math.sin(now * 1.5 + i) * 4] }) })); for (let i = 0; i < 10; i += 2) E.goblet(206 - i * 34 + 27, 240 - 60 + Math.sin(now * 1.5 + i) * 4, 0.9, i / 2); }
        E.guard(-160, 232); if (H !== 'party' && H !== 'enter') E.guard(-40, 232);
        if (H === 'ask') { person('boyservant', 206, 240, { h1: [lerp(8, 30, p.tell), lerp(-40, -62 + Math.sin(now * 2) * 3, p.tell)], lean: 0.1 }); person('eunuch', 168, 240, { nod: 0.1, breath: br(now, 1) }); person('hathach', 132, 243, { nod: 0.08, breath: br(now, 2) }); }
        if (H === 'enter') { for (const [i, x] of [[0, -84], [1, 78], [2, 128]]) person(['eunuch', 'lady', 'noble'][i], x, 231, { face: x < p.walk ? 1 : -1, breath: br(now, i) }); person('hegai', p.walk - 48, 240, { step: s < 3 ? now * 5 : null, nod: 0.12 }); person('esther', p.walk, 243, { step: s < 3 ? now * 5 : null, nod: 0.14 }); }
        // 王
        const turn = p.turn > 0.5 || H === 'warn', stand = H === 'crown', kx = stand ? 298 : HALL.seat; const q = ramp(s, 1.2, 3.6), lift = ramp(s, 0.2, 1.4);
        if (stand) { const cy = lerp(122, 134, q); person('esther', 254, 238, { nod: 0.1 * q }); person('ahasuerus', kx, HALL.dais, { face: -1, lean: 0.14, h1: [40, cy - HALL.dais + 2 - 4 * (1 - lift)], h2: [35, cy - HALL.dais + 1 - 4 * (1 - lift)], nod: 0.1 }); E.crown(lerp(262, 257.5, q), cy + 1, 0.74, 1); }
        else person('ahasuerus', kx, HALL.dais, { face: turn ? 1 : -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: H === 'enter' && p.walk > 60 ? 0.2 : 0.02, nod: H === 'alone' ? 0.16 : 0, h1: H === 'party' ? [30, -70] : H === 'enter' && p.walk > 120 ? [34, -56] : undefined }); if (H === 'party') E.goblet(HALL.seat - 31, 146, 1, 0);
        if (queen) person('estherqueen', H === 'warn' ? 400 : HALL.queen, HALL.dais, H === 'warn' ? { face: -1, lean: 0.24, nod: 0.1, h1: [24, -62 + Math.sin(now * 1.8) * 2], breath: br(now, 2) } : { face: -1, sit: 1, seat: 28, nod: 0.1, breath: br(now, 2) });
        if (H === 'queen') glow(HALL.queen, 128, 70, 0.3 * ramp(s, 0.6, 2.4));
        if (night) oil(262, 226, 1.1, now, 1);
      });
    },
    /** 末底改的家：一间小屋，一张矮桌，一盏灯 */
    home({ s, now, p, B }) {
      const v = cam(p, now), H = B.p.how, night = H === 'hush' || H === 'child'; S.sky(night ? 'night' : 'dusk', v, now, { sun: null }); lens(v, 0.6, () => E.span(v, 0.6, 84, (x, n) => S.house(x, 226, 1.3, n & 1, night ? '#5a527c' : '#b8967c', night ? '#443d66' : '#977862')));
      lens(v, 1, () => {
        const w = night ? '#8a6656' : '#b98d6c', d = night ? '#745346' : '#a57a5c'; box(-1600, 226, 3600, 900, night ? '#5a4658' : '#a9825f'); box(20, 40, 370, 188, night ? '#a98a70' : '#d9b98e'); box(12, 30, 386, 14, night ? '#8a6c58' : '#b9956a', 2); box(36, 58, 338, 170, w); box(36, 58, 338, 44, d);
        box(66, 84, 48, 44, night ? '#1f2752' : '#f0b98a', 2); if (night) { oval(98, 98, 6, 6, '#f1ecd8'); } limb([[90, 84], [90, 128]], '#8a6246', 3); limb([[64, 130], [116, 130]], '#8a6246', 4);
        box(258, 112, 74, 5, '#7a4a34', 1); S.jar(276, 113, 0.62); S.jar(298, 113, 0.5, '#a5562c'); box(312, 104, 16, 9, '#e9d9b0', 3);
        const kn = H === 'knock' ? ramp(s, 0.8, 1.8) : 0; box(334, 130, 40, 98, '#5f4236', 2); box(337, 134, 34, 94, kn > 0.02 ? '#f0b070' : '#7a5442', 1); if (kn > 0.02) { glow(354, 180, 80, 0.4 * kn); box(337, 134, lerp(34, 6, kn), 94, '#7a5442', 1); }
        poly([[84, 236], [300, 236], [326, 262], [60, 262]], '#8c4a44'); limb([[84, 236], [300, 236]], '#e0b060', 2); box(172, 214, 54, 6, '#7a4a34', 2); for (const u of [178, 219]) limb([[u, 219], [u, 238]], '#5f3828', 4); oil(200, 213, 1.05, now, 1);
        box(112, 217, 44, 6, '#7a4a34', 2); for (const u of [118, 149]) limb([[u, 222], [u, 238]], '#5f3828', 4);
        const sit = { sit: 1, seat: 19, breath: br(now) };
        if (H === 'alone') person('mordecai', 128, 238, { ...sit, nod: 0.12, h1: [28, -30] });
        else if (H === 'child') { const q = ramp(s, 0.3, 3); person('esthergirl', lerp(246, 178, q), 240, { k: 0.58, face: -1, step: q > 0.02 && q < 0.98 ? now * 5 : null, h1: [lerp(8, 26, q), lerp(-40, -58, q)] }); person('mordecai', 128, 238, { ...sit, lean: 0.24, nod: 0.12, h1: [36, -36], h2: [32, -32] }); }
        else if (H === 'grown') { person('mordecai', 128, 238, { ...sit, nod: 0.02 }); person('esthergirl', 246, 240, { face: -1, lean: 0.14, nod: 0.1, h1: [24, -42], h2: [20, -40] }); box(214, 196, 20, 5, '#e9b478', 2); oval(224, 195, 8, 3.4, '#c9955a'); }
        else if (H === 'hush') { person('mordecai', 158, 240, { lean: 0.1, nod: 0.06, h1: [30, -62 + Math.sin(now * 1.3) * 1.5], h2: [26, -56] }); person('esthergirl', 214, 240, { face: -1, nod: 0.16, breath: br(now, 1) }); }
        else { const t = s > 1; person('mordecai', 150, 240, { face: 1, lean: -0.03 }); person('esthergirl', 236, 240, { face: t ? 1 : -1 }); if (kn > 0.4) fade(1, () => E.guard(lerp(420, 362, ramp(s, 1.6, 3)), 238, { face: -1 })); }
      });
      if (night) E.dim(0.12);
    },
    /** 从耶路撒冷被带走的一长队人 */
    march({ s, now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [330, 150, 18], hills: ['#8a5a74', '#6a4562'] });
      lens(v, 0.5, () => { S.ridge(206, 26, '#7a5560', 0.012, 2.4); for (const [x, y, k] of [[34, 186, 0.7], [66, 180, 0.8], [98, 182, 0.7], [128, 188, 0.62]]) S.house(x, y, k, 0, '#c79a7a', '#a07860'); box(14, 180, 140, 14, '#b08468'); for (let n = 0; n < 6; n++) { const q = (((now * 0.07 + n / 6) % 1) + 1) % 1; oval(76 + (n % 2) * 26 + q * 34, 146 - q * 100, 8 + q * 20, 6 + q * 13, `rgba(70,50,70,${0.34 * (1 - q)})`); } });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#96645a'); poly([[-1600, 236], [2000, 236], [2000, 262], [-1600, 270]], '#b27c66'); const x0 = -40 + s * 9; ['man', 'woman', 'elder', 'mordecai', 'woman2', 'man2', 'man', 'woman', 'elder'].forEach((w, i) => { const x = x0 + 300 - i * 42; if (i === 0 || i === 6) { E.guard(x + 18, 240, { step: now * 4 + i }); return; } person(w, x, 246 + (i % 3) * 3, { step: now * 4 + i * 1.3, nod: 0.32, lean: 0.14, h1: [16, -48] }); if (i % 2) { oval(x - 14, 246 - 74, 13, 11, '#8a6a4a'); limb([[x - 6, 182], [x + 8, 176]], '#6a4a34', 2.4); } }); S.dust(262, now, 0.14); });
    },
    street({ s, now, p, B }) {
      const v = cam(p, now), H = B.p.how; E.street(v, now, { time: H === 'taken' ? 'dusk' : 'day' });
      lens(v, 1, () => {
        if (H === 'order') { E.stall(20, 234, 1); person('man', 60, 240, { nod: -0.05, breath: br(now) }); person('woman', 316, 240, { face: -1 }); person('girl1', 350, 243, { face: -1, nod: 0.1 }); person('man2', 288, 246, { face: -1, breath: br(now, 1) }); const [x, st] = go(s, now, 60, 190, 0, 2.4); person('scribe', x, 244, { step: st, h1: [26, -66], h2: [16, -62], nod: st ? 0 : 0.08 }); E.scroll(x + 24, 244 - 72, 1, st ? 0.1 : ramp(s, 2.4, 3.4), Math.PI / 2 * 0); E.guard(x - 40, 244, { step: st }); }
        else { const x = lerp(150, 262, cl(s / 8)); for (const [i, q] of [[0, 118], [1, 78], [2, 38]]) person(GIRLS[i], x + q, 242 + (i % 2) * 4, { step: now * 4 + i, nod: 0.28 }); person('esthergirl', x, 246, { step: now * 4 + 2, nod: 0.12, face: s > 1.6 && s < 3.4 ? -1 : 1 }); E.guard(x + 160, 242, { step: now * 4 }); E.guard(x - 38, 242, { step: now * 4 + 1 }); person('mordecai', x - 104, 246, { step: now * 4.4, lean: 0.12, h1: [26, -58] }); }
      });
    },
    court({ s, now, p, B }) {
      const H = B.p.how, v = cam(p, now); let x = p.mx, st = null, f = 1; const time = { follow: 'dusk', out: 'dusk', watch: 'night', stand: 'dusk', in: 'dawn', shut: 'dawn' }[H] ?? 'day';
      // 走过来又走过去：天也跟着亮了又暗
      if (H === 'pace') { const q = (s / 3.4) % 2, u = q < 1 ? q : 2 - q; x = lerp(-10, 176, u); f = q < 1 ? 1 : -1; st = s < 8 ? now * 5 : null; }
      E.court(v, now, { time, lit: time === 'night' || H === 'stand' ? 1 : time === 'dusk' ? 0.6 : 0 });
      if (H === 'pace') E.dim(0.26 - 0.26 * Math.cos(s * 1.85), '24,20,70');
      lens(v, 1, () => {
        if (H === 'stand' || H === 'watch') E.inWindow(() => person('esther', COURT.window[0] + 2, 154, { k: 0.74, face: -1, nod: H === 'watch' ? 0.18 : 0.12, h1: [15, -66], breath: br(now) }));
        // 院门的两扇木门
        const shut = H === 'follow' ? ramp(s, 4, 5.6) : H === 'out' || H === 'in' ? 0 : 1; for (const e of [-1, 1]) { const a = e < 0 ? 54 : 150, w = lerp(8, 48, shut); poly([[a, 178], [a - e * w, 178 + 4 * (1 - shut)], [a - e * w, 230 + 4 * (1 - shut)], [a, 230]], '#7a4a34'); for (const y of [190, 218]) limb([[a, y], [a - e * w, y]], '#f0b451', 2.2); }
        if (H === 'follow') { [0, 1, 2].forEach((i) => { const [u, q] = go(s, now + i, 40 - i * 30, 240, 0, 4.6 + i * 0.1); if (u < 236 && i < 2) fade(1, () => { if (u < 100 || shut < 0.5) person(i ? 'esthergirl' : 'girl1', u, 226, { k: 0.92, step: q, nod: 0.2, face: i && u > 78 && u < 110 ? -1 : 1 }); }); }); const [m, q] = go(s, now, -150, 40, 0, 4.4); person('mordecai', m, 246, { step: q, h1: s > 4 ? [30, -62] : [16, -50], nod: s > 5.6 ? 0.18 : 0, lean: 0.06 }); }
        else if (H === 'pace' || H === 'stand') person('mordecai', x, 246, { face: f, step: st, nod: H === 'stand' ? -0.22 : 0.06, breath: br(now) });
        else if (H === 'out') { const [u, q] = go(s, now, 244, 96, 0.4, 6.4, 4.4); person('hegai', 262, 240, { face: -1, nod: 0.1 }); person('golden', u, 243, { face: -1, step: q }); person('eunuch', u - 38, 246, { face: -1, step: q, h1: [20, -60] }); oil(u - 60, 188, 0.9, now, 1); }
        else if (H === 'in') { const [u, q] = go(s, now, 300, 520, 0, 7, 4); person('golden', u, 243, { step: q, nod: 0.24 }); person('eunuch', u + 40, 246, { step: q, nod: 0.05 }); person('hathach', 566, 240, { face: -1 }); }
        else if (H === 'shut') { for (const [i, X] of [[0, 536], [1, 610]]) { g.save(); g.beginPath(); g.rect(X - 24, 60, 48, 168); g.clip(); person(i ? 'lady' : 'golden', X, 232, { nod: 0.24, face: i ? -1 : 1, breath: br(now, i) }); g.restore(); for (let u = -16; u <= 16; u += 8) limb([[X + u, 176], [X + u, 228]], '#caa878', 1.8); limb([[X - 25, 198], [X + 25, 198]], '#caa878', 1.8); } person('hathach', 574, 242, { face: -1, breath: br(now) }); }
      });
    },
    room({ s, now, p, B }) {
      const H = B.p.how, v = cam(p, now), royal = H === 'royal' || H === 'word', night = H === 'comb' || H === 'word' ? 0.9 : 0; E.chamber(v, now, { night, royal, open: H === 'row' || H === 'word' ? 1 : 0 });
      // 窗外一根树枝：叶子绿 → 黄 → 掉光 → 又绿
      if (H === 'months') lens(v, 0.7, () => { g.save(); g.beginPath(); g.rect(34, 52, 80, 88); g.clip(); limb([[120, 108], [88, 92], [50, 84]], '#6a4a38', 4); limb([[92, 94], [74, 70]], '#6a4a38', 2.6); limb([[80, 90], [62, 106]], '#6a4a38', 2.6); const t = p.leaf ? cl(s / 8.5) : 0, a = B.p.leaf ? t : 0, c = a < 0.35 ? E.mix('#5f9a58', '#e0a23a', a / 0.35) : a < 0.7 ? E.mix('#e0a23a', '#b86a34', (a - 0.35) / 0.35) : '#7fb562', big = a < 0.45 ? 1 : a < 0.66 ? 1 - (a - 0.45) / 0.21 : a < 0.74 ? 0 : cl((a - 0.74) / 0.2); for (let n = 0; n < 26; n++) { const k = n / 26, lx = 112 - k * 66 + (RN[n] - 0.5) * 16, ly = 104 - k * 22 + (RN[n + 30] - 0.5) * 44; oval(lx, ly, 6.4 * big, 3.6 * big, c, RN[n + 60] * 3); if (a > 0.4 && a < 0.72) { const q = (a - 0.4) / 0.32 * 1.6 - RN[n]; if (q > 0 && q < 1) oval(lx - q * 14, ly + q * 70, 5, 3, '#d08a34', q * 5); } } g.restore(); for (const u of [33, 60, 87, 113]) limb([[u, 51], [u, 141]], '#caa878', 3); limb([[33, 96], [115, 96]], '#caa878', 3); });
      lens(v, 1, () => {
        const L = { breath: br(now) };
        if (H === 'row') { const at = p.hx; GIRLS.concat('girl2').forEach((w, i) => { const X = [-26, 28, 82, 262, 306, 120][i]; person(w, X, 232, { face: 1, nod: 0.16, breath: br(now, i) }); }); person('esthergirl', 214, 240, { face: -1, nod: 0.08, ...L }); person('hegai', at, 246, { step: s < 2.9 ? now * 5 : null, nod: 0.06, h1: B.p.hx > 150 && s > 3 ? [26, -58] : [14, -46] }); }
        if (H === 'gifts') { person('hegai', 158, 246, { h1: [32, -56], nod: 0.06 }); E.goblet(192, 192, 0.9, 1, '#4aa3a0', '#2f7f7d'); person('esther', 236, 242, { face: -1, nod: 0.12, h1: [22, -52], ...L }); for (const [i, x] of [[0, 20], [1, 52], [2, 84], [3, 116], [4, 278], [5, 306], [6, 334]]) person(i % 2 ? 'maid' : 'maid2', x, 232 + (i % 2) * 3, { face: x < 236 ? 1 : -1, nod: 0.1, breath: br(now, i), h1: i % 3 ? undefined : [22, -48], h2: undefined }); for (const x of [20, 116 - 0]) if (x === 20) { box(32, 182, 26, 4, '#c98a3c', 2); oval(45, 180, 8, 5, '#c2413c'); } }
        if (H === 'comb') { box(328, 218, 34, 6, '#7a4a34', 2); for (const u of [333, 357]) limb([[u, 222], [u, 240]], '#5f3828', 4); person('estherhair', 340, 240, { sit: 1, seat: 21, nod: 0.08, ...L }); person('maid', 300, 242, { lean: 0.08, h1: [22, -70 + Math.sin(now * 1.8) * 6], h2: [18, -64] }); put(324, 172 + Math.sin(now * 1.8) * 7, 1, () => { box(-2, -5, 5, 12, '#f0dfba', 1); for (let n = 0; n < 4; n++) limb([[3, -4 + n * 3], [8, -4 + n * 3]], '#f0dfba', 1.2); }, 0.2); }
        if (H === 'months') { person('esther', 176, 240, { face: -1, nod: -0.02, h1: [13, -50], ...L }); person('maid2', 236, 240, { face: -1, h1: [22, -54], nod: 0.1 }); E.goblet(212, 190, 0.9, 1, '#c2713f', '#8f4a2a'); for (let n = 0; n < 4; n++) { const q = (((now * 0.16 + n / 4) % 1) + 1) % 1; oval(212 + Math.sin(q * 7 + n) * 5, 174 - q * 40, 2 + q * 5, 2 + q * 4, `rgba(255,248,230,${0.34 * (1 - q)})`); } }
        if (H === 'gold') { chest(92, 248, 1); chest(280, 250, 1, 1); person('maid', 132, 242, { h1: [28, -60], nod: 0.08 }); person('golden', 186, 244, { face: 1, h1: [16, -56], nod: -0.05, ...L }); const q = 186; limb([[q - 7, 172], [q, 184], [q + 9, 172]], '#ffdf95', 3); for (const u of [-5, 0, 6]) oval(q + u, 183 - Math.abs(u) * 0.8, 2.4, 2.4, '#fff1c4'); person('maid2', 240, 242, { face: -1, h1: [28, -52], h2: [24, -50] }); E.crown(212, 190, 0.7, 0.8); }
        if (H === 'choose') { chest(120, 250, 1.1); chest(186, 256, 1.1, 1); chest(296, 252, 1.1); E.wineJar(152, 246, 0.8); E.goblet(248, 256, 1, 1); E.goblet(262, 258, 1, 3); person('esther', 234, 240, { face: -1, nod: 0.24, ...L }); person('hegai', 70, 244, { nod: 0.04 }); }
        if (H === 'askh') { chest(270, 252, 1.05); person('esther', 220, 242, { face: -1, nod: -0.02, h1: [20, -54], ...L }); person('hegai', 160, 244, { h1: [22, -58 + Math.sin(now * 1.6) * 3], nod: 0.08 }); }
        if (H === 'plain') { poly([[104, 248], [160, 248], [160, 226], [104, 226]], '#8a5a34'); poly([[104, 226], [160, 226], [157, 219], [107, 219]], '#6d4530'); poly([[270, 250], [326, 250], [326, 228], [270, 228]], '#8a5a34'); poly([[270, 228], [326, 228], [323, 221], [273, 221]], '#6d4530'); for (const u of [112, 146, 278, 312]) box(u, 226, 4, 22, '#f0b451'); const [x, q] = go(s, now, 220, 196, 0.6, 2); person('hegai', 172 - 26, 243, { h1: [28, -52] }); person('esther', x, 246, { face: -1, step: q, nod: 0.12, h1: [18, -52], h2: [14, -50], ...L }); E.goblet(x - 21, 246 - 50, 0.8, 1, '#4aa3a0', '#2f7f7d'); }
        if (H === 'royal') { E.couch(206, 240, 1, 1, '#6a4590', -1); person('estherqueen', 200, 240, { face: -1, sit: 1, seat: 25, nod: 0.16, ...L }); person('maid', 128, 242, { nod: 0.1, h1: [24, -50] }); person('maid2', 278, 236, { face: -1, nod: 0.08 }); }
        if (H === 'word') { const [x, q] = go(s, now, 90, 178, 0, 2.2); person('maid', x, 243, { step: q, lean: q ? 0.05 : 0.2, h1: q ? undefined : [22, -72] }); person('estherqueen', 232, 242, { face: -1, lean: 0.14, nod: 0.12, h1: [14, -56], ...L }); }
      });
    },
    /** 长廊：她走过去，两边的人都看着她 */
    walk({ s, now, p }) {
      const v = cam({ ...p, cx: p.cx + (cl(s / 8) - 0.5) * 60 }, now); E.feast(v, now, { night: 0.22, seats: 0 });
      lens(v, 1, () => { const x = lerp(130, 268, cl(s / 8)); [['lady', 30], ['noble', 84], ['maid', 176], ['woman2', 236], ['guard', 312], ['lady2', 366], ['noble2', 420]].forEach(([w, X], i) => { if (w === 'guard') E.guard(X, 230, { face: X > x ? -1 : 1 }); else person(w, X, 230, { face: X > x ? -1 : 1, nod: 0.06, breath: br(now, i) }); }); person('hegai', x + 44, 250, { step: s < 8 ? now * 4.6 : null, nod: 0.06 }); person('esther', x, 252, { step: s < 8 ? now * 4.6 + 1 : null, nod: 0.1 }); });
    },
    gate({ s, now, p, B }) {
      const H = B.p.how, v = cam(p, now), dusk = H === 'plot' || H === 'hear' || H === 'think'; E.gate(v, now, { time: dusk ? 'night' : H === 'led' ? 'dusk' : H === 'end' ? 'dawn' : 'day' });
      lens(v, 1, () => {
        const M = (o = {}) => person('mordecai', GATE.bench, FLOOR, { sit: 1, seat: GATE.sitH, breath: br(now), ...o });
        if (H === 'busy' || H === 'end') { E.guard(168, 238); E.guard(352, 238, { face: -1 }); const T = H === 'end' ? 11 : 9; for (const [i, w, a, b] of [[0, 'noble', 262, -60], [1, 'woman2', -40, 250], [2, 'man2', 262, -130]]) { const u = (((s / T + i * 0.27) % 1) + 1) % 1, x = lerp(a, b, u); person(w, x, 250 + i * 3, { face: b > a ? 1 : -1, step: now * 4.4 + i }); } M({ nod: H === 'end' ? 0.04 : 0, face: 1 }); }
        if (dusk) { person('teresh', 216, 240, { face: -1, lean: 0.14 * p.lean, nod: 0.1, h1: [22, -64 + Math.sin(now * 2) * 2] }); person('bigthan', 180, 240, { face: 1, lean: 0.12 * p.lean, nod: 0.08, h1: H === 'plot' ? [16, -52] : [12, -48] }); const up = H === 'plot' ? 0 : 1; M({ nod: up ? -0.06 : 0.4, lean: up ? 0.12 : 0.05, h1: H === 'think' ? [20, -46] : undefined }); }
        if (H === 'led') { E.guard(352, 238, { face: -1 }); const x = lerp(196, 10, cl(s / 8)), st = now * 4; E.guard(x + 74, 244, { face: -1, step: st }); person('teresh', x + 38, 246, { face: -1, step: st + 1, nod: 0.45, h1: [-8, -44], h2: [-10, -44] }); person('bigthan', x, 246, { face: -1, step: st + 2, nod: 0.45, h1: [-8, -44], h2: [-10, -44] }); E.guard(x - 40, 244, { face: -1, step: st + 1 }); }
      });
      if (H === 'led') E.dim(0.3 * ramp(s, 3.5, 8));
    },
    /** 记事的屋子：长桌、写字的人、一架子卷轴 */
    book({ s, now, p, B }) {
      const H = B.p.how, v = cam(p, now); E.dining(v, now, { night: 0.8, seats: 0, wall: '#4f5a7a' });
      lens(v, 1, () => {
        box(270, 76, 100, 156, '#6d4530', 2); for (let r = 0; r < 4; r++) { box(276, 82 + r * 37, 88, 31, '#3f2a34'); for (let n = 0; n < 6; n++) { const own = r === 1 && n === 3; if (own && H !== 'shelf') continue; const q = own ? ramp(s, 1.2, 3.2) : 1, x = 284 + n * 14.4 - (own ? (1 - q) * 34 : 0), y = 106 + r * 37; if (own && q < 0.05) continue; oval(x, y, 6.4, 6.4, own ? '#f3e6c4' : '#cdb68a'); oval(x, y, 4, 4, own ? '#d9b46a' : '#a98f66'); limb([[x, y], [x + 1.8, y + 0.6]], '#6d4530', 1.2); if (own) glow(x, y, 26, 0.4); } }
        if (H === 'write') { box(112, 214, 34, 6, '#7a4a34', 2); limb([[118, 218], [118, 238]], '#5f3828', 4); limb([[142, 218], [142, 238]], '#5f3828', 4); person('scribe', 128, 238, { sit: 1, seat: 22, lean: 0.26, nod: 0.22, h1: [38 + Math.sin(now * 4) * 3, -48], h2: [32, -44] }); limb([[167 + Math.sin(now * 4) * 3, 190], [175 + Math.sin(now * 4) * 3, 173]], '#6b4a30', 2.2); box(150, 200, 104, 7, '#8a5a34', 2); for (const x of [156, 244]) box(x, 206, 7, 32, '#6d4530'); box(154, 194, 58, 6, '#f3e6c4', 1); oval(154, 196, 5, 6, '#d9c393'); oval(212, 196, 5, 6, '#d9c393'); oil(234, 200, 1, now, 1); person('ahasuerus', 60, 240, { nod: 0.1, h1: [16, -50], breath: br(now) }); }
        else { const [x, st] = go(s, now, 250, 214, 3.8, 5.4, 4); const q = ramp(s, 1.2, 3.2); person('scribe', 266 - (250 - x), 240, { face: s > 3.8 ? -1 : 1, step: st, h1: s > 3.6 ? undefined : [36, -84], h2: s > 3.6 ? undefined : [30, -80], nod: s > 3.8 ? 0.05 : -0.1 }); if (q < 0.05) E.scroll(298, 156, 0.8, 0, Math.PI / 2); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
