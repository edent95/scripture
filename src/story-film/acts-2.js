// 《使徒行传》第 2 章，「讲成故事」的写法：上一次有人当面问，彼得说不认识耶稣；这一次他走到门口，对着满街的人说了出来。另一条线是一个从帕提亚来的人（经文只说有帕提亚人，他的事是改编）。
// 人是平涂的（people.js），长相在 bible-stage.js 和 acts-stage.js，楼上的屋子、街、美门在 acts-stage.js。圣灵只画风吹的帘子和一朵朵火；耶稣只画一道光；十字架只画空的，远远的。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, GATE, actsStage } from './acts-stage.js';
import { GOSPEL_FOLK } from './gospel-stage.js';

const F = ACTS_FOLK, MORE = {
  bart: GOSPEL_FOLK.bartholomew,
  james2: GOSPEL_FOLK.jamesalph,
  zealot: GOSPEL_FOLK.simonz,
  judasj: GOSPEL_FOLK.thaddaeus,
  parthian0: { ...F.parthian, turban: undefined }, mother: { ...F.sapphira, top: '#a8506a', cloth: '#a8506a', shade: '#833a50', wrap: '#e6b8a0', band: '#833a50' },
  maid: { ...F.rhoda, top: '#8a6f9a', cloth: '#8a6f9a', shade: '#6a5378', sash: '#e2c88f', wrap: '#d8cbe0', band: '#6a5378' },
  jarmaid: { ...F.rhoda, top: '#b0b8a0', cloth: '#b0b8a0', shade: '#8a927a', sash: '#7a4a3a', wrap: '#e6d6b8', band: '#8a927a' }, boy: { ...F.timothy },
};
const HALL = { cx: 160, cy: 150, z: 1, wind: 0, fire: 0, hand: 0, hush: 0, talk: 0 };
const TALK = { cx: 200, cy: 140, z: 0.9, hand: 0, look: 0, hurt: 0, maid: 0, up: 0, laugh: 0 };
const START = {
  feast: { cx: 200, cy: 130, z: 0.8 },
  hall: HALL,
  gather: { cx: 200, cy: 140, z: 0.85, run: 0, stop: 0, talk: 0, laugh: 0, pin: 0 },
  gatherLate: { cx: 200, cy: 140, z: 1, run: 1, stop: 1, talk: 0, laugh: 0, pin: 0 },
  east: { cx: 200, cy: 140, z: 1, x: 120 },
  cradle: { cx: 200, cy: 160, z: 1.3 },
  yard: { cx: 200, cy: 150, z: 1.1, turn: 0 },
  weep: { cx: 200, cy: 140, z: 0.9 },
  step: { cx: 300, cy: 150, z: 1.2, x: 346 },
  talk: TALK, talk2: { ...TALK, hand: 1 },
  pour: { cx: 200, cy: 140, z: 0.9, a: 0 },
  signs: { cx: 200, cy: 120, z: 0.9, d: 0 },
  cross: { cx: 200, cy: 140, z: 0.9 },
  tomb: { cx: 200, cy: 150, z: 1, open: 0 },
  david: { cx: 200, cy: 150, z: 1 },
  dtomb: { cx: 200, cy: 140, z: 0.9 },
  seen: { cx: 200, cy: 150, z: 1 },
  alley: { cx: 200, cy: 150, z: 1, x: -170, turn: 0 },
  pool: { cx: 200, cy: 140, z: 0.85, x: 0, par: 0 },
  poolLate: { cx: 200, cy: 150, z: 1.2, x: 1, par: 0 },
  spill: { cx: 300, cy: 140, z: 1 },
  give: { cx: 200, cy: 150, z: 1, purse: 0, sack: 0 },
  bags: { cx: -90, cy: 160, z: 1.2 },
  bread: { cx: 200, cy: 150, z: 1, give: 0 },
  open: { cx: 300, cy: 140, z: 0.9, x: 40 },
  gate: { cx: 220, cy: 130, z: 0.8, x: 470 },
};
export const BEATS = chain(START, [
  ['五旬节到了', 'feast', 8, { cx: 150, cy: 144, z: 1.1 }],
  ['彼得他们还坐在一处', 'hall', 7, { cx: 180, cy: 160, z: 1.15 }],
  ['彼得先是听见一点声音', 'hall', 6, { cx: 160, cy: 160, z: 2, hush: 1, wind: 0.12 }],
  ['忽然从天上有响声下来', 'hall', 7, { cx: 200, cy: 112, z: 1.2, wind: 1 }],
  ['约翰就在旁边', 'hall', 6, { cx: 132, cy: 180, z: 2, talk: 1 }],
  ['像火一样的舌头', 'hall', 8, { cx: 200, cy: 150, z: 1, fire: 1, talk: 0 }],
  ['落在马利亚头上', 'hall', 7, { cx: 372, cy: 176, z: 1.6 }],
  ['彼得抬起手', 'hall', 7, { cx: 160, cy: 176, z: 2.4, hand: 1 }],
  ['他们等的就是这个', 'hall', 7, { cx: 200, cy: 130, z: 0.8, hand: 1 }],
  ['街上的人听见了响声', 'gather', 8, { cx: 170, cy: 144, z: 1, run: 1 }],
  ['有一个从帕提亚来的', 'east', 8, { cx: 220, cy: 144, z: 1.2, x: 240 }],
  ['听了一句，站住了', 'gatherLate', 7, { cx: 226, cy: 160, z: 1.6, talk: 1 }],
  ['哄他睡觉的时候', 'cradle', 8, { cx: 196, cy: 178, z: 1.7 }],
  ['这些说话的不都是', 'gatherLate', 6, { cx: 340, cy: 150, z: 1.5, talk: 1 }],
  ['生来所说的家乡话', 'gatherLate', 6, { cx: 190, cy: 160, z: 1.9, talk: 1 }],
  ['大家报起自己的家乡来', 'gatherLate', 7, { cx: 90, cy: 160, z: 1.35, talk: 1 }],
  ['他们互相问', 'gatherLate', 6, { cx: 200, cy: 134, z: 0.85, talk: 1 }],
  ['后面有几个人笑起来', 'gatherLate', 6, { cx: -70, cy: 160, z: 1.9, laugh: 1, talk: 0 }],
  ['彼得在门里听见了', 'gatherLate', 6, { cx: 340, cy: 160, z: 1.9, pin: 1, laugh: 1, talk: 0 }],
  ['一个使女说', 'yard', 8, { cx: 160, cy: 160, z: 1.6, turn: 1 }],
  ['他走到了门口的台阶上', 'step', 7, { cx: 292, cy: 156, z: 1.3, x: 292 }],
  ['底下全是脸', 'talk', 7, { cx: 170, cy: 140, z: 0.9, hand: 1 }],
  ['现在才是白天的第三时', 'talk', 7, { cx: 290, cy: 130, z: 2 }],
  ['有人又笑了', 'talk', 5, { cx: 110, cy: 160, z: 1.5, laugh: 1 }],
  ['先知约珥早就说过', 'pour', 7, { cx: 200, cy: 130, z: 0.95, a: 1 }],
  ['儿子和女儿要说预言', 'pour', 8, { cx: 170, cy: 166, z: 1.5 }],
  ['抱着水罐的使女', 'talk2', 7, { cx: 40, cy: 164, z: 1.8, maid: 1 }],
  ['约珥还说到一个大日子', 'signs', 8, { cx: 200, cy: 112, z: 1.05, d: 1 }],
  ['笑声停了', 'talk2', 6, { cx: 230, cy: 146, z: 1.25 }],
  ['拿撒勒人耶稣', 'talk2', 7, { cx: 270, cy: 134, z: 1.8, hand: 0.4 }],
  ['把他钉死了', 'cross', 7, { cx: 200, cy: 146, z: 1.25 }],
  ['底下的脸色都变了', 'talk2', 5, { cx: 170, cy: 130, z: 0.8, hand: 0 }],
  ['解开了死亡的痛苦', 'tomb', 8, { cx: 206, cy: 160, z: 1.5, open: 1 }],
  ['大卫唱过一首诗', 'david', 8, { cx: 196, cy: 160, z: 1.5 }],
  ['他的坟墓到今天还在', 'dtomb', 7, { cx: 206, cy: 146, z: 1.15 }],
  ['好几个人回过头去', 'talk2', 6, { cx: 120, cy: 160, z: 1.5, look: 1, hand: 0 }],
  ['我们都是这件事的见证人', 'talk2', 7, { cx: 330, cy: 150, z: 1.5, look: 0, hand: 1 }],
  ['他们都看见过', 'seen', 7, { cx: 216, cy: 160, z: 1.25 }],
  ['坐在上帝的右边', 'talk2', 7, { cx: 250, cy: 60, z: 0.9, up: 1 }],
  ['彼得说得很慢', 'talk2', 7, { cx: 294, cy: 124, z: 2.5, up: 0.3 }],
  ['底下的人都站着不走', 'talk2', 5, { cx: 130, cy: 150, z: 1.1, hurt: 0.5, up: 0, hand: 0 }],
  ['心口像给什么扎了一下', 'talk2', 6, { cx: 206, cy: 164, z: 2.3, hurt: 1 }],
  ['有一队兵押着人', 'alley', 8, { cx: 190, cy: 160, z: 1.2, x: 140, turn: 1 }],
  ['我们该怎么办', 'talk2', 6, { cx: 210, cy: 144, z: 1.2, hurt: 1, hand: 0 }],
  ['你们要悔改', 'talk2', 7, { cx: 270, cy: 140, z: 1.6, hurt: 0.6, hand: 1 }],
  ['在远方的人。帕提亚', 'talk2', 6, { cx: 190, cy: 160, z: 2.2, hurt: 0, hand: 1 }],
  ['水池边排起了长队', 'pool', 8, { cx: 200, cy: 150, z: 1.1, x: 1 }],
  ['解下头巾', 'poolLate', 8, { cx: 238, cy: 178, z: 1.5, par: 1 }],
  ['增加了约三千人', 'poolLate', 7, { cx: 200, cy: 120, z: 0.75 }],
  ['他们坐到楼梯上', 'spill', 8, { cx: 290, cy: 150, z: 1.15 }],
  ['有人卖了自己的田', 'give', 7, { cx: 200, cy: 170, z: 1.6, purse: 1 }],
  ['一个寡妇领到了', 'give', 7, { cx: 270, cy: 166, z: 1.7, sack: 1 }],
  ['行李早就捆好了', 'bags', 7, { cx: -58, cy: 172, z: 1.5 }],
  ['又在各家掰饼', 'bread', 7, { cx: 200, cy: 160, z: 1.1 }],
  ['递到一半', 'bread', 7, { cx: 184, cy: 196, z: 2.3, give: 1 }],
  ['晚上也有人来', 'open', 8, { cx: 270, cy: 146, z: 1.1, x: 250 }],
  ['彼得和约翰又往圣殿走', 'gate', 9, { cx: 190, cy: 150, z: 1.05, x: 300 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...MORE }), A = actsStage(S, K), { poly, limb, box, oval, glow, lens, person, blaze, cam, flat, sky, above, rock, oil, put, jar, camel, palm } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.14 : null; };
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.7, SITF = { sit: 1, seat: 14, legs: 'cross' };
  /** 一朵像火的舌头，底在 (x, y)，不碰着头 */
  const tongue = (x, y, k, now) => { if (k < 0.03) return; const f = Math.sin(now * 7 + x) * 1.6; for (const [q, c] of [[1, '#f08a3a'], [0.7, '#ffc25e'], [0.4, '#fff0bf']]) { g.beginPath(); g.moveTo(x + f * q, y - 25 * k * q); g.quadraticCurveTo(x + 9 * k * q, y - 9 * k * q, x + 4.6 * k * q, y); g.quadraticCurveTo(x, y + 2.6 * k * q, x - 4.6 * k * q, y); g.quadraticCurveTo(x - 9 * k * q, y - 9 * k * q, x + f * q, y - 25 * k * q); g.fillStyle = c; g.fill(); } };
  const RING = [['james', -22, 246, 1], ['andrew', 24, 243, 1], ['john', 104, 242, 1], ['matthias', 256, 243, -1], ['thomas', 304, 242, -1], ['matthew', 350, 243, -1], ['mary', 400, 243, -1], ['woman', 448, 245, -1], ['jbrother', -70, 246, 1], ['bart', -4, 274, 1], ['james2', 58, 275, 1], ['zealot', 324, 275, -1], ['philipA', 372, 274, -1], ['judasj', 424, 275, -1]];

  function hall({ now, p }) {
    const v = cam(p, now), w = p.wind; A.upper(v, now, { time: 'day', wind: w });
    lens(v, 1, () => {
      const f = p.fire; if (f > 0.02) glow(200, 170, 330, 0.34 * f, '255,206,130');
      const one = ([who, x, y, face], i) => { const h = p.hush, lift = Math.max(h * 0.5, w) * 0.3, t = who === 'john' ? p.talk : 0; person(who, x, y, { face: t > 0.4 ? 1 : face, ...SITF, nod: 0.14 - lift - 0.05 * f, lean: 0.1 * t, h1: t > 0.05 ? [lerp(17, 34, t), lerp(-25, -58 + Math.sin(now * 5) * 3, t)] : w > 0.6 && f < 0.3 && i % 3 === 0 ? [15, -74] : null, breath: br(now, x) }); if (f > 0.02) tongue(x + face * 2, y - 84, cl(f * 1.7 - 0.05 * i) * 0.95, now); };
      RING.forEach((q, i) => { if (q[2] < 260) one(q, i); });
      const q = p.hand; person('peter', 158, 250, { ...SITF, nod: lerp(0.12, -0.16, Math.max(p.hush, w) * (1 - q)) + 0.06 * q, h1: q > 0.05 ? [lerp(17, 34, q), lerp(-25, -56, q)] : null, breath: br(now) }); if (f > 0.02) tongue(160, 165, f, now); if (q > 0.05) glow(192, 192, 34, 0.55 * q, '255,220,150');
      RING.forEach((r, i) => { if (r[2] > 260) one(r, i); });
      if (w > 0.2) for (let n = 0; n < 12; n++) { const u = (((RN[n + 5] + now * 0.55) % 1) + 1) % 1, x = 520 - u * 700, y = 70 + RN[n + 45] * 150, a = 0.34 * w * Math.sin(Math.PI * u); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 7, x + 84, y + 2); g.strokeStyle = `rgba(255,246,226,${a})`; g.lineWidth = 1.8; g.lineCap = 'round'; g.stroke(); }
    });
  }

  // ── 门口的街 ──
  const FAR = (now, o = {}) => A.crowd(-420, 250, 214, 46, now, { k: 0.98, spread: 9, seed: 12, face: 1, ...o });
  const MIDS = [['woman2', -128], ['cretan', -72], ['elder', -20], ['citizen', 34], ['africanj', 84], ['arab', 134]], NEAR = [['romanj', -100], ['man2', -44], ['egyptj', 164], ['parthian', 212]];
  const crew = (now, { talk = 0, list = [['james', 268, 215], ['andrew', 330, 214], ['john', 366, 215], ['thomas', 402, 214], ['matthias', 440, 238], ['matthew', 474, 240]] } = {}) => list.forEach(([w, x, y], n) => person(w, x, y, { face: -1, h1: talk > 0.05 && n % 2 === 0 ? [lerp(8, 32, talk), lerp(-42, -64 + Math.sin(now * 2.6 + n) * 4, talk)] : null, h2: talk > 0.05 && n % 2 ? [lerp(4, 28, talk), lerp(-42, -56 + Math.sin(now * 2.2 + n) * 4, talk)] : null, breath: br(now, x) }));
  function gather({ now, p }) {
    const v = cam(p, now), r = p.run, off = (1 - r) * -330; A.street(v, now, { time: 'day', open: 1 });
    lens(v, 0.86, () => A.crowd(-420 + off * 0.6, 250 + off * 0.5, 222, 46, now, { k: 0.98, spread: 9, seed: 12, face: 1 }));
    lens(v, 1, () => {
      crew(now, { talk: Math.max(p.talk, 0.5 * r) }); if (p.pin > 0.3) person('peter', 348, 217, { face: -1, nod: 0.12, a: cl(p.pin * 1.6 - 0.5), breath: br(now) });
      const t = p.talk, go = (id, x) => (r < 0.985 ? gait(id, x + off) : null);
      MIDS.forEach(([w, x], n) => person(w, x + off, 240, { k: 0.94, face: t > 0.5 && n % 3 === 1 ? -1 : 1, step: go('g' + n, x * 1.1), h1: t > 0.4 && n % 2 ? [28, -60 + Math.sin(now * 3 + n) * 4] : null, breath: br(now, x) }));
      NEAR.forEach(([w, x], n) => { const l = w === 'man2' || w === 'romanj' ? p.laugh : 0, eg = w === 'egyptj' ? t : 0; person(w, x + off * 1.1 - (w === 'parthian' ? 0 : 0), 250, { face: l > 0.4 && w === 'man2' ? -1 : 1, step: go('n' + n, x), lean: -0.3 * l * (0.75 + 0.25 * Math.sin(now * 7 + n)), nod: -0.22 * l, h1: l > 0.1 ? (w === 'romanj' ? [lerp(8, 30, l), lerp(-42, -86, l)] : [lerp(8, 34, l), lerp(-42, -62, l)]) : eg > 0.05 ? [lerp(8, 38, eg), lerp(-42, -62, eg)] : w === 'parthian' && t > 0.05 ? [lerp(8, 12, t), lerp(-42, -72, t)] : null, breath: br(now, x) }); if (w === 'romanj' && l > 0.6) { const cx = x + 27, cy = 250 - 88; poly([[cx - 6, cy - 9], [cx + 8, cy - 9], [cx + 5, cy + 4], [cx - 3, cy + 4]], '#c98a4a'); limb([[cx - 6, cy - 9], [cx + 8, cy - 9]], '#e9b478', 2); } });
    });
  }
  function talk({ now, p }) {
    const v = cam(p, now), h = p.hurt; A.street(v, now, { time: 'day', open: 1 }); lens(v, 0.86, () => FAR(now, { face: p.look > 0.5 ? -1 : 1 }));
    lens(v, 1, () => {
      crew(now, { list: [['john', 340, 215], ['andrew', 374, 214], ['james', 408, 215], ['matthias', 442, 238], ['thomas', 476, 240], ['matthew', 510, 238]] }); if (p.up > 0.02) above(296, 214, 0.8 * p.up, now);
      const q = p.hand; person('peter', 294, 215, { face: -1, h1: q > 0.05 ? [lerp(8, 32, q), lerp(-42, -72 + Math.sin(now * 1.7) * 3, q)] : null, nod: p.up > 0.1 ? -0.2 * p.up : 0.06, breath: br(now) });
      const L = p.look, face = (n) => (L > 0.5 && n % 3 !== 1 ? -1 : 1), lg = p.laugh;
      MIDS.forEach(([w, x], n) => person(w, x, 240, { k: 0.94, face: face(n), nod: -0.1 + 0.44 * h * (0.6 + 0.4 * RN[n]), lean: -0.08 * lg * (n % 2), breath: br(now, x) }));
      if (p.maid > 0.02) { person('jarmaid', 46, 256, { face: 1, nod: -0.08, h1: [16, -62], h2: [12, -50], breath: br(now) }); jar(62, 212, 0.72, '#b8683c'); }
      NEAR.forEach(([w, x], n) => { const me = w === 'parthian'; person(w, x, 250, { face: face(n + 1), nod: -0.12 + 0.46 * h, lean: (me ? 0.08 : 0.04) * h - 0.09 * lg, h1: me && h > 0.05 ? [lerp(8, 13, h), lerp(-42, -72, h)] : null, breath: br(now, x) }); });
    });
  }
  /** 水池：石阶下到水里 */
  function pool({ now, p }) {
    const v = cam(p, now); A.skyline(v, now, 'day', 0, 300); lens(v, 0.66, () => { box(-1500, 200, 3400, 900, '#cdb185'); for (let n = -10; n < 16; n++) A.block(n * 88, 206, 78, 40 + RN[n + 12] * 40, { door: 1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#cfb385' }); });
    lens(v, 0.86, () => A.crowd(-460, 860, 214, 64, now, { k: 0.95, spread: 9, seed: 44 }));
    lens(v, 1, () => {
      A.paving(226, '#d6bf96', 'day', 80); box(80, 236, 260, 900, '#4f94a4'); for (let n = 0; n < 3; n++) { const x = 80 + n * 16, y = 236 + n * 9; box(x, y, 260 - n * 32, 10, ['#e6d6b2', '#cdb98f', '#8fb3ac'][n]); } box(112, 258, 200, 900, '#4f94a4'); poly([[80, 236], [80, 400], [-1600, 400], [-1600, 236]], '#d6bf96'); poly([[340, 236], [340, 400], [1900, 400], [1900, 236]], '#d6bf96'); limb([[80, 237], [80, 400]], '#b39c74', 3); limb([[340, 237], [340, 400]], '#b39c74', 3);
      const Q = [['woman', 366], ['africanj', 402], ['citizen', 438], ['jarmaid', 474], ['elder', 510], ['cretan', 546]]; Q.forEach(([w, x], n) => person(w, x - 14 * p.x, 238, { face: -1, breath: br(now, x), nod: 0.04 * n })); [['egyptj', 30], ['woman2', -8], ['man2', -46]].forEach(([w, x]) => person(w, x, 238, { face: x > 0 ? 1 : -1, breath: br(now, x) }));
      // 水里：彼得和约翰扶着人；受洗的人沉下去又起来
      const w = Math.sin(now * 0.9), d = Math.max(0, w) * 24, a = p.par; person('john', 112, 284, { h1: [24, -56], breath: br(now, 1) }); person('peter', 160, 290, { h1: [34, -56 + d * 0.8], h2: [28, -60 + d * 0.8], breath: br(now) });
      if (a < 0.5 && a < 0.02) person('arab', 206, 290 + d, { face: -1, nod: 0.28, h1: [12, -58], h2: [9, -56] }); else { const x = lerp(318, 208, ramp(a, 0.35, 1)), y = lerp(238, 290, ramp(a, 0.35, 0.8)); person(a > 0.22 ? 'parthian0' : 'parthian', x, y, { face: -1, step: gait('par', x), nod: 0.2, h1: a < 0.22 ? [6, -92] : null, breath: br(now) }); }
      if (a > 0.22) { oval(324, 233, 12, 5, '#c98a2c'); oval(321, 230, 9, 4.4, '#e0a040'); }
      g.save(); g.beginPath(); g.rect(96, 262, 232, 700); g.clip(); g.fillStyle = 'rgba(74,146,162,.94)'; g.fillRect(96, 262, 232, 700); g.restore(); limb([[98, 262], [326, 262]], 'rgba(240,250,250,.6)', 1.6); for (let n = 0; n < 9; n++) { const x = 104 + n * 24 + Math.sin(now * 1.3 + n) * 4, y = 267 + (n % 3) * 8; limb([[x, y], [Math.min(324, x + 14), y]], 'rgba(236,248,248,.5)', 1.7); }
    });
  }

  return {
    feast({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'day', open: 0 }); lens(v, 0.86, () => A.crowd(-460, 620, 216, 60, now, { k: 0.98, spread: 9, seed: 5 }));
      lens(v, 1, () => { const w = (x0, sp) => ((((x0 + now * sp + 320) % 760) + 760) % 760) - 320; for (const [who, x, sp, y] of [['arab', -40, 11, 242], ['cretan', 120, -9, 240], ['romanj', 200, 10, 246], ['woman2', 330, -10, 244], ['africanj', 420, 9, 252]]) { const q = w(x, sp); person(who, q, y, { face: sp > 0 ? 1 : -1, step: now * 3.2 + x }); } S.donkey(40, 254, 1, now, { load: 1 }); person('egyptj', 84, 254, { h1: [-18, -44], breath: br(now) }); person('child', 128, 256, { k: 0.62, breath: br(now, 2) }); });
    },
    hall, gather, gatherLate: gather, talk, talk2: talk, pool, poolLate: pool,
    east({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [84, 142, 20], hills: ['#a5788e', '#8f6a80'], y: 186 }); lens(v, 0.6, () => { S.ridge(204, 14, '#c9905f', 0.013, 3); for (const x of [-120, 300, 420]) palm(x, 206, 0.6, now); });
      lens(v, 1, () => { flat(222, '#d9a870'); poly([[-1600, 238], [1900, 230], [1900, 262], [-1600, 274]], '#ecc78e'); for (const [x, k] of [[20, 0.7], [400, 0.9]]) rock(x, 232, k, '#b98a68', '#96694e'); const st = gait('east', p.x); camel(p.x - 96, 250, 0.98, now, { load: 1, go: 1 }); camel(p.x - 220, 246, 0.86, now + 1, { load: 1, go: 1 }); person('parthian', p.x, 254, { step: st ?? null, h1: [20, -50] }); S.staff(p.x + 20, 252, 88); }); S.dust(238, now, 0.12);
    },
    cradle({ now, p }) {
      const v = cam(p, now); S.wash(['#2a2140', '#4a3048', '#6e4444'], -120, 230);
      lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#5f4150'); for (let n = -8; n < 12; n++) { const x = n * 150 + 60; box(x, 20, 84, 150, n % 2 ? '#8f3f4a' : '#3f6a72'); for (let q = 0; q < 4; q++) poly([[x + 42, 30 + q * 34], [x + 64, 47 + q * 34], [x + 42, 64 + q * 34], [x + 20, 47 + q * 34]], n % 2 ? '#d99a5a' : '#c9b07a'); for (let q = 0; q < 8; q++) limb([[x + 5 + q * 10.6, 170], [x + 5 + q * 10.6, 178]], '#d9b878', 1.6); } flat(228, '#6b4440'); poly([[60, 238], [360, 238], [390, 268], [30, 268]], '#9a4a44'); oil(322, 226, 1.4, now); box(300, 226, 44, 14, '#5a3a2c', 2);
        oval(236, 254, 62, 9, '#d9c49a'); oval(286, 247, 17, 8, '#efe2c4'); poly([[196, 254], [204, 240], [262, 238], [276, 254]], '#4f7f8a'); limb([[204, 241], [262, 239]], '#8fc0c4', 2.4); oval(283, 241, 9.4, 9, '#2a1a18'); oval(281, 242.5, 7.4, 7.4, '#b57c55');
        const q = Math.sin(now * 1.7) * 3; person('mother', 178, 254, { ...SITF, lean: 0.22, nod: 0.36, h1: [56 + q, -20], h2: [22, -26], breath: br(now) }); });
    },
    yard({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null, sun: [60, 10, 12] });
      lens(v, 0.7, () => { box(-1500, 60, 3400, 160, '#3a3452'); box(-1500, 52, 3400, 10, '#4b4366'); for (let n = -9; n < 14; n++) { box(n * 130 - 18, 110, 44, 110, '#241f3a'); box(n * 130 - 24, 102, 56, 9, '#4b4366'); } box(-1500, 214, 3400, 300, '#2a2542'); });
      lens(v, 1, () => { flat(228, '#352d48'); for (const x of [-60, 330]) A.pillar(x, 236, 260, 26, '#6a5f7c'); glow(236, 226, 150, 0.4, '255,160,90'); person('tguard', 330, 240, { face: -1, h1: [24, -52], h2: [22, -46], breath: br(now) }); person('servant', 368, 242, { face: -1, breath: br(now, 2) }); poly([[212, 232], [262, 232], [254, 246], [220, 246]], '#4a3a38'); blaze(237, 234, 38, 32, now);
        const t = p.turn, x = lerp(132, 116, t); person('maid', 196, 244, { face: -1, h1: [lerp(16, 36, t), lerp(-46, -70, t)], breath: br(now, 1) }); person('peter', x, 246, { face: t > 0.5 ? -1 : 1, nod: 0.3 * t, h2: t < 0.5 ? null : [-20, -64], breath: br(now), step: gait('yard', x) }); });
    },
    weep({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#5a4a70', '#4a3d62'], y: 196 }); A.dim(0.42, '22,24,66');
      lens(v, 1, () => { flat(228, '#453a5a'); box(216, 40, 1700, 200, '#544868'); box(210, 32, 1700, 10, '#675a7c'); for (let r = 0; r < 8; r++) { limb([[216, 64 + r * 22], [1900, 64 + r * 22]], 'rgba(30,20,50,.3)', 1.4); for (let n = 0; n < 34; n++) limb([[230 + n * 48 + (r % 2) * 24, 42 + r * 22], [230 + n * 48 + (r % 2) * 24, 64 + r * 22]], 'rgba(30,20,50,.24)', 1.4); } box(330, 118, 62, 112, '#2a2240'); glow(361, 180, 70, 0.4, '255,160,90'); person('peter', 178, 246, { lean: 0.34, nod: 0.5 + Math.sin(now * 2.6) * 0.03, h1: [31, -83], h2: [30, -76], breath: Math.sin(now * 2.6) * 1.3 }); });
    },
    step({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'day', open: 1 }); lens(v, 0.86, () => FAR(now)); const st = gait('step', p.x);
      lens(v, 1, () => { const e = cl((346 - p.x) / 54); [['john', 346], ['andrew', 380], ['james', 412]].forEach(([w, x], n) => person(w, x, 215, { face: -1, breath: br(now, x) })); person('matthias', 446, 238, { face: -1 }); person('thomas', 478, 240, { face: -1 }); person('matthew', 512, 238, { face: -1 }); person('peter', p.x, 216, { face: -1, step: st, breath: br(now), nod: 0.1 * (1 - e) }); for (const [w, x] of [['parthian', 206], ['egyptj', 156], ['arab', 110]]) person(w, x, 250, { nod: -0.12, breath: br(now, x) }); });
    },
    pour({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7e4c6e', '#6a4062'], y: 196 });
      lens(v, 1, () => { flat(224, '#7d5a56'); above(190, 214, 0.9 * p.a, now); person('elder', 60, 250, { sit: 1, seat: 20, nod: 0.44, lean: 0.12, h1: [24, -30], breath: Math.sin(now) * 1.1 }); rock(56, 252, 1, '#8f7470', '#735a5a'); person('boy', 132, 246, { nod: -0.42, h1: [26, -70], breath: br(now) }); person('woman2', 184, 244, { nod: -0.2, h1: [22, -76], h2: [10, -80], breath: br(now, 1) }); person('child', 226, 248, { k: 0.68, nod: -0.35, h1: [20, -86], breath: br(now, 2) }); person('servant', 280, 246, { face: -1, nod: -0.36, h1: [18, -56], h2: [16, -52], breath: br(now, 3) }); jar(302, 248, 0.9, '#b8683c'); person('jarmaid', 336, 248, { face: -1, nod: -0.34, h1: [20, -72], breath: br(now, 4) });
        for (let n = 0; n < 34; n++) { const u = (((RN[n + 7] + now * 0.22) % 1) + 1) % 1, x = 20 + RN[n + 77] * 360, y = -40 + u * 280; limb([[x, y], [x, y + 9]], `rgba(255,236,186,${0.75 * p.a * Math.sin(Math.PI * u)})`, 2); } });
    },
    signs({ now, p }) {
      const v = cam(p, now), d = p.d; S.wash([A.mix('#4a6f9a', '#140b1c', d), A.mix('#a8a0a0', '#4a1a26', d), A.mix('#f0cf9a', '#a8402f', d)], -140, 210);
      lens(v, 0.2, () => { const q = A.mix('#ffeebd', '#1d1420', d); glow(110, 50, 110, 0.6 * (1 - d) + 0.12, '255,200,140'); oval(110, 50, 21, 21, q); glow(292, 66, 90, 0.4 * d, '220,80,60'); oval(292, 66, 17, 17, A.mix('#e9dfd0', '#b83a30', d)); for (let n = 0; n < 5; n++) oval(-160 + n * 190 + Math.sin(now * 0.2 + n) * 14, 128 + RN[n] * 24, 100, 10, `rgba(40,16,28,${0.4 * d})`); });
      lens(v, 0.5, () => { const c = A.mix('#c9ad82', '#3a1c2a', d); box(-1500, 196, 3400, 900, c); for (let n = -14; n < 22; n++) { const h = 26 + RN[n + 40] * 34; box(n * 52, 200 - h, 48, h, A.mix(n % 2 ? '#d6bf97' : '#c9ad82', n % 2 ? '#43212e' : '#371a28', d)); } }); lens(v, 1, () => { flat(222, A.mix('#b59a72', '#24121e', d)); for (const [x, y, k] of [[100, 244, 1.1], [128, 248, 1], [216, 244, 1.1], [246, 250, 1], [306, 246, 1.1], [336, 252, 0.9], [60, 252, 1]]) A.little(x, y, k, A.mix('#a5653f', '#1a0d18', d), { wrap: A.mix('#d3bfa0', '#1a0d18', d), skin: A.mix('#a26a44', '#1a0d18', d), arm: x % 3 === 0 ? 1 : 0 }); for (let n = 0; n < 3; n++) for (let q = 0; q < 6; q++) oval(30 + n * 170 + Math.sin(now * 0.7 + q) * q * 3, 200 - q * 22, 9 + q * 4, 9 + q * 2, `rgba(60,30,40,${0.2 * d})`); });
    },
    cross({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 158, 17], hills: null }); A.dim(0.2, '20,10,40'); lens(v, 0.4, () => S.ridge(196, 16, '#5c3650', 0.013, 2));
      lens(v, 1, () => { poly([[-1600, 262], [-60, 244], [110, 206], [210, 196], [310, 208], [480, 246], [1900, 262], [1900, 1200], [-1600, 1200]], '#33203a'); for (const [x, y, h] of [[136, 203, 66], [208, 197, 84], [278, 204, 66]]) { limb([[x, y + 4], [x, y - h]], '#1d1226', 5); limb([[x - h * 0.27, y - h * 0.76], [x + h * 0.27, y - h * 0.76]], '#1d1226', 4.4); } for (const x of [40, 62, 366]) A.little(x, x < 100 ? 238 : 232, 0.7, '#241630', { wrap: '#2f1d3a', skin: '#2a1a2e', face: x < 200 ? 1 : -1 }); });
    },
    tomb({ now, p }) {
      const v = cam(p, now), o = p.open; sky('dawn', v, now, { sun: null, hills: ['#a5788e', '#8f6a80'], y: 186 });
      lens(v, 1, () => { flat(228, '#a58a62'); poly([[60, 240], [74, 130], [130, 76], [230, 58], [330, 84], [420, 128], [560, 150], [1900, 160], [1900, 240]], '#b59a86'); poly([[230, 58], [330, 84], [420, 128], [560, 150], [1900, 160], [1900, 240], [330, 240], [270, 150]], '#9c8272'); for (const [x, y, w] of [[110, 130, 30], [150, 96, 40], [330, 130, 44], [380, 190, 50]]) limb([[x, y], [x + w, y + 6]], 'rgba(90,60,60,.35)', 2.4);
        g.beginPath(); g.moveTo(168, 240); g.lineTo(168, 182); g.arc(204, 182, 36, Math.PI, 0); g.lineTo(240, 240); g.closePath(); g.fillStyle = A.mix('#2a1f2c', '#ffe9b4', o); g.fill(); if (o > 0.02) { glow(204, 200, 130, 0.75 * o, '255,240,196'); poly([[168, 240], [240, 240], [290, 330], [90, 330]], `rgba(255,240,196,${0.35 * o})`); box(182, 214, 44, 7, '#d9bf96', 1); poly([[186, 214], [188, 208], [208, 206], [222, 209], [224, 214]], '#fffaf0'); }
        const x = lerp(204, 292, o); put(x, 204, 1, () => { oval(3, 2, 39, 39, '#6f5a52'); oval(0, 0, 39, 39, '#cbb39a'); for (const [a, b, c, d] of [[-20, -8, -4, -14], [6, 8, 24, 2], [-12, 18, 8, 22]]) limb([[a, b], [c, d]], '#9c8272', 2.4); }, 2.2 * o); for (const [a, k] of [[40, 0.8], [350, 0.7]]) S.bush(a, 244, k, '#7d8a5a'); });
    },
    david({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'night', 0.6, -400); lens(v, 1, () => { flat(230, '#4a4058'); box(-1600, 206, 3600, 26, '#5f5470'); box(-1600, 200, 3600, 8, '#766a88'); for (const x of [-120, 340]) A.pillar(x, 238, 260, 26, '#8a7f9c'); box(150, 218, 44, 26, '#6b4a3a', 3); limb([[152, 219], [192, 219]], '#e0b060', 2.4); oil(292, 206, 1.4, now); const q = Math.sin(now * 2.4) * 5; person('davidking', 172, 246, { sit: 1, seat: 28, nod: -0.16, h1: [36, -52 + q], h2: [28, -44], breath: br(now) });
        put(212, 196, 1, () => { g.beginPath(); g.moveTo(-12, 14); g.quadraticCurveTo(-20, -18, -10, -36); g.moveTo(16, 14); g.quadraticCurveTo(26, -14, 18, -36); g.strokeStyle = '#c98a3c'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); box(-15, 10, 34, 9, '#a86c2a', 3); limb([[-14, -32], [22, -32]], '#e0b060', 4); for (let n = 0; n < 6; n++) limb([[-7 + n * 4.4, 10], [-7 + n * 4.6, -31]], 'rgba(255,244,214,.85)', 1); }, 0.08); });
    },
    dtomb({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'day', 0, 60); lens(v, 1, () => { A.paving(228, '#cbb088', 'day'); box(116, 92, 188, 144, '#e2d2ae'); box(262, 92, 42, 144, '#bfab84'); for (let n = 0; n < 3; n++) box(106 - n * 8, 232 + n * 6, 208 + n * 16, 7, ['#f0e4c6', '#d9c79e', '#c2ae84'][n]); poly([[104, 94], [210, 34], [316, 94]], '#cfbb92'); poly([[210, 34], [316, 94], [262, 94]], '#a8946c'); limb([[106, 94], [314, 94]], '#f6ecd2', 4); box(182, 142, 56, 92, '#a8946c'); box(188, 148, 44, 86, '#5a4a42'); for (const x of [138, 164, 256, 282]) A.pillar(x, 234, 132, 12, '#f0e6cc'); for (const [w, x, f] of [['woman', 52, 1], ['man', 354, -1]]) person(w, x, 246, { face: f, nod: 0.24, breath: br(now, x) }); for (const x of [0, 420]) palm(x, 238, 1, now); });
    },
    seen({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 0.6, shut: 1 }); lens(v, 1, () => { for (const q of RING) if (q[2] < 260 && !['mary', 'woman', 'jbrother', 'matthias'].includes(q[0])) person(q[0], q[1], q[2], { face: q[3], ...SITF, nod: -0.04, breath: br(now, q[1]) }); A.risen(240, 246, 1, now, 116); person('peter', 158, 250, { ...SITF, nod: -0.1, h1: [28, -44], breath: br(now) }); for (const q of RING) if (q[2] > 260) person(q[0], q[1], q[2], { face: q[3], ...SITF, nod: -0.04, breath: br(now, q[1]) }); });
    },
    alley({ now, p }) {
      // 被押着走的那一位只画成光
      const v = cam(p, now); A.street(v, now, { time: 'dawn', open: 0 }); const st = gait('alley', p.x), z = (d) => (st === null ? null : st + d);
      lens(v, 1, () => { for (const d of [-58, 62]) { limb([[p.x + d + 17, 238], [p.x + d + 17, 112]], '#8a6444', 3.2); poly([[p.x + d + 13, 114], [p.x + d + 17, 98], [p.x + d + 21, 114]], '#c9ced4'); person('roman', p.x + d, 238, { step: z(d), h1: [17, -58] }); } A.risen(p.x, 242, 0.9, now, 96); for (const d of [-104, 108]) { limb([[p.x + d + 17, 244], [p.x + d + 17, 118]], '#8a6444', 3.2); poly([[p.x + d + 13, 120], [p.x + d + 17, 104], [p.x + d + 21, 120]], '#c9ced4'); person('roman', p.x + d, 244, { step: z(d + 9), h1: [17, -58] }); }
        const t = p.turn; person('parthian', lerp(262, 290, t), 266, { face: t > 0.5 ? 1 : -1, nod: 0.26 * t, breath: br(now), step: gait('pa', lerp(262, 290, t)) }); });
    },
    spill({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'night', lit: 1, open: 1 });
      lens(v, 1, () => { glow(346, 170, 150, 0.45, '255,190,110'); glow(346, 80, 170, 0.25, '255,190,110'); person('peter', 344, 215, { face: -1, h1: [30, -62 + Math.sin(now * 1.8) * 3], breath: br(now) }); for (const [w, x, y, f] of [['mary', 288, 216, 1], ['egyptj', 400, 216, -1], ['woman2', 262, 232, 1], ['man', 432, 232, -1], ['jarmaid', 206, 246, 1], ['cretan', 158, 246, 1], ['parthian0', 246, 262, 1], ['arab', 112, 248, 1], ['africanj', 304, 264, 1], ['elder', 374, 266, -1], ['woman', 424, 262, -1], ['boy', 64, 250, 1], ['citizen', 476, 250, -1], ['man2', 182, 268, 1]]) person(w, x, y, { face: f, ...SITF, nod: -0.06, breath: br(now, x) }); for (const x of [134, 340]) { blaze(x, 274, 13, 15, now); } });
    },
    give({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'day' }); const q = p.purse, k = p.sack;
      lens(v, 1, () => { for (const [w, x, f] of [['john', 48, 1], ['matthias', 8, 1]]) person(w, x, 242, { face: f, breath: br(now, x) }); const px = lerp(330, 258, q); if (k < 0.02) person('cretan', px, 246, { face: -1, step: gait('sell', px), h1: [lerp(16, 34, q), lerp(-56, -50, q)], breath: br(now) }); else { person('widow', 296, 248, { face: 1, nod: 0.18 * Math.sin(k * 3.14), h1: [22, -52], h2: [18, -36], breath: br(now) }); put(314, 246, 1, () => { poly([[-12, -26], [-15, -50], [-7, -66], [9, -66], [16, -48], [12, -26]], '#d2b27c'); poly([[-8, -66], [-11, -74], [12, -74], [9, -66]], '#b8965e'); limb([[-7, -66], [9, -66]], '#7a5a34', 2.6); }); person('mary', 240, 246, { face: 1, h1: [20, -50], breath: br(now, 2) }); person('woman2', 380, 246, { face: -1, breath: br(now, 3) }); person('elder', 420, 248, { face: -1, breath: br(now, 4) }); person('child', 352, 250, { k: 0.62, face: -1 }); }
        person('peter', 118, 246, { h1: [26, -50], breath: br(now) }); for (const x of [146, 208]) box(x, 206, 6, 46, '#6b4a32'); box(136, 198, 86, 8, '#9a6d47', 2); limb([[138, 199], [220, 199]], '#c4925f', 1.6); for (const [x, y] of [[150, 196], [158, 195], [154, 192]]) oval(x, y, 5, 2.2, '#cfd3d8'); const bx = k > 0.02 ? 190 : lerp(300, 200, ramp(q, 0.1, 1)), by = 198; put(bx, k > 0.02 ? by : lerp(192, by, ramp(q, 0.5, 1)), 1, () => { poly([[-11, 0], [-13, -8], [-6, -15], [6, -15], [13, -8], [11, 0]], '#7a4a34'); limb([[-6, -14], [6, -14]], '#e0b060', 2.4); poly([[-6, -15], [-8, -20], [8, -20], [6, -15]], '#7a4a34'); });
        for (const [x, c] of [[330, '#c9a871'], [352, '#d2b27c']]) if (k < 0.02) poly([[x - 12, 236], [x - 14, 212], [x, 204], [x + 14, 212], [x + 12, 236]], c); });
    },
    bags({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'dusk', lit: 0.6 });
      lens(v, 1, () => { put(-96, 246, 1.1, () => { for (const [x, y, w, h, c] of [[-22, 0, 44, 28, '#8f3f5a'], [-16, -28, 34, 20, '#4f7a80']]) { box(x, y - h, w, h, c, 6); for (const u of [0.28, 0.72]) limb([[x + w * u, y - h], [x + w * u, y]], '#e0b060', 2.2); } oval(28, -9, 9, 10, '#8a5a3a'); limb([[28, -18], [28, -22]], '#5a3a2a', 3); }); limb([[-58, 246], [-44, 132]], '#8a5a34', 3.4); person('parthian0', 6, 246, { face: 1, breath: br(now), h1: [24, -56] }); person('boy', 60, 246, { face: -1, h1: [22, -58 + Math.sin(now * 2) * 3], breath: br(now, 1) }); });
    },
    bread({ now, p }) {
      const v = cam(p, now), q = p.give; A.upper(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => { for (const [w, x, f] of [['widow', 26, 1], ['john', 74, 1], ['matthias', 296, -1], ['mary', 342, -1], ['egyptj', 388, -1], ['woman2', 434, -1], ['africanj', -22, 1]]) person(w, x, 244, { ...SITF, face: f, breath: br(now, x) }); person('parthian0', 242, 250, { ...SITF, face: -1, nod: 0.08, h1: [lerp(17, 30, q), lerp(-25, -46, q)], breath: br(now, 1) }); const hx = lerp(22, 38, q), hy = lerp(-40, -47, q); person('peter', 146, 250, { ...SITF, nod: 0.2, h1: [hx, hy], h2: [22, -36], breath: br(now) }); A.table(200, 272, 220, 'dusk'); for (const [x, k] of [[116, 1], [280, 1.1]]) A.loaf(x, 249, k); jar(250, 250, 0.6, '#b8683c'); for (const x of [214, 150]) box(x - 5, 240, 10, 9, '#c98a4a', 2); A.loaf(146 + hx + 3, 250 + hy + 1, 0.62); A.loaf(182, 249, 0.8, 1); });
    },
    open({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'night', lit: 1, open: 1 }); const st = gait('open', p.x);
      lens(v, 1, () => { glow(346, 170, 160, 0.55, '255,190,110'); poly([[321, 216], [371, 216], [330, 330], [170, 330]], 'rgba(255,200,120,.2)'); person('john', 376, 216, { face: -1, h1: [26, -58], breath: br(now) }); for (const [w, d, y] of [['citizen2', -52, 250], ['child', -26, 252], ['citywoman', 0, 248]]) person(w, p.x + d, y, { k: w === 'child' ? 0.62 : 1, step: st === null ? null : st + d, breath: br(now, d) }); A.torch(p.x + 18, 190, 0.8, now); person('elder', p.x - 130, 246, { step: st, h1: [20, -44] }); });
    },
    gate({ now, p }) {
      const v = cam(p, now); A.gate(v, now, { time: 'day', open: 1 }); const st = gait('gate', p.x);
      lens(v, 1, () => { for (const [w, x] of [['woman', 238], ['elder', 204]]) person(w, x, GATE.step + 2, { k: 0.94, face: x > 220 ? -1 : 1, breath: br(now, x) }); A.matt(GATE.beg, 252, 1.05); person('lame', GATE.beg, 248, { ...SITF, nod: 0.2, h1: [30, -34], breath: br(now) }); oval(128, 252, 8, 3, '#7a5a3a'); person('john', p.x + 44, 252, { face: -1, step: st === null ? null : st + 1 }); person('peter', p.x, 254, { face: -1, step: st, breath: br(now) }); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
