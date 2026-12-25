// 《约书亚记》第 4 章「讲成故事」：水回来以前，再下河一次，扛十二块石头上来，给以后的孩子问。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { JOSHUA_FOLK, JORDAN, GILGAL, joshuaStage } from './joshua-stage.js';

/** 本章的配角：扛石头的父亲、他五岁的女儿；日后来问的那一家 */
const CASTS = {
  ...JOSHUA_FOLK,
  runner: { ...FOLK.servant, skin: '#96603c', cloth: '#d9b46a', top: '#d9b46a', shade: '#b39148', sash: '#6a3f7a', beard: '#1d1518' },
  dad: { ...FOLK.brother, cloth: '#c98a4a', top: '#c98a4a', shade: '#a56c34', sash: '#3f5f6f', beard: '#3a2a22', hair: '#3a2a22', gown: 0 },
  girl: { ...FOLK.child, cloth: '#c9566a', top: '#c9566a', shade: '#a13f52', sash: '#f0d9a0', bun: 1 },
  later: { ...FOLK.man2, cloth: '#7a6fa0', top: '#7a6fa0', shade: '#5d547d', sash: '#e9dcc0' }, laterkid: { ...FOLK.child, cloth: '#7fa06a', top: '#7fa06a', shade: '#617d4f' },
};
const F = JORDAN.floor, TWELVE = ['man', 'brother', 'dad', 'man2', 'spy1', 'brother2', 'reuben', 'eastman2', 'simeon', 'judah', 'spy2', 'boaz'];
const BANK = { cx: 380, cy: 160, z: 1, light: 0, point: 0, tw: 0, glance: 0 }, BED = { cx: 204, cy: 200, z: 1.1, bend: 0, up: 0, n: 0, haul: 0 };
const UPS = { cx: 200, cy: 160, z: 1, x: 40, water: 0 }, NIGHT = { cx: 250, cy: 160, z: 1, arm: 0, touch: 0, girl: 0, tell: 0 };
const START = {
  bank: BANK, bank2: { ...BANK, tw: 1 }, wait: { cx: 204, cy: 180, z: 0.8, blue: 0 }, wait2: { cx: 204, cy: 180, z: 1.3, blue: 0 },
  down: { cx: 260, cy: 180, z: 1, go: 0 }, later: { cx: 280, cy: 160, z: 1, ask: 0 }, prints: { cx: 200, cy: 200, z: 1 }, sweat: { cx: 204, cy: 200, z: 1.7 },
  pick: BED, file: { cx: 240, cy: 180, z: 1, go: 0 }, set: { ...BED, bend: 0 }, under: { cx: 200, cy: 170, z: 1, deep: 0 },
  armed: { cx: 200, cy: 160, z: 0.9, go: 0 }, path: { cx: 220, cy: 160, z: 1, x: 90, back: 0 }, alone: { cx: 204, cy: 170, z: 1.4 }, call: { cx: 330, cy: 160, z: 1.1, light: 0, shout: 0 },
  ups: UPS, ups2: { ...UPS, x: 232, cx: 220 }, surge: { cx: 204, cy: 170, z: 1, front: 0 }, girlside: { cx: 340, cy: 180, z: 1.2, tug: 0, look: 0 },
  lay: { cx: 230, cy: 160, z: 1, put: 0 }, raise: { cx: 300, cy: 160, z: 1.1, n: 0 }, night: NIGHT, night2: { ...NIGHT, arm: 0.6 }, night3: { ...NIGHT, cx: 330, girl: 0 },
  sea: { cx: 200, cy: 150, z: 1, gone: 0 }, run: { cx: 200, cy: 160, z: 1, x: -20 },
};
export const BEATS = chain(START, [
  ['全民都过完了', 'bank', 6, { cx: 410, cy: 168, z: 1.25 }],
  ['祭司还抬着约柜站着', 'wait', 7, { z: 1.05 }],
  ['水会等多久', 'wait', 5, { cx: 206, cy: 206, z: 2.5 }],
  ['你们从百姓中挑选十二个人', 'bank', 7, { light: 1, cx: 336, cy: 146, z: 1.45 }],
  ['这十二个人，过河以前就选好了', 'bank2', 7, { cx: 440, cy: 170, z: 1.3 }],
  ['约书亚指着河中间', 'bank2', 7, { point: 1, cx: 296, cy: 170, z: 1.25 }],
  ['十二个人互相看了一眼', 'bank2', 6, { point: 0, glance: 1, cx: 400, cy: 178, z: 1.9 }],
  ['约书亚告诉他们为什么', 'later', 8, { ask: 1, z: 1.45, cx: 290, cy: 180 }],
  ['有一个家里有个五岁的女儿', 'girlside', 7, { cx: 356, cy: 196, z: 2 }],
  ['约旦河的水在耶和华的约柜面前断开了', 'wait2', 7, { z: 1, cy: 160 }],
  ['他们走下河岸，朝河中间走回去', 'down', 6, { go: 1, z: 1.15, cx: 230 }],
  ['大的，小的' , 'prints', 6, { z: 1.7, cx: 220, cy: 226 }],
  ['汗从祭司脸上', 'sweat', 6, { cx: 240, cy: 218, z: 3 }],
  ['女孩的父亲在他们脚边挑了一块', 'pick', 6, { bend: 1, cx: 230, cy: 236, z: 2 }],
  ['他抱起来，滑了一下', 'pick', 7, { bend: 0, up: 1, cx: 236, cy: 214, z: 1.8 }],
  ['十二个人，十二块石头', 'file', 7, { go: 1, z: 1.1, cx: 262 }],
  ['约书亚留在了河中间', 'set', 5, { cx: 170, cy: 214, z: 1.5 }],
  ['他弯下腰，搬起一块石头', 'set', 6, { bend: 1, n: 3, cx: 156, cy: 240, z: 2.2 }],
  ['也立了十二块', 'set', 6, { bend: 0, n: 12, cx: 196, cy: 214, z: 1.35 }],
  ['水一回来，就没有人看得见它们了', 'under', 9, { deep: 1, z: 1.2 }],
  ['四万个带着兵器的人', 'armed', 6, { go: 0.6, z: 1.15, cx: 190 }],
  ['他们答应过摩西', 'armed', 6, { go: 1, cx: 290, cy: 172, z: 1.7 }],
  ['约书亚从河底走上来', 'path', 6, { x: 214, z: 1.2 }],
  ['从前，他们只在摩西走过的时候这样', 'path', 7, { x: 232, cx: 226, cy: 160, z: 1.75 }],
  ['约书亚在看河中间', 'path', 6, { back: 1, cx: 214, cy: 146, z: 2.4 }],
  ['河底只剩下抬约柜的祭司了', 'alone', 5, { z: 0.72, cy: 160 }],
  ['你吩咐抬见证的柜的祭司', 'call', 7, { light: 1, z: 1.35, cy: 146 }],
  ['约书亚朝着河底喊', 'call', 5, { light: 0, shout: 1, cx: 300, cy: 168, z: 1.8 }],
  ['站了那么久，第一步很慢', 'ups', 7, { x: 120, z: 1.1 }],
  ['最后一个祭司抬起脚', 'ups', 6, { x: 232, cx: 150, cy: 226, z: 2.4 }],
  ['先来的是声音', 'surge', 5, { front: 0.12, cy: 186, z: 1.9 }],
  ['然后水来了', 'surge', 7, { front: 1, z: 0.95, cy: 170 }],
  ['几十万人的脚印，一个也没有了', 'ups2', 6, { water: 1, cx: 170, cy: 190, z: 1.05 }],
  ['拉了拉父亲的衣服', 'girlside', 6, { tug: 1, look: 1, cx: 350, cy: 190, z: 1.9 }],
  ['父亲看着河', 'girlside', 6, { tug: 0.4, look: 1, cx: 330, cy: 168, z: 1.25 }],
  ['那天是正月初十', 'lay', 6, { put: 0, z: 1.15 }],
  ['十二个人放下石头', 'lay', 6, { put: 1, cx: 262, cy: 184, z: 1.75 }],
  ['约书亚把石头一块一块立起来', 'raise', 7, { n: 12, z: 1.4, cx: 290, cy: 176 }],
  ['天黑了，营火点起来', 'night', 6, { z: 1.1, cx: 240 }],
  ['日后你们的子孙问他们的父亲', 'night', 7, { arm: 1, cx: 212, cy: 160, z: 1.6 }],
  ['就像耶和华你们的上帝从前', 'sea', 8, { z: 1.15 }],
  ['当年过海的战士', 'sea', 8, { gone: 1, z: 1.35, cx: 206, cy: 166 }],
  ['等他们两个也不在了', 'night2', 5, { arm: 0, cx: 196, cy: 146, z: 2.5 }],
  ['为的是让地上万民都知道', 'night2', 7, { arm: 1, cx: 240, cy: 150, z: 1 }],
  ['女孩走到石头前面', 'night3', 6, { girl: 1, touch: 1, cx: 352, cy: 206, z: 2.7 }],
  ['父亲在她旁边蹲下', 'night3', 7, { tell: 1, cx: 346, cy: 192, z: 1.8 }],
  ['这时候，河西边的王也听说了', 'run', 8, { x: 232, z: 1.2 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, CASTS), J = joshuaStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, above, sheep, donkey, rock } = S;
  const br = (now, i = 0) => Math.sin(now * 1.5 + i) * 0.5, un = (x) => ((x % 1) + 1) % 1;
  const row = (list, y, now, o = {}) => list.forEach(([w, x, k = 1, q = {}], i) => person(w, x, y + (i % 2) * 3, { k, breath: br(now, i), ...o, ...q }));
  const CO = ['#8f9294', '#a39a8c', '#8a8890', '#9c948a'];
  /** 河里磨圆的石头，底边中点 (x, y)；mine 是那位父亲扛的一块：浅色，一道白纹 */
  const stone = (x, y, k = 1, i = 0, rot = 0, mine = 0) => put(x, y, k, () => { const c = mine ? '#c9b08e' : CO[i % 4]; oval(0, -10, 14, 11, c, -0.12); oval(4, -7, 9.4, 7.4, 'rgba(50,40,44,.18)', -0.12); limb([[-8, -15], [-2, -18]], 'rgba(255,255,255,.45)', 1.8); if (mine) limb([[-11, -6], [-3, -10], [5, -8], [12, -12]], '#f7efe0', 2.4); }, rot);
  /** 肩上扛着石头的人 */
  const bearer = (w, x, y, k, o = {}, i = 0) => { const f = o.face ?? 1; stone(x - 11 * k * f, y - 82 * k - (o.step != null ? Math.abs(Math.cos(o.step)) * 1.6 * k : 0), 0.92 * k, i, 0, w === 'dad'); person(w, x, y, { k, lean: 0.12, nod: 0.12, h1: [-3, -99], ...o }); };
  /** 立着的石头，n 块，两排 */
  const ring12 = (n, X, y, k) => { for (let i = 0; i < Math.min(12, Math.ceil(n)); i++) { const b = i < 6, a = cl(n - i), h = 22 + RN[i + 14] * 14; put(X + (b ? (i - 2.5) * 27 : (i - 8.5) * 29 + 8) * k, y + (b ? 0 : 15 * k), k * a, () => { poly([[-10, 0], [-11, -h * 0.6], [-6, -h], [5, -h + 2], [11, -h * 0.55], [11, 0]], CO[i % 4]); poly([[3, 0], [4, -h * 0.7], [5, -h + 2], [11, -h * 0.55], [11, 0]], '#6f6c6a'); oval(0, 1, 13, 2.6, 'rgba(60,40,28,.25)'); }); } };
  const people = (x0, x1, now, seed = 0) => J.folk(x0, x1, 230, Math.round((x1 - x0) / 21), now, { k: 1.9, seed, face: -1 });
  /** 干了的河。o 传给 J.jordan */
  const dry = (v, now, o = {}) => J.jordan(v, now, { time: 'day', dry: 1, ...o });

  // 西岸的斜坡（侧面看），越往右越高
  const gy = (x) => 262 - 54 * ramp(x, 60, 330);
  const climbers = (x, now, go) => {
    const st = (n) => (go ? now * 3.6 + n * 1.5 : null), a = gy(x - 92), b = gy(x + 88);
    for (const [w, u, n] of [['priest3', -76, 2], ['priest4', 66, 3]]) person(w, x + u, gy(x + u) - 5, { k: 0.96, step: st(n), h1: [4, -78] });
    put(x, (a + b) / 2 - 62, 1, () => J.H.ark(0, 0, 1, { pole: 96, shine: 0.35 }), Math.atan2(b - a, 180));
    person('priest2', x - 92, a, { step: st(1), h1: [4, -76] }); person('priest1', x + 88, b, { step: st(0), h1: [4, -76] });
  };
  function ups({ s, now, p, B }) {
    const v = cam(p, now), w = p.water; J.air(v, now, 'day', { sun: [120, 24, 15] });
    lens(v, 0.45, () => { box(-1500, 190, 3400, 300, '#c4b27c'); for (let n = 0; n < 14; n++) S.palm(-120 + n * 46, 194, 0.16 + (n % 3) * 0.03, now); });
    lens(v, 1, () => {
      const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, gy(x)]); q.push([1900, 900]); poly(q, '#a08058'); poly([[118, gy(118) - 1], ...[150, 180, 210, 240, 270, 300, 330].map((x) => [x, gy(x) - 0.5]), [1900, gy(1900)], [1900, 900], [420, 900], [196, 300]], '#c9ae78');
      for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 760, y = gy(x) + 6 + RN[n + 60] * 60; oval(x, y, 5 + RN[n + 90] * 7, 2.6 + RN[n + 90] * 2.4, n % 3 ? '#8a6c4a' : '#b79a70'); }
      ring12(12, -110, 268, 0.9);
      row([['woman', 424, 0.92], ['man2', 458, 0.95], ['elder', 494, 0.95]], 209, now, { face: -1 });
      if (p.x > 225) person('joshua', 384, 210, { k: 0.96, face: -1, breath: br(now) }); else person('joshua', 384, 210, { k: 0.96, face: -1, h1: [30, -66], breath: br(now) });
      climbers(p.x, now, w < 0.01 && s < 3.1);
      if (w > 0.01) { // 水从左边涌回来
        const c = lerp(-560, 92, w), wl = 236 + 6 * (1 - w); poly([[c, wl], [c - 70, wl - 3 - 14 * (1 - w)], [-2200, wl - 4], [-2200, 900], [c + 190, 900], [c + 50, 272]], 'rgba(76,126,138,.95)'); limb([[c + 110, 330], [c + 50, 272], [c, wl], [c - 70, wl - 3 - 14 * (1 - w)]], 'rgba(246,250,246,.95)', 3.4);
        for (let n = 0; n < 40; n++) { const u = un(RN[n] + now * 0.12), x = c - 620 + u * 640, y = wl + 6 + RN[n + 30] * 90; limb([[x, y], [x + 14, y - 2], [x + 26, y + 1]], `rgba(238,246,242,${0.65 * Math.sin(Math.PI * u)})`, 2); }
        for (let n = 0; n < 4; n++) { const u = un(n / 4 + now * 0.06); put(c - 580 + u * 560, wl + 16 + n * 15, 1, () => { limb([[-18, 0], [16, -2]], '#5f452f', 3.4); limb([[2, -1], [10, -10]], '#5f452f', 2.4); }, Math.sin(now + n) * 0.25); }
      }
    });
  }
  function bank({ now, p }) {
    const v = cam(p, now); dry(v, now); const g1 = p.glance;
    lens(v, 1, () => {
      above(334, F - 20, p.light, now); J.arkTeam(204, 262, now, { k: 0.62, go: 0 }); people(360, 760, now, 5);
      if (p.tw > 0.5) TWELVE.forEach((w, i) => { if (i < 10) person(w, 372 + i * 26, F + (i % 2) * 11, { k: 0.8, face: g1 > 0.5 && i % 2 === 0 ? 1 : -1, nod: g1 > 0.5 ? 0.04 : -0.06, breath: br(now, i) }); });
      else { const hop = Math.abs(Math.sin(now * 3)) * 4; person('man', 396, F + 4 - hop, { k: 0.86, h1: [16, -108], h2: [-6, -106] }); person('woman', 446, F + 6, { k: 0.86, h1: [30, -66], lean: 0.1 }); person('elder', 476, F + 6, { k: 0.88, face: -1, h1: [28, -70], lean: 0.1 }); person('woman2', 526, F + 4, { k: 0.86, face: -1, h1: [14, -96], nod: -0.1 }); person('child', 424, F + 10, { k: 0.5, face: -1, h1: [10, -110], h2: [-4, -108] }); }
      person('joshua', 332, F + 4, { k: 0.92, face: p.point > 0.5 || p.tw < 0.5 ? -1 : 1, nod: p.light > 0.3 ? -0.16 : 0, h1: [lerp(8, 38, p.point), lerp(-42, -78, p.point)], breath: br(now) });
    });
  }
  const wait = ({ now, p }) => { const v = cam(p, now); dry(v, now); lens(v, 1, () => { people(370, 760, now, 8); J.arkTeam(204, 262, now, { k: 0.62, go: 0, shine: 0.4 }); }); };
  function bed({ s, now, p, B }) { // 河底，祭司脚边
    const v = cam(p, now), mine = B.set === 'pick'; dry(v, now);
    lens(v, 1, () => {
      people(420, 800, now, 8); J.arkTeam(204, 262, now, { k: 0.72, go: 0, shine: 0.4 });
      if (mine) {
        for (const [x, y, k, i] of [[176, 288, 0.7, 1], [300, 292, 0.8, 2], [150, 300, 0.9, 3], [338, 274, 0.6, 0]]) stone(x, y, k, i);
        const u = p.up, b = p.bend, slip = u > 0.2 && u < 0.62 ? Math.sin(((u - 0.2) / 0.42) * Math.PI) * 14 : 0, X = 222;
        if (u < 0.86) { const l = cl(u / 0.86), hy = lerp(-12, -66, l) + slip, hx = lerp(38, 27, l), le = lerp(0.25 + 0.75 * b, 0.1, u > 0 ? l : 0) * (b > 0.02 || u > 0 ? 1 : 0); stone(X + hx * 0.86 + 1, 292 + (u > 0.02 ? hy * 0.86 + 9 : -1), 0.95, 0, 0, 1); person('dad', X, 292, { k: 0.86, lean: u > 0.02 ? lerp(1, 0.02, l) : le, nod: 0.2 * (1 - l), h1: u > 0.02 ? [hx - 3, hy] : [lerp(8, 34, b), lerp(-42, -10, b)], h2: u > 0.02 ? [hx - 6, hy + 3] : [lerp(4, 30, b), lerp(-42, -8, b)] }); }
        else { bearer('dad', X, 292, 0.86); for (let n = 0; n < 5; n++) { const q = un(now * 0.7 + n / 5); oval(X - 12 + (n % 2) * 3, 292 - 70 + q * 60, 1.4, 2.6, 'rgba(120,186,206,.9)'); } }
      } else {
        ring12(p.n, 204, 280, 0.82); const b = p.bend, x = 104 - p.n * 1.2; person('joshua', x, 296, { k: 0.86, lean: 0.95 * b, nod: 0.15 * b, h1: [lerp(8, 34, b), lerp(-42, -14, b)], h2: [lerp(4, 30, b), lerp(-42, -12, b)], breath: br(now) }); if (b > 0.4) stone(x + 32, 292, 0.8, 1);
      }
    });
  }
  const night = ({ now, p }) => {
    const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 11 });
    lens(v, 1, () => {
      const X = GILGAL.stones + 69; stone(X, 247, 1.25, 0, 0, 1); glow(150, 226, 210, 0.3, '255,176,96');
      person('joshua', 206, F + 2, { k: 1, face: -1, h1: [lerp(8, 27, p.arm), lerp(-42, -80, p.arm)], nod: -0.03 + 0.2 * (1 - p.arm), breath: br(now) });
      const sit = (w, x, k, f = 1, dy = 0) => person(w, x, F + 14 + dy, { k, face: f, sit: 1, seat: 9, legs: 'cross', nod: -0.12, breath: br(now, x) });
      for (const [w, x, k, dy] of [['elder', 20, 0.92, 0], ['woman2', 58, 0.86, 6], ['man2', 96, 0.9, 0], ['laterkid', 126, 0.55, 8], ['woman', -24, 0.86, 4], ['man', -62, 0.9, 0]]) sit(w, x, k, 1, dy);
      if (p.girl < 0.02) { sit('dad', 300, 0.9, -1, 8); sit('girl', 270, 0.52, -1, 10); }
      else { const gx = lerp(300, 346, cl(p.girl)), back = p.tell > 0.5; person('girl', gx, F + 14, { k: 0.56, face: back ? -1 : 1, step: p.girl > 0.05 && p.girl < 0.95 ? now * 6 : null, h1: back ? [8, -44] : [lerp(8, 33, p.touch), lerp(-42, -52, p.touch)], nod: back ? -0.2 : 0.1 }); const t = p.tell; person('dad', lerp(268, 308, t), F + 16, { k: 0.9, sit: 1, seat: t > 0.3 ? 20 : 9, legs: t > 0.3 ? 'front' : 'cross', face: 1, lean: 0.12, h1: [lerp(16, 34, t), lerp(-20, -46, t)], breath: br(now) }); }
    });
  };

  return {
    bank, bank2: bank, wait, wait2: wait, pick: bed, set: bed, ups, ups2: ups, night, night2: night, night3: night,
    down({ now, p, s }) { const v = cam(p, now); dry(v, now); lens(v, 1, () => { people(420, 800, now, 8); J.arkTeam(170, 252, now, { k: 0.56, go: 0 }); for (let i = 0; i < 9; i++) { const x = lerp(400, 270, p.go) + i * 27, y = x < 300 ? lerp(282, 250, (x - 230) / 70) : 250; person(TWELVE[(i + 2) % 12], x, y + (i % 2) * 8, { k: 0.76, face: -1, step: s < 3.2 ? now * 4.6 + i : null, nod: 0.08 }); } }); },
    /** 日后：另一家的孩子指着石头问 */
    later({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'noon', stones: 11, tents: 0, city: 0 }); lens(v, 1, () => { J.olive(110, 238, 1.1); stone(GILGAL.stones + 69, 247, 1.25, 0, 0, 1); person('later', 196, F + 4, { k: 1, nod: 0.12, breath: br(now), h1: [14, -50] }); person('laterkid', 226, F + 8, { k: 0.6, h1: [lerp(8, 33, p.ask), lerp(-42, -66, p.ask)], nod: -0.04 }); }); },
    girlside({ now, p }) {
      const v = cam(p, now), wet = p.look > 0.01; J.jordan(v, now, wet ? { time: 'day', flood: 1 } : { time: 'day', dry: 1 });
      lens(v, 1, () => {
        people(450, 800, now, 11); if (wet) { person('woman2', 410, F + 4, { k: 0.86, face: -1 }); bearer('dad', 352, F + 6, 0.92, { face: -1, nod: 0.02, breath: br(now) }); person('girl', 380, F + 8, { k: 0.56, face: -1, h1: [lerp(8, 30, p.tug), lerp(-42, -74, p.tug)], nod: -0.15 }); }
        else { person('woman2', 392, F + 4, { k: 0.86, face: -1, h1: [22, -52] }); person('girl', 360, F + 8, { k: 0.56, face: -1, h1: [14, -96], breath: br(now) }); }
      });
    },
    prints({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day', { sun: null }); lens(v, 0.8, () => { box(-1500, 160, 3400, 500, '#a88a5e'); J.folk(-200, 700, 168, 14, now, { k: 0.8, walk: 1, face: 1, seed: 7 }); });
      lens(v, 1, () => { flat(182, '#9a7a52'); for (let r = 0; r < 7; r++) for (let n = 0; n < 34; n++) { const i = (r * 34 + n) % 290, t = r / 6, x = -420 + n * 38 + RN[i] * 26, y = 190 + t * t * 100 + RN[i + 90] * 9, k = 0.5 + t * 0.9, kind = RN[i + 180]; put(x, y, k * (kind < 0.25 ? 0.62 : 1), () => { if (kind < 0.7) { oval(-3, 0, 7, 3.4, '#7d5f3f'); oval(6, -0.6, 4, 2.8, '#7d5f3f'); for (let q = 0; q < 4; q++) oval(11 - q * 0.6, -3 + q * 1.6, 1.4, 1, '#7d5f3f'); } else { oval(-1, -2, 4, 1.7, '#7d5f3f', 0.12); oval(-1, 2, 4, 1.7, '#7d5f3f', -0.12); } }, 0.1 - RN[i + 40] * 0.3); } });
    },
    sweat({ now, p }) { const v = cam(p, now); dry(v, now); lens(v, 1, () => { people(420, 800, now, 8); J.arkTeam(204, 262, now, { k: 0.72, go: 0, shine: 0.4 }); for (const [x, y] of [[262, 206], [276, 210]]) for (let n = 0; n < 2; n++) { const u = un(now * 0.55 + n / 2 + x * 0.013); oval(x, y + u * u * 52, 0.9, 1.7, `rgba(150,208,226,${1 - u * 0.4})`); } }); },
    file({ now, p, s }) { const v = cam(p, now); dry(v, now); lens(v, 1, () => { people(470, 820, now, 8); J.arkTeam(120, 252, now, { k: 0.56, go: 0 }); for (let i = 11; i >= 0; i--) { const x = lerp(210, 408, p.go) - i * 34, y = x > 290 ? 246 : lerp(290, 246, cl((x - 210) / 80)); bearer(TWELVE[(i + 2) % 12], x, y, 0.78, { step: s < 3.2 ? now * 4.2 + i : null }, i); } }); },
    /** 水回来以后，河底的十二块 */
    under({ now, p }) {
      const v = cam(p, now), d = p.deep; S.wash(['#8fd0d8', '#3f8ea6', '#1f5f7c', '#174a63'], -140, 270);
      lens(v, 0.4, () => { for (let n = 0; n < 9; n++) poly([[-200 + n * 95, -200], [-170 + n * 95, -200], [-120 + n * 95 + Math.sin(now * 0.4 + n) * 14, 300], [-190 + n * 95 + Math.sin(now * 0.4 + n) * 14, 300]], 'rgba(224,250,250,.09)'); });
      lens(v, 1, () => {
        flat(236, '#5f6a58'); for (let n = 0; n < 50; n++) oval(-400 + RN[n] * 1200, 242 + RN[n + 40] * 60, 9, 4, n % 2 ? '#525c4e' : '#74806a'); ring12(12, 200, 244, 1.35);
        for (const x of [36, 74, 334, 372, -30, 440]) for (let q = -1; q <= 1; q++) limb([[x + q * 5, 246], [x + q * 7 + Math.sin(now + x + q) * 5, 224], [x + q * 8 + Math.sin(now + x + q + 0.6) * 10, 200 + Math.abs(q) * 9]], '#4f8f62', 3);
        for (let n = 0; n < 7; n++) { const f = n % 2 ? 1 : -1, x = f > 0 ? -160 + un(now * 0.03 + n / 7) * 720 : 560 - un(now * 0.026 + n / 7) * 720, y = 104 + n * 15 + Math.sin(now + n) * 4; put(x, y, 0.9, () => { oval(0, 0, 12, 5, n % 3 ? '#c9d8d4' : '#e6b070'); poly([[-9, 0], [-18, -6], [-18, 6]], n % 3 ? '#a7bcb8' : '#c98f50'); oval(7, -1, 1.1, 1.1, '#1f3440'); }, 0, f); }
        for (let n = 0; n < 12; n++) { const u = un(now * 0.12 + RN[n]); oval(100 + RN[n + 20] * 220, 236 - u * 190, 1.6 + RN[n + 5] * 2, 1.6 + RN[n + 5] * 2, 'rgba(240,252,252,.5)'); }
      });
      if (d < 1) { g.fillStyle = `rgba(160,128,88,${0.5 * (1 - d)})`; g.fillRect(-1600, -900, 3800, 2400); }
    },
    armed({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.5, () => { box(-1500, 198, 3400, 300, '#c4b27c'); J.farJericho(330, 202, 0.7, 'day'); for (let n = 0; n < 9; n++) S.palm(250 + n * 24, 204, 0.18, now); });
      lens(v, 1, () => { flat(216, '#cdb27c'); const d = p.go * 60 + now * 2; J.folk(-560 + d, 170 + d, 226, 38, now, { k: 1.5, walk: 1, spears: 1, seed: 3 }); J.folk(-560 + d, 150 + d, 242, 24, now, { k: 2.1, walk: 1, spears: 1, seed: 90 }); const m = (w, x, y, i) => { limb([[x + 15, y], [x + 15, y - 118]], '#8a5a34', 2.8); poly([[x + 10, y - 116], [x + 15, y - 134], [x + 20, y - 116]], '#d3d8da'); person(w, x, y, { k: 0.95, step: now * 4.6 + i, h2: [15, -62] }); }; const X = p.go * 60; m('reuben', 116 + X, 256, 1); m('eastman2', 160 + X, 254, 2); m('eastman', 204 + X, 258, 0); S.dust(262, now, 0.2); });
    },
    path({ now, p, s }) {
      const v = cam(p, now), b = p.back; J.air(v, now, 'day'); lens(v, 0.5, () => { box(-1500, 198, 3400, 300, '#c4b27c'); J.farJericho(380, 202, 0.6, 'day'); });
      lens(v, 1, () => {
        flat(214, '#c9ae78'); poly([[-1500, 214], [-60, 214], [40, 246], [-40, 420], [-1500, 420]], '#a08058'); J.arkTeam(-120, 246, now, { k: 0.36, go: 0 });
        J.folk(60, 640, 226, 26, now, { k: 2.2, seed: 5, face: -1 });
        row([['man2', 118, 0.88, { face: 1 }], ['woman', 158, 0.86], ['elder', 262, 0.9, { face: -1 }], ['brother', 300, 0.92, { face: -1 }], ['woman2', 338, 0.86, { face: -1 }], ['man', 376, 0.9, { face: -1 }]], 236, now, { nod: 0.42, lean: 0.14 });
        person('joshua', p.x, 254, { k: 1, face: b > 0.5 ? -1 : 1, step: s < 3 && b < 0.02 && p.x < 212 ? now * 4.4 : null, breath: br(now) });
      });
    },
    alone({ now, p }) { const v = cam(p, now); dry(v, now); lens(v, 1, () => { people(420, 900, now, 8); ring12(12, 204, 284, 0.72); J.arkTeam(204, 262, now, { k: 0.62, go: 0, shine: 0.5 }); }); },
    call({ now, p }) { const v = cam(p, now); dry(v, now); lens(v, 1, () => { above(334, F - 20, p.light, now); people(420, 800, now, 8); J.arkTeam(190, 262, now, { k: 0.62, go: 0 }); const q = p.shout; person('joshua', 334, F + 4, { k: 1, face: -1, nod: p.light > 0.3 ? -0.16 : 0, lean: 0.12 * q, h1: [lerp(8, 17, q), lerp(-42, -94, q)], h2: [lerp(-5, 19, q), lerp(-40, -90, q)], breath: br(now) }); }); },
    /** 上游的水冲下来：front 水头走到哪里 */
    surge({ now, p }) {
      const v = cam(p, now); dry(v, now); const y1 = lerp(201, 460, p.front), a = [], b = [];
      lens(v, 1, () => {
        ring12(12, 204, 284, 0.72);
        for (let n = 0; n <= 16; n++) { const y = lerp(198, y1, n / 16), [l, r] = J.edge(y, 1); a.push([l, y]); b.unshift([r, y]); } poly([...a, ...b], '#5b8c98');
        for (let n = 0; n < 40; n++) { const u = un(RN[n] + now * 0.3), y = 199 + u * u * (y1 - 199), [l, r] = J.edge(y, 1), q = (y - 190) / 50; limb([[lerp(l, r, RN[n + 60]), y], [lerp(l, r, RN[n + 60]) + 10 * q, y + 1]], `rgba(244,250,246,${0.7 * Math.sin(Math.PI * u)})`, 1 + q); }
        const [l, r] = J.edge(y1, 1), w = r - l, z = cl(w / 200, 0.1, 1.6), top = [], bot = [], mid = []; for (let n = 0; n <= 18; n++) { const x = lerp(l, r, n / 18), j = Math.sin(now * 5 + n * 1.7) * 3 * z; top.push([x, y1 - (13 + RN[n] * 9) * z + j]); mid.push([x, y1 - 4 * z + j * 0.6]); bot.unshift([x, y1 + (3 + RN[n + 30] * 8) * z]); } poly([...top, ...bot], '#7fb0b8'); limb(top, '#f6faf6', 4.5 * z); poly([...mid, ...bot], '#eef6f3'); for (let n = 0; n < 12; n++) { const u = un(now * 0.9 + RN[n]); oval(lerp(l, r, RN[n + 9]), y1 - (14 + u * 26) * z, 2 * z * (1 - u), 2 * z * (1 - u), 'rgba(246,250,246,.9)'); }
        people(420, 900, now, 8);
      });
    },
    lay({ now, p, s }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0 }); const u = p.put;
      lens(v, 1, () => { TWELVE.forEach((w, i) => { const x = 60 + i * 34, y = F + (i % 2 ? 14 : 0), q = cl(u * 1.6 - i * 0.05); if (q < 0.15) bearer(w, x, y, 0.86, { step: p.put < 0.01 && s < 3 ? now * 4.4 + i : null }, i); else { const l = Math.sin(Math.PI * cl(q)); stone(x + 22, y + 3 - (1 - cl(q)) * 60, 0.92, i, 0, w === 'dad'); person(w, x, y, { k: 0.86, lean: 0.85 * l, h1: q > 0.98 ? [-4, -82] : [30, lerp(-60, -14, q)], h2: q > 0.98 ? undefined : [27, lerp(-58, -12, q)], breath: br(now, i) }); } }); });
    },
    raise({ now, p, s }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'dusk', stones: Math.min(11, p.n), fires: 0 }); const n = cl(p.n, 0, 11.9), x = GILGAL.stones + (n < 6 ? (n - 2.5) * 23 : (n - 8.5) * 25) - 40, w = p.n < 11.9;
      lens(v, 1, () => { if (p.n > 11) stone(GILGAL.stones + 69, 247, 1.25, 0, 0, 1); else stone(GILGAL.stones + 112, 250, 1.1, 0, 0, 1); person('dad', 446, F + 4, { k: 0.95, face: -1 }); person('girl', 420, F + 8, { k: 0.56, face: -1 }); row([['elder', 120, 0.92], ['woman', 88, 0.88]], F + 4, now); person('joshua', w ? x : 226, F + 12, { k: 1, lean: w ? 0.55 + 0.25 * Math.sin(now * 3) : 0, h1: w ? [34, -28] : undefined, h2: w ? [30, -24] : undefined, step: w && s < 3 ? now * 2 : null, breath: br(now) }); });
    },
    /** 四十年前过红海的战士，一个一个不见了，剩下两个 */
    sea({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [200, 150, 20], hills: null });
      lens(v, 1, () => {
        const X = 200, hz = 184; box(-1500, hz, 3400, 700, '#3b7f9c'); poly([[X - 8, hz], [X + 8, hz], [X + 330, 420], [X - 330, 420]], '#a08468');
        for (const f of [-1, 1]) { poly([[X + f * 8, hz], [X + f * 14, hz - 12], [X + f * 170, hz - 96], [X + f * 700, hz - 170], [X + f * 700, 420], [X + f * 330, 420]], '#2f86a2'); limb([[X + f * 14, hz - 12], [X + f * 80, hz - 50 + Math.sin(now * 1.5) * 2], [X + f * 170, hz - 96], [X + f * 700, hz - 170]], 'rgba(246,252,250,.95)', 4); for (let n = 1; n < 9; n++) limb([[X + f * (12 + n * 18), hz - n * 9], [X + f * (12 + n * 29), hz + n * n * 2.8]], 'rgba(190,230,238,.3)', 2.6); }
        const G = p.gone; for (let r = 0; r < 4; r++) for (let i = 0; i < 5 + r; i++) { const m = 5 + r, k = 0.9 + r * 0.42, y = 204 + r * 17, j = r * 9 + i, x = X + (i - (m - 1) / 2) * (22 + r * 10); fade(1 - cl(G * 2.1 - RN[j + 30]), () => J.wee(x, y, k, ['#c9b48a', '#5a8a94', '#8f9a5a', '#a86a7a', '#8a6a4a'][j % 5], now + j, { walk: G < 0.05 ? 1 : 0, spear: j % 2, robe: 0, time: 'dawn' })); }
        person('caleb2', X + 26, 262, { k: 0.92, step: G < 0.05 ? now * 4.4 : null }); person('joshua', X - 22, 264, { k: 0.92, step: G < 0.05 ? now * 4.4 + 1 : null });
      });
    },
    /** 有人往西跑，去报信 */
    run({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { person('runner', p.x, 246, { k: 0.95, step: now * 9, lean: 0.24, h1: [22 + Math.sin(now * 9) * 10, -58], h2: [-14 - Math.sin(now * 9) * 10, -52] }); S.dust(250, now * 2, 0.16); }); },
  };
};
CASTS.caleb2 = JOSHUA_FOLK.calebyoung;
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
