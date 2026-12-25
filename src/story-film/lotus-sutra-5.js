// 《妙法莲华经》第 5 章（信解品），「讲成故事」：四个老弟子跪在佛面前，讲了一个走丢五十年的儿子。儿子不认得父亲，越追越怕；父亲只好换上脏衣服，陪他扫粪堆，等他自己长大，临终才说出来。他们说：那个儿子就是我们。
// 佛只画光。儿子三个样子：lostson 破布 → lostson2 管家 → heir；父亲：dad0 找儿子时还年轻 → richman → richman2 全白了 → dirtyman 换上脏衣服。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { LOTUS_FOLK, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 220, cy: 150, z: 1, x: 0, st: 0, kn: 0, bow: 0, rain: 0 }, KNEEL = { ...HILL, x: 1, st: 1, kn: 1 };
const YARD = { cx: 200, cy: 150, z: 0.9, win: 0, dad: 420, son: 128, crew: 1, face: 1, talk: 0, night: 0, days: 0, heap: 1, gift: 0 };
const START = {
  hill: HILL, hillTell: { ...KNEEL, cx: 236, cy: 160, z: 1.8 }, hillThen: { ...KNEEL, cx: 240, cy: 150, z: 1.2, bow: 0.5 }, hillWait: { ...KNEEL, cx: 300, cy: 140, z: 1.4 }, hillSing: { ...KNEEL, cx: 220, cy: 160, z: 1.3 }, hillEnd: { ...KNEEL, cx: 230, cy: 190, z: 2 },
  leave: { cx: 180, cy: 160, z: 1.2, x: 150 }, seek: { cx: 200, cy: 160, z: 1.25, w: 0 }, rich: { cx: 60, cy: 150, z: 1 }, alone: { cx: 280, cy: 140, z: 1.1 }, beg: { cx: 100, cy: 160, z: 1.1, x: 60 },
  door: { cx: 150, cy: 150, z: 0.9, x: -90, back: 0, up: 0 }, lane: { cx: 200, cy: 160, z: 1.1, w: 0, gap: 1, st: 0, drip: 0, dad: 420, go: 0 },
  poor: { cx: 200, cy: 160, z: 1.1, x: 330, off: 0 }, yard: YARD, yardPeep: { ...YARD, win: 1, cx: 250, z: 1 }, yardCome: { ...YARD, win: 0, dad: 420, cx: 250, cy: 170, z: 1.2, crew: 1 }, yardYears: { ...YARD, crew: 0, dad: 262, talk: 0, cx: 180, cy: 160, z: 1.1 }, yardNight: { ...YARD, crew: 0, night: 1, son: 250, face: -1, cx: 220, cy: 160, z: 1.1, heap: 0 }, yardBack: { ...YARD, crew: 0, win: 1, son: 118, cx: 230, cy: 160, z: 1 },
  yardLate: { ...YARD, crew: 0, win: 1, days: 6, heap: 0.25, cx: 180, cy: 150, z: 1 }, dress: { cx: 180, cy: 150, z: 1.2, x: 120 }, bed: { cx: 200, cy: 170, z: 1.2, nod: 0 }, store: { cx: 60, cy: 160, z: 1.1, x: 20 },
  hall: { cx: 200, cy: 150, z: 0.9, son: -40, point: 0, near: 0 }, sweep: { cx: 200, cy: 170, z: 1.1, paid: 0 }, vaults: { cx: 200, cy: 150, z: 1, open: 0, away: 0 }, carry: { cx: 200, cy: 150, z: 1.1, w: 0 }, gifts: { cx: 200, cy: 150, z: 1.1 }, door2: { cx: 220, cy: 150, z: 1.2, son: 196, point: 1, near: 1 },
};
export const BEATS = chain(START, [
  ['着火的房子', 'hill', 6, { st: 1, cx: 190, cy: 156, z: 1.2 }],
  ['他们都老了', 'hill', 7, { x: 1, cx: 240, cy: 168, z: 1.7 }],
  ['膝盖碰到地的时候', 'hill', 6, { kn: 1, cx: 246, cy: 206, z: 2.6 }],
  ['他们是来承认一件事的', 'vaults', 8, { open: 1, cx: 200, cy: 150, z: 1.1 }],
  ['我们以为自己已经得到了涅槃', 'hill', 7, { x: 1, st: 1, kn: 1, bow: 0.2, cx: 226, cy: 160, z: 1.5 }],
  ['舍利弗跟他们一样', 'hill', 6, { cx: 72, cy: 186, z: 2.2 }],
  ['比喻里有一个父亲', 'hillTell', 6, { cx: 284, cy: 150, z: 1.4 }],
  ['儿子那时候还小', 'leave', 8, { x: 330, cx: 260, cy: 170, z: 1.5 }],
  ['父亲出门去找', 'seek', 9, { w: 1, cy: 158, z: 1.35 }],
  ['后来他在一座大城里住了下来', 'rich', 8, { cx: 330, z: 1.05 }],
  ['家里什么都有', 'alone', 6, { cx: 300, cy: 150, z: 1.4 }],
  ['他一个人对着灯', 'alone', 7, { cx: 296, cy: 150, z: 2.3 }],
  ['儿子早就长大了', 'beg', 8, { x: 330, cx: 290, cy: 166, z: 1.35 }],
  ['城里有一座大宅院', 'door', 7, { x: 56, cx: 130, cy: 150, z: 1 }],
  ['大门口坐着一个人', 'door', 7, { cx: 300, cy: 164, z: 1.7 }],
  ['那就是他的父亲', 'door', 7, { cx: 70, cy: 180, z: 2.5 }],
  ['可别被抓去做苦工', 'door', 7, { back: 1, x: -130, cx: -60, cy: 160, z: 1.2 }],
  ['座位上的那个人抬起了头', 'door', 6, { up: 1, x: -420, cx: 296, cy: 156, z: 2.5 }],
  ['他一刻也等不了', 'lane', 7, { w: 420, gap: 0.45, z: 1.2 }],
  ['他一边哭一边喊', 'lane', 6, { st: 1, w: 560, cx: 200, cy: 166, z: 1.9 }],
  ['他眼前一黑', 'lane', 6, { st: 2, w: 560, cx: 190, cy: 190, z: 1.7 }],
  ['父亲就在旁边', 'lane', 7, { dad: 262, cx: 200, cy: 176, z: 1.6 }],
  ['他本来可以说出来的', 'lane', 7, { cx: 256, cy: 146, z: 2.7 }],
  ['他叫人往儿子身上洒了些冷水', 'lane', 7, { drip: 1, cx: 176, cy: 190, z: 2.2 }],
  ['他愣了一下，爬起来', 'lane', 8, { st: 3, drip: 0, go: 1, cx: 110, cy: 160, z: 1.15 }],
  ['父亲换了一个办法', 'poor', 7, { x: 216, cx: 180, cy: 172, z: 1.6 }],
  ['粪堆，这个他懂', 'poor', 6, { off: 1, cx: 260, cy: 164, z: 1.3 }],
  ['宅子里有一扇窗', 'yard', 7, { win: 1, cx: 316, cy: 132, z: 2 }],
  ['有一天，他下楼来了', 'dress', 9, { x: 316, cx: 250, cy: 158, z: 1.4 }],
  ['他老远就喊了起来', 'yardCome', 7, { dad: 290, cx: 230, cy: 170, z: 1.35 }],
  ['这一次，儿子没有跑', 'yardCome', 7, { dad: 216, crew: 0, talk: 0.4, cx: 176, cy: 180, z: 1.9 }],
  ['我有一件旧衣服', 'yardCome', 7, { gift: 1, talk: 1, cx: 176, cy: 186, z: 2.7 }],
  ['你要把我看成像你父亲一样', 'yardCome', 6, { gift: 1, cx: 200, cy: 160, z: 2.6 }],
  ['从今天起，你就像我亲生的儿子一样', 'yardCome', 7, { cx: 170, cy: 164, z: 1.4 }],
  ['一年过去，又一年过去', 'yardYears', 9, { days: 6, heap: 0.25, cx: 200, cy: 150, z: 1 }],
  ['天一黑，他还是回那间草棚', 'yardNight', 7, { son: 62, cx: 90, cy: 176, z: 1.5 }],
  ['后来，老人病了', 'bed', 7, { cx: 200, cy: 180, z: 1.5 }],
  ['你也和我一样', 'bed', 6, { cx: 206, cy: 176, z: 1.9 }],
  ['金子，珍珠，水晶', 'store', 8, { x: 300, cx: 280, cy: 170, z: 1.4 }],
  ['点完了，他关上仓库的门', 'yardNight', 8, { son: 84, cx: 60, cy: 190, z: 2 }],
  ['父亲一直在看着他', 'yardLate', 7, { cx: 250, cy: 140, z: 1.3 }],
  ['他请来亲戚', 'hall', 7, { cx: 200, cy: 150, z: 1 }],
  ['他站在门边', 'hall', 6, { son: 6, cx: 20, cy: 176, z: 2 }],
  ['诸位请听', 'hall', 7, { point: 1, cx: 200, cy: 160, z: 1.35 }],
  ['才来到了这里', 'hall', 7, { cx: 256, cy: 150, z: 2.2 }],
  ['他一间一间数过', 'hall', 8, { near: 1, son: 196, cx: 216, cy: 166, z: 1.9 }],
  ['就像如来的儿子', 'hillThen', 6, { bow: 1, cx: 210, cy: 176, z: 1.8 }],
  ['那就是他们的粪堆', 'sweep', 7, { cx: 190, cy: 176, z: 1.4 }],
  ['也领到了工钱', 'sweep', 6, { paid: 1, cx: 192, cy: 176, z: 1.75 }],
  ['佛的智慧是一座宝库', 'vaults', 8, { open: 1, away: 1, cx: 190, cy: 150, z: 1.15 }],
  ['佛都看见了', 'hillWait', 6, { cx: 316, cy: 140, z: 2.1 }],
  ['他当着众人说出来了', 'hillWait', 7, { cx: 230, cy: 150, z: 1.1 }],
  ['大迦叶又把这个故事唱了一遍', 'hillSing', 6, { cx: 250, cy: 170, z: 2.3 }],
  ['唱到那个穷人', 'door2', 7, { cx: 262, cy: 164, z: 1.9 }],
  ['他们也要说给别人听', 'hillSing', 7, { cx: 120, cy: 170, z: 1.2 }],
  ['把佛扛在肩上走', 'carry', 8, { w: 420, cy: 156, z: 1.45 }],
  ['给他送饭', 'gifts', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['在窗后面看了二十年', 'yardBack', 8, { cx: 318, cy: 116, z: 2.8 }],
  ['大迦叶唱完了', 'hillEnd', 6, { cx: 226, cy: 206, z: 2.2 }],
  ['只有一场雨', 'hillEnd', 8, { rain: 1, cx: 200, cy: 120, z: 0.85 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, {
    lostson: { ...LOTUS_FOLK.lostson, edge: '#6f5c46' }, lostson2: { ...LOTUS_FOLK.lostson2, edge: '#a08a66' }, dirtyman: { ...LOTUS_FOLK.dirtyman, edge: '#7a6a50' }, // 穷人身上没有金饰
    dad0: { skin: '#a8714a', hair: '#2a2022', top: '#a55070', edge: '#f4cf7d', cloth: '#8a3f5a', shade: '#692c43', sash: '#f0b451', gown: 1, beard: '#2a2022', turban: '#f3dca0' },
    dust: { skin: '#7d4f36', hair: '#1d1722', top: null, edge: '#8a7a5a', cloth: '#8a7a5e', shade: '#6a5c46', sash: '#4a3a30', turban: '#7a6a50' }, dust2: { skin: '#8a5a3c', hair: '#2a2022', top: null, edge: '#8a7a5a', cloth: '#76806a', shade: '#5a6250', sash: '#4a3a30', beard: '#2a2022' },
  }), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, listeners, seat, cam, flat, curve, shape, u1, tree, sleeper } = S;
  const ELD = ['kashyapa', 'subhuti', 'katyayana', 'maudgalyayana'];
  const moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2;
  /** 灵鹫山：四个老弟子从人群里站起来，走到佛面前跪下 */
  const hill = ({ now, p, B }) => {
    const v = cam(p, now); S.peak(v, now, { time: 'day' });
    if (p.rain > 0.02) lens(v, 0.8, () => fade(p.rain, () => { for (let n = 0; n < 5; n++) S.raincloud(-330 + n * 200 + (1 - p.rain) * 160, 26 + (n % 2) * 14, 230, now, { rain: ramp(p.rain, 0.6, 1) * 0.5, ground: 214 }); }));
    lens(v, 1, () => {
      listeners(-620, 236, 203, 30, 3, 0.5, now, { bow: 0 }); listeners(400, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90 });
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now);
      monk('shariputra', 56, 238, { now, nod: 0.1 }); monk('ananda', 398, 244, { now, face: -1 });
      const go = p.x > 0.01 && Math.abs((B.p.x ?? 0) - p.x) > 0.02;
      for (let n = 3; n >= 0; n--) { const x = lerp(150, 250, p.x) - n * lerp(40, 45, p.x), y = 246 + (n % 2) * 5, kn = p.kn > 0.55; monk(ELD[n], x, y, { now: now + n, kneel: kn ? 1 : 0, stand: kn ? 0 : cl(p.st * 1.4 - n * 0.13) * (1 - p.kn * 0.8), step: go && !kn ? x / 7 + n : null, palm: kn ? 1 : p.kn, bow: kn ? p.bow * 0.7 + 0.06 : p.kn * 0.5 }); }
    });
    if (p.rain < 0.5) lens(v, 1, () => S.flowers(now, 0.5 * (1 - p.rain * 2), 12));
  };
  /** 一间仓库：门开着看得见里面的光；底边中点 (x, y) */
  const barn = (x, y, k, open = 0, i = 0) => put(x, y, k, () => { box(-52, -84, 104, 84, ['#f0c79a', '#e9d9b8', '#eeb79a'][i % 3]); box(30, -84, 22, 84, 'rgba(90,50,40,.14)'); S.vault(-54, 54, -82, 26, ['#c4633f', '#a8543a', '#b9763f'][i % 3], '#8f4530'); box(-24, -60, 48, 60, open > 0.02 ? '#ffdf94' : '#7a4a34'); if (open > 0.02) { glow(0, -28, 70, 0.6 * open, '255,220,140'); fade(open, () => S.chest(0, 0, 0.7, i)); } const w = 24 * (1 - open * 0.82); for (const s of [-1, 1]) { poly([[s * 24, -60], [s * (24 - w), -60], [s * (24 - w), 0], [s * 24, 0]], '#8a4a2a'); limb([[s * 23, -44], [s * (25 - w), -44]], '#f0b451', 2); limb([[s * 23, -16], [s * (25 - w), -16]], '#f0b451', 2); } limb([[-27, 0], [-27, -63], [27, -63], [27, 0]], '#8a5a34', 4); });
  /** 父亲坐在狮子座上（朝左）；up 抬头、身子往前 */
  const enthroned = (x, y, now, up = 0, who = 'richman2') => { S.lionseat(x, y, 1, now, -1); person(who, x + 4, y - 14, { face: -1, sit: 1, seat: 27, lean: 0.03 + up * 0.2, nod: lerp(0.18, -0.1, up), breath: Math.sin(now * 1.3) * 0.5, h1: up > 0.5 ? [31, -52] : undefined }); };
  /** 大宅院门口 */
  const door = ({ now, p, B }) => {
    const v = cam(p, now), run = moving(B, p, 'x'); S.manorgate(v, now, { huts: 0, open: 1 }); lens(v, 1, () => {
      for (let n = 0; n < 34; n++) oval(170 + RN[n] * 220, 236 + RN[n + 40] * 22, 3.2, 1.6, ['#f7b7c0', '#fdf3de', '#f3b84a'][n % 3]);
      for (const x of [226, 380]) limb([[x, 240], [x, 92]], '#d8a045', 4); shape('#c2413c', () => { g.moveTo(218, 92); g.quadraticCurveTo(303, 60, 388, 92); g.lineTo(388, 104); for (let n = 0; n < 6; n++) g.quadraticCurveTo(388 - n * 28.3 - 14, 118, 388 - (n + 1) * 28.3, 104); }); limb([[218, 93], [388, 93]], '#f0b451', 3); for (let n = 0; n < 5; n++) { const x = 238 + n * 32; for (let q = 0; q < 4; q++) oval(x + Math.sin(now + n) * q * 0.5, 112 + q * 6, 2.2, 2.2, q % 2 ? '#fdf3de' : '#3a979c'); }
      person('runner2', 356, 236, { face: -1, k: 0.96, h1: [26, -86 + Math.sin(now * 2) * 5] }); put(329, 146 + Math.sin(now * 2) * 5, 1, () => { limb([[2, 0], [-8, -10]], '#8a5a34', 3); oval(-14, -17, 9, 12, '#fdf6e6', -0.7); }, 0);
      enthroned(306, 244, now, p.up);
      S.chest(228, 252, 0.72, 0); person('steward', 200, 248, { sit: 0, lean: 0.3, nod: 0.2, h1: [24, -44 + Math.sin(now * 2.4) * 3], h2: [20, -40] }); person('merchant', 168, 240, { k: 0.95, h1: [15, -52], h2: [13, -50], nod: 0.1 }); person('friend', 392, 250, { face: -1, k: 0.96, h1: [14, -54], h2: [12, -52] }); S.chest(420, 254, 0.6, 1);
      person('lostson', p.x, 246, { face: p.back > 0.4 ? -1 : 1, step: run ? p.x / (p.back > 0.4 ? 9 : 7) : null, lean: p.back > 0.4 ? 0.24 : 0.06, nod: 0.12, h1: run && p.back < 0.4 ? undefined : p.back > 0.4 ? [18, -58] : [10, -56], h2: p.back > 0.4 || run ? undefined : [8, -54] });
    });
  };
  /** 宅院边上：右边是房子和窗，中间粪堆，左边草棚 */
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), cyc = Math.sin(p.days * Math.PI) ** 2, n0 = p.night > 0.5, go = moving(B, p, 'son'), dgo = moving(B, p, 'dad'); S.sky(n0 ? 'night' : 'day', v, now, { sun: n0 ? [96, 26, 15] : [lerp(40, 330, u1(p.days)), 30 + 40 * cyc, 17], hills: n0 ? ['#2a3166', '#262a58'] : ['#a3b8b4', '#8caf9a'], y: 190 });
    lens(v, 0.6, () => { flat(198, n0 ? '#2f3a5c' : '#b7c290'); for (const x of [-420, -250, -120, 30, 120, 560, 700]) tree(x, 214, 0.66, n0 ? '#2f5a5e' : '#6fa06a', n0 ? '#26494f' : '#588a56'); });
    lens(v, 1, () => {
      const [a, d, r, rd] = n0 ? ['#6a6394', '#544d7c', '#4b355e', '#3a294a'] : ['#f3e0ba', '#d6bd90', '#c4633f', '#9f4a30']; flat(226, n0 ? '#4a4266' : '#dcc08c'); limb([[-1500, 226], [1900, 226]], n0 ? '#3a3456' : '#bd9d68', 3);
      box(236, 34, 1700, 194, a); box(236, 210, 1700, 18, d); S.vault(222, 1900, 38, 34, r, rd); limb([[222, 38], [1900, 38]], '#f0b451', 4); for (let n = 0; n < 4; n++) S.arch(470 + n * 130, 210, 24, 90, n0 ? '#ffcf82' : '#7d4a48');
      // 窗：里面站着父亲
      box(272, 74, 88, 86, n0 ? '#3a2c50' : '#7d4a48'); if (n0) glow(316, 118, 60, 0.7, '255,206,130'); if (p.win > 0.02) { g.save(); g.beginPath(); g.rect(276, 78, 80, 78); g.clip(); if (!n0) box(276, 78, 80, 78, '#93594e'); person('richman2', lerp(380, 322, p.win), 204, { k: 1.02, face: -1, nod: 0.2, lean: 0.08, h1: [20, -46], h2: [17, -45], breath: Math.sin(now * 1.2) * 0.6 }); g.restore(); } box(266, 156, 100, 9, d, 2); box(266, 68, 100, 8, d, 2); limb([[272, 70], [272, 158]], '#a8693c', 4); limb([[360, 70], [360, 158]], '#a8693c', 4); for (const x of [266, 366]) poly([[x, 72], [x + (x < 300 ? -20 : 20), 66], [x + (x < 300 ? -20 : 20), 166], [x, 160]], n0 ? '#4f3a56' : '#a8693c');
      S.leafhut(26, 236, 1.2, n0 ? (p.son < 120 ? 0.8 : 0.25) : 0); const hp = 0.4 + p.heap * 1.0; if (p.heap > 0.02) S.dungheap(178, 238, hp);
      const dig = Math.sin(now * 2.2), t = p.talk; if (p.crew > 0.4) { person('dust', 238, 244, { face: -1, lean: 0.42 + dig * 0.12, h1: [28, -30 + dig * 6], h2: [22, -28 + dig * 6] }); S.basket(206, 246, 0.8, 1); const wx = 74 + Math.sin(now * 0.7) * 18, f = Math.cos(now * 0.7) > 0 ? 1 : -1; person('dust2', wx, 250, { face: f, step: now * 4, h1: [7, -90], h2: [-3, -90] }); S.basket(wx + f * 1, 163, 0.8, f < 0 ? 1 : 0); }
      if (p.days > 0.1 && p.days < 5.95) { const x = 122 + Math.sin(p.days * 4) * 46; person(p.days > 3 ? 'lostson2' : 'lostson', x, 246, { face: Math.cos(p.days * 4) > 0 ? 1 : -1, step: p.days * 12, h1: [20, -46], h2: [16, -44] }); S.basket(x + (Math.cos(p.days * 4) > 0 ? 20 : -20), 206, 0.8, 1); } else if (n0) person('lostson2', p.son, 250, { face: -1, step: go ? p.son / 7 : null, nod: 0.12 }); else if (p.days > 5.9) person('lostson2', 122, 246, { h1: [14, -50] });
      else person('lostson', p.son, 246, { face: 1, lean: t > 0.02 || p.dad < 300 ? 0.06 : 0.38 - dig * 0.12, nod: t > 0.5 ? 0.1 : 0.05, h1: p.gift > 0.02 ? [lerp(24, 32, p.gift), lerp(-40, -58, p.gift)] : t > 0.02 || p.dad < 300 ? [15, -44] : [28, -30 - dig * 6], h2: p.gift > 0.02 ? [28, -52] : t > 0.02 || p.dad < 300 ? undefined : [22, -28 - dig * 6] });
      if (p.dad < 400 && !n0) { const x = p.dad; person('dirtyman', x, 248, { face: -1, step: dgo ? x / 7 : null, lean: 0.12, h1: p.gift > 0.02 ? [36, -62] : dgo || t < 0.2 ? [30, -84] : [20, -56], h2: [-4, -40] }); S.basket(x + 5, 224, 0.75, 0); if (p.gift > 0.02) fade(p.gift, () => { const cx = (x + p.son) / 2; box(cx - 17, 182, 34, 9, '#7f98a4', 3); box(cx - 15, 176, 30, 8, '#9cb4be', 3); limb([[cx - 10, 191], [cx - 12, 201]], '#7f98a4', 5); limb([[cx + 9, 191], [cx + 10, 199]], '#7f98a4', 5); }); }
    });
    if (cyc > 0.02 && p.days < 5.99) { g.fillStyle = `rgba(20,20,62,${0.62 * cyc})`; g.fillRect(-1600, -900, 3600, 2200); }
  };
  /** 认儿子那一天：满屋子的人 */
  const hall = ({ now, p, B }) => {
    const v = cam(p, now), go = moving(B, p, 'son'); S.manor(v, now, { rich: 1 }); lens(v, 1, () => {
      S.crowd(-420, 150, 214, 22, 1.15, now, { rows: 2 }); S.crowd(420, 900, 214, 16, 1.15, now, { rows: 2, o: 60 });
      S.throne(356, 236, 0.92, -1); person('king', 363, 216, { face: -1, sit: 1, seat: 24, k: 0.96 }); person('runner', 398, 240, { face: -1, h1: [18, -58], k: 0.95 });
      for (const [w, x, i] of [['merchant', 92, 0], ['laywoman', 128, 1], ['layman', 60, 2]]) if (Math.abs(x - p.son) > 26 || p.son < 20) person(w, x, 236 + i, { k: 0.94, face: p.near > 0.3 || p.point > 0.5 ? (x > p.son ? -1 : 1) : 1, h1: [13, -54], h2: [11, -52] });
      const pt = p.point, nr = p.near; person('richman2', 252, 246, { face: -1, lean: 0.12, nod: 0.04, h1: nr > 0.5 ? [36, -72] : pt > 0.05 ? [lerp(14, 38, pt), lerp(-50, -76, pt)] : [15, -44], h2: nr > 0.5 ? [33, -52] : undefined }); if (nr < 0.6) limb([[236, 246], [237, 204]], '#8a5a34', 3.4);
      person('lostson2', p.son, 250, { step: go ? p.son / 7 : null, lean: 0.04 + nr * 0.05, nod: nr > 0.5 ? 0.22 : 0.14, h1: nr > 0.5 ? [25, -48] : [13, -46], h2: nr > 0.5 ? [22, -46] : [11, -45] });
    });
  };

  return {
    hill, hillTell: hill, hillThen: hill, hillWait: hill, hillSing: hill, hillEnd: hill, yard, yardPeep: yard, yardCome: yard, yardYears: yard, yardNight: yard, yardBack: yard, yardLate: yard, door, hall, door2: hall,
    leave({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 1, () => { S.hut(20, 228, 1.7, 1); for (const [w, d, f] of [['traveller', 46, 0], ['traveller2', 84, 1]]) person(w, p.x + d, 246 + f * 4, { step: go ? p.x / 8 + d : null, h2: f ? undefined : [-26, -36] }); person('boy', p.x + 8, 250, { k: 0.56, step: go ? p.x / 5 : null, h1: [22, -64] }); person('runner2', p.x - 34, 248, { step: go ? p.x / 8 + 2 : null, h1: [22, -50] }); }); },
    /** 父亲找儿子：一路走，走着走着头发白了（换人的那一下，正好被近处的树遮住） */
    seek({ now, p, B }) { const v = cam(p, now), w = p.w * 1500, go = Math.abs((B.p.w ?? 1) - p.w) > 0.003; S.wildroad(v, now, { time: 'dusk', shift: w, harsh: p.w > 0.33 && p.w < 0.67 ? 1 : 0 }); lens(v, 1, () => { const who = p.w < 0.333 ? 'dad0' : p.w < 0.667 ? 'richman' : 'richman2'; person(who, 200, 246, { step: go ? w / 9 : null, lean: 0.05 + p.w * 0.16, h1: [20, -58], h2: undefined }); limb([[220, 246], [221, 176]], '#8a5a34', 3.4); for (const c of [500, 1000]) { const x = 206 + (c - w) * 2.4; if (x > -900 && x < 1300) { poly([[x - 58, 900], [x - 46, -500], [x + 46, -500], [x + 58, 900]], '#4a2c36'); poly([[x + 12, 900], [x + 14, -500], [x + 46, -500], [x + 58, 900]], '#3a2230'); } } }); },
    rich({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [60, 26, 17], hills: ['#a3b8b4', '#8caf9a'], y: 190 }); lens(v, 0.6, () => { flat(200, '#b7c290'); for (let n = -4; n < 9; n++) S.mansion(n * 130, 214, 0.8 + RN[n + 9] * 0.3); }); lens(v, 1, () => { flat(222, '#e2c79a'); for (let n = -9; n < 15; n++) barn(n * 116, 226, 1, n % 2 ? 0 : 1, n + 12); limb([[-1500, 226], [1900, 226]], '#c0a070', 3); for (const [x, c] of [[40, '#8a8794'], [330, '#9a95a0'], [620, '#8a8794']]) S.tusker(x, 262, 1.15, c); for (const x of [150, 214, 440, 500, -60]) S.ox(x, 262, 0.8, now + x, { c: x % 4 ? '#c98a5a' : '#fbf6ea', d: x % 4 ? '#a56c42' : '#dccfb8' }); for (const x of [268, 292, 560]) S.goat(x, 268, 0.8, now + x); person('steward', 384, 262, { k: 0.9, h1: [22, -56], h2: [18, -52] }); }); },
    alone({ now, p }) { const v = cam(p, now); S.manor(v, now, { time: 'night', rich: 1 }); lens(v, 1, () => { enthroned(330, 240, now, 0); S.lampstand(262, 246, 1, now, 1); glow(262, 176, 130, 0.4); }); },
    beg({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { for (const [x, k] of [[90, 1.6], [230, 1.5], [420, 1.7], [-120, 1.5]]) S.hut(x, 230, k, 0); const a = cl(1 - Math.abs(p.x - 116) / 60); person('laywoman', 128, 236, { face: -1, k: 0.92, h1: [lerp(14, 28, a), -52], h2: [13, -48] }); person('lostson', p.x, 250, { step: go ? p.x / 7 : null, lean: 0.12, nod: 0.18, h1: [22, -46], h2: [18, -44] }); S.bowl(p.x + 23, 210, 0.7, p.x > 116 && p.x < 240 ? 1 : 0); }); },
    /** 街上：追、抓住、昏倒、放他走。st 0 跑 1 被抓住拖着 2 倒下 3 起来走掉 */
    lane({ now, p, B }) {
      const v = cam(p, now), go = moving(B, p, 'w'), st = p.st; S.street(v, now, { deck: 0, shift: -p.w }); lens(v, 1, () => {
        const f = go ? now * 11 : null, d = p.gap * 170; if (st < 0.5) { person('lostson', 150, 248, { face: -1, step: f, lean: 0.3, h1: [20, -62], h2: [-14, -50] }); person('runner', 206 + d, 244, { face: -1, step: go ? f + 1 : null, lean: 0.26, h1: [34, -66] }); person('runner2', 256 + d, 252, { face: -1, step: go ? f + 2 : null, lean: 0.26, h1: [32, -64] }); return; }
        const fall = cl(st - 1), up = cl(st - 2);
        if (st < 1.98) { person('runner', 214 + fall * 12, 244, { face: -1, step: st < 1.1 && go ? -now * 6 : null, lean: -0.12 + fall * 0.3, h1: [32, -62 + fall * 30] }); put(168, 248, 1, () => person('lostson', 0, 0, { face: 1, lean: 0.1, nod: -0.15, h1: [30, -78], h2: [-20, -80] }), -0.16 - fall * 1.25); person('runner2', 122 - fall * 26, 252, { face: 1, lean: 0.1, h1: [26, -64 + fall * 14] }); return; }
        const w = cl(up * 3), x = 150 - up * 200 * p.go; { const c = cl((420 - p.dad) / 158); person('runner', lerp(226, 338, c), 244, { face: -1, step: c > 0.02 && c < 0.98 ? c * 16 : null, lean: 0.18 * (1 - c), h1: [lerp(32, 12, c), lerp(-32, -44, c)] }); if (c < 0.98) person('runner2', lerp(96, -90, c), 252, { face: c > 0.02 ? -1 : 1, step: c > 0.02 ? c * 24 : null, lean: 0.1 }); } if (up < 0.04) sleeper('lostson', 150, 250, 1.02, now); else person('lostson', x, 248, { face: -1, sit: 0, lean: lerp(0.7, 0.1, w), nod: 0.1, step: up > 0.3 && up < 0.99 ? x / 7 : null, h1: up < 0.3 ? [24, -20] : undefined });
        person('richman2', Math.max(p.dad, 226), 246, { face: -1, step: moving(B, p, 'dad') ? p.dad / 7 : null, lean: 0.12 * (1 - w), nod: 0.26 * (1 - w), h1: [15, -50], h2: [12, -48] });
        const a = p.drip; if (a > 0.02 || up < 0.04) { person('page', lerp(20, 78, Math.max(a, 0.2)), 252, { k: 0.94, lean: 0.24 * a, h1: [30, -56], h2: [26, -52] }); const bx = lerp(20, 78, Math.max(a, 0.2)) + 31; S.bowl(bx, 208, 0.8, 1); if (a > 0.3) for (let n = 0; n < 16; n++) { const u = u1(now * 0.9 + RN[n]); oval(bx + 8 + u * (8 + RN[n + 20] * 34), 204 + u * u * 32, 1.8, 2.6, `rgba(170,216,236,${a * (1 - u * 0.4)})`); } }
      });
    },
    poor({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'), of = p.off * 120, w = p.off > 0.02 && p.off < 0.98; S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 1, () => { for (const [x, k] of [[-190, 1.2], [-90, 1.5], [30, 1.3], [130, 1.6], [250, 1.25], [350, 1.5], [470, 1.3]]) S.hut(x, 232, k, x % 20 ? 0.7 : 0); for (const [x, c] of [[70, '#c9a26a'], [190, '#8fa0a0']]) { limb([[x - 26, 176], [x + 40, 172]], '#8a6a4a', 2); poly([[x - 14, 176], [x + 12, 175], [x + 10, 198], [x - 12, 200]], c); } person('poor', 40, 244, { sit: 1, seat: 12, nod: 0.2, k: 0.94 }); const x = p.x + of; person('dust', x, 246, { face: w ? 1 : -1, step: go || w ? x / 7 : null, h1: go || w ? undefined : [28, -62 + Math.sin(now * 3) * 4] }); person('dust2', x + 40, 252, { face: w ? 1 : -1, step: go || w ? x / 7 + 2 : null, h1: go || w ? undefined : [18, -48] }); person('lostson', 154 + of, 250, { step: w ? x / 7 + 1 : null, nod: 0.08, h1: w ? undefined : [12, -72] }); }); },
    /** 换衣服：走到帘子后面，出来时一身脏衣服 */
    dress({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { const old = p.x < 204; S.basket(316, 248, 1, 0); person(old ? 'richman2' : 'dirtyman', p.x, 244, { step: go ? p.x / 8 : null, nod: 0.06, h1: !old && !go ? [14, -36] : undefined }); limb([[146, 74], [262, 74]], '#d8a045', 4); S.curtain(152, 74, 104, 182, now, { open: 0, c: '#3a979c', d: '#2b777c' }); if (p.x > 190) { const a = cl((p.x - 190) / 30); fade(a, () => { poly([[168, 74], [200, 74], [196, 128], [172, 124]], '#8a3f5a'); limb([[170, 76], [198, 76]], '#f4cf7d', 3); S.jewels(214, 252, 0.9); S.cloth(180, 254, 1, '#a55070', '#692c43'); }); } }); },
    bed({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 1 }); lens(v, 1, () => { S.couch(170, 246, 1.25); oval(104, 196, 20, 9, '#fdf3de'); sleeper('richman2', 168, 203, 1.08, now); S.lampstand(66, 246, 1, now, 1); person('lostson2', 272, 250, { face: -1, lean: 0.22, nod: 0.16 + 0.18 * p.nod * Math.max(0, Math.sin(now * 2.4)), h1: [22, -50], h2: [18, -47] }); }); },
    store({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); wash(['#2e2036', '#5a3a40', '#8a5a48']); lens(v, 0.7, () => { for (let n = -7; n < 14; n++) { box(n * 96, 20, 12, 220, '#4a2f38'); for (const y of [84, 134]) { box(n * 96 + 12, y, 84, 5, '#6d4638'); for (let q = 0; q < 4; q++) { const x = n * 96 + 26 + q * 19; shape(['#c9803a', '#a8604a', '#d8a860'][(q + n + 9) % 3], () => { g.moveTo(x - 7, y); g.quadraticCurveTo(x - 12, y - 14, x - 4, y - 22); g.lineTo(x + 4, y - 22); g.quadraticCurveTo(x + 12, y - 14, x + 7, y); }); } } } box(-1500, -400, 3400, 424, '#3a2430'); }); lens(v, 1, () => { flat(222, '#7a5040'); for (let n = -6; n < 12; n++) S.chest(n * 82 - 10, 232, 1.05, n + 7); person('lostson2', p.x, 250, { step: go ? p.x / 7 : null, lean: 0.1, nod: 0.2, h1: [26, -62], h2: [22, -36 + Math.sin(now * 3) * 3] }); S.oil(p.x + 27, 190, 0.9, now); glow(p.x + 30, 178, 130, 0.4); }); },
    /** 四个老弟子扫自己的粪堆 */
    sweep({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 1, () => { S.dungheap(196, 240, 1.5 - p.paid * 0.7); const q = Math.sin(now * 2.4); ELD.forEach((w, n) => { const x = [116, 268, 60, 324][n], f = n % 2 ? -1 : 1, pd = p.paid * (n < 2 ? 1 : 0); person(w, x, 246 + (n > 1 ? 6 : 0), { face: f, lean: lerp(0.26 + (n % 2 ? -q : q) * 0.08, 0.05, pd), nod: 0.14, h1: pd > 0.5 ? [22, -52] : [24, -50], h2: pd > 0.5 ? [18, -49] : [18, -62] }); if (pd < 0.5) S.broom(x + f * 24, 252, 1, f * (0.22 + (n % 2 ? -q : q) * 0.12)); else for (let c = 0; c < 3; c++) oval(x + f * (19 + c * 3), 246 - 56 - (c % 2) * 3, 3.2, 3.2, c % 2 ? '#fff0c0' : '#f0b451'); }); }); },
    /** 宝库：老弟子替佛开门，菩萨们围着看；看完了他们自己走开 */
    vaults({ now, p, B }) { const v = cam(p, now), w = p.away > 0.02 && Math.abs((B.p.away ?? 0) - p.away) > 0.01; S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#c98a80'], clouds: 1 }); lens(v, 1, () => { flat(232, '#7a5f7e'); limb([[-1500, 232], [1900, 232]], '#9a7f98', 3); put(286, 236, 1.9, () => barn(0, 0, 1, p.open, 1)); if (p.open > 0.1) for (let n = 0; n < 14; n++) { const u = u1(now * 0.14 + RN[n]); oval(286 + (RN[n + 20] - 0.5) * 90, 226 - u * 110, 2.2, 2.2, `rgba(255,236,170,${p.open * Math.sin(Math.PI * u)})`); } ['manjushri', 'samantabhadra', 'avalokiteshvara', 'gadgadasvara'].forEach((b, n) => S.bodhisattva(b, 132 + n * 34, 176 - (n % 2) * 22, now, { r: 8.5 })); ELD.forEach((e, n) => { const x = [218, 372, 184, 410][n] - p.away * [250, 470, 262, 460][n], a = p.away > 0.05; if (n % 2 && p.away > 0) return; person(e, x, 250 + (n > 1 ? 5 : 0), { face: a ? -1 : n % 2 ? -1 : 1, step: w ? x / 7 : null, nod: a ? 0.2 : 0, h1: a ? undefined : [30, -74], h2: undefined }); }); }); },
    carry({ now, p, B }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 0.8, () => { flat(214, '#d9a878'); for (let n = -9; n < 16; n++) { const x = n * 130 - ((p.w + now * 10) * 0.8) % 130; shape(n % 2 ? '#cf9a6a' : '#e2b688', () => { g.moveTo(x - 110, 236); g.quadraticCurveTo(x, 196, x + 110, 236); }); } }); lens(v, 1, () => { flat(234, '#e8c090'); for (let n = 0; n < 60; n++) oval(-300 + u1(RN[n] - (p.w + now * 12) / 1000) * 1000, 240 + RN[n + 70] * 50, 1.5, 1.2, n % 2 ? '#c99a68' : '#fbe6c0'); buddha(196, 116, now, { r: 13, bright: 0.9 }); person('kashyapa', 200, 252, { step: now * 3.4, lean: 0.24, nod: 0.05, h1: [14, -112], h2: [2, -110] }); }); },
    gifts({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { seat(200, 238, 0.9); put(200, 238, 1, () => { for (const x of [-74, 74]) box(x - 5, -128, 10, 128, '#a5643a', 2); S.vault(-88, 88, -126, 36, '#b9743f', '#8a4f2c'); limb([[-88, -126], [88, -126]], '#f0b451', 4); }); buddha(200, 158, now, { r: 16 }); monk('subhuti', 100, 250, { now, kneel: 1, h1: [32, -50], h2: [28, -47] }); S.bowl(133, 204, 0.8, 1); monk('kashyapa', 56, 254, { now, kneel: 1, palm: 1 }); monk('katyayana', 302, 250, { now, face: -1, kneel: 1, h1: [32, -50], h2: [28, -47] }); S.cloth(270, 203, 0.7, '#ffffff', '#dfe4ea'); monk('maudgalyayana', 346, 254, { now, face: -1, kneel: 1, h1: [30, -48], h2: [26, -46] }); put(316, 207, 0.8, () => { box(-8, -14, 16, 16, '#6fa57a', 4); box(-5, -19, 10, 6, '#f3ead9', 2); }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
