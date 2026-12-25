// 《腓利门书》，「讲成故事」的写法：一个奴隶揣着一封信，往他离开的那户人家走；写信那天的屋子，和他脚下的路，轮流出现；停在门口。
// 人物长相在 bible-stage.js 与 acts-stage.js（老年的保罗和 acts-28 一样）。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, travels, cuffs, handAt } from './acts-stage.js';

const V = (c, d, s, more) => ({ top: c, cloth: c, shade: d, sash: s, ...more });
const MORE = {
  ...ACTS_FOLK,
  onesimus: { ...FOLK.servant, ...V('#d0b68c', '#a89068', '#7a4a3a', { skin: '#9a623f', hair: '#241a1a' }) },
  guard: { ...FOLK.roman, turban: undefined, hair: '#5a4030' },
  philemon: { ...FOLK.governor, ...V('#4f7f78', '#39605a', '#e9c27a', { edge: '#e9c27a', skin: '#ad7449', hair: '#5a4636', beard: '#5a4636' }) },
  apphia: { ...FOLK.woman, ...V('#b8805f', '#925f42', '#f0d9a0', { wrap: '#ecd0b4', band: '#925f42' }) },
  archippus: { ...FOLK.john, ...V('#8a5a5f', '#6a4247', '#e9dcc0') },
  slave2: { ...FOLK.servant, ...V('#bfae8c', '#998a6b', '#6a5a48') },
};
const O = (x, o = {}) => ({ w: 'onesimus', x, y: 243, ...o });
// 保罗的屋子：看守 x 70，保罗 150，桌子 192–262，提摩太 292，阿尼西母站右边
const G = { w: 'guard', x: 66, y: 243, on: 'stool', h1: [24, -42], h2: [12, -38] };
const P = (o = {}) => ({ w: 'paulold', x: 146, y: 243, on: 'stool', h1: [22, -44], h2: [6, -40], ...o });
const TIM = (o = {}) => ({ w: 'timothy', x: 292, y: 243, f: -1, on: 'stool', h1: [36, -42], h2: [28, -38], nod: 0.3, ...o });
const JAR = (x, o = {}) => O(x, { f: -1, h1: [15, -56], h2: [12, -46], hold: 'jug', ...o });
const DINE = [['archippus', 40, 1], ['citizen2', 92, 1], ['philemon', 150, 1], ['apphia', 204, -1], ['citywoman', 300, -1], ['man2', 346, -1]].map(([w, x, f]) => ({ w, x, y: 244, f, on: 'stool', h1: [22, -52], h2: [16, -50] }));

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  road: { ...L0, z: 0.8 }, roadIn: { ...L0, z: 1.2 }, ledger: { ...L0, mine: 0, on: 0 }, ledgerLate: { ...L0, mine: 0, on: 1 }, first: { ...L0, n: 0, big: 0, end: 0, mark: 0 }, reading: { ...L0 },
  room: { ...L0, z: 0.8, sp: 0 }, roomBack: { ...L0 }, roomMid: { ...L0 }, roomEnd: { ...L0 }, guests: { ...L0 }, night: { cx: 20, cy: 140, z: 1 }, wrist: { cx: 20, cy: 150, z: 1.4 }, spill: { ...L0, sp: 0 },
  port: { ...L0, z: 0.8 }, deck: { ...L0, z: 0.8 }, dine: { ...L0, gap: 0 }, own: { ...L0, n: 5, big: 0, end: 0, mark: 0 }, pay: { ...L0, z: 1.3 }, guestroom: { ...L0 }, hand: { ...L0 }, last: { ...L0, n: 8, big: 0, end: 0, mark: 0 },
  gate: { ...L0, z: 0.75, x: 20 }, wall: { ...L0 }, door: { ...L0, li: 0.3 },
};
export const BEATS = chain(START, [
  ['阿尼西母走在路上', 'road', 7, { cx: 206, cy: 146, z: 1.05, cast: [O(200, { pack: 1, walk: 0, v: 5.4 })] }],
  ['奴隶是主人的财产', 'ledger', 9, { cx: 200, cy: 146, z: 1.12, on: 1 }],
  ['没有兵押着他', 'roadIn', 7, { cx: 204, cy: 176, z: 2.3, cast: [O(200, { walk: 0, v: 5.4, h1: [12, -66], carry: 1, roll: 1 })] }],
  ['信是一个戴锁链的老人写的', 'first', 8, { cx: 190, cy: 122, z: 1.4, n: 2 }],
  ['当着一屋子的人念出来', 'reading', 7, { cx: 196, cy: 150, z: 1.15, cast: [...['citizen2', 'citywoman', 'man2'].map((w, n) => ({ w, x: 36 + n * 40, y: 246, on: 'floor', nod: -0.1 })), { w: 'archippus', x: 176, y: 242, f: -1, h1: [24, -62], h2: [18, -58], hold: 'scroll', nod: 0.2, talk: 0 }, { w: 'philemon', x: 262, y: 243, f: -1, on: 'stool' }, { w: 'apphia', x: 308, y: 243, f: -1, on: 'stool' }, { w: 'child', x: 346, y: 244, f: -1, k: 0.7 }] }],
  ['往回数些日子', 'room', 7, { cx: 196, cy: 140, z: 0.92, cast: [G, P(), TIM({ nod: 0.1 }), JAR(356)] }],
  ['保罗手上有一条锁链', 'room', 7, { cx: 112, cy: 178, z: 1.9, cast: [G, P(), TIM(), JAR(340)] }],
  ['保罗一开头没有提他', 'room', 7, { cx: 206, cy: 168, z: 1.55, cast: [G, P({ h1: [34, -62], talk: 1 }), TIM(), JAR(340)] }],
  ['从前就是他洗的', 'guests', 7, { cx: 200, cy: 164, z: 1.35, cast: [{ w: 'philemon', x: 92, y: 240, h1: [28, -66] }, O(172, { on: 'knee', y: 245, lean: 0.4, nod: 0.25, h1: [38, -16], h2: [32, -14] }), { w: 'citizen2', x: 262, y: 242, f: -1, on: 'stool' }, { w: 'man2', x: 312, y: 242, f: -1, on: 'stool' }] }],
  ['提摩太的笔等着那个吩咐', 'roomBack', 7, { cx: 244, cy: 178, z: 2.2, cast: [G, P({ h1: [20, -46] }), TIM({ h1: [32, -52], nod: 0 }), JAR(352)] }],
  ['却宁愿凭着爱来求你', 'roomBack', 7, { cx: 158, cy: 166, z: 2.25, cast: [G, P({ h1: [30, -52], h2: [22, -50], nod: 0.12 }), TIM(), JAR(352)] }],
  ['然后，保罗说出了那个名字', 'roomMid', 7, { cx: 250, cy: 158, z: 1.35, cast: [G, P({ h1: [38, -66], h2: [6, -40] }), TIM(), JAR(348)] }],
  ['水洒了一地', 'spill', 6, { cx: 330, cy: 186, z: 2, sp: 1, cast: [G, P({ h1: [22, -44] }), TIM({ f: 1, h1: [22, -40], nod: 0 }), JAR(348, { tip: 1, nod: 0.05 })] }],
  ['保罗像是拿这个名字开了一句玩笑', 'spill', 7, { cx: 180, cy: 164, z: 1.7, cast: [G, P({ h1: [30, -66], talk: 1, lean: -0.06 }), TIM({ nod: 0.05 }), JAR(348)] }],
  ['给他披衣服', 'night', 7, { cx: 6, cy: 170, z: 1.7 }],
  ['拿布给他垫上', 'wrist', 6, { cx: 2, cy: 178, z: 2.6 }],
  ['我本来想把他留在我身边', 'roomEnd', 7, { cx: 186, cy: 160, z: 1.6, cast: [G, P({ h1: [32, -54], h2: [8, -42] }), O(206, { f: -1, y: 246, on: 'floor', nod: -0.1 }), TIM({ x: 330, h1: [20, -40], nod: 0.1 })] }],
  ['他就是我的心肝', 'roomEnd', 6, { cx: 176, cy: 170, z: 2.4, cast: [G, P({ h1: [44, -44], h2: [8, -42], lean: 0.2, nod: 0.1 }), O(206, { f: -1, y: 246, on: 'floor', nod: 0.2 }), TIM({ x: 330, h1: [20, -40], nod: 0.1 })] }],
  ['到了港口，船很多', 'port', 9, { cx: 206, cy: 142, z: 1.02 }],
  ['夜里，他坐在甲板上', 'deck', 7, { cx: 150, cy: 158, z: 1.35 }],
  ['也许他暂时离开你', 'deck', 6, { cx: 150, cy: 192, z: 2.5 }],
  ['弟兄坐在桌边吃饭', 'dine', 7, { cx: 200, cy: 152, z: 1.08, cast: [...DINE] }],
  ['会有人往旁边挪一挪', 'dine', 8, { cx: 256, cy: 168, z: 1.7, gap: 1, cast: [...DINE] }],
  ['保罗把弟兄这个词写了下去', 'first', 7, { cx: 212, cy: 146, z: 1.6, n: 4, mark: 1 }],
  ['保罗才把要求的事说出口', 'pay', 7, { cx: 176, cy: 158, z: 1.6, cast: [G, P({ h1: [36, -58], lean: 0.1, talk: 1 }), TIM(), O(346, { f: -1 })] }],
  ['阿尼西母低着头，听保罗怎么说', 'pay', 7, { cx: 316, cy: 156, z: 2, cast: [G, P({ h1: [24, -48] }), TIM(), O(346, { f: -1, nod: 0.45, h1: [12, -44], h2: [9, -42] })] }],
  ['把笔要了过去', 'pay', 6, { cx: 200, cy: 180, z: 2.2, cast: [G, P({ x: 162, h1: [44, -42], h2: [28, -40], lean: 0.24 }), TIM({ h1: [24, -46], nod: 0 }), O(346, { f: -1, nod: 0.1 })] }],
  ['我保罗亲手写在这里', 'own', 8, { cx: 204, cy: 170, z: 1.35, big: 1 }],
  ['这个人拿什么还', 'pay', 7, { cx: 130, cy: 142, z: 0.95, cast: [{ ...G, nod: -0.12 }, P({ x: 162, h1: [44, -42], h2: [28, -40], lean: 0.24 }), TIM({ h1: [24, -46], nod: 0 }), O(346, { f: -1, nod: 0.1 })] }],
  ['现在有人在账上', 'ledgerLate', 9, { cx: 212, cy: 190, z: 1.7, mine: 1 }],
  ['知道你要做的会超过我所说的', 'hand', 7, { cx: 200, cy: 158, z: 1.5, cast: [G, P({ h1: [32, -66], talk: 1 }), TIM(), O(346, { f: -1 })] }],
  ['预备一间客房', 'guestroom', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['信卷好，系上绳子', 'hand', 7, { cx: 214, cy: 164, z: 1.9, cast: [G, P({ h1: [22, -44] }), TIM({ x: 330, nod: 0 }), O(236, { f: -1, y: 244, h1: [22, -58], h2: [18, -54], hold: 'roll' })] }],
  ['山坡下面，就是那道院墙', 'gate', 8, { cx: 206, cy: 142, z: 0.95, x: 74 }],
  ['狗先认出了他', 'gate', 7, { cx: 150, cy: 196, z: 2.1, x: 96, dog: 1 }],
  ['墙里有人说话', 'wall', 7, { cx: 250, cy: 150, z: 1.4, m: 0 }],
  ['现在转身，还来得及', 'wall', 6, { cx: 150, cy: 146, z: 0.92, m: 1 }],
  ['抹平了压弯的那一角', 'last', 8, { cx: 190, cy: 196, z: 1.5, end: 1 }],
  ['算不算他呢', 'door', 6, { cx: 190, cy: 160, z: 1.7, m: 0 }],
  ['阿尼西母敲了门', 'door', 5, { cx: 226, cy: 152, z: 2.1, m: 1 }],
  ['脚步声过来了', 'door', 9, { cx: 214, cy: 158, z: 1.25, m: 2, li: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, bush, tree, wash, oil } = S, { mix, tone } = A, cuff = cuffs(S);
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, board, road, wrapN } = T, room = T.room;
  T.HOLD.jug = (x, y) => jar(x, y + 22, 0.8);
  const prevOf = (X) => { const q = BEATS[BEATS.indexOf(X.B) - 1]; return q?.set === X.B.set ? q.p.cast : null; };
  /** 这一刻某个人的左手在哪（照 play 的过渡算），锁链好跟着手走 */
  const wristOf = (X, w) => { const a = X.B.p.cast.find((q) => q.w === w), q = prevOf(X)?.find((z) => z.w === w) ?? a, d = Math.abs(a.x - q.x), far = d > 5, t = cl(d / 62, 0.9, 4.6), m = far ? lerp(cl(X.s / t), ramp(X.s, 0, t), 0.5) : 1, u = ramp(X.s, far ? t * 0.75 : 0, (far ? t * 0.75 : 0) + 0.9), L = (k, z) => lerp(q[k] ?? z, a[k] ?? z, u); return handAt(lerp(q.x, a.x, m), a.y, [lerp(q.h2[0], a.h2[0], u), lerp(q.h2[1], a.h2[1], u)], { face: a.f ?? 1, sit: 1, seat: 27, lean: L('lean', 0), o: -4 }); };

  /** 保罗租来的屋子（和 acts-28 同一间）。nt 0 白天 1 夜里 */
  const cellBack = (v, now, nt = 0) => {
    const dm = (c) => mix(c, '#1b1838', nt * 0.6); wash([dm('#c9a578'), dm('#d9b98c')], -140, 240);
    lens(v, 1, () => {
      box(-1600, -300, 3600, 540, dm('#d9b98c')); box(-1600, 186, 3600, 54, dm('#a8503f')); limb([[-1600, 184], [2000, 184]], dm('#f0dcb4'), 3); box(-1600, 238, 3600, 900, dm('#a07a58')); for (let n = -20; n < 30; n++) limb([[n * 60, 240], [n * 60 + (n * 60 - 200) * 0.5, 400]], dm('#8a6646'), 1.6); for (const y of [262, 300]) limb([[-1600, y], [2000, y]], dm('#8a6646'), 1.6);
      box(-1600, -300, 3600, 276, dm('#7a563c')); for (let n = -14; n < 24; n++) box(n * 92 - 8, -26, 15, 22, dm('#6b452f'), 2);
      box(64, 74, 64, 62, dm('#7a563c'), 2); box(70, 80, 52, 50, nt > 0.5 ? '#1a2350' : '#bfe0e6', 1); if (nt > 0.5) for (let n = 0; n < 6; n++) oval(76 + RN[n] * 40, 84 + RN[n + 9] * 38, 1.1, 1.1, '#fff'); for (const x of [83, 96, 109]) limb([[x, 80], [x, 130]], dm('#7a563c'), 2.4);
      if (nt < 0.5) fade(0.42, () => { poly([[186, 76], [242, 76], [226, 170], [170, 170]], '#fff0c0'); poly([[150, 242], [214, 242], [190, 300], [110, 300]], '#fff0c0'); });
      limb([[200, 118], [292, 118]], dm('#6b4a32'), 5); for (const [x, y] of [[206, 107], [238, 107], [222, 98]]) { limb([[x - 4, y + 4], [x + 32, y + 4]], dm('#8a5a34'), 2.4); box(x, y, 28, 8, dm('#eedfb8'), 3); limb([[x + 14, y], [x + 14, y + 8]], dm('#a8503f'), 2); } jar(281, 116, 0.6, dm('#b8683c'));
      box(-74, 214, 92, 9, dm('#6b4a32'), 2); box(-72, 204, 88, 11, dm('#e6d6b4'), 4); box(-72, 199, 24, 10, dm('#f3e9d2'), 4); for (const x of [-68, 12]) limb([[x, 222], [x, 240]], dm('#6b4a32'), 5);
      box(392, 104, 72, 138, dm('#6b4a32')); box(399, 111, 58, 131, dm('#8a5a38')); for (const x of [414, 428, 442]) limb([[x, 113], [x, 240]], dm('#6f452c'), 1.6);
    });
  };
  const spear = () => { limb([[40, 243], [40, 120]], '#d8b777', 2.6); poly([[40, 106], [35, 122], [45, 122]], '#dfe6ea'); };
  const desk = (paper = 1) => { for (const x of [198, 252]) box(x, 210, 6, 33, '#5f412c'); box(190, 205, 76, 7, '#8a5f40', 2); limb([[191, 206], [265, 206]], '#b98a5a', 1.6); if (paper) { poly([[222, 204], [258, 204], [262, 200], [226, 200]], '#f6ebcb'); } oval(204, 203, 5, 3, '#2a1e22'); };
  const cell = (X) => {
    const { now, p, B } = X, v = cam(p, now); cellBack(v, now); lens(v, 1, () => {
      spear(); const c = B.p.cast, w = prevOf(X); const front = c.filter((a) => a.w === 'onesimus'), rest = c.filter((a) => a.w !== 'onesimus'); play(X, rest, w); desk();
      const a = wristOf(X, 'guard'), b = wristOf(X, 'paulold'); A.chainOf(a[0], a[1], b[0], b[1], 13, '#9aa0aa'); cuff(a[0], a[1]); cuff(b[0], b[1]);
      play(X, front, w);
      const o = front[0]; if (p.sp > 0.01 && o) { const u = ramp(X.s, 0.9, 2.2) * (B.p.cast.some((q) => q.tip) ? 1 : 0), k = p.sp; oval(322, 250, 40 * Math.max(u, k > 0.98 && !u ? 1 : 0), 6 * Math.max(u, k > 0.98 && !u ? 1 : 0), 'rgba(150,200,216,.85)'); oval(316, 249, 20 * u, 2, 'rgba(240,250,250,.7)'); if (u > 0 && u < 1) for (let n = 0; n < 12; n++) { const q = wrapN(X.s * 1.8 + n / 12, 1); oval(326 - q * 9 + RN[n] * 5, 188 + q * 60, 2.2, 3.6, '#a9d3dc'); } }
    });
  };

  // ── 纸 ──
  const scrawl = (x0, y, seed, w, col = 'rgba(74,48,40,.82)', lw = 1.7, amp = 2.4) => { for (let x = x0, n = 0; x < x0 + w; n++) { const l = (9 + RN[(n * 3 + seed * 17) % 590] * 16) * (amp / 2.4); g.beginPath(); g.moveTo(x, y); for (let q = 0; q <= l; q += 3) g.lineTo(x + q, y + Math.sin(q * 1.4 * (2.4 / amp) + n * 2 + seed) * amp * (0.5 + RN[(n + q) % 300])); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); x += l + 6; } };
  const arm = (x, y, wob, sleeve, skin, iron) => { limb([[x + 2, y + wob], [x + 26, y - 34 + wob]], '#5a3d2c', 3.4); limb([[x + 126, y + 100], [x + 56, y + 38 + wob * 0.5]], sleeve, 38); limb([[x + 66, y + 46], [x + 38, y + 12 + wob]], skin, 19); if (iron) { limb([[x + 68, y + 32], [x + 48, y + 54]], '#565b66', 12); limb([[x + 67, y + 31], [x + 47, y + 53]], '#a9afb9', 4); A.chainOf(x + 50, y + 56, x - 96, y + 120, 16, '#8f949c'); } oval(x + 26, y + 2 + wob, 15, 11, skin, 0.7); limb([[x + 24, y - 4 + wob], [x + 12, y - 14 + wob]], skin, 7); };
  const LINES = [150, 172, 168, 176, 160, 150, 172, 96];
  /** 信纸近看。n 提摩太写到第几行；big 保罗亲手写的那一行；mark 弟兄那个词；end 最后一句 */
  const paper = ({ now, p, s, B }) => {
    const v = cam(p, now), out = B.set === 'last'; wash(out ? ['#8a6a5a', '#b98a68'] : ['#241a2c', '#4a3038']); lens(v, 1, () => {
      if (out) { flat(-900, '#b89468'); for (let n = 0; n < 60; n++) oval(-200 + RN[n] * 800, -60 + RN[n + 70] * 420, 9, 3, 'rgba(110,80,50,.2)'); } else { box(-1600, -900, 3600, 2100, '#8a5b3c'); for (let n = -12; n < 18; n++) limb([[-1600, 74 + n * 27], [1900, 70 + n * 28]], '#784c31', 2); glow(60, 40, 330, 0.7, '255,214,140'); }
      poly([[94, 62], [306, 62], [310, 262], [90, 262]], 'rgba(40,22,26,.3)'); box(92, 56, 210, 202, '#f3e6c4', 2); box(92, 56, 210, 6, '#e2d0a2');
      if (out) { const u = ramp(s, 0.8, 2.6); poly([[302, 258], [302 - 40 * (1 - u) - 4, 258], [302, 218 + 36 * u]], '#b89468'); poly([[302 - 40 * (1 - u) - 4, 258], [302, 218 + 36 * u], [302 - 34 * (1 - u) - 4, 224 + 30 * u]], '#dcc694'); const t = Math.sin(now * 2) * 3 * u, q = '#9a623f'; limb([[420, 330], [340, 268 + t]], q, 26); oval(318, 252 + t, 18, 14, q, 0.6); for (let n = 0; n < 4; n++) limb([[312 - n * 4, 244 + n * 6 + t], [288 - n * 3, 238 + n * 7 + t]], q, 8); limb([[-10, 330], [62, 250]], q, 26); oval(80, 236, 17, 14, q, -0.5); limb([[84, 230], [104, 218]], q, 9); }
      g.save(); g.beginPath(); g.rect(92, 56, 206, 200); g.clip(); const own = B.set === 'own' || out;
      for (let n = 0; n < 8; n++) { const y = own ? 76 + n * 14 + (n > 4 ? 40 : 0) : 80 + n * 21, q = cl(p.n - n); if (q <= 0 || (own && !out && n > 4)) continue; g.save(); g.beginPath(); g.rect(100, y - 9, LINES[n] * q + 4, 18); g.clip(); scrawl(106, y, n + 2, LINES[n] - 8); g.restore(); }
      if (own) { const q = out ? 1 : ramp(s, 0.4, 5.4) * p.big; g.save(); g.beginPath(); g.rect(96, 136, 196 * q, 52); g.clip(); scrawl(108, 158, 9, 160, '#4a2c26', 3.2, 6.4); g.restore(); }
      if (p.mark > 0.02) { glow(224, 143, 40, 0.6 * p.mark, '255,196,90'); limb([[200, 152], [246, 151]], `rgba(184,86,63,${p.mark})`, 2.2); }
      if (p.end > 0.02) glow(152, 214, 90, 0.4 * p.end, '255,206,110'); g.restore();
      if (B.set === 'own') { const q = ramp(s, 0.4, 5.4) * p.big; arm(104 + 178 * q, 160 + Math.sin(now * 7) * 3, 0, '#8f6a3f', '#a26a44', 1); } else if (!out) { const wr = !(p.mark > 0.3), nn = Math.min(7, Math.floor(p.n)); arm(wr ? 118 + (p.n - nn) * 150 : 300, wr ? 80 + nn * 21 : 190, wr && s < B.dur - 0.5 ? Math.sin(now * 9) * 2.4 : 0, '#8fb8b0', '#b57c55', 0); }
      if (!out) put(350, 92, 1, () => { oval(0, 0, 17, 7, '#4a3a3a'); oval(0, -4, 14, 5, '#1a1420'); });
    });
  };

  // ── 账本：一行牛，一行田，一行人 ──
  const strokes = (x, y, n, c = '#5a3a30') => { for (let q = 0; q < n; q++) limb([[x + q * 9, y - 9], [x + q * 9 - 1, y + 8]], c, 2.4); };
  const fig = (x, y, k, c, hair, beard) => put(x, y, k, () => { poly([[-7, -20], [7, -20], [10, 12], [-10, 12]], c); limb([[-7, -18], [-12, -2]], c, 4); limb([[7, -18], [12, -2]], c, 4); oval(0, -28, 6.4, 7.4, '#9a623f'); poly([[-7, -27], [-6, -35], [1, -38], [7, -34], [7, -29], [0, -32]], hair); if (beard) poly([[-5, -25], [6, -25], [4, -15], [0, -12], [-3, -16]], beard); });
  const ledger = ({ now, p, s }) => {
    const v = cam(p, now); wash(['#3a2a30', '#5a4038']); lens(v, 1, () => {
      box(-1600, -900, 3600, 2100, '#7a5138'); for (let n = -12; n < 18; n++) limb([[-1600, 70 + n * 30], [1900, 74 + n * 30]], '#6b4430', 2); glow(330, 40, 300, 0.5, '255,214,140');
      poly([[76, 48], [338, 48], [344, 262], [72, 262]], 'rgba(30,16,20,.35)'); box(74, 42, 260, 214, '#eedfb8', 2); for (const y of [92, 142, 192]) limb([[84, y], [324, y]], '#c9b384', 1.6); limb([[236, 50], [236, 248]], '#c9b384', 1.6); const a = (n) => ramp(p.on * 4, n, n + 1);
      fade(a(0), () => { put(140, 80, 0.9, () => { limb([[-26, -26], [-18, -14]], '#efe6d2', 5); limb([[26, -26], [18, -14]], '#efe6d2', 5); poly([[-18, -20], [18, -20], [14, 0], [9, 10], [-9, 10], [-14, 0]], '#8f6c4a'); oval(0, 6, 10, 6, '#c9a680'); oval(-20, -12, 7, 4, '#8f6c4a', 0.3); oval(20, -12, 7, 4, '#8f6c4a', -0.3); oval(-7, -8, 2, 2, '#2a1a1a'); oval(7, -8, 2, 2, '#2a1a1a'); }); strokes(256, 68, 6); });
      fade(a(1), () => { for (let n = 0; n < 7; n++) { const x = 112 + n * 10; limb([[x, 134], [x + 1, 110]], '#b08a3a', 2.4); oval(x + 1, 107, 3, 7, '#d8a83e'); } limb([[104, 135], [182, 135]], '#7a5a34', 4); strokes(256, 118, 4); });
      fade(a(2), () => { for (const [x, c] of [[122, '#b8683c'], [146, '#d9a35c'], [170, '#b8683c']]) jar(x, 187, 1, c); strokes(256, 168, 5); });
      fade(a(3), () => { const m = p.mine; fig(lerp(142, 172, m), 232, 0.9, '#c9ae82', '#241a1a'); if (m > 0.02) { glow(124, 220, 50, 0.5 * m, '255,196,90'); fade(m, () => { fig(lerp(92, 126, m), 230, 1.06, '#8f6a3f', '#cfc6b4', '#cfc6b4'); }); } strokes(256, 218, 3); });
    });
  };

  // ── 腓利门的家 ──
  const HOUSE = { wall: '#cdb08e', base: '#5f7a72', rug: '#8f4a3c' };
  const dog = (x, y, k, now, f = 1) => put(x, y, k, () => { const w = Math.sin(now * 14) * 7, c = '#b98a54', d = '#946a3c'; limb([[-17, -17], [-27, -29 + w * 0.3], [-29 + w, -38]], c, 4); for (const [u, o] of [[-12, 0], [10, 1.6]]) limb([[u, -13], [u + Math.sin(now * 9 + o) * 4, 0]], d, 4.4); for (const [u, o] of [[-8, 3], [14, 4.4]]) limb([[u, -13], [u + Math.sin(now * 9 + o) * 4, 0]], c, 4.4); oval(0, -17, 19, 8, c); limb([[14, -20], [22, -30]], c, 8); oval(25, -33, 8, 6.6, c); limb([[28, -32], [36, -30]], c, 6); oval(37.4, -31, 2, 2, '#2a1a1a'); poly([[20, -37], [16, -26], [23, -30]], d); }, 0, f);
  /** 院子外面：一道墙，一扇木门，墙里的房顶。dusk */
  const yardWall = (v, now, near = 0) => { sky('dusk', v, now, { sun: [70, 118, 17], hills: ['#8f6a80', '#7f6a62'], y: 186 }); const t = (c) => tone(c, 'dusk'); lens(v, 0.75, () => { flat(208, t('#b9a06c')); for (let n = 0; n < 9; n++) if (n % 3) bush(-420 + n * 110, 216, 0.9, t('#7d8f5a')); else tree(-420 + n * 110, 218, 0.6, t('#6f8a5a'), t('#5a7348')); });
    lens(v, 1, () => { flat(226, t('#cdb083')); const X = 236; box(X + 50, 58, 210, 120, t('#e6d3ae')); poly([[X + 36, 62], [X + 62, 34], [X + 250, 34], [X + 276, 62]], t('#c06a48')); for (const x of [X + 84, X + 150, X + 216]) { box(x, 82, 22, 28, '#ffcb78', 2); limb([[x + 11, 82], [x + 11, 110]], t('#7a563c'), 2); } glow(X + 160, 96, 130, 0.35); tree(X + 30, 180, 1.1, t('#7a8f5a'), t('#62774a')); box(X - 40, 124, 1500, 108, t('#dcc6a0')); box(X - 46, 116, 1512, 11, t('#c06a48'), 1); for (let n = 0; n < 22; n++) box(X - 30 + RN[n] * 380, 136 + RN[n + 30] * 84, 16, 3, 'rgba(90,50,50,.2)', 1); box(X + 30, 134, 66, 98, t('#a98a64'), 2); box(X + 37, 142, 52, 90, t('#7a4f34')); for (const x of [X + 50, X + 63, X + 76]) limb([[x, 144], [x, 230]], t('#5f3b28'), 1.8); limb([[X + 38, 164], [X + 88, 164]], t('#5f3b28'), 4); limb([[X + 38, 210], [X + 88, 210]], t('#5f3b28'), 4); if (near) glow(X + 63, 186, 40, 0.2); poly([[-900, 330], [150, 240], [X + 40, 234], [X + 90, 234], [240, 262], [120, 330]], t('#e0c898')); }); };

  return {
    /** 走路，地往后退 */
    road(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'day', ground: '#d3b987' }); lens(v, 1, () => play(X)); },
    roadIn(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'day', ground: '#d3b987' }); lens(v, 1, () => { play(X); const b = Math.abs(Math.cos(now * 5.4)) * 1.6; A.scroll(214, 243 - 68 - b, 0.62, 0, 0.5); oval(212, 243 - 65 - b, 4.2, 4.2, '#9a623f'); }); },
    ledger, ledgerLate: ledger, first: paper, own: paper, last: paper,
    /** 腓利门家里：有人念信 */
    reading(X) { const { now, p } = X, v = cam(p, now); room(v, now, { time: 'day', ...HOUSE, door: 420, wins: [70, 230], shelf: null }); lens(v, 1, () => play(X)); },
    room: cell, roomBack: cell, roomMid: cell, roomEnd: cell, spill: cell, pay: cell, hand: cell,
    guests(X) { const { now, p } = X, v = cam(p, now); room(v, now, { time: 'day', ...HOUSE, door: 30, wins: [150, 330], shelf: 'jar' }); lens(v, 1, () => { play(X); T.HOLD.basin(226, 236); for (let n = 0; n < 3; n++) { const u = wrapN(now * 0.9 + n / 3, 1); oval(216 + n * 5, 222 + u * 9, 1.6, 2.4, `rgba(190,226,236,${1 - u})`); } jar(136, 243, 1); }); },
    /** 夜里：老人咳醒了，有人给他披衣服 */
    night: (X) => bedside(X, 0), wrist: (X) => bedside(X, 1),
    /** 港口：船很多 */
    port({ now, p, s }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a5a9b8', '#98a08c'], sun: [330, 30, 15], y: 176 }); lens(v, 0.5, () => { S.sea(0, now, { base: 178, c: '#5fa3ba' }); A.bigship(60, 186, 0.3, { sail: 1, now }); A.bigship(330, 184, 0.26, { sail: 1, now }); });
      lens(v, 0.8, () => { S.sea(1, now, { base: 182, c: '#4b92ac' }); A.bigship(-60, 206, 0.56, { sail: 0.05, now }); A.bigship(420, 206, 0.5, { sail: 0.6, now }); });
      lens(v, 1, () => { S.sea(2, now, { base: 188, c: '#3b7f9c' }); const u = ramp(s, 1.6, 7.6), x = lerp(74, 222, u), y = x < 146 ? 240 : lerp(238, 196, cl((x - 146) / 64)), o = u > 0 && u < 1, man = () => { T.pack(x, y, 1, 1); person('onesimus', x, y, { step: o ? now * 5.4 : null }); }; if (x > 196) man(); A.bigship(268, 214 + Math.sin(now) * 1.4, 0.92, { sail: 0.12, now, rot: Math.sin(now * 0.8) * 0.006 }); S.sea(4, now, { base: 184, c: '#2f6c88' }); poly([[-1500, 236], [168, 236], [168, 900], [-1500, 900]], '#cdb78f'); box(-1500, 236, 1668, 7, '#e6d6b2'); for (let n = -20; n < 5; n++) limb([[n * 40, 243], [n * 40, 330]], 'rgba(100,70,50,.2)', 1.6); for (let n = 0; n < 8; n++) limb([[-400 + n * 76, 264 + (n % 2) * 24], [-340 + n * 76, 264 + (n % 2) * 24]], 'rgba(100,70,50,.2)', 1.6); poly([[146, 236], [252, 196], [252, 202], [146, 243]], '#8a5a34'); A.crowd(-160, 60, 234, 9, now, { k: 1.3, seed: 12, spread: 3 }); jar(24, 240, 1.2); jar(44, 241, 1); box(-30, 212, 40, 28, '#8a6440', 2);
        if (x <= 196) man();
      });
    },
    deck({ now, p, s, B }) { const v = cam(p, now), near = B.at.startsWith('也许'); A.deck(v, now, { time: 'night', sail: 1, crew: () => { oil(82, 236, 1, now); person('seaman', 330, 232, { face: 1, k: 0.9, h1: [22, -52] }); const h = [18, -52]; person('onesimus', 140, 238, { sit: 1, seat: 12, nod: near ? 0.32 : 0.1, h1: h, h2: [14, -48] }); A.scroll(157, 187, 0.7, 0, 0.4); oval(156, 189, 4, 4, '#9a623f'); glow(120, 206, 70, 0.3); } }); },
    /** 那张桌子：坐着的和站着的 */
    dine(X) { const { now, p, B } = X, v = cam(p, now), G1 = p.gap; room(v, now, { time: 'night', lit: 1, ...HOUSE, door: 440, wins: [96, 300], shelf: null, rug: null }); lens(v, 1, () => {
      person('slave2', 18, 238, { h1: [24, -56], h2: [18, -54] }); oval(43, 180, 13, 4, '#b8683c'); person('onesimus', 248, 238, { face: B.p.gap ? 1 : -1, h1: [24, -56], h2: [18, -54], nod: 0.2 * G1 }); const bx = B.p.gap ? 273 : 223; oval(bx, 180, 13, 4, '#b8683c'); for (const u of [-5, 1, 6]) oval(bx + u, 177, 3.6, 3.4, '#d9a35c');
      const e = 22 * G1; play({ ...X, s: 9 }, B.p.cast.map((a) => ({ ...a, x: a.x + (a.x > 250 ? e : a.x > 180 ? -e * 0.6 : 0) })), null); if (G1 > 0.02) { glow(252, 196, 60, 0.5 * G1, '255,226,150'); }
      board(0, 392, now, { dk: 0.15, food: 1 }); oil(120, 200, 1.1, now); if (G1 > 0.3) fade(G1, () => { oval(256, 199, 13, 4, '#d9a35c'); oval(256, 198, 10, 2.6, '#8f4a2a'); }); }); },
    /** 预备好的客房：一张空床，一盏灯，窗外的路 */
    guestroom({ now, p }) { const v = cam(p, now); room(v, now, { time: 'dusk', lit: 0.8, ...HOUSE, door: 20, wins: [330], shelf: null }); lens(v, 1, () => { box(150, 210, 130, 10, '#6b4a32', 3); for (const x of [156, 272]) limb([[x, 218], [x, 243]], '#6b4a32', 6); box(152, 198, 126, 14, '#e9dcc0', 5); box(154, 189, 34, 12, '#f6eeda', 5); box(214, 197, 64, 15, '#4f7f78', 4); box(306, 206, 34, 6, '#8a5f40', 2); limb([[323, 212], [323, 243]], '#6b4a32', 5); oil(320, 206, 1, now); jar(118, 243, 1); }); },
    gate({ now, p, s, B }) { const v = cam(p, now); yardWall(v, now); lens(v, 1, () => { const d = B.p.dog, go = d ? ramp(s, 0, 0.6) < 1 : s < 3.4, x = p.x; if (d) { const u = ramp(s, 0.2, 1.8); dog(lerp(260, 148, u), 244, 1.05, now, -1); person('onesimus', x, 243, { lean: 0.42 * u, nod: 0.2 * u, h1: [lerp(8, 40, u), lerp(-40, -36, u)] }); } else { T.pack(x, 243, 1, 1); person('onesimus', x, 243, { step: go ? now * 5 : null }); } }); },
    /** 墙外听见墙里的声音；m 1 回头望来的路 */
    wall({ now, p, s, B }) { const v = cam(p, now), m = B.p.m; yardWall(v, now, 1); lens(v, 1, () => { if (!m) { for (const [wx, o] of [[320, 0], [386, 2]]) { g.save(); g.beginPath(); g.rect(wx, 82, 22, 28); g.clip(); const q = Math.sin(now * 2.2 + o) * 1.4, d = '#7a3f34', f = o ? -1 : 1; oval(wx + 11 + q, 94, 5, 6, d); poly([[wx + 2 + q, 112], [wx + 5 + q, 101], [wx + 17 + q, 101], [wx + 20 + q, 112]], d); limb([[wx + 11 + f * 5, 106], [wx + 11 + f * 9, 99 - q * 2]], d, 2.6); g.restore(); } } const u = ramp(s, 0.4, 1.4); person('onesimus', 164, 243, { face: m && s > 0.8 ? -1 : 1, lean: m ? 0 : 0.12 * u, nod: 0, h1: m ? [10, -44] : [14, -48] }); dog(218, 245, 1, now * (m ? 0.4 : 1), m ? -1 : 1); if (m) { const f = (k) => poly([[-900, 330], [150, 240], [150, 246], [-700, 380]], `rgba(255,214,150,${k})`); f(0.25 * u); } }); },
    /** 门前。m 0 站着 1 敲门 2 里面有人来了；li 门缝里的光 */
    door({ now, p, s, B }) {
      const v = cam(p, now), m = B.p.m, t = (c) => tone(c, 'dusk'); wash([t('#dcc6a0'), t('#cdb48c')]); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, t('#dcc6a0')); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -60 + RN[n + 40] * 270, 26, 4, 'rgba(90,50,50,.16)', 1); box(-1600, 186, 3600, 50, t('#a8705a')); box(-1600, 234, 3600, 900, t('#cdb083')); for (let n = 0; n < 24; n++) oval(-300 + RN[n + 9] * 1000, 250 + RN[n + 50] * 60, 8, 2, 'rgba(100,60,50,.2)');
        const X = 262, sh = 1.4 * Math.sin(now * 40) * (m === 1 ? Math.max(0, Math.sin(cl((s - 0.8) / 1.6) * Math.PI * 3)) * 0.6 : 0); box(X - 60, 62, 134, 176, t('#a98a64'), 3); box(X - 66, 52, 146, 14, t('#c9ad82'), 2); box(X - 48, 76, 110, 162, t('#7a4f34')); for (let n = 1; n < 5; n++) limb([[X - 48 + n * 22, 78], [X - 48 + n * 22, 236]], t('#5f3b28'), 2); for (const y of [104, 208]) { limb([[X - 46 + sh, y], [X + 60 + sh, y]], t('#5a3a28'), 7); for (let n = 0; n < 5; n++) oval(X - 40 + n * 24, y, 2.4, 2.4, '#8a8590'); } g.beginPath(); g.arc(X + 42, 156, 7, 0, 6.283); g.strokeStyle = '#8a8590'; g.lineWidth = 3; g.stroke();
        const L = p.li; box(X - 48, 234, 110, 5, '#ffcb78'); limb([[X - 49, 78], [X - 49, 236]], `rgba(255,203,120,${L})`, 3.2); glow(X, 238, 120, 0.5 * L); if (m === 2) { const w = Math.max(0, 120 - s * 26) * (s < 4 ? 1 : 0); const fx = X + 10 + w + Math.sin(now * 5) * 3; for (const u of [-9, 9]) box(fx + u - 5 > X - 48 ? Math.min(fx + u - 5, X + 52) : X - 48, 234, 10, 5, '#4a2a22'); poly([[X - 48, 240], [X + 62, 240], [X + 80, 330], [X - 130, 330]], `rgba(255,203,120,${0.28 * L})`); }
        jar(382, 240, 1.3, t('#b8683c')); bush(382, 206, 0.8, t('#6f8a5a'));
        const k = m === 1 ? Math.sin(cl((s - 0.8) / 1.6) * Math.PI * 6) * 4 : 0; person('onesimus', m === 1 ? 186 : 176, 246, { k: 1.12, nod: m === 0 ? 0.28 : 0.02, breath: Math.sin(now * 1.6) * 0.8, h1: m === 0 ? [18, -56] : m === 1 ? [36 + k, -76] : [14, -52], h2: m === 0 ? [14, -50] : [12, -50] }); if (m === 0) A.scroll(198, 182, 0.7, 0.2, 0.2); else A.scroll(192, 188, 0.7, 0, 0.5);
      });
    },
  };
  function bedside({ now, p, s }, close) {
    const v = cam(p, now); cellBack(v, now, 1); lens(v, 1, () => {
      oil(40, 200, 1, now); box(26, 200, 28, 5, '#6b4a32', 1); limb([[40, 204], [40, 241]], '#6b4a32', 4); glow(20, 170, 130, 0.35);
      person('guard', 104, 243, { face: 1, sit: 1, seat: 27, nod: 0.5, lean: 0.2, h1: [22, -36], h2: [14, -34] }); box(88, 219, 26, 5, '#5a3d2c', 2); for (const x of [92, 110]) box(x, 223, 4, 20, '#4a3226');
      const o = { sit: 1, seat: 30, lean: close ? 0.06 : 0.22 + Math.max(0, Math.sin(now * 5)) * 0.05 * (s < 2 ? 1 : 0.2), nod: 0.14, h1: close ? [32, -48] : [20, -50], h2: [20, -44] }; const u = ramp(s, 0.5, 2.2);
      if (!close) { person('paulold', -14, 243, o); poly([[-32, 190], [-28, 172], [-16, 167], [-4, 172], [-2, 188], [-6, 214], [-34, 216]].map(([x, y]) => [x - 26 * (1 - u), y - 14 * (1 - u)]), '#5f6f8f'); limb([[-28, 170], [-32, 212]].map(([x, y]) => [x - 26 * (1 - u), y - 14 * (1 - u)]), '#4a5874', 3); person('onesimus', -62, 243, { lean: 0.24, nod: 0.15, h1: [lerp(34, 44, u), -68], h2: [lerp(28, 36, u), -62] }); }
      else { person('paulold', -14, 243, o); poly([[-32, 190], [-29, 174], [-19, 168], [-9, 172], [-8, 188], [-12, 214], [-34, 216]], '#5f6f8f'); limb([[-29, 174], [-19, 168], [-9, 172]], '#5f6f8f', 5); person('onesimus', 58, 244, { face: -1, sit: 0.46, seat: 16, lean: 0.24, nod: 0.3, h1: [38, -46], h2: [36, -40] }); limb([[54, 238], [82, 239]], '#8a7250', 10); }
      const w = handAt(-14, 243, close ? o.h1 : o.h2, { ...o, o: close ? 5 : -4 }), a = handAt(104, 243, [14, -34], { sit: 1, seat: 27, lean: 0.2, o: -4 }); A.chainOf(w[0], w[1] + 2, a[0], a[1], close ? 34 : 22, '#9aa0aa'); cuff(w[0], w[1]); if (close) { limb([[w[0] - 11, w[1] + 1], [w[0] - 5, w[1]]], '#f3ead6', 10 * ramp(s, 0.6, 2)); limb([[w[0] - 6, w[1] + 5], [w[0] + 2 + Math.sin(now * 2) * 2, w[1] + 15]], '#f3ead6', 2.6); }
    });
  }
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
