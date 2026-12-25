// 《出埃及记》第 18 章，「讲成故事」的写法：岳父叶忒罗带着妻儿来看摩西，看见他一个人从早坐到晚替百姓断案，用一把小石子教他把担子分出去。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';

const flatLook = (c) => ({ skin: c, hair: c, top: c, edge: c, cloth: c, shade: c, sash: c, far: c, gown: 1 });
const MORE = {
  hur: { ...FOLK.man, top: '#5f6f9a', cloth: '#5f6f9a', shade: '#475378', sash: '#e0b060', beard: '#8a7a6a', hair: '#8a7a6a', wrap: '#d9cdb0', band: '#475378' },
  gershom: { ...FOLK.child, top: '#8fb0a0', cloth: '#8fb0a0', shade: '#6c8c7d', sash: '#7a2f3a' }, eliezer: { ...FOLK.child, top: '#e0b060', cloth: '#e0b060', shade: '#ba8d42', sash: '#5f8f7a' }, trader: { ...FOLK.man2, top: '#b8733a', cloth: '#b8733a', shade: '#93592a', sash: '#2f557c' },
  finder: { ...FOLK.brother, top: '#8a9a5a', cloth: '#8a9a5a', shade: '#6b7a42', sash: '#5a3f2a' }, dim: flatLook('#33212c'), dimking: { ...flatLook('#33212c'), crown: 1 },
};
const JUDGE = { cx: 120, cy: 150, z: 0.8, tod: 0.1, sheep: 0, pot: 0, old: 0, jx: 392, kids: 0, ln: 1, nod: 0, point: 0, sit: 0, hands: 0, up: 0 };
const YARD = { cx: 200, cy: 150, z: 1.1 };
const START = {
  well: { cx: 200, cy: 160, z: 1.1, put: 0 }, flock: { cx: 200, cy: 150, z: 1 }, yard: YARD, stranger: { cx: 200, cy: 150, z: 0.9, mx: 60 },
  trek: { cx: 120, cy: 150, z: 1.2, x: 60, rise: 0 }, gate: { cx: 200, cy: 150, z: 1, run: 0 },
  meet: { cx: 230, cy: 150, z: 1.1, mx: 420, greet: 0, down: 0 },
  inn: { cx: 200, cy: 150, z: 1, king: 0, ride: 0, joy: 0, sleep: 0 }, inn2: { cx: 160, cy: 160, z: 1.3, king: 0, ride: 0, joy: 0, sleep: 0 }, inn3: { cx: 200, cy: 160, z: 1.2, king: 0, ride: 0, joy: 0, sleep: 0.7 },
  sea: { cx: 200, cy: 150, z: 1.1, open: 0 }, feast: { cx: 200, cy: 150, z: 1, fire: 0 }, door: { cx: 300, cy: 170, z: 1.5, out: 0 },
  judge: JUDGE, judge2: { ...JUDGE, cx: 300, z: 1.3, tod: 1, jx: 366, old: 1 }, judge4: { ...JUDGE, cx: 300, z: 1.3, tod: 1, jx: 366, old: 1, sit: 1 }, judge3: { ...JUDGE, tod: 0.55, ln: 0, jx: 392, cx: 200 },
  hold: { cx: 200, cy: 150, z: 0.9 }, teach: { cx: 200, cy: 150, z: 0.9, on: 0 }, stones: { cx: 200, cy: 150, z: 1, lay: 0, chief: 0, big: 0 }, home: { cx: 200, cy: 150, z: 0.9, t: 0 },
  choose: { cx: 120, cy: 150, z: 1.1, mx: 20, tap: 0 }, groups: { cx: 60, cy: 150, z: 1.2 },
  bye: { cx: 200, cy: 150, z: 1.1, go: 0 }, mount: { cx: 200, cy: 170, z: 1.5, turn: 0 },
};
export const BEATS = chain(START, [
  ['米甸的一口井边', 'well', 7, { cx: 190, cy: 150, z: 0.95 }],
  ['井边的老人放下了水罐', 'well', 6, { cx: 120, cy: 162, z: 1.9, put: 1 }],
  ['从前给他放过很多年的羊', 'flock', 7, { cx: 215, cy: 156, z: 1.3 }],
  ['摩西的妻子西坡拉就住在他家里', 'yard', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['大儿子叫革舜', 'stranger', 7, { cx: 220, cy: 146, z: 1.1, mx: 190 }],
  ['小儿子叫以利以谢', 'yard', 6, { cx: 232, cy: 178, z: 2.05 }],
  ['带着他们三个往旷野里走', 'trek', 8, { cx: 190, cy: 160, z: 1.35, x: 190 }],
  ['前面出现了一座山', 'trek', 8, { cx: 330, cy: 112, z: 0.76, x: 260, rise: 1 }],
  ['叶忒罗先叫人进去传话', 'gate', 6, { cx: 215, cy: 146, z: 1.1, run: 1 }],
  ['摩西从帐篷里快步走出来', 'meet', 5, { cx: 300, cy: 156, z: 1.35, mx: 262 }],
  ['他却当着大家的面', 'meet', 7, { cx: 205, cy: 158, z: 1.7, greet: 1 }],
  ['两个儿子站在母亲旁边', 'meet', 6, { cx: 136, cy: 184, z: 2, mx: 205, down: 1 }],
  ['摩西从头讲起', 'inn', 8, { cx: 200, cy: 132, z: 1.05, king: 1 }],
  ['海水在夜里往两边退开', 'sea', 8, { cx: 200, cy: 146, z: 0.9, open: 1 }],
  ['他也讲路上没有水', 'inn', 7, { cx: 215, cy: 126, z: 1.15, king: 0, ride: 1 }],
  ['叶忒罗听得忘了手里的碗', 'inn2', 6, { cx: 284, cy: 176, z: 2.1 }],
  ['他当了大半辈子祭司', 'inn2', 6, { cx: 262, cy: 152, z: 1.45, joy: 1 }],
  ['他向上帝献上祭物', 'feast', 8, { cx: 200, cy: 140, z: 0.85, fire: 1 }],
  ['两个儿子还不肯睡', 'inn3', 6, { cx: 128, cy: 190, z: 2.2, sleep: 0 }],
  ['父亲已经不在帐篷里了', 'door', 6, { cx: 250, cy: 160, z: 1.3, out: 1 }],
  ['面前的人排成了一条长队', 'judge', 7, { cx: 60, cy: 136, z: 0.68 }],
  ['两个人争一只羊', 'judge', 7, { cx: 205, cy: 172, z: 1.45, sheep: 1, point: 1 }],
  ['下一件是一口锅', 'judge', 6, { cx: 210, cy: 176, z: 1.95, pot: 1, point: 0, tod: 0.25 }],
  ['太阳升到了头顶', 'judge', 7, { cx: -60, cy: 146, z: 1.05, tod: 0.5, old: 1 }],
  ['女婿手边有一张饼', 'judge', 7, { cx: 344, cy: 178, z: 1.9, tod: 0.6, nod: 0.5 }],
  ['两个儿子也来看过', 'judge', 6, { cx: 330, cy: 150, z: 1.1, kids: 1, tod: 0.7 }],
  ['叶忒罗走了过去', 'judge', 7, { cx: 300, cy: 160, z: 1.6, kids: 0, tod: 1, jx: 366 }],
  ['摩西的嗓子已经哑了', 'judge2', 6, { cx: 310, cy: 170, z: 2.2, nod: 0 }],
  ['他没有想过还能怎么办', 'judge2', 6, { cx: 90, cy: 136, z: 0.68 }],
  ['你这样做不好', 'judge2', 5, { cx: 340, cy: 156, z: 2 }],
  ['摩西愣了一下', 'judge2', 5, { cx: 300, cy: 168, z: 2.7, nod: -0.12 }],
  ['老人让他看那条队', 'judge2', 6, { cx: 270, cy: 158, z: 1.3, point: 2 }],
  ['有人抱着睡着的孩子', 'judge2', 7, { cx: -96, cy: 168, z: 1.75 }],
  ['因为这事对你太重', 'judge2', 5, { cx: 330, cy: 162, z: 1.7, point: 0 }],
  ['摩西动了动手指', 'judge2', 5, { cx: 284, cy: 196, z: 3, hands: 1, nod: 0.4 }],
  ['替他托着', 'hold', 7, { cx: 200, cy: 140, z: 1.5 }],
  ['叶忒罗在他身边坐了下来', 'judge2', 6, { cx: 318, cy: 176, z: 1.75, sit: 1, hands: 0, nod: 0 }],
  ['有些事，摩西要自己做', 'teach', 7, { cx: 200, cy: 134, z: 1.1, on: 1 }],
  ['从地上抓起一把小石子', 'stones', 8, { cx: 200, cy: 150, z: 0.95, lay: 1 }],
  ['都找一个人来管', 'stones', 7, { cx: 206, cy: 160, z: 1.2, chief: 1 }],
  ['大事都带到你这里', 'stones', 7, { cx: 190, cy: 130, z: 1.05, big: 1 }],
  ['这样你就轻省些', 'judge4', 6, { cx: 326, cy: 172, z: 2, point: 0 }],
  ['这些站了一天的人', 'home', 8, { cx: 210, cy: 146, z: 1.05, t: 1 }],
  ['摩西想了很久', 'judge4', 6, { cx: 312, cy: 184, z: 1.5, nod: 0.45 }],
  ['摩西听了岳父的话', 'choose', 6, { cx: 90, cy: 156, z: 1.4, mx: 80 }],
  ['有个人捡到一只走丢的羊', 'choose', 8, { cx: 268, cy: 162, z: 1.5, mx: 214, tap: 1 }],
  ['到处有人坐下来听事', 'groups', 9, { cx: 260, cy: 140, z: 0.78 }],
  ['一眼就看到头了', 'judge3', 6, { cx: 210, cy: 156, z: 1.15 }],
  ['太阳还没下山，他就站了起来', 'judge3', 7, { cx: 330, cy: 156, z: 1.3, up: 1, kids: 1, tod: 0.84 }],
  ['摩西送他的岳父上路', 'bye', 6, { cx: 190, cy: 152, z: 1.35 }],
  ['直到看不见那匹骆驼', 'bye', 8, { cx: 240, cy: 134, z: 0.9, go: 1 }],
  ['他面前就是那座山', 'mount', 9, { cx: 200, cy: 108, z: 0.72, turn: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, tent, rock, camel, donkey, sheep, jar, oil, altar, palm, bush, well } = S, { g } = K;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  const rod = (x, y, h, rot = 0, up = 0.5) => put(x, y, 1, () => { limb([[0, h * (1 - up)], [0, -h * up]], '#7a4c2c', 3.6); limb([[0, h * (1 - up)], [0, -h * up]], '#a8713f', 1.4); oval(0, -h * up, 3.2, 3.6, '#7a4c2c'); }, rot);
  /** 人群里的一个：长袍加头巾。sit 1 = 坐在地上 */
  const folk = (x, y, k, i, { face = 1, sit = 0, arm = 0 } = {}) => put(x, y, k, () => {
    const [c, d, w] = ROBE[i % 7], q = FACE[i % 5], o = sit ? 40 : 0;
    if (sit) { poly([[-15, 0], [-12, -22], [-11, -36], [-5, -42], [6, -42], [11, -36], [12, -20], [24, -12], [27, 0]], c); poly([[-15, 0], [-12, -22], [-11, -36], [-5, -42], [-3, -20], [-4, 0]], d); } else { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); }
    oval(-2.4, -95 + o, 11, 12.4, w); poly([[-13, -94 + o], [-4, -88 + o], [-6, -72 + o], [-14, -74 + o]], w); oval(2.4, -94 + o, 8.4, 9.6, q); poly([[-9, -97 + o], [-4, -105 + o], [5, -106 + o], [11, -100 + o], [3, -100.6 + o], [-3, -96 + o]], w);
    if (arm) { limb([[5, -74 + o], [15, -64 + o], [26, -70 + o]], c, 7); oval(27, -70 + o, 4, 4, q); } else limb(sit ? [[5, -34], [12, -22], [18, -18]] : [[5, -74], [9, -58], [8, -42]], d, 6);
  }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const tents = (y, lit = 0) => { for (let n = 0; n < 9; n++) tent(-420 + n * 150 + RN[n] * 40, y - 10, 0.42, lit, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); for (let n = 0; n < 6; n++) tent(-360 + n * 230 + RN[n + 9] * 30, y + 4, 0.72, lit, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); };
  /** 上帝的山：山脚中点 (x, y)，高约 190k */
  const peak = (x, y, k, c = '#8a6a72', d = '#6b4f5c', e = '#a98590') => put(x, y, k, () => { poly([[-300, 0], [-210, -58], [-168, -72], [-110, -140], [-78, -150], [-34, -196], [8, -204], [40, -178], [84, -150], [120, -96], [190, -62], [300, 0]], c); poly([[-30, 0], [-6, -70], [-20, -130], [8, -204], [40, -178], [84, -150], [120, -96], [190, -62], [300, 0]], d); poly([[-110, -140], [-78, -150], [-34, -196], [8, -204], [-22, -160], [-60, -128]], e); for (const q of [[[-140, -90], [-120, -50], [-128, -20]], [[60, -130], [74, -80], [66, -40]], [[-60, -100], [-48, -60], [-58, -24]]]) limb(q, 'rgba(50,30,40,.22)', 3); });
  const cloud = (x, y, now, a = 1) => { for (let n = 0; n < 6; n++) oval(x - 80 + n * 32 + Math.sin(now * 0.3 + n) * 5, y + (n % 2) * 9, 36, 12, `rgba(244,236,232,${0.6 * a})`); };
  const pebble = (x, y, r, i) => { oval(x + r * 0.2, y + r * 0.4, r * 1.05, r * 0.72, 'rgba(70,40,30,.3)'); oval(x, y, r, r * 0.76, ['#cdb79c', '#a38a78', '#b59a84', '#8f7a70'][i % 4]); oval(x - r * 0.3, y - r * 0.26, r * 0.36, r * 0.2, 'rgba(255,246,226,.5)'); };

  /** 断案的地方：摩西坐在右边的石头上，队伍从左边排过来 */
  const judge = ({ now, p }) => {
    const v = cam(p, now), t = p.tod, late = ramp(t, 0.72, 1), D = late * 0.8;
    const sx = lerp(400, 40, t), sy = 150 - Math.sin(Math.PI * cl(t)) * 150; skies('noon', 'dusk', late, v, now, { hills: ['#c0a08e', '#a88470'] }, { hills: ['#7a5070', '#613f5c'] });
    lens(v, 0.14, () => { glow(sx, sy, 110, 0.6, late > 0.5 ? '255,180,110' : '255,236,180'); oval(sx, sy, 14, 14, late > 0.5 ? '#ffd08a' : '#fff1c4'); }); lens(v, 0.3, () => peak(430, 204, 0.62, mix('#b08e88', '#6d4a66', late), mix('#967470', '#573a55', late), mix('#c6a69c', '#85607a', late)));
    lens(v, 0.65, () => { flat(208, mix('#d6ac7e', '#96614f', D)); tents(213, late * 0.6); });
    lens(v, 1, () => {
      flat(230, mix('#dcb482', '#a86e54', D)); grit(230); const long = Math.round(lerp(1, 17, p.ln));
      for (let n = 3; n < long; n++) { if (n === 7 || n === 9 || n === 11) continue; folk(214 - n * 36 + RN[n] * 8, 236 + (n % 2) * 3, 0.95, n + 1, {}); }
      if (p.ln > 0.5) { const o = p.old; person('elder', -38, 244, { sit: o, seat: 10, nod: 0.15 + o * 0.2, h1: o > 0.5 ? [20, -16] : null }); person('woman', -112, 243, { nod: 0.2, h1: [17, -58], h2: [15, -46] }); put(-98, 187, 1, () => { oval(0, 0, 14, 8, '#e0b060', -0.5); oval(-9, -7, 6.4, 6.6, '#b57c55'); poly([[-15, -8], [-11, -14], [-3, -12], [-8, -6]], '#2a1a18'); }); limb([[-107, 194], [-92, 190]], '#ad7449', 6); donkey(-206, 246, 1, now); person('man2', -176, 247, { lean: -0.12, nod: 0.3, h1: [-14, -46] }); }
      // 正在说的那两个人
      const sh = p.sheep, away = ramp(sh, 0.45, 1) * 1, po = p.pot;
      if (po < 0.5 && p.ln > 0.5) { const ax = lerp(196, 60, away * po * 2); void ax; person('brother', 222, 244, { h1: [30, lerp(-50, -44, sh)] }); const mx = lerp(172, 128, away); person('trader', mx, 246, { face: away > 0.1 ? -1 : 1, step: gait('tr', mx), h1: [22, -50] }); const qx = lerp(198, 96, away); sheep(qx, 256, 1.05, now, '#f2ead9', away > 0.1 ? -1 : 1); limb([[lerp(192, mx - 22, away), 197], [lerp(214, qx - 14, away), 238]], '#b98d5a', 1.6); }
      else if (p.ln > 0.5) { const w = Math.sin(now * 2.2) * 2; person('woman2', 168, 245, { h1: [27 + w, -46], h2: [20 + w, -42] }); person('servant', 236, 245, { face: -1, h1: [27 - w, -46], h2: [20 - w, -42] }); put(202 + w, 202, 1, () => { g.beginPath(); g.moveTo(-15, -9); g.quadraticCurveTo(-21, 12, 0, 13); g.quadraticCurveTo(21, 12, 15, -9); g.closePath(); g.fillStyle = '#4f3a38'; g.fill(); limb([[-16, -9], [16, -9]], '#7a5a52', 4); }); }
      else { person('woman2', 218, 244, { h1: [24, -54] }); person('man', 176, 245, { nod: 0.1 }); }
      // 摩西
      const up = p.up, hd = p.hands, pt = p.point; poly([[286, 240], [288, 222], [298, 215], [322, 215], [332, 224], [335, 240]], mix('#9a8068', '#75565a', D)); const br = 1 - ramp(up, 0, 0.4); void br; oval(330, 213, 9, 3.4, '#c98a45'); oval(329, 212, 7, 2.2, '#e6b066'); oval(337, 211, 3, 2.4, mix('#dcb482', '#a86e54', D));
      const mx = lerp(306, 352, ramp(up, 0.4, 1)), hx = lerp(17, 25, hd), w1 = pt === 1 || (pt > 0 && pt < 1.01) ? cl(pt) : 0; const look = p.ln > 0.5 && p.pot > 0.5;
      const right = (p.kids > 0.4 && up > 0.4) || false; void look;
      person('mosesold', mx, 240, { face: right ? 1 : -1, sit: 1 - ramp(up, 0, 0.45), seat: 25, nod: p.nod, step: gait('mj', mx), h1: up > 0.3 ? [24, -52] : hd > 0.02 ? [hx, -39 - hd * 5] : w1 > 0.02 ? [lerp(17, 34, w1), lerp(-36, -62, w1)] : null, h2: hd > 0.02 ? [hx - 3, -34 - hd * 6] : up > 0.3 ? [16, -56] : null, breath: Math.sin(now * 1.6) * 0.7 });
      // 叶忒罗
      const js = p.sit, jx = lerp(p.jx, 372, js), p2 = cl(pt - 1); if (js > 0.3) box(356, 226, 34, 15, mix('#8c7460', '#6b4d52', D), 5);
      if (p.ln > 0.5 || p.kids < 0.5) person('jethro', jx, 241, { face: -1, sit: js, seat: 17, step: gait('je', jx), nod: p2 * 0.05 + js * 0.1, h1: p2 > 0.02 ? [lerp(8, 36, p2), lerp(-42, -66, p2)] : js > 0.5 ? [26, -26 + Math.sin(now * 1.8) * 3] : [16, -46], h2: js > 0.5 ? [17, -26] : null });
      if (js > 0.5) { for (let n = 0; n < 9; n++) pebble(338 - (n % 5) * 5 + RN[n] * 3, 247 + (n % 3) * 3, 2, n); }
      const kd = p.kids; if (kd > 0.02) { const far = up > 0.3 ? lerp(520, 384, kd) : lerp(560, 432, kd), st = gait('kd', far); person('gershom', far, 243, { k: 0.93, face: -1, step: st, h1: up > 0.5 ? [24, -70] : null }); person('eliezer', far + 34, 244, { k: 0.8, face: -1, step: st, h1: up > 0.5 ? [22, -76] : [18, -50] }); }
    });
  };

  /** 夜里的帐棚：左边摩西和孩子，右边叶忒罗，墙上有故事的影子 */
  const inn = ({ now, p }) => {
    const v = cam(p, now), W0 = '#5a3d46', DM = '#33212c'; g.fillStyle = '#241822'; g.fillRect(-1600, -900, 3600, 2200);
    lens(v, 1, () => {
      poly([[-1500, 700], [-1500, 90], [-160, 40], [110, -44], [290, -50], [560, 40], [1900, 90], [1900, 700]], W0); glow(200, 130, 210, 0.7, '255,190,110'); for (let n = 0; n < 9; n++) limb([[200 + (n - 4) * 22, -46], [200 + (n - 4) * 116, 230]], 'rgba(60,36,44,.3)', 3);
      const f = Math.sin(now * 6) * 0.8;
      fade(p.king, () => { box(256, 86, 7, 54, DM, 3); box(236, 122, 24, 18, DM); box(206, 138, 70, 8, DM); person('dimking', 246, 140 + f, { k: 0.72, face: -1, sit: 1, seat: 22, h1: [32, -58] }); person('dim', 158, 146 + f, { k: 0.72, h1: [22, -62] }); limb([[174, 146 + f], [174, 72 + f]], DM, 3); });
      fade(p.ride, () => { for (let n = 0; n < 3; n++) { const x = 270 - n * 66, y = 142 + (n % 2) * 5 + f; camel(x, y, 0.62, now + n, { face: -1, go: 1, c: DM, d: DM }); person('dim', x + 2, y - 48, { k: 0.5, face: -1, sit: 1, seat: 6, legs: 'cross', h1: [22, -44] }); limb([[x - 9, y - 46], [x - 24, y - 100]], DM, 2.4); } });
      flat(226, '#3f2831'); poly([[0, 232], [400, 232], [450, 274], [-50, 274]], '#7a3a3c'); limb([[4, 238], [396, 238]], '#e0b060', 2); for (let n = 0; n < 9; n++) poly([[20 + n * 44, 250], [32 + n * 44, 244], [44 + n * 44, 250], [32 + n * 44, 256]], '#a8543a');
      glow(204, 200, 70, 0.55); box(182, 216, 44, 24, '#6b4530', 3); oil(204, 216, 1.1, now);
      const sl = p.sleep, a = Math.sin(now * 1.7); person('zipporah', 52, 236, { sit: 1, seat: 10, legs: 'cross', nod: sl * 0.25 }); person('mosesold', 124, 240, { sit: 1, seat: 12, legs: 'cross', nod: sl * 0.3, h1: sl > 0.3 ? [24, -22] : [30, -50 + a * 6], h2: sl > 0.3 ? [-20, -26] : [24, -34 - a * 5], breath: a * 0.5 });
      person('eliezer', lerp(168, 158, sl), 246, { k: 0.8, face: -1, h1: [24, -34 + a * 3], sit: 1, seat: 9, legs: 'cross', lean: sl * 0.55, nod: sl * 0.4 }); person('gershom', lerp(84, 92, sl), 246, { k: 0.93, sit: 1, seat: 9, legs: 'cross', lean: sl * 0.45, nod: sl * 0.35 });
      const j = p.joy; person('jethro', 286, 240, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.12 * (1 - j), nod: -0.12 * j, h1: [lerp(24, 26, j), lerp(-32, -70, j)], h2: [lerp(19, 18, j), lerp(-31, -72, j)], breath: Math.sin(now * 1.4) * 0.6 }); if (j < 0.3) { g.beginPath(); g.arc(260, 205, 9, 0, Math.PI); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); limb([[251, 205], [269, 205]], '#e9b478', 2); } else { oval(250, 243, 10, 3, '#8f4a2a'); g.beginPath(); g.arc(250, 238, 9, 0, Math.PI); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); }
    });
  };

  return {
    well({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b59a86', '#9c8068'] });
      lens(v, 1, () => { flat(226, '#d9b884'); grit(226); palm(20, 230, 1.1, now); palm(-14, 232, 0.8, now + 1); palm(420, 230, 0.95, now + 2); tent(-120, 232, 1.2, 0, '#6b5148', '#523e3c'); well(172, 244, 1.1); box(212, 232, 62, 11, '#8c7660', 3); oval(243, 232, 28, 3.4, '#6fb4d0');
        put(318, 244, 1.05, () => camel(0, 0, 1, now, { face: -1, load: 1 })); const h = Math.sin(now * 2.2); person('trader', 236, 228, { face: -1, h1: [26, -64 + h * 5], h2: [18, -50 - h * 5] });
        const t = p.put; person('jethro', 108, 244, { lean: lerp(0, 0.35, Math.sin(Math.PI * cl(t * 1.0))) , h1: [lerp(20, 15, t), lerp(-46, -44, t)], h2: [lerp(15, -4, t), lerp(-44, -40, t)] }); jar(lerp(130, 138, ramp(t, 0, 0.6)), lerp(212, 246, ramp(t, 0, 0.6)), 0.9); });
    },
    /** 从前：摩西替他放羊 */
    flock({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 120, 15], hills: ['#a5798a', '#8a6276'] });
      lens(v, 0.5, () => peak(400, 214, 0.7, '#8a6276', '#704c62', '#a37c8c')); lens(v, 1, () => { flat(228, '#b99a68'); grit(228); for (let n = 0; n < 9; n++) sheep(60 + n * 34 + Math.sin(now * 0.3 + n) * 5, 240 + (n * 13) % 30, 0.95, now + n, n === 4 ? '#6a5346' : '#f2ead9', n % 3 ? 1 : -1, n % 2 ? 1 : 0); person('mosesold', 236, 236, { h1: [22, -56] }); S.staff(258, 236, 96, 0); bush(360, 238, 1); bush(-40, 236, 1.2); });
    },
    yard({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b59a86', '#9c8068'] });
      lens(v, 1, () => { flat(226, '#d9b884'); grit(226); tent(310, 234, 1.6, 0, '#6b5148', '#523e3c'); palm(30, 230, 1, now); for (let n = 0; n < 3; n++) sheep(20 + n * 40, 250 + n * 5, 0.9, now + n, '#f2ead9', -1, 1); person('zipporah', 190, 242, { h1: [16, -56], nod: 0.15 }); person('gershom', 150, 244, { k: 0.93, h1: [22, -66] }); person('eliezer', 240, 246, { k: 0.8, face: -1, h1: [20, -60 + Math.sin(now * 2) * 4], h2: [12, -48] }); person('jethro', 292, 243, { face: -1 }); limb([[224, 200 + Math.sin(now * 2) * 2.4], [222, 164]], '#8a5a34', 2.4); });
    },
    /** 从前：他一个人走进别人的地方，人家坐在火边看着他 */
    stranger({ now, p }) {
      const v = cam(p, now), x = p.mx; sky('dusk', v, now, { sun: [40, 160, 14], hills: ['#7a5070', '#613f5c'] });
      lens(v, 1, () => { flat(228, '#a56a50'); grit(228); tent(350, 234, 1.4, 0.8); tent(490, 236, 1.1, 0.6); S.blaze(330, 246, 26, 26, now); person('woman2', 294, 246, { sit: 1, seat: 11, face: -1 }); person('man2', 366, 246, { sit: 1, seat: 11, face: -1 }); person('elder', 410, 244, { face: -1 }); poly([[x - 6, 240], [x + 6, 240], [x + 60, 250], [x + 48, 252]], 'rgba(60,30,50,.25)'); person('mosesold', x, 240, { step: gait('s', x), nod: 0.16, h1: [22, -52] }); rod(x + 22, 186, 98, 0, 0.45); });
    },
    trek({ now, p }) {
      const v = cam(p, now), r = p.rise, x = p.x, st = gait('t', x); skies('day', 'dusk', r * 0.75, v, now, { hills: ['#b59a86', '#9c8068'] });
      lens(v, 0.5, () => fade(r, () => { peak(410, 214, 1.05); })); lens(v, 0.8, () => { flat(214, mix('#cfa676', '#a87258', r)); fade(r, () => { for (let n = 0; n < 26; n++) tent(300 + (n % 13) * 32 + RN[n] * 12, 216 + Math.floor(n / 13) * 10, 0.2, 0.7, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); }); });
      lens(v, 1, () => { flat(232, mix('#dcb482', '#b97f5f', r)); grit(232); camel(x, 246, 1.05, now, { load: 1, go: st === null ? 0 : 1 }); person('zipporah', x - 3, 176, { k: 0.9, sit: 1, seat: 8, legs: 'cross', h1: [22, -24] }); person('jethro', x + 100, 247, { step: st, h1: [23, -56] }); rod(x + 123, 190, 104, 0, 0.45); limb([[x + 95, 206], [x + 60, 164]], '#b8433a', 1.6); person('gershom', x - 66, 248, { k: 0.93, step: st === null ? null : st * 1.3 }); person('eliezer', x - 104, 249, { k: 0.8, step: st === null ? null : st * 1.5 + 1 }); });
    },
    gate({ now, p }) {
      const v = cam(p, now), x = lerp(120, 262, p.run); sky('dusk', v, now, { hills: null }); lens(v, 0.4, () => peak(300, 212, 0.95, '#7a5470', '#61405c', '#95708a'));
      lens(v, 0.7, () => { flat(210, '#a87258'); tents(214, 0.7); }); lens(v, 1, () => { flat(230, '#b97f5f'); grit(230); tent(420, 236, 1.5, 0.9); for (let n = 0; n < 5; n++) folk(326 + n * 30 - (n > 2 ? 200 : 0), 230, 0.86, n + 1, { face: -1 }); person('servant', x, 242, { step: p.run < 0.98 ? now * 9 : null, lean: 0.16, h1: [28, -62] }); camel(20, 246, 1, now, { load: 1 }); person('jethro', 82, 244, { h1: [28, -58] }); person('zipporah', -40, 244, {}); });
    },
    /** 见面 */
    meet({ now, p }) {
      const v = cam(p, now), G = p.greet, dn = p.down; sky('dusk', v, now, { sun: [60, 150, 14], hills: ['#7a5070', '#613f5c'] });
      lens(v, 0.65, () => { flat(210, '#a87258'); tents(214, 0.6); }); lens(v, 1, () => {
        flat(230, '#b97f5f'); grit(230); tent(430, 236, 1.6, 0.9); for (let n = 0; n < 7; n++) folk(214 + n * 30, 227, 0.86, n + 1, { face: -1 }); camel(4, 242, 1, now, { load: 1 });
        const bow = Math.sin(Math.PI * ramp(G, 0.02, 0.6)), kiss = ramp(G, 0.6, 1) * (1 - ramp(dn, 0, 0.3)), x = lerp(p.mx, 205, ramp(G, 0.5, 0.95)), jx = lerp(174, 250, ramp(dn, 0, 0.5));
        person('jethro', jx, 242, { face: dn > 0.3 ? -1 : 1, step: gait('j', jx), lean: kiss * 0.1, h1: kiss > 0.1 ? [lerp(12, 34, kiss), lerp(-44, -70, kiss)] : null });
        person('mosesold', x, 243, { face: -1, step: gait('m', x), lean: bow * 1.15 + kiss * 0.12 + dn * 0.2, nod: bow * 0.3, h1: kiss > 0.1 ? [lerp(12, 32, kiss), lerp(-44, -66, kiss)] : dn > 0.1 ? [lerp(14, 42, dn), lerp(-44, -84, dn)] : bow > 0.3 ? [26, -16] : null, h2: dn > 0.1 ? [lerp(8, 34, dn), lerp(-42, -74, dn)] : null });
        person('zipporah', 74, 243, { h1: [15, -52], h2: [-14, -44] }); person('eliezer', lerp(106, 116, dn), 246, { k: 0.8, step: gait('ez', dn * 10) }); person('gershom', lerp(136, 150, dn), 245, { k: 0.93, step: gait('gm', dn * 14), h1: dn > 0.5 ? [24, -66] : null });
      });
    },
    inn, inn2: inn, inn3: inn,
    /** 他讲的那一夜：海水往两边退开 */
    sea({ now, p }) {
      const v = cam(p, now), o = p.open; sky('night', v, now, { hills: null }); lens(v, 0.4, () => glow(200, 150, 190, 0.3 + 0.35 * o, '255,220,150'));
      lens(v, 1, () => {
        flat(172, '#a07a62'); poly([[190, 172], [210, 172], [420, 420], [-20, 420]], '#c39a74'); const wall = (d) => { const q = [[200 + d * 1500, 900], [200 + d * 1500, 60]]; const top = (u) => [200 + d * lerp(900, lerp(2, 30, o), u), lerp(lerp(176, 70, o), 172 - o * 22, u) + Math.sin(u * 16 + now * 2) * 3 * (1.2 - u)]; for (let n = 0; n <= 20; n++) q.push(top(n / 20)); q.push([200 + d * lerp(0, 34, o), 176], [200 + d * lerp(0, 190, o), 420], [200 + d * lerp(0, 260, o), 900]); poly(q, d > 0 ? '#2a5a86' : '#244f7a'); for (let r = 0; r < 6; r++) { const e = []; for (let n = 0; n <= 14; n++) { const u = n / 14, [a, b] = top(u); e.push([a + d * r * 9 * u, lerp(b, 420, (r + 0.6) / 8 * (1 - u * 0.75)) + Math.sin(n + now * 2 + r) * 2]); } limb(e, 'rgba(150,200,226,.4)', 2.2); } const cr = []; for (let n = 0; n <= 20; n++) cr.push(top(n / 20)); limb(cr, '#cfe6ee', 3.4); }; wall(-1); wall(1);
        if (o > 0.3) fade(ramp(o, 0.3, 0.9), () => { for (let n = 0; n < 26; n++) { const u = fr(n / 26 - now * 0.008), k = lerp(0.12, 0.6, u * u), y = lerp(180, 282, u * u); folk(200 + ((n * 37) % 11 - 5) * lerp(1.6, 13, u * u), y, k, n, { face: n % 2 ? 1 : -1 }); } });
        person('mosesold', 104, 280, { k: 0.95, h1: [28, -106], nod: -0.15 }); rod(131, 172, 90, 0.3, 0.55);
      });
    },
    feast({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null }); lens(v, 0.4, () => peak(200, 212, 0.95, '#2f2a52', '#252044', '#3b3563'));
      lens(v, 0.7, () => { flat(210, '#3f3350'); tents(214, 0.8); }); lens(v, 1, () => { flat(228, '#5a4152'); grit(228, 'rgba(20,10,30,.25)'); glow(200, 190, 230, 0.5 * p.fire, '255,170,90'); altar(200, 238, 1.3, now, 46 * p.fire + 4); person('jethro', 142, 242, { h1: [28, -84], h2: [20, -86], nod: -0.15 }); poly([[70, 262], [330, 262], [350, 276], [50, 276]], '#8a4a3c'); for (let n = 0; n < 6; n++) { oval(94 + n * 42, 268, 11, 4, '#c98a45'); oval(93 + n * 42, 266.6, 8, 2.6, '#e6b066'); }
        person('mosesold', 264, 246, { face: -1, sit: 1, seat: 12, legs: 'cross' }); person('aaron', 306, 248, { face: -1, sit: 1, seat: 12, legs: 'cross', h1: [24, -34] }); person('hur', 348, 252, { face: -1, sit: 1, seat: 12, legs: 'cross' }); person('elder', 92, 248, { sit: 1, seat: 12, legs: 'cross', h1: [24, -34] }); person('elder', 50, 252, { sit: 1, seat: 12, legs: 'cross' }); person('man2', 10, 256, { sit: 1, seat: 12, legs: 'cross' }); });
    },
    /** 清早，两个孩子掀开帐棚门 */
    door({ now, p }) {
      const v = cam(p, now), o = p.out; sky('dawn', v, now, { sun: [330, 120, 15], hills: ['#a5798a', '#8a6276'] }); lens(v, 0.65, () => { flat(210, '#c99a78'); tents(214); for (let n = 0; n < 16; n++) folk(-30 + n * 13, 222, 0.32, n, {}); person('mosesold', 188, 222, { k: 0.34, face: -1, sit: 1, seat: 24 }); });
      lens(v, 1, () => { flat(232, '#d6aa80'); grit(232); tent(376, 240, 1.9, 0, '#5d4650', '#473640'); const x = lerp(372, 292, o), st = gait('d', x); person('gershom', x, 246, { k: 0.93, face: -1, step: st, h1: o > 0.8 ? [20, -84] : null }); person('eliezer', x + 36, 247, { k: 0.8, face: -1, step: st, h1: [16, -80] }); });
    },
    judge, judge2: judge, judge3: judge, judge4: judge,
    /** 山顶那一天：两个人托着他的手 */
    hold({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 150, 17], hills: ['#6f4c70', '#573c5c'], y: 262 });
      lens(v, 1, () => { poly([[-60, 460], [50, 320], [96, 236], [130, 222], [286, 222], [330, 240], [420, 330], [560, 460]], '#74485a'); poly([[240, 222], [286, 222], [330, 240], [420, 330], [560, 460], [330, 460], [270, 320]], '#5e3a4e'); poly([[180, 222], [183, 204], [194, 197], [218, 198], [226, 210], [228, 222]], '#8c7a6a'); const y = Math.sin(now * 1.4) * 0.7; rod(182, 130 + y, 98, 0, 0.62); person('mosesold', 204, 222, { face: -1, sit: 1, seat: 23, h1: [22, -92 + y], h2: [-26, -92 + y] }); person('aaron', 154, 222, { h1: [24, -89 + y], h2: [18, -82 + y] }); person('hur', 249, 222, { face: -1, h1: [19, -89 + y], h2: [13, -82 + y] }); });
    },
    /** 他自己要做的：站在上帝面前，再转过来讲给百姓听 */
    teach({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: null }); lens(v, 0.4, () => peak(330, 214, 1, '#9a7484', '#7c586c', '#b8909c'));
      lens(v, 0.6, () => flat(208, '#b98a72')); lens(v, 1, () => { flat(232, '#c99a78'); grit(232); poly([[214, 240], [232, 214], [262, 204], [330, 204], [360, 220], [380, 240]], '#a08070'); above(286, 190, p.on, now); person('mosesold', 284, 205, { face: -1, h1: [30, -66], h2: [-20, -74], nod: -0.05 }); for (let n = 0; n < 9; n++) folk(200 - n * 36 + RN[n] * 8, 244 + (n % 2) * 6, 0.86, n + 3, { sit: 1 }); for (let n = 0; n < 7; n++) folk(166 - n * 40, 234, 0.86, n, {}); });
    },
    /** 从上往下看地上的石子：四堆，每堆后来多一颗大的 */
    stones({ now, p }) {
      const v = cam(p, now); g.fillStyle = '#c4946c'; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 1, () => {
        for (let n = 0; n < 90; n++) oval(-300 + RN[n] * 1000, -140 + RN[n + 100] * 560, 2 + RN[n + 200] * 5, 1 + RN[n + 200] * 2, 'rgba(120,76,52,.22)'); poly([[-900, -500], [-60, -500], [40, 700], [-900, 700]], 'rgba(90,50,50,.16)');
        const G = [[96, 170, 40, 6.2], [198, 182, 22, 5.4], [272, 186, 12, 4.4], [326, 188, 6, 3.4]], sum = 80; let id = 0; const q = p.lay * sum;
        G.forEach(([x, y, n, w], gi) => { for (let i = 0; i < n; i++, id++) { const a = i * 2.4, r = w * Math.sqrt(i + 0.6), u = cl(q - id); if (u > 0) pebble(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.86 - (1 - u) * 22, 4.6, i + gi); } const c = ramp(p.chief, gi * 0.2, gi * 0.2 + 0.35); if (c > 0.01) { const yy = y - w * Math.sqrt(n) - 13 - (1 - c) * 40; glow(x, yy, 26, 0.5 * c); fade(c, () => pebble(x, yy, 9.5, 0)); } });
        // 大事往上送：几颗特别的石子走到最上面那一颗
        const b = p.big; if (b > 0.01) { fade(b, () => { glow(204, 52, 60, 0.6); pebble(204, 54, 17, 2); }); G.forEach(([x, y, n, w], i) => { const y0 = y - w * Math.sqrt(n) - 24, u = fr(now * 0.28 + i * 0.25); limb([[x, y0], [lerp(x, 204, 0.8), lerp(y0, 54, 0.78)]], `rgba(255,232,180,${0.45 * b})`, 2); oval(lerp(x, 204, u * 0.82), lerp(y0, 54, u * 0.8), 3.4, 2.8, `rgba(184,67,58,${b * Math.sin(Math.PI * u)})`); }); }
        // 老人的手
        const at = p.big > 0.5 ? [lerp(300, 232, p.big), 62] : p.chief > 0.02 ? [lerp(120, 356, p.chief), 168] : [lerp(70, 340, ramp(p.lay, 0, 1)), 212 + Math.sin(now * 5) * 4]; put(at[0], at[1], 1, () => { limb([[14, 14], [120, 130]], '#7a4f7f', 30); limb([[10, 10], [34, 36]], '#96603c', 17); limb([[27, 28], [36, 38]], '#e8cf9a', 19); oval(6, 6, 13, 11, '#96603c', 0.7); for (const [a, c] of [[-10, -4], [-6, -11], [2, -13]]) limb([[4, 3], [a, c]], '#96603c', 6); limb([[8, 12], [-6, 10]], '#8a5636', 6); }, p.big > 0.5 ? -0.85 : 0);
      });
    },
    /** 各自回家：帐棚一顶一顶亮起来 */
    home({ now, p }) {
      const v = cam(p, now), t = p.t; skies('dusk', 'night', t * 0.6, v, now, { hills: ['#5f3f66', '#472f52'] });
      lens(v, 0.65, () => { flat(208, '#6f4652'); tents(213, t); }); lens(v, 1, () => { flat(230, '#855548'); grit(230); tent(330, 238, 1.4, ramp(t, 0.2, 0.6)); tent(20, 238, 1.2, ramp(t, 0.5, 0.9)); const w = now * 4, x = lerp(150, 268, t), y = lerp(196, 92, t); person('woman', x, 246, { step: t < 0.98 ? w : null, h1: [17, -58], h2: [15, -46] }); put(x + 14, 190, 1, () => { oval(0, 0, 14, 8, '#e0b060', -0.5); oval(-9, -7, 6.4, 6.6, '#b57c55'); poly([[-15, -8], [-11, -14], [-3, -12], [-8, -6]], '#2a1a18'); }); limb([[x + 5, 197], [x + 20, 193]], '#ad7449', 6); donkey(y - 40, 252, 1, now, { face: -1, go: t < 0.98 ? 1 : 0 }); person('man2', y + 6, 252, { face: -1, step: t < 0.98 ? w : null, h1: [22, -44] }); person('elder', lerp(210, 196, t), 256, { face: -1, step: t < 0.98 ? w * 0.7 : null, h1: [22, -52] }); limb([[lerp(188, 174, t), 206], [lerp(186, 172, t), 256]], '#8a5a34', 3); });
    },
    choose({ now, p }) {
      const v = cam(p, now), x = p.mx, k = p.tap; sky('day', v, now, { hills: null }); lens(v, 0.4, () => peak(100, 212, 0.9, '#b08e88', '#967470', '#c6a69c'));
      lens(v, 0.7, () => { flat(210, '#cfa474'); tents(214); }); lens(v, 1, () => { flat(230, '#dcb482'); grit(230); tent(10, 236, 1.2); tent(404, 236, 1.35); person('woman2', 376, 243, { face: -1, h1: [20, -58] }); person('smith' in FOLK ? 'smith' : 'servant', 118, 240, { face: -1, h1: [22, -44] }); folk(140, 232, 0.88, 3, { face: -1 }); person('mosesold', x, 244, { step: gait('c', x), h1: k > 0.6 ? [30, -64] : [23, -56], h2: null }); const t = ramp(k, 0.4, 1); person('finder', 298, 245, { face: t > 0.5 ? -1 : 1, h1: [12, -54], h2: [5, -50] }); put(300, 188, 0.82, () => { sheep(0, 14, 1, now, '#f2ead9', t > 0.5 ? -1 : 1); }); limb([[290, 192], [308, 194]], '#8a9a5a', 8); oval(311, 194, 4, 4, '#a56b45'); });
    },
    groups({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null }); lens(v, 0.4, () => peak(330, 212, 0.95, '#b08e88', '#967470', '#c6a69c'));
      lens(v, 0.7, () => { flat(208, '#cfa474'); tents(212); }); lens(v, 1, () => { flat(226, '#dcb482'); grit(226);
        const ring = (x, y, k, n, who, i0) => { for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI; folk(x + Math.cos(a) * 62 * k * (n > 7 ? 1.5 : 1), y + Math.sin(a) * 15 * k, k * 0.72, i + i0, { sit: 1, face: Math.cos(a) < 0 ? 1 : -1, arm: i === Math.floor(now * 0.35 + i0) % n ? 1 : 0 }); } person(who, x, y + 4 * k, { k: k * 0.85, sit: 1, seat: 13, legs: 'cross', h1: [28, -40 + Math.sin(now * 1.5 + i0) * 5] }); };
        ring(330, 238, 0.7, 11, 'man2', 2); ring(500, 240, 0.7, 7, 'elder', 5); ring(-60, 240, 0.7, 7, 'hur', 1); ring(60, 262, 1.05, 7, 'finder', 0); person('woman', 214, 262, { step: now * 4, h1: [22, -40] }); jar(238, 240, 0.8); person('brother', 176, 264, { face: -1, step: null, h1: [22, -52] }); });
    },
    /** 送行 */
    bye({ now, p }) {
      const v = cam(p, now), t = p.go, k = lerp(1, 0.1, Math.pow(t, 0.55)), x = lerp(250, 330, t), y = lerp(248, 209, Math.pow(t, 0.55)); sky('dawn', v, now, { sun: [330, 130, 16], hills: ['#a5798a', '#8a6276'] });
      lens(v, 1, () => { flat(206, '#c99a78'); poly([[320, 206], [340, 206], [330, 300], [100, 500], [-200, 500], [210, 270]], '#ddb58c'); grit(214); camel(x, y, k, now, { load: 1, go: t > 0.01 ? 1 : 0 }); person('jethro', x - 3 * k, y - 68 * k, { k: 0.9 * k, face: t > 0.05 ? 1 : -1, sit: 1, seat: 8, legs: 'cross', h1: t < 0.05 ? [28, -56] : [20, -24] }); if (t > 0.05 && t < 0.9) for (let n = 0; n < 5; n++) { const u = fr(now * 0.4 + n / 5); oval(x - 30 * k - u * 30 * k, y - u * 12 * k, 12 * k * u + 1, 5 * k * u + 1, `rgba(244,216,176,${0.5 * (1 - u)})`); }
        person('mosesold', 150, 246, { h1: t < 0.6 ? [26, -98 + Math.sin(now * 3) * 4] : [23, -56], h2: null }); person('zipporah', 104, 246, {}); person('gershom', 70, 247, { k: 0.93, h1: [18, -92 + Math.sin(now * 4) * 5] }); person('eliezer', 126, 252, { k: 0.8, h1: [18, -92 + Math.sin(now * 4 + 1) * 5] }); });
    },
    /** 他转过身，面前是山，身后是整个营地 */
    mount({ now, p }) {
      const v = cam(p, now), t = p.turn; sky('dusk', v, now, { hills: null }); lens(v, 0.55, () => { glow(200, 40, 240, 0.35 * t, '255,226,170'); peak(236, 216, 1.35, '#6d4a66', '#533652', '#8f6a84'); cloud(236, -40, now, t); });
      lens(v, 0.8, () => { flat(214, '#8d5a50'); for (let n = 0; n < 22; n++) tent(-420 + (n % 11) * 44 + RN[n] * 12, 222 + Math.floor(n / 11) * 12, 0.3, 0.8, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); }); lens(v, 1, () => { flat(238, '#9c6552'); grit(238); for (let n = 0; n < 13; n++) folk(118 - n * 30 + RN[n] * 9, 246 + (n % 3) * 5, 0.8, n + 1, {}); person('mosesold', 200, 250, { face: t > 0.35 ? 1 : -1, nod: -0.22 * t, h1: [23, -56] }); rod(t > 0.35 ? 223 : 177, 194, 98, 0, 0.45); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
