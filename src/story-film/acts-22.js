// 《使徒行传》第 22 章，「讲成故事」：保罗站在营房的台阶上，把自己从前的事讲给要打死他的人听；他们一直听着，直到听见「外族人」。往事一段一段演成小场面，耶稣只有光和声音。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, BARRACKS_FOLK, COUNCIL, COUNCIL_FOLK, V, actsStage, barracks, councilOf, fortress, handAt, headAt, landing, roomSet } from './acts-stage.js';
import { RN, chain } from './people.js';

const W3 = (n, m) => ((n % m) + m) % m;
const C = { cx: 200, cy: 146, z: 1 }, LAND = { ...C, face: -1, talk: 1, hand: 0, up: 0.5, dust: 0, point: 0, wonder: 0 }, QUIET = { ...LAND, up: 0 };
const START = {
  land: { ...LAND, up: 0.55, hand: 1 }, landA: QUIET, landC: QUIET, landD: QUIET, landE: QUIET,
  study: { ...C, cx: 150 }, raid: { ...C, x: -30 }, letters: { ...C, give: 0 }, road: { ...C, x: 40, lit: 0, fall: 0 }, back: { ...C, ask: 0 }, blind: { ...C, x: 150 }, lane: { ...C, x: -60 }, inn: { ...C, ax: -20, see: 0, light: 0, reach: 0 }, eyes: { ...C, open: 0 }, innB: { ...C, ax: 196, see: 1, light: 0, reach: 0 }, water: { ...C, up: 0 },
  shrine: { ...C, on: 0, plead: 0, send: 0 }, shrineB: { ...C, on: 1, plead: 0.4, send: 0 }, cloaks: { ...C, drop: 0, near: 0 },
  post: { ...C, tie: 0, turn: 0, cent: 0 }, strap: { ...C }, iron: { ...C, off: 0 }, postB: { ...C, tie: 1, turn: 1, cent: 1, tx: 420, back: 0, dim: 0, purse: 0 }, free: { ...C, off: 0 }, hall: { ...C, px: -60, riot: 0 },
};
export const BEATS = chain(START, [
  ['请听我现在向你们作的申辩', 'land', 6, { up: 0.3, hand: 0.4, cx: 226, cy: 146, z: 0.98 }],
  ['他们自己的话', 'land', 6, { up: 0.12, hand: 0, cx: 130, cy: 196, z: 1.7 }],
  ['底下更安静了', 'land', 6, { up: 0, cx: 334, cy: 112, z: 1.7 }],
  ['生在基利家的大数', 'land', 5, { cx: 290, cy: 104, z: 2.5 }],
  ['坐在老师迦玛列的脚边', 'study', 8, { cx: 196, cy: 172, z: 1.45 }],
  ['像你们大家今天一样', 'landA', 6, { cx: 190, cy: 160, z: 1.15 }],
  ['无论男女都捆起来关进监牢', 'raid', 7, { x: 90, cx: 200, cy: 158, z: 1.15 }],
  ['耶路撒冷的抓完了', 'letters', 7, { give: 1, cx: 262, cy: 160, z: 1.5 }],
  ['那天大约中午', 'road', 7, { x: 170, cx: 200, cy: 146, z: 1 }],
  ['忽然有大光从天上', 'road', 6, { lit: 1, cx: 196, cy: 130, z: 1.15 }],
  ['扫罗，扫罗', 'road', 7, { fall: 1, cx: 176, cy: 186, z: 1.9 }],
  ['我是拿撒勒人耶稣', 'road', 7, { cx: 190, cy: 124, z: 1 }],
  ['看得见那光', 'back', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['主啊，我该做什么', 'back', 6, { ask: 1, cx: 200, cy: 176, z: 2 }],
  ['被人牵着手', 'blind', 7, { x: 262, cx: 210, cy: 148, z: 1.05 }],
  ['城里有个人叫亚拿尼亚', 'lane', 7, { x: 170, cx: 196, cy: 164, z: 1.3 }],
  ['特意停了一停', 'landC', 5, { hand: 0.7, cx: 306, cy: 106, z: 1.85 }],
  ['脚步声进了屋', 'inn', 7, { ax: 196, cx: 222, cy: 170, z: 1.55 }],
  ['我抬头看见了他', 'eyes', 7, { open: 1 }],
  ['祖先的上帝选定了他', 'innB', 7, { light: 1, cx: 232, cy: 158, z: 1.35 }],
  ['现在你还等什么', 'innB', 6, { light: 0.4, reach: 1, cx: 234, cy: 178, z: 2.2 }],
  ['他就起来了', 'water', 7, { up: 1, cx: 206, cy: 150, z: 1.35 }],
  ['指了指身后的圣殿', 'landD', 6, { point: 1, cx: 196, cy: 128, z: 1.05 }],
  ['在圣殿里祷告，忽然出了神', 'shrine', 8, { on: 1, cx: 186, cy: 156, z: 1.2 }],
  ['他没有马上走', 'shrine', 6, { plead: 1, cx: 150, cy: 176, z: 1.9 }],
  ['他又说起了司提反', 'cloaks', 8, { drop: 1, cx: 164, cy: 166, z: 1.15 }],
  ['那个年轻人就是他', 'cloaks', 7, { near: 1, cx: 262, cy: 184, z: 2.1 }],
  ['主没有和他争', 'shrineB', 8, { send: 1, plead: 0, cx: 226, cy: 136, z: 0.9 }],
  ['外族人。', 'landE', 5, { cx: 292, cy: 100, z: 2.6 }],
  ['他们一直听到这一句', 'landE', 5, { cx: 110, cy: 198, z: 1.9 }],
  ['底下炸开了', 'landE', 6, { up: 1, dust: 0.1, talk: 0.5, cx: 200, cy: 146, z: 1 }],
  ['尘土一把一把往天上扬', 'landE', 7, { dust: 1, cx: 156, cy: 164, z: 1.35 }],
  ['喊声把他的话全盖过去了', 'landE', 6, { talk: 1, cx: 276, cy: 118, z: 1.9 }],
  ['千夫长一个字也没听懂', 'landE', 6, { wonder: 1, cx: 344, cy: 102, z: 2.2 }],
  ['屋里有一根柱子', 'post', 6, { cx: 200, cy: 146, z: 1 }],
  ['绑在柱子上。保罗没有挣扎', 'post', 6, { tie: 1, cx: 196, cy: 160, z: 1.6 }],
  ['皮带扣好了，他才转过头', 'post', 7, { turn: 1, cent: 1, cx: 162, cy: 152, z: 2 }],
  ['百夫长转身就去找千夫长', 'strap', 6, { z: 1.12 }],
  ['千夫长自己过来了', 'postB', 6, { tx: 108, cx: 180, cy: 156, z: 1.25 }],
  ['告诉我，你是罗马公民吗', 'postB', 5, { cx: 152, cy: 146, z: 2 }],
  ['我花了一大笔钱', 'postB', 6, { purse: 1, cx: 112, cy: 154, z: 2.4 }],
  ['我生来就是', 'postB', 5, { purse: 0, cx: 190, cy: 146, z: 2.7 }],
  ['拿鞭子的人往后退', 'postB', 7, { back: 1, cx: 200, cy: 148, z: 1 }],
  ['他想起来，那两条铁链', 'postB', 7, { dim: 1, cx: 118, cy: 156, z: 1.8 }],
  ['铁链解开了', 'free', 6, { off: 1, z: 1.12 }],
  ['保罗走下营房的台阶', 'hall', 8, { px: 176, cx: 200, cy: 146, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...BARRACKS_FOLK, ...COUNCIL_FOLK, sauly: { ...ACTS_FOLK.saulp, beard: undefined, wrap: undefined, bun: 0 }, saulboy: { ...FOLK.child, ...V('#8f5a50', '#6f423a', '#c9a26a') }, pupil: { ...FOLK.child, ...V('#7f9fa8', '#5f7f88', '#e9dcc0') }, pupil2: { ...FOLK.child, ...V('#c9b07a', '#a38c58', '#7a4a3a', { hair: '#4a3024' }) } });
  const A = actsStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, sky } = S, { go, roman, kneel, mob, veil, fist } = barracks(S, A, K), fort = fortress(S, A, g), room = roomSet(S, A), landSet = landing(S, A, K, fort), hall = councilOf(S, A, K);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  /** 大马士革：平原上的绿树、城墙、方塔 */
  const damascus = (x, y, k, c = '#dcc59c', d = '#b99c70') => put(x, y, k, () => { for (let n = 0; n < 16; n++) oval(-190 + n * 25, -4 - (n % 3) * 3, 22, 12, n % 2 ? '#7f9a62' : '#6b8752'); box(-130, -46, 260, 44, c); for (let n = 0; n < 11; n++) box(-130 + n * 24.6, -53, 13, 8, c); for (const u of [-130, -52, 40, 112]) { box(u - 6, -66, 30, 66, d); for (const q of [0, 12, 24]) box(u - 6 + q, -72, 7, 7, d); } for (const [u, h] of [[-96, 62], [-20, 74], [8, 60], [78, 66]]) { box(u, -h, 24, h - 44, d); } box(-8, -30, 16, 28, '#5a4436', 2); for (let n = 0; n < 16; n++) oval(-180 + n * 24, 2 + (n % 2) * 4, 19, 9, n % 2 ? '#6b8752' : '#5c7746'); });
  const bleach = (a) => { if (a > 0.01) { g.fillStyle = `rgba(255,250,232,${a})`; g.fillRect(-1700, -1000, 3900, 2600); } };
  const innSet = ({ now, p, B }) => {
    const v = cam(p, now); room(v, now, { win: 'day', wx: [120, 330], door: 1, dx: -10, wall: '#c8a582', low: '#97704e', dk: 0.34 * (1 - p.see), shelf: 1, rug: '#6a5a7a' });
    lens(v, 1, () => { if (p.light > 0.02) S.above(262, 200, 0.7 * p.light, now); box(262, 214, 96, 14, '#7a5236', 2); box(258, 206, 104, 10, '#d9c6a0', 3); for (const u of [268, 346]) box(u, 226, 8, 14, '#5f3e2a'); const r = p.reach; person('saulp', 286, 240, { face: -1, sit: 1, seat: 30, nod: p.see ? -0.12 : 0.34, h1: r > 0.05 ? [lerp(18, 34, r), lerp(-42, -56, r)] : p.see ? [22, -46] : null, breath: br(now) }); person('ananiasd', p.ax, 242, { k: 1.02, step: go(p, B, 'ax', now), lean: 0.1, nod: 0.12, h1: r > 0.05 ? [36, -62] : go(p, B, 'ax', now) ? null : [32, -84], breath: br(now, 2) }); });
  };
  const shrineSet = ({ now, p }) => {
    const v = cam(p, now); A.portico(v, now, { time: 'dusk' }); const e = p.send;
    lens(v, 1, () => { const X = 128, q = p.plead; if (e > 0.02) { for (let n = 0; n < 20; n++) { const u = W3(n / 20 + now * 0.07, 1); oval(262 + u * 520, 150 - Math.sin(u * 2.2) * 40, 2.4 + u * 2, 2 + u * 1.4, `rgba(255,240,196,${e * Math.sin(Math.PI * u)})`); } glow(470, 120, 250, 0.6 * e, '255,224,160'); } A.risen(238, 238, p.on, now, 128); kneel('paul', X, 244, { nod: lerp(0.3, -0.16, Math.max(p.on * 0.6, q)), lean: 0.04, h1: q > 0.1 ? [lerp(20, 33, q), lerp(-62, -76, q)] : [20, -64], h2: q > 0.1 ? [lerp(17, 26, q), lerp(-62, -56, q)] : [17, -62], rim: 0.7 * p.on, rimC: '255,236,186', breath: br(now) }); });
  };
  const postSet = ({ now, p, B }) => {
    const v = cam(p, now), D = p.dim ?? 0; room(v, now, { win: null, door: B.set === 'post' ? 0 : 0.4, dx: -40, wall: '#857a78', low: '#6c6264', floor: '#5f5454', dk: 0.12 + D * 0.4, shelf: 0 });
    lens(v, 0.92, () => { for (let r = 0; r < 9; r++) { limb([[-1500, -20 + r * 22], [1900, -20 + r * 22]], 'rgba(30,20,34,.2)', 1.5); for (let n = -20; n < 28; n++) limb([[n * 60 + (r % 2) * 30, -20 + r * 22], [n * 60 + (r % 2) * 30, 2 + r * 22]], 'rgba(30,20,34,.15)', 1.5); } for (const x of [60, 330]) A.torch(x, 132, 0.9, now, 1); for (const x of [380, 400]) limb([[x, 226], [x + 6, 90]], '#8a6238', 2.6); });
    lens(v, 1, () => {
      const t = p.tie, bk = p.back ?? 0, tx = p.tx; box(236, -40, 20, 284, '#6b4a32'); box(249, -40, 7, 284, '#523626'); box(228, 238, 36, 8, '#4a3428', 2); limb([[236, 154], [256, 154]], '#8b909a', 4); oval(236, 158, 5, 6, '#4e525c');
      const o = { k: 1.02, face: 1, lean: 0.14 * t, nod: -0.05, h1: t > 0.05 ? [lerp(16, 41, t), lerp(-46, -82, t)] : [14, -44], h2: t > 0.05 ? [lerp(12, 38, t), lerp(-46, -76, t)] : [10, -43], breath: br(now) };
      if (p.turn > 0.5) { const P = { ...o, face: 1 }; person('paulold', 196, 244, P); const [hx, hy] = headAt(196, 244, P); put(hx, hy, 1.02, () => { oval(-1, 0, 13, 14, bg(D)); oval(2, -1.4, 10.6, 11.4, '#cfc6b4'); oval(-2, 0.8, 8.8, 10.2, '#a26a44'); poly([[9, -3], [5, -10.6], [-4, -12], [-11, -5.4], [-2, -6.2], [3, -1], [4.4, 4]], '#cfc6b4'); poly([[12, -2], [3, 8], [6, 15], [14, 11]], '#cfc6b4'); poly([[3, 4], [-10.8, 2], [-9.4, 13], [-4, 22], [1, 12]], '#cfc6b4'); oval(3.6, 5.6, 1.7, 1.7, '#e8cf9a'); }, 0); } else person('paulold', 196, 244, o);
      poly([[192, 170], [199, 172], [194, 186]], '#a26a44');
      if (t > 0.4) { const [a, b] = handAt(196, 244, o.h1, o); for (const u of [-3, 3]) limb([[a - 7, b + 7 + u], [a + 3, b + 5 + u], [256, b + 2 + u]], '#5a3426', 4); }
      const w1 = { face: -1, h1: bk < 0.5 ? [26, -58] : [10, -44], step: bk > 0.03 && bk < 0.97 ? now * 7 : null, lean: -0.1 * bk }, x1 = 314 + bk * 74; roman('legion', x1, 246, w1); const [wx, wy] = handAt(x1, 246, w1.h1, w1); limb([[wx + 5, wy - 6], [wx - 8, wy + 12]], '#5a3426', 5); for (const u of [-5, 0, 5]) limb([[wx - 8, wy + 12], [wx - 12 + u, wy + 26], [wx - 7 + u * 1.6, wy + 42 + Math.sin(now * 2 + u) * 1.5]], '#7a4a34', 2);
      const x2 = 130 - bk * 96; if (B.set === 'post' && p.cent < 0.5 || B.set === 'postB') roman('legion', B.set === 'postB' ? 20 - bk * 60 : lerp(262, 276, t), B.set === 'postB' ? 238 : 238, { face: B.set === 'postB' ? 1 : -1, h1: t < 0.98 && B.set === 'post' ? [32, -78] : null, step: w1.step }); void x2;
      if (p.cent > 0.02) roman('cent', B.set === 'post' ? lerp(20, 138, p.cent) : 58 - bk * 40, 242, { face: B.set === 'post' ? 1 : 1, step: B.set === 'post' && p.cent < 0.98 ? now * 7 : null, breath: br(now, 3) });
      if (tx !== undefined) { const q = p.purse, st = go(p, B, 'tx', now), to = { k: 1.05, face: 1, step: st, lean: 0.06 - D * 0.1, nod: D * 0.3, h1: q > 0.1 ? [lerp(10, 27, q), lerp(-44, -62, q)] : D > 0.3 ? [13, -72] : [26, -56], h2: D > 0.3 ? [16, -60] : null, breath: br(now, 5) }; const X = B.at.startsWith('千夫长自己') ? lerp(-90, 108, cl((420 - tx) / 312)) : 108; roman('trib', X, 246, to); if (q > 0.3) { const [a, b] = handAt(X, 246, to.h1, to); poly([[a - 6, b - 2], [a + 7, b - 2], [a + 9, b + 12], [a, b + 16], [a - 9, b + 11]], '#8a5a34'); limb([[a - 6, b - 1], [a + 7, b - 1]], '#f0c46a', 2.4); } }
    });
    if (D > 0.02) { const q = g.createRadialGradient(150, 150, 60, 150, 150, 420); q.addColorStop(0, 'rgba(10,6,24,0)'); q.addColorStop(1, `rgba(10,6,24,${0.7 * D})`); g.fillStyle = q; g.fillRect(-1700, -1000, 3900, 2600); }
  };
  const bg = (D) => A.mix('#857a78', '#1b1734', 0.12 + D * 0.4);
  /** 近看：绑在柱子上的手（strap）、松开的手和掉下去的铁链（free） */
  const closeUp = ({ now, p }) => {
    const v = cam(p, now), fr = p.off !== undefined, w = Math.sin(now * 1.4) * 1.6; g.fillStyle = fr ? '#cdb48c' : '#6c6264'; g.fillRect(-1700, -1000, 3900, 2600);
    lens(v, 1, () => {
      for (let n = -4; n < 8; n++) { limb([[-1500, n * 62], [1900, n * 62]], 'rgba(40,24,34,.2)', 3); for (let m = -8; m < 14; m++) limb([[m * 130 + (W3(n, 2)) * 65, n * 62], [m * 130 + (W3(n, 2)) * 65, n * 62 + 62]], 'rgba(40,24,34,.16)', 3); }
      if (!fr) { glow(90, 60, 260, 0.35, '255,180,100'); box(238, -400, 92, 1100, '#6b4a32'); box(300, -400, 30, 1100, '#523626'); for (let n = 0; n < 7; n++) limb([[250 + (n % 3) * 18, -40 + n * 50], [254 + (n % 3) * 18, 0 + n * 50]], 'rgba(40,20,20,.3)', 2); fist(-60, 236, 236, 118 + w, '#a26a44', '#8f6a3f', 0.98); fist(-50, 304, 232, 172 + w, '#94603d', '#7a5a34', 0.98); for (let n = 0; n < 5; n++) { const y = 96 + n * 24 + w; limb([[176 + (n % 2) * 6, y + 26], [250, y + 8], [331, y]], n % 2 ? '#4a2a1e' : '#5f3a28', 13); limb([[178 + (n % 2) * 6, y + 23], [250, y + 5], [330, y - 3]], 'rgba(230,180,130,.25)', 2); } box(276, 128 + w, 24, 30, '#c9a24a', 4); box(282, 134 + w, 12, 18, '#4a2a1e', 2); limb([[288, 128 + w], [288, 146 + w]], '#e6c878', 3); } else {
        glow(200, 90, 300, 0.4, '255,240,200'); const sw = Math.sin(now * 5) * 5 * (p.off < 0.02 ? 1 : 0), o = p.off, drop = o * o * 330; fist(20, 330, 122, 170 + w, '#a26a44', '#8f6a3f', 0.94); fist(380, 330, 278, 170 - w, '#a26a44', '#8f6a3f', 0.94); for (const [x, y, t, s] of [[104, 197, -1, 0], [296, 197, Math.PI + 1, 40]]) { if (o > 0.1) limb([[x - 11 * Math.sin(t), y - 11 * -Math.cos(t) * 1], [x + 11 * Math.sin(t), y + 11 * -Math.cos(t)]], 'rgba(150,70,54,.6)', 7); put(x, y + Math.max(0, drop - s), 1, () => { box(-9, -21, 18, 42, '#4e525c', 6); box(-6, -20, 6, 40, '#8b909a', 3); }, t + o * 0.9); for (let n = 0; n < 7; n++) { const d = x < 200 ? -1 : 1; g.beginPath(); g.ellipse(x + d * (14 + n * 15), y - 8 + n * 4 + sw * n * 0.25 + Math.max(0, drop - s) * (1 + n * 0.05), n % 2 ? 10 : 6, 6, 0.2 * d, 0, 6.283); g.strokeStyle = n % 2 ? '#8b909a' : '#5c606b'; g.lineWidth = 4.2; g.stroke(); } } }
    });
  };
  return {
    land: landSet, landA: landSet, iron: closeUp, landC: landSet, landD: landSet, landE: landSet, inn: innSet, innB: innSet, shrine: shrineSet, shrineB: shrineSet, post: postSet, postB: postSet, strap: closeUp, free: closeUp,
    study({ now, p }) {
      const v = cam(p, now); A.portico(v, now, { time: 'dawn' });
      lens(v, 1, () => { box(270, 214, 60, 28, '#a08a6e', 2); person('gamaliel', 298, 242, { face: -1, sit: 1, seat: 28, lean: 0.1, nod: 0.18, h1: [27, -46], h2: [18, -44], breath: br(now) }); A.scroll(270, 194, 1, 1, -0.1); [['pupil2', 66, 0.74, 0], ['pupil', 112, 0.72, 1], ['pupil2', 154, 0.74, 2]].forEach(([w, x, k, i]) => person(w, x, 246 + (i % 2) * 5, { k, sit: 1, seat: 8, legs: 'cross', nod: 0.1 + 0.08 * Math.sin(now * 2 + i), breath: br(now, i) })); glow(212, 208, 52, 0.4, '255,240,200'); person('saulboy', 206, 252, { k: 0.78, sit: 1, seat: 8, legs: 'cross', nod: -0.16 + 0.1 * Math.sin(now * 2.2), h1: [22, -46], breath: br(now, 4) }); });
    },
    raid({ now, p, B }) {
      const v = cam(p, now), st = go(p, B, 'x', now); A.street(v, now, { time: 'night', lit: 0.35, open: 1 });
      lens(v, 1, () => { glow(346, 176, 90, 0.5, '255,196,110'); person('child', 366, 214, { k: 0.62, face: -1, h1: [10, -66] }); person('woman', 340, 214, { face: -1, k: 0.95, h1: [24, -48], h2: [21, -46], nod: 0.24 }); person('tguard', 304, 214, { k: 0.98, face: -1, h1: [30, -52] }); person('tguard', p.x + 146, 244, { face: -1, h1: [26, -58] }); person('man2', p.x + 104, 246, { face: -1, nod: 0.3, h1: [24, -46], h2: [21, -44], breath: br(now, 1) }); person('rhoda', p.x + 64, 244, { k: 0.95, face: -1, nod: 0.32, h1: [24, -44], h2: [21, -42] }); for (const x of [104, 64]) for (const u of [0, 4]) limb([[p.x + x - 27, 200 + u], [p.x + x - 19, 201 + u]], '#d9c08a', 2.8); limb([[p.x + 45, 202], [p.x + 62, 214], [p.x + 78, 203]], '#d9c08a', 2.6); const o = { k: 1.05, face: 1, step: st, h1: [26, -84], h2: [12, -46], breath: br(now, 3) }; person('saulp', p.x, 248, o); const [a, b] = handAt(p.x, 248, o.h1, o); A.torch(a, b + 6, 1.1, now, 1); limb([[p.x + 14, 200], [p.x + 30, 212], [p.x + 38, 202]], '#d9c08a', 2.6); });
    },
    letters({ now, p }) {
      hall({ now, p: { ...p, riot: 0, px: 0 }, B: { p } }, () => { const y = p.give; person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, lean: 0.14, h1: [36, -48], breath: br(now) }); person('saulp', 254, 243, { k: 1.03, lean: 0.12, nod: 0.14, h1: [lerp(26, 38, y), lerp(-54, -70, y)], breath: br(now, 2) }); for (let n = 0; n < 3; n++) put(lerp(300, 292, y) + n * 4, 170 - n * 4, 1, () => { box(-13, -4, 26, 8, n % 2 ? '#e6d6ac' : '#f0e2bd', 4); oval(0, 0, 3, 3, '#a8322f'); }, -0.3); person('tguard', 96, 242, { breath: br(now, 4) }); person('tguard', 58, 243, { breath: br(now, 5) }); });
    },
    road({ s, now, p, B }) {
      const v = cam(p, now), L = p.lit, st = go(p, B, 'x', now), up = B.at.startsWith('我是拿'); sky('noon', v, now, { sun: [250, 2, 15], hills: ['#b7a48a', '#a08e70'], y: 184 });
      lens(v, 0.5, () => { box(-1500, 184, 3400, 700, '#c6b384'); damascus(330, 190, 0.74); });
      lens(v, 1, () => { poly([[-1500, 220], [1900, 214], [1900, 1100], [-1500, 1100]], '#d9c08e'); poly([[-900, 1100], [-300, 262], [120, 236], [330, 218], [352, 218], [300, 246], [180, 282], [300, 1100]], '#e8d5a8'); S.rock(388, 246, 0.9); S.bush(-40, 236, 0.8, '#8f9a62'); });
      const flash = B.at.startsWith('忽然') ? ramp(s, 0.3, 0.5) * (1 - 0.72 * ramp(s, 0.7, 2.6)) : L > 0.02 ? 0.28 : 0; bleach(flash);
      lens(v, 1, () => {
        const X = p.x, f = p.fall; if (L < 0.4) for (const [u, w] of [[0, 1], [-62, 1], [-96, 1], [-130, 1]]) oval(X + u + 2, 247, 16 * w, 3.4, 'rgba(80,54,40,.3)');
        if (L > 0.02) { glow(186, -20, 330, 0.9 * L, '255,250,226'); glow(186, 120, 220, 0.6 * L, '255,246,214'); for (const [u, w] of [[-70, 30], [0, 46], [78, 28]]) poly([[186 + u * 0.4 - w * 0.3, -160], [186 + u * 0.4 + w * 0.3, -160], [186 + u + w, 250], [186 + u - w, 250]], `rgba(255,252,236,${0.2 * L})`); }
        [['man', -62], ['tguard', -98], ['servant', -134]].forEach(([w, u], i) => person(w, X + u, 245 + i * 2, { step: st, lean: -0.12 * L, h1: L > 0.3 ? [16, -98] : null, breath: br(now, i) }));
        if (f > 0.35) A.bowing('saulp', X - 8, 247, ramp(f, 0.35, 1), { k: 1.03 }); else person('saulp', X, 247, { k: 1.03, step: st, lean: 0.06 - L * 0.24, h1: L > 0.2 ? [18, -100] : [17, -66], breath: br(now, 5) }); if (L < 0.2) box(X + 10, 176, 5, 15, '#f0e2bd', 2);
        if (up) A.risen(196, 112, 0.8 * L, now, 150);
      });
    },
    /** 站在同行的人背后看过去：他们看见光，听不见话 */
    back({ now, p }) {
      const v = cam(p, now), q = p.ask; sky('noon', v, now, { hills: ['#d8c8a4', '#c9b58c'], y: 178 }); lens(v, 0.5, () => { box(-1500, 178, 3400, 700, '#dccb9c'); }); bleach(0.35);
      lens(v, 1, () => { poly([[-1500, 212], [1900, 212], [1900, 1100], [-1500, 1100]], '#e6d3a4'); poly([[150, 212], [250, 212], [520, 1100], [-120, 1100]], '#f1e3bd'); glow(200, 40, 300, 0.95, '255,252,232'); for (const [a, w] of [[-60, 24], [0, 40], [60, 24]]) poly([[200 + a * 0.4 - w * 0.3, -300], [200 + a * 0.4 + w * 0.3, -300], [200 + a + w, 222], [200 + a - w, 222]], 'rgba(255,255,244,.42)'); glow(200, 214, 90, 0.7, '255,255,240'); const o = { k: 0.68, nod: -0.24, h1: [lerp(18, 28, q), lerp(-50, -86, q)], h2: [lerp(14, 6, q), lerp(-46, -96, q)], breath: br(now) }; kneel('saulp', 200, 226, o); });
      lens(v, 1.24, () => { for (const [x, c, d, hd, f, i] of [[52, '#c9b48a', '#a6916a', '#2a1c1a', 1, 0], [348, '#3f5f7f', '#2e4660', '#e0cfa4', -1, 1], [402, '#d8c9a8', '#b5a582', '#1d1518', -1, 2]]) put(x, 250 + br(now, i) - q * 0 , 1.5, () => { poly([[-17, 60], [-15, -58], [-7, -66], [7, -66], [15, -58], [18, 60]], c); poly([[4, -66], [7, -66], [15, -58], [18, 60], [6, 60]], d); oval(0, -78, 10.5, 12, hd); limb([[f * 14, -56], [f * 20, -34], [f * 15, -12]], c, 8.4); limb([[-f * 14, -56], [-f * 22, -36], [-f * 17, -14]], d, 8.4); }); });
    },
    blind({ now, p, B }) {
      const v = cam(p, now), st = go(p, B, 'x', now), led = B.at.startsWith('被人'); sky('day', v, now, { sun: [70, 30, 15], hills: ['#a9a08a', '#8f9a72'] });
      lens(v, 1, () => { for (let n = 0; n < 10; n++) oval(-240 + n * 44, 214 - (n % 2) * 8, 40, 24, n % 2 ? '#6b8752' : '#5c7746'); box(232, -60, 1700, 300, '#d6bd92'); for (let n = 0; n < 34; n++) box(226 + n * 50, -78, 28, 20, '#d6bd92'); for (let r = 0; r < 13; r++) { limb([[232, -40 + r * 21], [1900, -40 + r * 21]], 'rgba(110,80,56,.18)', 1.5); for (let n = 0; n < 24; n++) limb([[250 + n * 56 + (r % 2) * 28, -40 + r * 21], [250 + n * 56 + (r % 2) * 28, -19 + r * 21]], 'rgba(110,80,56,.14)', 1.5); } box(276, 40, 116, 200, '#b89b70', 3); g.beginPath(); g.moveTo(290, 240); g.lineTo(290, 100); g.arc(334, 100, 44, Math.PI, 0); g.lineTo(378, 240); g.closePath(); g.fillStyle = '#e9d6ae'; g.fill(); for (const [x, h] of [[296, 70], [326, 92], [352, 64]]) { box(x, 232 - h, 26, h, '#cdb186'); box(x + 8, 246 - h, 7, 10, '#5a4436', 2); } A.paving(232, '#d9c49a', 'day'); const X = p.x; person('servant', X - 104, 246, { step: st }); person('tguard', X - 66, 245, { step: st });
        const o = { k: 1.03, step: st, nod: -0.1, h1: led ? [30, -56] : [33, -70 + Math.sin(now * 1.6) * 5], h2: [24, -58 - Math.sin(now * 1.6) * 5], breath: br(now) }; if (led) person('man', X + 50, 247, { step: st, face: 1, h1: [-24, -50], h2: [-23, -50] }); person('saulp', X, 246, o); });
    },
    lane({ now, p, B }) {
      const v = cam(p, now), st = go(p, B, 'x', now); A.city(v, now, { temple: 0, stalls: 1, time: 'dawn' });
      lens(v, 1, () => { person('elder', 262, 240, { face: -1, lean: 0.12, h1: [28, -70], breath: br(now) }); person('woman2', 306, 238, { face: -1, k: 0.95, h1: [24, -78] }); person('child', 330, 242, { k: 0.6, face: -1, h1: [18, -72] }); person('man', 24, 238, { face: 1, h1: [24, -80] }); const o = { k: 1.03, step: st, h1: [25, -62], nod: 0.08, breath: br(now, 3) }; person('ananiasd', p.x, 245, o); A.scroll(p.x - 2, 186, 0.8, 0, 1.2); });
    },
    /** 他眼里看见的：黑，一条缝，亮，一张脸 */
    eyes({ s, now, p }) {
      const o = ramp(s, 1, 3.6), v = { cx: 200, cy: 140, z: 1 }; room(v, now, { win: 'day', wx: [60, 344], door: null, wall: '#d9bb94', low: '#a57c56', shelf: 0 }); bleach(0.6 * (1 - ramp(s, 2.6, 5)));
      glow(206, 120, 240, 0.5, '255,246,214'); person('ananiasd', 214, 420, { k: 3.5, face: -1, nod: 0.12, lean: 0.02, h1: [32, -60 + Math.sin(now) * 1], breath: br(now) }); bleach(0.35 * (1 - ramp(s, 2.6, 5)));
      const h = lerp(0, 330, o); if (o < 0.995) for (const f of [-1, 1]) { g.beginPath(); g.moveTo(-1700, 140 + f * 1000); g.lineTo(-1700, 140); g.quadraticCurveTo(200, 140 + f * h, 2200, 140); g.lineTo(2200, 140 + f * 1000); g.closePath(); g.fillStyle = '#120b16'; g.fill(); } veil(1 - ramp(s, 0.6, 1.4), '18,11,22'); void p;
    },
    water({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [320, 120, 19], hills: ['#a08a96', '#7f8f7a'], y: 180 }); lens(v, 0.6, () => { box(-1500, 186, 3400, 500, '#8a9a6a'); damascus(80, 192, 0.5, '#e6c8a0', '#c49c7c'); });
      lens(v, 1, () => { for (let n = 0; n < 16; n++) S.bush(-300 + n * 62, 208 + (n % 2) * 4, 1, n % 2 ? '#6f8a5a' : '#5d7749'); box(-1600, 212, 3600, 900, '#5f93ac'); const y = lerp(300, 262, p.up); person('ananiasd', 256, 264, { face: -1, h1: [34, -78], h2: [30, -58], lean: 0.1, breath: br(now, 2) }); person('saulp', 202, y, { k: 1.03, nod: -0.14 * p.up, h1: [18, -92 * p.up - 40 * (1 - p.up)], h2: [12, -88 * p.up - 40 * (1 - p.up)] }); if (p.up > 0.05) for (let n = 0; n < 16; n++) { const u = W3(now * 0.7 + RN[n], 1); oval(202 + (RN[n + 9] - 0.5) * 62, 176 + u * 56, 1.8, 3, `rgba(226,246,252,${0.85 * (1 - u) * p.up})`); } box(-1600, 226, 3600, 900, 'rgba(86,140,166,.93)'); for (const [x, r] of [[202, 1], [256, 0.7]]) for (let n = 0; n < 3; n++) { const u = W3(now * 0.24 + n / 3, 1); g.beginPath(); g.ellipse(x, 230, 18 + u * 56 * r, 3 + u * 9 * r, 0, 0, 6.283); g.strokeStyle = `rgba(236,250,252,${0.6 * (1 - u)})`; g.lineWidth = 1.8; g.stroke(); } for (let n = 0; n < 26; n++) limb([[-400 + n * 48, 236 + (n % 5) * 13], [-384 + n * 48, 236 + (n % 5) * 13]], n % 3 ? 'rgba(255,220,180,.5)' : 'rgba(230,246,250,.5)', 1.8); });
    },
    cloaks({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.6, () => { box(-1500, 40, 3400, 400, '#8a6a68'); for (let n = -24; n < 34; n++) box(n * 58, 24, 34, 18, '#8a6a68'); for (let r = 0; r < 9; r++) { limb([[-1500, 58 + r * 18], [1900, 58 + r * 18]], 'rgba(60,34,50,.2)', 1.5); for (let n = -20; n < 30; n++) limb([[n * 60 + (r % 2) * 30, 58 + r * 18], [n * 60 + (r % 2) * 30, 76 + r * 18]], 'rgba(60,34,50,.16)', 1.5); } });
      lens(v, 1, () => {
        A.paving(214, '#a98a74', 'day'); const dr = p.drop, PILE = [[0, 0, '#6f5a7f'], [-16, 3, '#b98a4a'], [15, 4, '#5a7a84'], [-3, -6, '#d8ccb0'], [10, -9, '#9a5a4a']]; const men = [['servant', 40, 0], ['jailer', 84, 1], ['servant', 128, 2]];
        men.forEach(([w, x, i]) => { const t = ramp(dr, 0.12 + i * 0.18, 0.45 + i * 0.18), nr = p.near; person(w, x - 60 * ramp(dr, 0.7, 1) - nr * 26, 240 + i * 3, { face: t > 0.95 ? -1 : 1, lean: t > 0.05 && t < 0.9 ? 0.2 : 0.02, h1: t < 0.9 ? [36, -62] : [12, -42], step: dr > 0.75 && dr < 0.99 ? now * 7 + i : null, breath: br(now, i) }); });
        PILE.forEach(([u, y, c], i) => { const t = ramp(dr, 0.1 + i * 0.13, 0.3 + i * 0.13); if (t < 0.02) return; const x = lerp(120, 244 + u, t), Y = lerp(180, 246 + y, t * t) - Math.sin(Math.PI * t) * 24; put(x, Y, 1, () => { poly([[-24, 2], [-17, -9], [-4, -13], [12, -10], [25, 0], [17, 6], [-13, 7]], c); limb([[-14, -3], [0, -8], [14, -3]], 'rgba(40,20,34,.35)', 2); limb([[-8, 3], [8, 1]], 'rgba(255,240,210,.25)', 1.8); }, (1 - t) * 1.4); });
        person('sauly', 286, 244, { face: -1, k: 1.02, nod: 0.2 + 0.06 * p.near, h1: [14, -50], h2: [17, -52], breath: br(now, 5) }); A.pebbles(-40, 250, 160, 12, '#b3a08c'); void s; void B;
      });
    },
    hall({ now, p, B }) { hall({ now, p, B }, (v, r, st) => { person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, breath: br(now) }); roman('legion', -34, 240, {}, { spear: 1, shield: 1 }); roman('trib', p.px - 96, 242, { step: st }); person('paulold', p.px, 244, { k: 1.03, step: st, breath: br(now, 2) }); void v; void r; void mob; }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
