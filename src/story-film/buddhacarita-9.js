// 《佛所行赞》第 9 章，「讲成故事」：国师和大臣坐车去追王子，把国王的话一句一句说给他听；他坐在路边树下，不回去。
// 王子只画一团光；两位老臣的车上一直给他留着一个空位子。人物、王宫、林子都在 buddhacarita-stage.js。
import { TAU, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

// n：这个布景演到第几件事（见 sets 里的 T）；隔了别的画面再回来，做过的事不会重演
const C0 = { cx: 200, cy: 150, z: 1 };
const START = {
  chase: { ...C0 }, recall: { ...C0 }, grove: { ...C0 }, hut: { ...C0 }, rites: { ...C0 }, tree: { ...C0, cy: 140 }, bank: { ...C0 }, crown: { ...C0 }, kings: { ...C0 }, anoint: { ...C0 }, leave: { ...C0 }, sea: { ...C0 }, home: { ...C0 }, blazing: { ...C0, cy: 130, z: 0.9 },
  three: { ...C0 }, parting: { ...C0 }, cross: { ...C0 }, lamps: { ...C0 }, sick: { ...C0 }, gold: { ...C0, cy: 130, z: 0.8 }, croc: { ...C0 }, escape: { ...C0 }, steam: { ...C0 }, rope: { ...C0 }, mist: { ...C0 }, thorn: { ...C0 }, wheel: { ...C0 }, debts: { ...C0, cx: 90 }, welcome: { ...C0 },
  blind: { ...C0 }, sunfall: { ...C0 }, fire: { ...C0 }, follow: { ...C0 }, back: { ...C0 }, empty: { ...C0 }, ride: { ...C0, cx: 170 }, river: { ...C0 },
};
export const BEATS = chain(START, [
  ['两个人在路上赶', 'chase', 7, { n: 0, cx: 196, cy: 150, z: 1.15 }],
  ['国王只要他们办一件事', 'recall', 6, { n: 0, cx: 190, cy: 158, z: 1.5 }],
  ['他们找到了那片修行的林子', 'grove', 7, { cx: 214, cy: 150, z: 1.15 }],
  ['这里的修行他都看了', 'rites', 7, { cx: 200, cy: 152, z: 1.15 }],
  ['仙人抬手指了指路', 'hut', 6, { n: 1, cx: 262, cy: 160, z: 2.1 }],
  ['国师的腰早就酸了', 'chase', 6, { n: 1, cx: 158, cy: 168, z: 2.7 }],
  ['大臣忽然叫车停下', 'chase', 5, { n: 2, cx: 224, cy: 148, z: 1.4 }],
  ['路边有一棵树', 'tree', 8, { n: 0, cx: 200, cy: 138, z: 0.86 }],
  ['两个人下了车，走过去', 'tree', 7, { n: 1, cx: 172, cy: 156, z: 1.3 }],
  ['他请他们坐', 'tree', 6, { n: 2, cx: 200, cy: 168, z: 1.55 }],
  ['国师在路上想了许多话', 'tree', 6, { n: 3, cx: 134, cy: 170, z: 2.6 }],
  ['国王那天当着大家的面', 'recall', 6, { n: 1, cx: 200, cy: 172, z: 1.8 }],
  ['国师一句一句', 'tree', 6, { n: 4, cx: 158, cy: 168, z: 1.9 }],
  ['他成了一道河岸', 'bank', 7, { cx: 200, cy: 158, z: 1.1 }],
  ['他没有说不许修行', 'crown', 6, { cx: 196, cy: 150, z: 1.6 }],
  ['从前有些国王，戴着王冠', 'kings', 6, { cx: 200, cy: 166, z: 1.35 }],
  ['我想等你行过灌顶礼', 'anoint', 8, { cx: 208, cy: 150, z: 1.4 }],
  ['父亲就自己到林子里去', 'leave', 7, { cx: 216, cy: 158, z: 1.4 }],
  ['风从树上吹过去', 'tree', 6, { n: 5, cx: 200, cy: 116, z: 1.02 }],
  ['国王沉在悲伤的海里', 'sea', 8, { cx: 204, cy: 154, z: 1.1 }],
  ['像丢了小牛的母牛', 'home', 6, { n: 0, cx: 88, cy: 166, z: 1.8 }],
  ['还有他的妻子耶输陀罗', 'home', 6, { n: 1, cx: 300, cy: 150, z: 1.8 }],
  ['你唯一的儿子罗睺罗还小', 'home', 6, { n: 2, cx: 196, cy: 192, z: 2.4 }],
  ['王宫和整座城都着了火', 'blazing', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['王子想了一会儿', 'tree', 6, { n: 7, cx: 204, cy: 172, z: 2.4 }],
  ['可是他怕病，怕老，怕死', 'three', 7, { cx: 206, cy: 154, z: 1.2 }],
  ['谁不想见自己的亲人呢', 'parting', 7, { cx: 196, cy: 160, z: 1.45 }],
  ['在路上相遇的旅人', 'cross', 7, { n: 0, cx: 200, cy: 158, z: 1.3 }],
  ['然后各走各的', 'cross', 7, { n: 1, cx: 200, cy: 146, z: 0.88 }],
  ['可是死会挑时候吗', 'lamps', 8, { cx: 200, cy: 158, z: 1.35 }],
  ['病人不能因为嘴馋', 'sick', 7, { cx: 200, cy: 172, z: 1.6 }],
  ['王国好看吗？好看', 'gold', 6, { n: 0, cx: 200, cy: 140, z: 1 }],
  ['花中间有一截木头', 'croc', 8, { cx: 206, cy: 178, z: 1.6 }],
  ['有个人好不容易从着火的房子里逃出来', 'escape', 8, { cx: 210, cy: 158, z: 1.25 }],
  ['大臣低下了头', 'tree', 6, { n: 10, cx: 268, cy: 162, z: 2.5 }],
  ['手里又要拿着罚人的棍子', 'steam', 7, { cx: 200, cy: 166, z: 1.5 }],
  ['我已经斩断了名为家和亲人的绳索', 'rope', 7, { cx: 204, cy: 162, z: 1.3 }],
  ['轮到大臣', 'tree', 6, { n: 11, cx: 236, cy: 160, z: 1.75 }],
  ['人死了以后还有没有来世', 'mist', 7, { cx: 204, cy: 150, z: 1.2 }],
  ['荆棘生来就尖', 'thorn', 7, { cx: 200, cy: 164, z: 1.6 }],
  ['从前有位国王也住进了林子', 'welcome', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['大臣把话都说完了', 'tree', 6, { n: 12, cx: 200, cy: 158, z: 1.25 }],
  ['他要自己去弄明白', 'tree', 6, { n: 13, cx: 206, cy: 174, z: 2.1 }],
  ['跟着哪一家走呢', 'blind', 6, { n: 0, cx: 180, cy: 152, z: 1.05 }],
  ['前面那个，也看不见', 'blind', 7, { n: 1, cx: 226, cy: 154, z: 1.9 }],
  ['就算太阳掉到地上', 'sunfall', 7, { cx: 200, cy: 140, z: 1.05 }],
  ['我宁可走进熊熊燃烧的火里', 'fire', 7, { cx: 206, cy: 156, z: 1.3 }],
  ['说完，他站起来，走了', 'tree', 7, { n: 14, cx: 224, cy: 156, z: 1.1 }],
  ['他们在后面跟了一段', 'follow', 6, { n: 0, cx: 150, cy: 156, z: 1.5 }],
  ['他越走越远。那光太亮', 'follow', 7, { n: 1, cx: 214, cy: 144, z: 1.05 }],
  ['他们往回走几步', 'back', 8, { n: 0, cx: 196, cy: 154, z: 1.35 }],
  ['怎么见那位想念爱子的国王呢', 'ride', 6, { n: 0, cx: 204, cy: 156, z: 2.4 }],
  ['给王子留的那个位子，一直空着', 'ride', 8, { n: 1, cx: 172, cy: 158, z: 1.7 }],
]);

/** 本章的配角 */
const CAST = {
  bhargava: { skin: '#a06a44', hair: '#efe9dd', top: null, edge: '#e8d3a0', cloth: '#c08a4a', shade: '#99692f', sash: '#efe0bf', gown: 0, robe: 1, beard: '#efe9dd', bun: 1 }, // 跋伽婆仙人
  kingplain: { skin: '#a56b45', hair: '#8d857f', top: null, edge: '#e8d3a0', cloth: '#c08a5a', shade: '#99683e', sash: '#efe0bf', gown: 0, robe: 1, beard: '#8d857f', bun: 1 }, // 摘了王冠、换了布衣的净饭王
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, tree, cam, u1, curve, shape, flat, siddhartha, lampstand, throne, parasol, crowd, dusky, arch, mansion } = S;
  const T = (B, s, k, a = 0.2, b = 2.6) => (B.p.n > k ? 1 : B.p.n === k ? ramp(s, a, b) : 0);
  const moving = (t) => t > 0.01 && t < 0.98;
  const tear = (x, y, now, a = 1) => { const u = u1(now * 0.35); oval(x, y, 1.5, 2, `rgba(206,238,255,${a})`); oval(x, y + u * u * 26, 1.3, 2.1, `rgba(206,238,255,${a * (1 - u)})`); };
  const dust = (x, y, w, now, a = 1, c = '236,212,170') => { for (let n = 0; n < 9; n++) { const u = u1(RN[n] + now * 0.2); oval(x + RN[n + 20] * w, y - u * 30, 8 + u * 15, 5 + u * 9, `rgba(${c},${0.5 * a * Math.sin(Math.PI * u)})`); } };
  /** 不带光晕的火：一次画很多处时用 */
  const flame = (x, y, w, h, t) => { if (h < 2) return; for (const [q, c] of [[1, '#e8502c'], [0.68, '#f59a3a'], [0.36, '#ffe19a']]) shape(c, () => { const hw = (w / 2) * q, H = h * q; g.moveTo(x - hw, y); for (let n = 0; n < 3; n++) { const a = x - hw + (n + 0.5) * (hw * 2 / 3), top = H * [0.68, 1, 0.6][n] * (0.86 + 0.14 * Math.sin(t * (6 + n) + n * 2)), e = x - hw + (n + 1) * (hw * 2 / 3); g.quadraticCurveTo(a - hw * 0.34, y - top * 0.45, a + Math.sin(t * 4 + n) * 1.4, y - top); g.quadraticCurveTo(a + hw * 0.3, y - top * 0.45, e, y - (n < 2 ? H * 0.2 : 0)); } }); };
  /** 两位坐着的样子：国师盘腿，大臣屈膝 */
  const SITP = { sit: 1, seat: 13, legs: 'cross' }, SITM = { sit: 1, seat: 14 };
  /** 国师和大臣的车，头朝右：赶车的大臣在前，国师在中间，后面撑白伞的位子空着 */
  const cart = (x, y, k, now, { go = 1, mn = {}, pr = {} } = {}) => put(x, y, k, () => {
    S.kanthaka(122, -2, 0.98, now, { go, pace: 7, saddle: 0, rein: 0, c: '#c98a5a', d: '#a56c42' }); limb([[44, -30], [90, -48], [136, -50]], '#8a5a34', 4); const b = -30 - go * Math.abs(Math.sin(now * 7)) * 1.4;
    parasol(-56, b, 116, 0.9, now); put(0, b, 1, () => {
      box(-62, -24, 34, 13, '#c2413c', 5); box(-68, -52, 11, 42, '#a8353a', 5); limb([[-62, -24], [-29, -24]], '#f0b451', 2.4); // 空位子
      person('priest', -6, 6, { k: 0.92, ...SITP, seat: 18, lean: 0.06, nod: 0.08, ...pr }); person('minister', 24, 6, { k: 0.94, sit: 1, seat: 18, lean: 0.12, h1: [28, -50], h2: [25, -45], ...mn });
    }); if (!mn.h1) limb([[52, b - 42], [96, -70], [160, -82]], '#c2413c', 1.8);
    poly([[-72, -36], [52, -36], [58, -54], [64, -52], [54, -17], [-66, -17]], '#4f6f9a'); limb([[-72, -36], [52, -36], [58, -54]], '#f0b451', 3); for (let n = 0; n < 8; n++) oval(-60 + n * 15, -26, 2.8, 2.8, '#f0b451');
    for (const wx of [-38, 26]) { oval(wx, -19, 19, 19, '#6a4430'); oval(wx, -19, 15, 15, '#d8a045'); oval(wx, -19, 12, 12, '#5a3a34'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 5 * go; limb([[wx, -19], [wx + Math.cos(t) * 14, -19 + Math.sin(t) * 14]], '#e0b060', 2.2); } oval(wx, -19, 4, 4, '#f7e0a8'); }
  });
  /** 乡下的路，往左退：sp 走多快 */
  const road = (v, now, time, sp) => { const n0 = time === 'night'; S.sky(time, v, now, { snow: 1, sun: time === 'dusk' ? [320, 120, 20] : [320, 40, 17], hills: time === 'dusk' ? ['#8a5580', '#6f5470'] : ['#9ab4bc', '#7fa892'], y: 200 });
    lens(v, 0.7, () => { flat(208, time === 'dusk' ? '#87805e' : '#a3bf86'); for (let n = 0; n < 17; n++) tree(900 - u1(n / 17 + now * sp * 0.02) * 1500, 214, 0.5 + RN[n] * 0.25, time === 'dusk' ? '#5f7560' : '#6f9f74', time === 'dusk' ? '#4d6252' : '#5a8862'); });
    lens(v, 1, () => { flat(226, time === 'dusk' ? '#7f7a58' : '#8fb274'); box(-1600, 236, 3600, 34, time === 'dusk' ? '#c49a7c' : '#e0c496'); for (let n = 0; n < 24; n++) { const x = 1000 - u1(n / 24 + now * sp * 0.11) * 1700; oval(x, 242 + RN[n] * 24, 7, 2, time === 'dusk' ? '#a88068' : '#c9aa7a'); } }); return n0; };
  /** 路边那棵大树，底下亮着 */
  const bigtree = (v, now, { light = 1, wind = 0, time = 'pale' } = {}) => {
    S.wild(v, now, { time }); lens(v, 1, () => { box(-1600, 250, 3600, 40, time === 'dusk' ? '#b9937a' : '#dcc598');
      const w = Math.sin(now * (0.7 + wind)) * (2 + wind * 4); if (light > 0) glow(200, 176, 180, 0.55 * light, '255,226,150');
      for (const [x, y, r] of [[92, 62, 52], [310, 58, 54], [146, 16, 62], [258, 14, 62], [200, -14, 62]]) oval(x + w * 0.6, y, r * 1.2, r, '#4d8a5c');
      shape('#7d5a44', () => { g.moveTo(164, 236); g.quadraticCurveTo(184, 222, 183, 170); g.quadraticCurveTo(180, 120, 150, 84); g.lineTo(164, 78); g.quadraticCurveTo(190, 108, 197, 112); g.lineTo(196, 60); g.lineTo(212, 60); g.lineTo(211, 112); g.quadraticCurveTo(228, 106, 246, 74); g.lineTo(260, 82); g.quadraticCurveTo(226, 126, 222, 170); g.quadraticCurveTo(222, 222, 242, 236); }); curve('#644534', 2.6, () => { g.moveTo(196, 120); g.quadraticCurveTo(192, 180, 184, 232); });
      for (const [x, y, r, c] of [[110, 66, 42, '#66a672'], [292, 62, 44, '#66a672'], [156, 34, 50, '#5d9d69'], [246, 32, 50, '#5d9d69'], [200, 12, 54, '#66a672'], [128, 22, 32, '#82bb82'], [222, -10, 34, '#82bb82'], [280, 24, 30, '#82bb82']]) oval(x + w, y, r * 1.2, r, c);
      for (let n = 0; n < (wind ? 16 : 7); n++) { const u = u1(RN[n] + now * (0.07 + wind * 0.05)); put(80 + RN[n + 30] * 240 + Math.sin(now * 1.2 + n) * 12 + wind * u * 60, 70 + u * 176, 1, () => oval(0, 0, 4.4, 2, n % 2 ? '#82bb82' : '#c9c46a'), now + n); } S.grass(200, 238, 1.05); });
  };

  return {
    /** 赶路。n 1 国师揉膝盖；2 车停下，前面亮着 */
    chase({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, go = n0 === 2 ? 1 - ramp(s, 0.4, 1.4) : 1; road(v, n0 === 2 ? Math.min(now, now - Math.max(0, s - 1)) : now, 'pale', go > 0.5 ? 1 : 0);
      lens(v, 1, () => { if (n0 === 2) { glow(430, 170, 170, 0.85 * ramp(s, 0.8, 2.4), '255,226,150'); } dust(60, 258, 90, now, go); cart(180, 256, 1, now, { go, pr: n0 === 1 ? { nod: 0.34, lean: 0.16, h1: [23 + Math.sin(now * 3) * 3, -22], h2: [15, -20] } : {}, mn: n0 === 2 ? { h1: [22, -92], h2: [27, -46], nod: -0.04, lean: 0.02 } : {} }); });
    },
    /** 他们记得的国王。n 0 坐在地上吩咐；1 昏倒那一下 */
    recall({ s, now, p, B }) {
      const v = cam(p, now), f = B.p.n === 1 ? ramp(s, 0.4, 1.6) : 0; S.palace(v, now, { time: 'dusk', lamps: 0.7 }); lens(v, 1, () => { throne(60, 230, 1);
        if (B.p.n === 0) { person('king', 150, 238, { sit: 1, seat: 12, lean: 0.14, nod: -0.02, h1: [38, -48 + Math.sin(now * 2) * 2], h2: [22, -30] }); tear(163, 178, now); person('priest', 236, 236, { face: -1, nod: 0.3, lean: 0.2, h1: [20, -58], h2: [18, -56] }); person('minister', 278, 234, { face: -1, nod: 0.3, lean: 0.18, h1: [20, -58], h2: [18, -56] }); }
        else { const q = ramp(f, 0.3, 1); if (f < 0.3) person('king', 186, 238, { lean: 0.1 + f, nod: 0.2, h1: [14, -58] }); else person('king', 186, 240, { sit: q, seat: lerp(34, 11, q), lean: lerp(0.3, 0.72, q), nod: 0.6, h1: [34, -3], h2: [28, -3] }); for (const [w, x, d] of [['gotami', 118, 1], ['lady2', 86, 1], ['page', 292, -1], ['chandaka', 330, -1]]) person(w, x, 236, { face: d, lean: 0.12 * f, nod: 0.18, h1: [lerp(10, 32, f), lerp(-44, -60, f)], h2: [lerp(6, 27, f), lerp(-42, -56, f)] }); } });
    },
    /** 修行人的林子：车停在外面，两个人走进来 */
    grove({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.2, 5.4); S.forest(v, now, { time: 'day', deep: 0.6 }); lens(v, 1, () => { poly([[-200, 236], [500, 230], [500, 252], [-200, 266]], '#c9b585'); cart(-66, 256, 0.78, now, { go: 0, pr: { a: 0 }, mn: { a: 0, h1: [0, 0] } }); S.leafhut(352, 236, 1.4); S.leafhut(270, 224, 0.8); S.deer(236, 236, 0.8, now, -1, 1); const x = lerp(76, 196, t), st = moving(t); person('priest', x, 248, { step: st ? now * 4 : null, lean: 0.12, nod: 0.12, h1: [16, -56] }); person('minister', x - 44, 246, { step: st ? now * 4 + 1 : null, nod: 0.06, h1: [14, -54] }); person('bhargava', 316, 243, { face: -1, h1: [17, -60], h2: [14, -58], nod: 0.1 }); });
    },
    /** 小屋门前坐着说话。n 1 仙人指路 */
    hut({ s, now, p, B }) {
      const v = cam(p, now), t = T(B, s, 1, 0.3, 1.5); S.forest(v, now, { time: 'day', deep: 0.6 }); lens(v, 1, () => { S.leafhut(282, 232, 2); box(246, 226, 60, 14, '#a8875a', 4); person('priest', 156, 244, { ...SITP, nod: 0.08, h1: B.p.n ? undefined : [30, -50 + Math.sin(now * 2) * 3], h2: [16, -28] }); person('minister', 112, 242, { ...SITM, nod: 0.06 }); person('bhargava', 270, 230, { face: -1, ...SITP, nod: lerp(0.06, -0.04, t), h1: [lerp(20, 8, t), lerp(-34, -44, t)], h2: undefined }); if (t > 0.05) { const a = [264 + t * 40, 178 - t * 8]; limb([[272, 190], [lerp(266, 288, t), lerp(200, 187, t)], a], '#a06a44', 6.4); oval(a[0], a[1], 4, 4, '#a06a44'); limb([a, [a[0] + 7, a[1] - 1]], '#a06a44', 2.6); } });
    },
    /** 这里的修行：单脚站着的、泡在水里的、坐在火堆中间的；那团光看过了，走过去 */
    rites({ s, now, p }) {
      const v = cam(p, now); S.forest(v, now, { time: 'dawn', deep: 0.3 }); lens(v, 1, () => { S.leafhut(20, 232, 1.1); S.pond(120, 250, 58, 13, now); g.save(); g.beginPath(); g.rect(40, 0, 160, 252); g.clip(); person('ascetic3', 116, 296, { h1: [6, -122], h2: [-2, -122], nod: -0.1 }); g.restore(); for (const x of [214, 278]) blaze(x, 246, 20, 26, now); person('ascetic', 246, 244, { ...SITP, h1: [14, -26], h2: [8, -24], nod: 0.04 }); person('ascetic2', 342, 242, { face: -1, h1: [4, -124], h2: [-3, -124] }); limb([[338, 192], [326, 206], [340, 214]], '#8a5a3c', 6.4); const x = lerp(170, 420, ramp(s, 1.6, 7)); siddhartha(x, 178, now, { r: 12, cool: 1 }); });
    },
    /** 路边的树下：国师在左，大臣在右，光在中间。n 见 BEATS：0 只有光；1 走来行礼；2 坐下；14 光站起来走了 */
    tree({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, come = n0 === 0 ? 0 : T(B, s, 1, 0.2, 3.4), sit = T(B, s, 2, 0.3, 1.8), out = n0 === 14 ? ramp(s, 1.2, 6.4) : 0, up = n0 === 14 ? ramp(s, 0.1, 1.2) : 0; bigtree(v, now, { wind: n0 === 5 ? 1 : 0, light: 1 - out });
      lens(v, 1, () => {
        const bow = n0 === 1 ? ramp(s, 3.6, 4.4) * (1 - ramp(s, 5.6, 6.4)) : 0, L = [lerp(200, 520, out), lerp(204, 166, up)]; // 他还礼：光低一低
        siddhartha(L[0], L[1] + (n0 === 1 ? 7 * ramp(s, 4.6, 5.3) * (1 - ramp(s, 6, 6.8)) : 0), now, { r: 13, cool: 1, bright: n0 === 7 || n0 === 13 ? 1.15 : 1 });
        if (n0 > 0) {
          const st = moving(come), px = n0 === 1 ? lerp(-120, 124, come) : 124, mx = n0 === 1 ? lerp(-170, 82, come) : lerp(82, 282, sit), q = n0 === 1 ? 0 : ramp(sit, 0.6, 1), breath = Math.sin(now * 1.2) * 0.6;
          const P = { 3: { nod: 0.3, h1: [16, -24], h2: [12, -22] }, 4: { nod: 0.04, h1: [30, -50 + Math.sin(now * 1.8) * 3], h2: [14, -28] }, 6: { nod: 0.1, h1: [17, -24] }, 8: { nod: 0.1, lean: 0.12, h1: [28, -40], h2: [14, -26] }, 9: { nod: 0.5, lean: 0.14, h1: [25, -30], h2: [23, -24] }, 12: { nod: 0.14, h1: [20, -28], h2: [17, -26] }, 14: { nod: -0.06, h1: [34, -48] } }[n0] ?? { nod: 0.1 };
          const M = { 10: { nod: 0.5, lean: 0.1 }, 11: { nod: 0, lean: 0.16, h1: [36, -48 + Math.sin(now * 2.2) * 4], h2: [22, -30] }, 12: { nod: 0.02, lean: 0.12, h1: [32, -38], h2: [30, -26] }, 14: { nod: -0.02, h1: [22, -30] } }[n0] ?? { nod: 0.1 };
          person('priest', px, 244, { sit: q, seat: lerp(30, 13, q), legs: q > 0.5 ? 'cross' : 'front', step: st ? now * 4.4 : null, breath, ...(q < 0.5 ? { lean: 0.08 + bow * 0.5, nod: 0.1 + bow * 0.3, h1: [22, -58], h2: [20, -56] } : { lean: 0.05, ...P }) });
          const mw = n0 === 2 && moving(sit) && q < 0.3; person('minister', mx, 246, { face: n0 === 1 || mw ? 1 : -1, sit: q, seat: lerp(30, 14, q), step: st || mw ? now * 6 + 1 : null, breath, ...(q < 0.5 ? { lean: 0.06 + bow * 0.5, nod: 0.08 + bow * 0.3, h1: [20, -58], h2: [18, -56] } : { lean: 0.05, ...M }) });
          if (n0 === 14) { tear(137, 185, now, ramp(s, 3, 4)); }
        }
      });
    },
    /** 涨水冲着河岸，土一块一块往下掉；岸上是王宫 */
    bank({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.5, 6.5), e = 250 - t * 54; S.sky('dusk', v, now, { hills: ['#8a5580', '#6f4872'], y: 190 }); lens(v, 0.7, () => { flat(196, '#8a7a62'); mansion(110, 206, 0.95); }); lens(v, 1, () => {
        box(-1600, 214, 3600, 900, '#3f7f92'); shape('#a8794f', () => { g.moveTo(-1500, 206); g.lineTo(e, 206); g.quadraticCurveTo(e - 8, 230, e + 6, 246); g.quadraticCurveTo(e - 16, 270, e - 4, 330); g.lineTo(-1500, 900); }); shape('#8fa066', () => { g.moveTo(-1500, 200); g.lineTo(e + 3, 202); g.lineTo(e, 213); g.lineTo(-1500, 214); }); tree(e - 30, 206, 0.8, '#6f8f62', '#5a7852'); person('king', e - 78, 206, { k: 0.8, lean: 0.04, nod: 0.24, h1: [17, -56], h2: [14, -54] });
        for (let n = 0; n < 5; n++) { const u = u1(now * 0.32 + n / 5); put(e + 4 + u * 10, 208 + u * u * 62, 1 - u * 0.4, () => poly([[-9, -7], [7, -9], [11, 3], [1, 9], [-10, 5]], '#8f6440'), u * 2 + n); } for (let r = 0; r < 5; r++) { const o = Math.sin(now * 1.8 + r) * 13; curve(`rgba(226,244,242,${0.8 - r * 0.1})`, 3, () => { g.moveTo(e + 8 + o, 224 + r * 15); g.quadraticCurveTo(e + 60 + o, 212 + r * 15, e + 120 + o, 224 + r * 15); g.quadraticCurveTo(e + 190 + o, 236 + r * 15, 900, 222 + r * 15); }); } for (let n = 0; n < 9; n++) { const u = u1(now * 0.8 + n / 9); oval(e + 10 + u * 26 + RN[n] * 10, 224 - Math.sin(Math.PI * u) * 26, 2.6, 2.6, 'rgba(236,250,248,.85)'); } });
    },
    /** 空着的王座，上面放着王冠 */
    crown({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { throne(200, 232, 1.35); put(204, 172, 2.1, () => { poly([[-10, 0], [10, 0], [11, -6], [-11, -6]], '#f4cf7d'); poly([[-11, -6], [-11, -14], [-5, -8], [0, -18], [5, -8], [11, -14], [11, -6]], '#f0b451'); oval(0, -4, 2, 2, '#c2413c'); }); glow(204, 156, 60, 0.5); S.lampstand(110, 236, 1.05, now); S.lampstand(300, 236, 1.05, now); person('page', 74, 238, { nod: 0.24, h1: [14, -56], h2: [12, -54] }); person('page', 336, 238, { face: -1, nod: 0.24, h1: [14, -56], h2: [12, -54] }); }); },
    /** 戴着王冠静坐的国王 */
    kings({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day', x0: 30 }); lens(v, 1, () => { for (const [x, w] of [[118, 'king2'], [208, 'bimbisara'], [298, 'king2']]) { box(x - 34, 224, 68, 14, '#c98a3c', 4); box(x - 30, 217, 60, 9, w === 'king2' ? '#3a979c' : '#c2413c', 4); person(w === 'king2' ? 'king2' : w, x, 220, { ...SITP, face: x > 220 ? -1 : 1, nod: 0.12, h1: [15, -20], h2: [9, -19], breath: Math.sin(now * 1.1 + x) * 1.2 }); glow(x, 150, 54, 0.4 + 0.12 * Math.sin(now * 1.1 + x)); } }); },
    /** 灌顶：水从金壶里浇下来，父亲张开两只手 */
    anoint({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.4, 1.6), hug = ramp(s, 4, 6); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { crowd(300, 520, 228, 9, 0.8, now, { cheer: 0.7 }); box(182, 222, 84, 14, '#c98a3c', 3); parasol(262, 224, 142, 1.25, now); siddhartha(220, 172, now, { r: 13.5, bright: 1.2 }); person('brahmin', 292, 238, { face: -1, h1: [37, -98], h2: [30, -92] }); put(254, 134, 1, () => { oval(0, 0, 12, 9, '#f0b451'); limb([[-9, 2], [-20, -4 + t * 6]], '#f0b451', 4); limb([[8, -6], [12, -12]], '#f0b451', 3); }, -0.5 * t); for (let n = 0; n < 12; n++) { const u = u1(now * 0.9 + n / 12); oval(234 - u * 12 + Math.sin(n * 7) * 2, 142 + u * u * 66, 2, 3.4, `rgba(160,224,238,${t * (1 - u * 0.4)})`); } const x = lerp(120, 166, hug); person('king', x, 238, { step: moving(hug) ? now * 5 : null, lean: 0.12 * hug, nod: 0.02 + 0.1 * hug, h1: [lerp(28, 38, hug), lerp(-72, -60, hug)], h2: [lerp(24, 33, hug), lerp(-46, -76, hug)] }); });
    },
    /** 父亲自己走进林子，回头挥一挥手 */
    leave({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.2, 4.6); S.forest(v, now, { time: 'day', deep: 0.4 }); lens(v, 1, () => { poly([[-600, 234], [900, 234], [900, 258], [-600, 262]], '#c9b585'); S.leafhut(360, 236, 1.2); const x = lerp(90, 226, t), e = s > 4.8; person('kingplain', x, 248, { face: e ? -1 : 1, step: moving(t) ? now * 4 : null, lean: 0.08, h1: e ? [22, -92 + Math.sin(now * 5) * 4] : [20, -58], h2: undefined }); limb([[x + (e ? -8 : 20), 249], [x + (e ? -8 : 20), 162]], '#8a5a34', 3.2); }); },
    /** 悲伤的海：国王在水里，一条船过来，船上是那团光 */
    sea({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 1, 7), wave = (y, amp, o, c) => { const q = [[-900, 900]], top = []; for (let x = -900; x <= 1300; x += 14) { const yy = y + Math.sin(x * 0.019 + now * 1.1 + o) * amp; q.push([x, yy]); top.push([x, yy]); } q.push([1300, 900]); poly(q, c); limb(top, 'rgba(214,228,246,.4)', 2); }; S.sky('night', v, now, { hills: null });
      lens(v, 1, () => { wave(176, 11, 0, '#33446e'); wave(196, 11, 1.4, '#2b3a63'); const bx = lerp(440, 268, t), by = 212 + Math.sin(now * 1.1) * 5; put(bx, by, 1.1, () => { siddhartha(-6, -34, now, { r: 13, bright: 1.3 }); shape('#8a5a34', () => { g.moveTo(-70, -20); g.quadraticCurveTo(-44, 16, 0, 16); g.quadraticCurveTo(44, 16, 72, -24); g.quadraticCurveTo(36, -4, 0, -4); g.quadraticCurveTo(-40, -4, -70, -20); }); limb([[-68, -19], [-40, -6], [0, -3], [40, -7], [70, -23]], '#f0b451', 3); }, Math.sin(now * 0.9) * 0.05); wave(226, 11, 2.8, '#223056'); const kx = 128; person('king', kx, 296 + Math.sin(now * 1.2) * 5, { lean: 0.14, nod: -0.04, h1: [lerp(24, 38, t), -96 - Math.sin(now * 2.4) * 5], h2: [-16, -92 + Math.sin(now * 2) * 6] }); wave(252, 9, 4, '#1a2647'); });
    },
    /** 家里。n 0 瞿昙弥；1 窗边的耶输陀罗；2 地上的孩子和玩具 */
    home({ now, p, B }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.5, x0: 20 }); lens(v, 1, () => { box(334, 74, 78, 118, '#8f3b48', 3); box(341, 81, 64, 106, '#f6bb78'); poly([[341, 187], [341, 160], [364, 148], [384, 156], [405, 146], [405, 187]], '#8a5a78'); box(328, 190, 90, 8, '#8f3b48', 2); S.couch(62, 234, 1); person('gotami', 100, 240, { sit: 1, seat: 12, lean: 0.4, nod: 0.44, h1: [20, -50], h2: [17, -47], breath: Math.sin(now * 3) }); S.cloth(122, 240, 0.7); person('yasodhara', 306, 238, { nod: -0.04, h1: [27, -50], h2: [22, -47], breath: Math.sin(now * 1.2) }); oval(198, 246, 56, 9, '#c2413c'); oval(198, 245, 48, 6.6, '#e0873c'); person('child', 184, 246, { k: 0.48, ...SITP, nod: 0.1, h1: [34, -26 + Math.sin(now * 3) * 4], h2: [16, -20] }); S.toys(212, 246, 0.62); });
    },
    /** 国师说的那场火：王宫和城 */
    blazing({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.4, 3); S.city(v, now, { time: 'dusk' }); lens(v, 0.7, () => { for (const [x, y, w, h] of [[118, 130, 34, 44], [292, 126, 36, 46], [204, 74, 34, 48], [40, 176, 22, 30], [372, 176, 24, 32], [-30, 172, 24, 34], [448, 170, 26, 36]]) flame(x, y, w, h * t + 1.5, now + x); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.12); oval(40 + RN[n + 20] * 330 + u * 46, 110 - u * 170, 14 + u * 26, 10 + u * 18, `rgba(70,44,70,${0.4 * t * (1 - u)})`); } }); lens(v, 1, () => crowd(60, 350, 252, 12, 0.7, now, { rows: 2 })); },
    /** 病、老、死：路上走过来的三样，光在前面 */
    three({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { box(-1600, 234, 3600, 34, '#b08a78'); siddhartha(76, 178, now, { r: 12, bright: 0.6 }); person('sickman', 156, 246, { face: -1, sit: 1, seat: 12, lean: 0.3, nod: 0.36, h1: [18, -26] }); person('oldman', 222, 246, { face: -1, lean: 0.36, nod: 0.1, h1: [30, -52] }); limb([[192, 248], [194, 178]], '#7a5236', 3.2); person('mourner', 272, 244, { face: -1, k: 0.96, step: now * 2, h1: [2, -62], nod: 0.3 }); person('mourner', 404, 244, { face: -1, k: 0.96, step: now * 2 + 1, h1: [2, -62], nod: 0.3 }); S.bier(338, 244 + Math.sin(now * 2), 0.92, 64); }); },
    /** 离家那夜：门口的光看着睡着的妻子和孩子 */
    parting({ s, now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0 }); lens(v, 1, () => { S.couch(258, 234, 1.25, '#8a5a78', '#6e2a4c'); S.sleeper('yasodhara', 262, 190, 1.04, now, -1); S.baby(222, 196, 0.8, now); lampstand(352, 236, 1, now, 0.6); siddhartha(lerp(150, 96, ramp(s, 2.4, 7)), 164, now, { r: 13, bright: 0.9 }); }); },
    /** 两个赶路的人在树下遇见。n 1 各走各的 */
    cross({ s, now, p, B }) {
      const v = cam(p, now), n1 = B.p.n === 1, a = n1 ? 1 : ramp(s, 0, 2.6), b = n1 ? ramp(s, 0.4, 6.6) : 0; S.wild(v, now, { time: n1 ? 'dawn' : 'dusk', sun: n1 ? [320, 110, 20] : [90, 120, 20] }); lens(v, 1, () => { box(-1600, 236, 3600, 32, n1 ? '#d9b690' : '#b9937a'); tree(202, 238, 1.9, n1 ? '#6f9f74' : '#5f7f62', n1 ? '#5a8862' : '#4b6850'); const go = moving(a) || moving(b), sit = !n1 && s > 2.8 ? ramp(s, 2.8, 3.6) : 0;
        const bag = (x, y) => { oval(x, y, 12, 10, '#c98a4a'); limb([[x - 4, y - 9], [x + 5, y - 9]], '#8a5a34', 3); }; for (const [w, d, q] of [['farmer', -1, 0], ['merchant', 1, 2]]) { const x = 200 + d * (n1 ? 46 : lerp(230, 46, a)) + (n1 ? -d * b * 196 : 0), f = -d; if (sit < 0.5) bag(x - f * 15, 172); else bag(x - f * 26, 240); person(w, x, 246, { face: f, sit, seat: lerp(30, 14, sit), step: go && sit === 0 ? now * 4.4 + q : null, lean: 0.06, h1: sit > 0.8 ? [28, -46 + Math.sin(now * 2 + q * 1.5) * 5] : sit > 0 ? undefined : [-10, -66], h2: undefined, nod: 0.05 }); } if (sit > 0.8) S.bowl(200, 248, 0.9); });
    },
    /** 一排灯：新的、旧的，风来了灭哪一盏说不准 */
    lamps({ s, now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0, drapes: 0 }); dusky(0.5); lens(v, 1, () => { box(-1500, 212, 3400, 8, '#8a5a3c'); box(-1500, 220, 3400, 60, '#4a2f3c'); const off = { 1: 2.2, 4: 3.6, 2: 5.2, 7: 6.4 }; for (let n = 0; n < 8; n++) { const x = 88 + n * 33, h = [14, 40, 8, 30, 52, 18, 36, 24][n], on = off[n] ? 1 - ramp(s, off[n], off[n] + 0.4) : 1; box(x - 8, 212 - h, 16, h, ['#c07a45', '#b86a52', '#c98a4a'][n % 3], 3); oil(x, 210 - h, 1, now + n, on); if (on < 0.5) for (let q = 0; q < 3; q++) { const u = u1(now * 0.3 + q / 3); oval(x + 7 + Math.sin(now + q) * 3, 196 - h - u * 38, 3 + u * 4, 3 + u * 4, `rgba(200,196,220,${0.35 * (1 - u)})`); } } for (let n = 0; n < 5; n++) { const u = u1(now * 0.3 + n / 5); curve(`rgba(206,214,250,${0.4 * Math.sin(Math.PI * u)})`, 2, () => { const x = -40 + u * 420, y = 110 + n * 14; g.moveTo(x, y); g.quadraticCurveTo(x + 34, y - 8, x + 70, y); }); } }); },
    /** 病人和一桌好菜 */
    sick({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1.8, 3.2); S.palace(v, now, { time: 'day', drapes: 0 }); lens(v, 1, () => { S.couch(150, 236, 1.15, '#e6dcc0', '#b9a884'); person('sickman', 142, 206, { sit: 1, seat: 12, lean: -0.02 - t * 0.12, nod: 0.12 - t * 0.2, h1: [lerp(16, 34, t), lerp(-24, -52, t)], h2: [10, -22] }); limb([[240, 236], [240, 206]], '#a8693c', 6); limb([[312, 236], [312, 206]], '#a8693c', 6); box(224, 198, 104, 9, '#c98a3c', 3); for (const [x, c] of [[244, '#f3b84a'], [276, '#e8736a'], [308, '#e9d08a']]) { oval(x, 196, 14, 4.4, '#f0b451'); for (const [a, b] of [[-6, -4], [6, -4], [0, -5], [-3, -11], [3, -11], [0, -16]]) oval(x + a, 195 + b, 4.6, 4.4, c); } for (let n = 0; n < 6; n++) { const u = u1(now * 0.3 + n / 6); oval(244 + (n % 3) * 32 + Math.sin(now + n) * 3, 176 - u * 36, 3 + u * 5, 3 + u * 5, `rgba(255,250,236,${0.5 * (1 - u)})`); } person('page', 360, 238, { face: -1, nod: 0.1, h1: [28, -46], h2: [24, -44] }); }); },
    /** 金楼。n 0 远看每扇窗都亮；1 走近，是火 */
    gold({ s, now, p, B }) {
      const v = cam(p, now), f = T(B, s, 1, 0.4, 2.8); S.sky('night', v, now, { sun: [70, 40, 14], snow: 1, hills: ['#2a3166', '#262a58'], y: 200 }); lens(v, 1, () => { flat(224, '#4a3a52'); poly([[186, 234], [214, 234], [270, 420], [130, 420]], '#8a6a5a'); glow(200, 150, 210, 0.8); for (let r = 0; r < 3; r++) { const w = 92 - r * 22, y = 234 - r * 50; box(200 - w, y - 50, w * 2, 50, '#e9b044'); box(200 + w * 0.5, y - 50, w * 0.5, 50, '#cf9232'); box(200 - w - 8, y - 54, w * 2 + 16, 7, '#fbe08a', 2); const m = 5 - r; for (let n = 0; n < m; n++) { const x = lerp(200 - w + 16, 200 + w - 16, m > 1 ? n / (m - 1) : 0.5); arch(x, y - 6, 9, 34, '#fff0b8'); if (f > 0.02) { g.save(); g.beginPath(); g.rect(x - 10, y - 46, 20, 41); g.clip(); arch(x, y - 6, 9, 34, '#7a2430'); flame(x, y - 5, 17, 30 * f + 1.2, now + n + r); g.restore(); flame(x, y - 32, 12, 24 * f * (0.7 + RN[n + r * 5] * 0.6) + 1.2, now * 1.1 + n); } } } S.vault(150, 250, 84, 28, '#f0b451', '#c98a2c', '#fff0c0'); if (f > 0.02) { flame(176, 60, 26, 44 * f + 1.2, now); flame(226, 58, 28, 52 * f + 1.2, now + 2); } if (f < 0.3) for (let n = 0; n < 7; n++) { const q = Math.max(0, Math.sin(now * 1.6 + n * 2)) * 5 * (1 - f * 3), x = 116 + RN[n] * 168, y = 74 + RN[n + 9] * 140; if (q > 0.4) { limb([[x - q, y], [x + q, y]], '#fffbe6', 1.4); limb([[x, y - q], [x, y + q]], '#fffbe6', 1.4); } } });
    },
    /** 莲池：花中间那截木头动了，是鳄鱼 */
    croc({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 3, 6.4); S.garden(v, now, { pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { oval(200, 252, 250, 48, '#d8c290'); oval(200, 252, 240, 42, '#3f8f9c'); oval(170, 242, 170, 22, '#5fabb4'); const pad = (x, y, k) => { oval(x, y, 17 * k, 5.4 * k, '#4f9a62'); S.lotus(x + 3, y - 1, k); }; for (const [x, y, k] of [[90, 228, 0.9], [150, 222, 0.8], [262, 224, 0.85], [322, 232, 1]]) pad(x, y + Math.sin(now + x), k);
        const x = lerp(196, 226, t), y = 246 - t * 2; for (let n = 0; n < 3; n++) if (t > 0.02) curve(`rgba(226,246,244,${0.6 * (1 - n * 0.25)})`, 1.8, () => { g.ellipse(x, y + 6, 74 + n * 12 + Math.sin(now * 2) * 3, 11 + n * 3, 0, 0, TAU); }); shape('#5f6a3e', () => { g.moveTo(x - 74, y + 6); g.quadraticCurveTo(x - 30, y - 15, x + 14, y - 11); g.quadraticCurveTo(x + 24, y - 20, x + 34, y - 9); g.lineTo(x + 78, y - 3 - t * 9); g.quadraticCurveTo(x + 84, y + 1 - t * 8, x + 76, y + 3 - t * 5); g.lineTo(x + 32, y + 7); }); for (let n = 0; n < 8; n++) poly([[x - 58 + n * 9, y - 1 - Math.sin((n / 8) * 3) * 7], [x - 54 + n * 9, y - 9 - Math.sin((n / 8) * 3) * 8], [x - 49 + n * 9, y - 2 - Math.sin((n / 8) * 3) * 7]], '#4c5632'); if (t > 0.2) { poly([[x + 32, y + 7], [x + 76, y + 5], [x + 34, y + 13]], '#4c5632'); for (let n = 0; n < 6; n++) poly([[x + 42 + n * 6, y + 1], [x + 45 + n * 6, y + 5], [x + 48 + n * 6, y + 1]], '#f7f1e0'); oval(x + 25, y - 13, 2.4, 2.4 * ramp(t, 0.2, 0.5), '#ffe08a'); }
        for (const [a, b, k] of [[128, 262, 1.2], [272, 266, 1.25], [60, 252, 1.1], [352, 256, 1.1], [198, 278, 1.3]]) pad(a, b + Math.sin(now * 0.9 + a), k); });
    },
    /** 着火的房子：逃出来的人喘着气，又回过头 */
    escape({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0, 2.4), b = ramp(s, 4.8, 5.4); S.sky('night', v, now, { hills: ['#232c60', '#20264f'], y: 200 }); lens(v, 1, () => { flat(226, '#4a4058'); glow(110, 160, 190, 0.9, '255,150,80'); S.townhouse(30, 234, 150, 140, 0, { night: 0 }); for (const [x, y, w, h] of [[60, 92, 40, 54], [110, 88, 46, 66], [156, 94, 36, 50], [66, 164, 26, 34], [122, 164, 26, 36], [92, 236, 32, 48]]) flame(x, y, w, h, now + x); for (let n = 0; n < 12; n++) { const u = u1(RN[n] + now * 0.2); oval(70 + RN[n + 9] * 90 + u * 70, 60 - u * 170, 12 + u * 24, 9 + u * 18, `rgba(60,44,66,${0.5 * (1 - u)})`); } const x = lerp(110, 276, t), run = moving(t), pant = Math.sin(now * 5) * 1.8; person('man', x, 246, { face: b > 0.5 ? -1 : 1, step: run ? now * 11 : null, lean: run ? 0.3 : b > 0.5 ? 0.04 : 0.42, nod: b > 0.5 ? 0 : 0.2, breath: pant, h1: run ? [26, -64] : b > 0.5 ? [8, -40] : [16, -26], h2: run ? [-12, -58] : b > 0.5 ? undefined : [11, -25] }); }); },
    /** 水和火碰到一起 */
    steam({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1, 2.6); S.palace(v, now, { time: 'dusk', lamps: 0 }); dusky(0.35); lens(v, 1, () => { box(224, 216, 72, 12, '#8a5a3c', 3); poly([[232, 216], [288, 216], [276, 238], [244, 238]], '#6a4430'); blaze(260, 216, 46, 62 * (1 - t * 0.72) + 1.5, now); put(150, 168, 1, () => { shape('#4f8fa0', () => { g.moveTo(-14, -34); g.lineTo(14, -34); g.lineTo(11, -26); g.bezierCurveTo(38, -10, 30, 28, 10, 34); g.lineTo(-10, 34); g.bezierCurveTo(-30, 28, -38, -10, -11, -26); }); limb([[-15, -34], [15, -34]], '#9fd8e4', 4); limb([[-28, 0], [28, 0]], '#9fd8e4', 2); }, 0.95 * t); if (t > 0.6) for (let n = 0; n < 16; n++) { const u = u1(now * 0.9 + n / 16); oval(lerp(186, 252, u), 158 + u * u * 50, 3.4, 4.4, 'rgba(150,216,230,.9)'); } for (let n = 0; n < 14; n++) { const u = u1(RN[n] + now * 0.3); oval(260 + (RN[n + 9] - 0.5) * 50 + Math.sin(now + n) * 8 * u, 190 - u * 130, 8 + u * 20, 7 + u * 16, `rgba(240,234,240,${0.55 * t * (1 - u)})`); } person('page', 108, 240, { lean: 0.08, h1: [39, -74], h2: [36, -62] }); person('king2', 344, 240, { face: -1, nod: 0.06, h1: [22, -60], h2: [6, -42] }); limb([[322, 214], [322, 128]], '#5a3a2a', 6); limb([[322, 128], [322, 120]], '#f0b451', 7); }); },
    /** 一头拴在家门口的绳子断了 */
    rope({ s, now, p }) { const v = cam(p, now), t = ramp(s, 2.4, 3.4); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { mansion(40, 236, 0.9); box(108, 178, 8, 62, '#8a5a34', 2); for (const y of [186, 191, 196]) limb([[105, y], [119, y]], '#e0c48a', 3.4); const lx = lerp(286, 350, ramp(s, 3.4, 7)); if (t < 0.02) curve('#e0c48a', 4.4, () => { g.moveTo(116, 190); g.quadraticCurveTo(200, 204 + Math.sin(now * 2) * 3, 276, 180); }); else { curve('#e0c48a', 4.4, () => { g.moveTo(116, 190); g.quadraticCurveTo(lerp(160, 128, t), lerp(200, 214, t), lerp(200, 156, t), lerp(196, 243, t)); }); curve('#e0c48a', 4.4, () => { g.moveTo(lerp(204, 214, t), lerp(196, 244, t)); g.quadraticCurveTo(lerp(240, 236, t), lerp(192, 236, t), lerp(276, 262, t), lerp(180, 246, t)); }); if (t < 0.98) for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU; limb([[202 + Math.cos(a) * 6, 196 + Math.sin(a) * 6], [202 + Math.cos(a) * (8 + t * 16), 196 + Math.sin(a) * (8 + t * 16)]], '#fff4cc', 2); } } siddhartha(lx, 176, now, { r: 13, cool: 1, bright: 1 + t * 0.2 }); }); },
    /** 路走到雾里，后面有没有东西看不清 */
    mist({ now, p }) { const v = cam(p, now); S.sky('pale', v, now, { hills: null }); lens(v, 1, () => { flat(206, '#b9c4a4'); poly([[-100, 300], [120, 300], [262, 208], [250, 208]], '#dcc598'); for (let n = 0; n < 26; n++) oval(130 + RN[n] * 470 + Math.sin(now * 0.3 + n) * 16, 130 + RN[n + 30] * 104, 62, 26, 'rgba(240,240,232,.5)'); fade(0.3 + 0.2 * Math.sin(now * 0.7), () => { mansion(318, 200, 0.62); }); for (let n = 0; n < 9; n++) oval(230 + n * 34 + Math.sin(now * 0.4 + n) * 12, 206 + (n % 3) * 9, 54, 19, 'rgba(246,246,238,.6)'); person('oldman', 142, 252, { nod: 0, lean: 0.22, h1: [28, -56] }); limb([[170, 254], [170, 188]], '#7a5236', 3.2); person('merchant', 92, 256, { nod: -0.04, h1: [30, -78 + Math.sin(now * 2) * 2] }); }); },
    /** 荆棘、孔雀、小鸟、鹿 */
    thorn({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.3 }); lens(v, 1, () => { const br = (pts) => { limb(pts, '#6d5238', 5); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], l = Math.hypot(c - a, d - b), nx = -(d - b) / l, ny = (c - a) / l; for (let q = 0; q < 3; q++) { const u = (q + 0.5) / 3, x = lerp(a, c, u), y = lerp(b, d, u), f = q % 2 ? 1 : -1; poly([[x - 3, y], [x + nx * 13 * f + 2, y + ny * 13 * f], [x + 3, y]], '#8a4a3a'); } } }; br([[60, 250], [92, 208], [84, 168], [118, 130]]); br([[92, 208], [136, 186], [166, 150]]); br([[70, 252], [40, 200], [56, 158]]);
      const px = 250; for (let n = 0; n < 9; n++) { const a = -Math.PI * 0.98 + n * 0.17, l = 92; curve('#3f8f6a', 3, () => { g.moveTo(px - 8, 214); g.quadraticCurveTo(px - 20 + Math.cos(a) * l * 0.6, 214 + Math.sin(a) * l * 0.4, px - 14 + Math.cos(a) * l, 220 + Math.sin(a) * l); }); put(px - 14 + Math.cos(a) * l, 220 + Math.sin(a) * l, 1, () => { poly([[-14, 0], [-3, -6], [8, -5], [12, 0], [8, 5], [-3, 6]], n % 2 ? '#2f9a78' : '#3fae84'); poly([[-6, 0], [2, -3], [9, 0], [2, 3]], '#2a6fa8'); }, a); } oval(px, 214, 20, 12, '#2a6fa8', -0.2); limb([[px + 12, 208], [px + 24, 184], [px + 24, 170 + Math.sin(now) * 2]], '#2a6fa8', 8); oval(px + 26, 168 + Math.sin(now) * 2, 6, 5.4, '#2a6fa8'); limb([[px + 31, 168 + Math.sin(now) * 2], [px + 38, 170 + Math.sin(now) * 2]], '#e0a040', 2.6); for (const q of [-4, 0, 4]) limb([[px + 25, 162], [px + 25 + q, 153]], '#2a6fa8', 1.4); for (const q of [-4, 6]) limb([[px + q, 224], [px + q, 242]], '#8a6a4a', 2.4); S.deer(352, 246, 1.05, now, -1); for (const [x, y, c] of [[118, 124, '#e0873c'], [166, 144, '#5f8fd0']]) { oval(x, y - 4, 8, 5.4, c); oval(x + 7, y - 9, 4.4, 4.4, c); limb([[x + 11, y - 9], [x + 15, y - 8]], '#5a3a2a', 1.8); limb([[x - 6, y - 4], [x - 15, y - 1]], c, 3.4); } }); },
    /** 一个慢慢转着的世界：盘子上有山、树、城；上面照下来一束光 */
    wheel({ now, p }) { const v = cam(p, now); S.sky('late', v, now, { hills: null }); lens(v, 1, () => { poly([[170, -300], [230, -300], [330, 206], [70, 206]], 'rgba(255,236,186,.16)'); glow(200, -20, 130, 0.8, '255,236,186'); oval(200, 212, 160, 40, '#4a3a2c'); oval(200, 206, 160, 40, '#7fa66a'); oval(200, 206, 126, 28, '#4f9fb0'); oval(200, 206, 104, 22, '#9cc48a'); const it = []; for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.35; it.push([Math.sin(a), 200 + Math.cos(a) * (n % 2 ? 142 : 74), 206 + Math.sin(a) * (n % 2 ? 34 : 15), n]); } it.push([0, 200, 206, 99]); it.sort((a, b) => a[0] - b[0]); for (const [, x, y, n] of it) { if (n === 99) { poly([[162, 208], [200, 112], [238, 208]], '#a9bccb'); poly([[187, 144], [200, 112], [213, 144], [205, 139], [198, 148]], '#f7f5ec'); } else if (n % 4 === 0) mansion(x, y, 0.2); else if (n % 4 === 2) S.mini(x, y, 0.62, n); else tree(x, y, 0.28, '#5d9a62', '#4a8252'); } for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU + now * 0.35; if (Math.sin(a) > -0.1) limb([[200 + Math.cos(a) * 160, 207 + Math.sin(a) * 40], [200 + Math.cos(a) * 158, 216 + Math.sin(a) * 40]], '#d8a045', 3); } }); },
    /** 三笔债：孩子，经卷，火坛；一个人背着三个口袋走过去，过一处放下一个 */
    debts({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.2, 7.6), x = lerp(20, 330, t); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { box(-1600, 236, 3600, 34, '#d9b690'); person('child', 122, 236, { k: 0.66, h1: [14, -92 + Math.sin(now * 4) * 5], h2: [-10, -88] }); person('woman', 92, 235, { nod: 0.1 }); person('elder', 214, 238, { face: -1, ...SITP, nod: 0.12, h1: [24, -36], h2: [20, -34] }); for (let n = 0; n < 3; n++) box(178, 196 + n * 5, 24, 3.6, n % 2 ? '#e0c48a' : '#c9a86a', 1); limb([[190, 194], [190, 211]], '#c2413c', 1.6); box(294, 216, 44, 20, '#b07548'); box(288, 230, 56, 9, '#96603c'); blaze(316, 217, 26, 36, now); const left = [130, 218, 300].filter((q) => q > x).length; person('man2', x, 256, { step: moving(t) ? now * 4 : null, lean: 0.06 + left * 0.1, nod: left * 0.05, h1: left ? [4, -76] : [10, -42] }); for (let n = 0; n < left; n++) { oval(x - 17 + left * 2, 194 - n * 17 + left * 3, 13, 10, ['#8a6a4a', '#a8825a', '#7a5a44'][n]); limb([[x - 21 + left * 2, 186 - n * 17 + left * 3], [x - 13 + left * 2, 186 - n * 17 + left * 3]], '#e0c48a', 2.4); } }); },
    /** 百姓把住在林子里的国王接回城 */
    welcome({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day', deck: 1, shift: now * 14 }); lens(v, 1, () => { crowd(-240, 640, 232, 26, 0.9, now, { cheer: 1, rows: 2 }); person('woman', 130, 246, { step: now * 4, h1: [28, -84], h2: [22, -80] }); person('bimbisara', 204, 248, { step: now * 4 + 1, h1: [22, -70 + Math.sin(now * 3) * 3], nod: 0.02 }); person('man', 268, 246, { step: now * 4 + 2, h1: [16, -96 - Math.sin(now * 5) * 4], h2: [-12, -92] }); S.petals(now, 1); }); },
    /** 看不见的人领着看不见的人，前面是一道坎。n 1 走近 */
    blind({ s, now, p, B }) { const v = cam(p, now), t = B.p.n ? lerp(0.55, 1, ramp(s, 0, 6.4)) : 0.55 * ramp(s, 0, 5.8); S.wild(v, now, { time: 'dark', sun: [330, 30, 0.01] }); lens(v, 1, () => { shape('#120a20', () => { g.moveTo(300, 222); g.lineTo(420, 222); g.lineTo(400, 700); g.lineTo(318, 700); }); limb([[300, 223], [309, 268], [318, 340]], '#5a5478', 3); const st = t > 0.01 && t < 0.99 ? now * 3 : null; [['oldman', 0, '#7a4a3a'], ['man', -46, '#5a4a7a'], ['woman2', -92, '#7a4a3a'], ['farmer', -138, '#5a4a7a']].forEach(([w, d, c], i) => { const x = lerp(90, 262, t) + d; person(w, x, 246, { step: st === null ? null : st + i, lean: i ? 0.03 : 0.12, nod: 0, h1: i ? [38, -78] : [36, -62 + Math.sin(now * 2.4) * 5], h2: undefined }); const hx = x + (i ? 1 : 5), hy = 246 - (i ? 98 : 96); limb([[hx - 9, hy - 2], [hx + 10, hy - 2]], c, 5); if (i === 0) limb([[x + 36, 184], [x + 47, 248 + Math.sin(now * 2.4) * 2]], '#a8845a', 2.8); }); }); dusky(0.42); },
    /** 太阳往地上掉，雪山在晃；树下的光不动 */
    sunfall({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.6, 5), q = ramp(s, 1.4, 3) * Math.sin(now * 14) * 2; S.wash(['#3a2350', '#8f4058', '#e8804a']); lens(v, 0.45, () => { for (let n = -5; n < 12; n++) { const x = n * 78 + q * (n % 2 ? 1 : -1), h = 84 + RN[n + 40] * 52; put(x, 206, 1, () => { poly([[-74, 0], [0, -h], [78, 0]], '#7f6a94'); poly([[-22, -h * 0.68], [0, -h], [24, -h * 0.68], [10, -h * 0.6], [0, -h * 0.72], [-10, -h * 0.6]], '#f7e6dc'); }, q * 0.008 * (n % 2 ? 1 : -1)); if (t > 0.2) for (let m = 0; m < 2; m++) { const u = u1(now * 0.4 + RN[n + 9 + m * 20]); oval(x + 16 + u * 30, 150 + u * 56 - h * 0.4, 4, 3.4, '#c9b4c4'); } } }); lens(v, 0.45, () => { const y = lerp(0, 184, t); glow(306, y, 120, 1, '255,190,110'); oval(306, y, 32, 32, '#ffdca0'); }); lens(v, 1, () => { flat(206, '#6a4a56'); limb([[-1500, 207], [1900, 207]], '#8a5f62', 3); tree(128, 236, 1.5, '#5f7f62', '#4b6850'); S.grass(130, 242, 1); siddhartha(130, 208, now, { r: 13, cool: 1, bright: 1.2 }); }); },
    /** 大火跟前的光 */
    fire({ s, now, p }) { const v = cam(p, now); S.sky('night', v, now, { hills: ['#232c60', '#20264f'], y: 204 }); lens(v, 1, () => { flat(226, '#3a2c44'); glow(310, 170, 210, 0.6, '255,140,70'); for (let n = 0; n < 7; n++) flame(238 + n * 32, 242 + (n % 2) * 8, 50, 96 + RN[n] * 56, now + n * 1.7); siddhartha(lerp(74, 150, ramp(s, 0.6, 5.6)), 182, now, { r: 13, bright: 1.3, cool: 1 }); for (let n = 0; n < 18; n++) { const u = u1(RN[n] + now * 0.4); oval(230 + RN[n + 20] * 220 - u * 30, 190 - u * 190, 2, 2, `rgba(255,200,120,${1 - u})`); } }); },
    /** 跟在后面送。n 1 他远了，亮得没法直着看 */
    follow({ s, now, p, B }) { const v = cam(p, now), n1 = B.p.n === 1, t = ramp(s, 0, 5.6); S.wild(v, now, { time: 'dusk', sun: [-240, 130, 16] }); lens(v, 1, () => { poly([[-600, 240], [230, 232], [330, 208], [342, 208], [290, 240], [200, 268], [-600, 272]], '#c9a088'); if (n1) siddhartha(lerp(290, 334, t), lerp(188, 176, t), now, { r: lerp(11, 9, t), bright: 2.2 }); else siddhartha(lerp(214, 272, t), lerp(180, 182, t), now, { r: 13, bright: 1.2 }); const x = n1 ? 146 : lerp(66, 128, t), st = !n1 && moving(t); person('priest', x, 254, { step: st ? now * 4 : null, nod: n1 ? 0.06 : 0.24, lean: 0.12, h1: n1 ? [17, -94] : [12, -48], h2: [8, -44] }); person('minister', x - 46, 252, { step: st ? now * 4 + 1 : null, nod: n1 ? 0.02 : 0.26, lean: 0.06, h1: n1 ? [18, -96] : [15, -84], h2: [8, -44] }); }); },
    /** 往回走，走几步回头。n 1 大臣吩咐两个人悄悄跟着 */
    back({ s, now, p, B }) { const v = cam(p, now), n1 = B.p.n === 1; S.wild(v, now, { time: 'dusk', sun: [-240, 130, 16] }); lens(v, 1, () => { box(-1600, 238, 3600, 32, '#c9a088'); S.bush(352, 240, 1.5, '#5f7a5a'); S.bush(300, 236, 1.1, '#6a8562'); glow(520, 180, 150, 0.8, '255,226,150');
      if (!n1) { const a = ramp(s, 0, 1.8), b = ramp(s, 3.6, 5.4), look = (s > 2 && s < 3.4) || s > 5.6, x = 262 - a * 56 - b * 56, st = moving(a) || moving(b); person('priest', x, 252, { face: look ? 1 : -1, step: st ? now * 4 : null, lean: 0.12, nod: look ? 0 : 0.3 }); person('minister', x - 50, 250, { face: look ? 1 : -1, step: st ? now * 4 + 1 : null, nod: look ? 0 : 0.28, h1: look ? [20, -56] : undefined }); }
      else { const go = ramp(s, 3, 6.6); person('priest', 138, 252, { nod: 0.16, h1: [14, -50] }); person('minister', 190, 250, { lean: 0.14, h1: [38, -68 - Math.sin(now * 2) * 2], h2: [16, -48], nod: 0.06 }); for (const [w, x, q] of [['man', 246, 0], ['driver2', 284, 1.4]]) person(w, x + go * 170, 250, { face: go > 0.01 ? 1 : -1, step: moving(go) ? now * 6 + q : null, lean: go > 0.01 ? 0.36 : 0.12, nod: go > 0.01 ? 0 : 0.14, h1: [18, -46], h2: [10, -42] }); } }); },
    /** 树下空了，只剩压平的草和一串脚印 */
    empty({ now, p }) { const v = cam(p, now); bigtree(v, now, { light: 0, time: 'dusk' }); lens(v, 1, () => { S.footprints(226, 420, 246, 12, 'rgba(90,60,50,.55)'); oval(124, 246, 24, 4, 'rgba(90,80,60,.25)'); oval(282, 248, 24, 4, 'rgba(90,80,60,.25)'); }); },
    /** 坐车回城。n 1 后面那个位子一直空着 */
    ride({ now, p }) { const v = cam(p, now); road(v, now, 'dusk', 0.4); lens(v, 1, () => { cart(190, 256, 1, now * 0.45, { go: 0.6, pr: { nod: 0.42, lean: 0.14, h1: [18, -26], h2: [14, -24] }, mn: { nod: 0.34, lean: 0.1, h1: [25, -40], h2: [22, -36] } }); }); },
    /** 大河，光一个人走到水边 */
    river({ s, now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [310, 110, 20], snow: 1, hills: ['#8a6a94', '#6f7480'], y: 180 }); lens(v, 0.6, () => { flat(184, '#8f9a7a'); for (let n = 0; n < 12; n++) tree(-160 + n * 66, 190, 0.34, '#6f8f74', '#5a7862'); }); lens(v, 1, () => { S.river(190, 52, now); for (let n = 0; n < 9; n++) limb([[256 + Math.sin(now + n) * 9, 194 + n * 5], [288 + n * 2 + Math.sin(now + n) * 9, 194 + n * 5]], 'rgba(255,232,180,.8)', 2); shape('#d9bd8f', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 236); g.quadraticCurveTo(100, 226, 240, 244); g.quadraticCurveTo(420, 262, 1900, 250); g.lineTo(1900, 900); }); const x = lerp(56, 176, ramp(s, 0, 7)); S.footprints(-120, x - 12, 262, 30, 'rgba(120,84,60,.5)'); siddhartha(x, 194, now, { r: 13, cool: 1, bright: 1.1 }); }); },
  };
};
export const createFilm = (g, o = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
