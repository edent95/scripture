// 《创世记》第 37 章，「讲成故事」的写法：约瑟穿着父亲做的长袍走到哥哥们面前，袍子回了家，人没有回去。
// 那件一道一道颜色的长袍从头跟到尾：谁都是先看见它。血不画，只画袍子。人物长相在 bible-stage.js 的 FOLK，几个没名字的哥哥和穿长袍的约瑟写在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, COAT as BANDS, COAT_OLD as DIM, EGYPT_FOLK, coatCloth, robedLook } from './egypt-stage.js';
import { RN, chain } from './people.js';

const RED = '#c8413c', YEL = '#f2b541', TEAL = '#2f918c', CREAM = '#fbedc9', BLUE = '#3c68ab';
// 哥哥们、彩衣的颜色都用 egypt-stage.js 那一份；脱了长袍的约瑟和 39 章被卖的时候一样
const MORE = { ...BROTHERS, joseph: EGYPT_FOLK.josephp, reubentorn: { ...FOLK.reuben, top: null }, jacobtorn: { ...FOLK.jacobold, top: null }, jacobsack: { ...FOLK.jacobold, cloth: '#6f604f', top: '#7d6d5a', shade: '#574a3c', sash: '#3f342b', edge: '#8a7a64', wrap: undefined }, trader: { ...FOLK.man, cloth: '#3f6a78', top: '#3f6a78', shade: '#2f525e', sash: '#e0a850', turban: '#e6d3a4' }, trader2: { ...FOLK.man2, cloth: '#a5623c', top: '#a5623c', shade: '#824a2c', wrap: undefined, turban: '#d9b05a', beard: '#3a2a22' } };

const START = {
  camp: { cx: 190, cy: 150, z: 0.9, dusk: 0, night: 0, fire: 0 },
  meadow: { cx: 200, cy: 150, z: 0.85, jx: -90, off: 0 },
  sheaves: { cx: 200, cy: 150, z: 1.25, up: 0, bow: 0 },
  heavens: { cx: 200, cy: 170, z: 1.3, bow: 0 },
  valley: { cx: 170, cy: 150, z: 1.1, u: 0.04 },
  trek: { cx: 200, cy: 150, z: 0.8, dusk: 0 },
  grass: { cx: 200, cy: 150, z: 0.7, mx: 520 },
  slope: { cx: 210, cy: 140, z: 0.72, jx: -40, jk: 0.13, dusk: 0 },
  wave: { cx: 190, cy: 150, z: 0.8 },
  pit: { cx: 200, cy: 20, z: 1.1, rope: 0 },
  up: { cx: 200, cy: 150, z: 0.86 },
  scale: { cx: 200, cy: 130, z: 1 },
  leave: { cx: 260, cy: 150, z: 1 },
  robe: { cx: 200, cy: 150, z: 1 },
  mourn: { cx: 200, cy: 150, z: 0.95, night: 0 },
  sand: { cx: 260, cy: 150, z: 0.75, far: 0 },
  gate: { cx: 200, cy: 130, z: 0.7, jx: 150, shut: 0 },
};
/** m：同一个布景里的哪一场；头一个字母一样的接着演，不一样的先暗一下再换 */
export const BEATS = chain(START, [
  ['约瑟站得笔直', 'camp', 6, { m: 'a1', cx: 205, cy: 172, z: 1.45 }],
  ['一家人住在迦南', 'camp', 6, { m: 'b1', cx: 250, cy: 130, z: 0.66 }],
  ['袍子一直垂到脚踝', 'camp', 7, { m: 'a2', cx: 192, cy: 184, z: 1.95 }],
  ['十个哥哥也在看', 'camp', 6, { m: 'b2', cx: 400, cy: 168, z: 1.35 }],
  ['他回家就告诉父亲', 'camp', 6, { m: 'r1', cx: 214, cy: 164, z: 1.2, dusk: 1 }],
  ['约瑟一坐到火边', 'camp', 6, { m: 's1', cx: 236, cy: 168, z: 1.05, dusk: 1, night: 1, fire: 1 }],
  ['低头看看自己的袖子', 'camp', 6, { m: 's2', cx: 218, cy: 200, z: 2.5 }],
  ['约瑟一路跑过来', 'meadow', 7, { m: 'a1', jx: 190, cx: 262, cy: 160, z: 1.1 }],
  ['忽然我那一捆站了起来', 'sheaves', 7, { up: 1, cx: 200, cy: 150, z: 1.05 }],
  ['一捆一捆围过来', 'sheaves', 8, { up: 1, bow: 1, cx: 200, cy: 146, z: 0.8 }],
  ['把手里的草折成了两截', 'meadow', 5, { m: 'b1', jx: 190, cx: 308, cy: 196, z: 2.5 }],
  ['你真要作王管我们吗', 'meadow', 6, { m: 'a2', cx: 232, cy: 158, z: 1.6 }],
  ['约瑟没有想过这个', 'meadow', 7, { m: 'a3', off: 420, cx: 236, cy: 138, z: 0.8 }],
  ['这一次，梦在天上', 'heavens', 6, { cx: 200, cy: 158, z: 1.05 }],
  ['十一颗星星向我下拜', 'heavens', 8, { bow: 1, cx: 200, cy: 138, z: 0.82 }],
  ['这回父亲也在听', 'camp', 6, { m: 'n1', cx: 262, cy: 164, z: 1.3, dusk: 1, night: 1, fire: 0.9 }],
  ['难道我和你母亲', 'camp', 6, { m: 'n2', cx: 262, cy: 158, z: 1.8 }],
  ['嫉妒得一句话也没有', 'camp', 6, { m: 'n3', cx: 398, cy: 172, z: 1.7 }],
  ['父亲还坐在火边', 'camp', 7, { m: 'q1', cx: 282, cy: 176, z: 1.75, fire: 0.45 }],
  ['到示剑放羊去了', 'camp', 6, { m: 'l1', cx: 330, cy: 150, z: 0.8, dusk: 0, night: 0, fire: 0 }],
  ['我派你到他们那里去', 'camp', 7, { m: 'g1', cx: 212, cy: 158, z: 1.6 }],
  ['他从希伯仑的山谷出发', 'valley', 9, { u: 1, cx: 218, cy: 150, z: 1.12 }],
  ['约瑟一个人往北走', 'trek', 7, { cx: 214, cy: 158, z: 1.15, dusk: 0.9 }],
  ['到了示剑，草地是空的', 'grass', 7, { m: 'a1', cx: 200, cy: 146, z: 0.85 }],
  ['有一个人遇见他', 'grass', 6, { m: 'b1', mx: 292, cx: 244, cy: 160, z: 1.35 }],
  ['那人往北一指', 'grass', 6, { m: 'b2', mx: 292, cx: 268, cy: 146, z: 1.75 }],
  ['约瑟回头看了看来的路', 'grass', 7, { m: 'c1', cx: 200, cy: 152, z: 1.05 }],
  ['远远看见一个小点', 'slope', 7, { m: 'a1', jx: 10, jk: 0.17, cx: 190, cy: 150, z: 0.95 }],
  ['那个做梦的大人物来了', 'slope', 5, { m: 'a2', jx: 26, jk: 0.2, cx: 330, cy: 158, z: 1.75 }],
  ['他们凑到一起', 'slope', 7, { m: 'h1', jx: 214, jk: 0.3, cx: 214, cy: 164, z: 1.55 }],
  ['他举起手来挥', 'wave', 7, { cx: 176, cy: 146, z: 1.25 }],
  ['我们不要取他的性命', 'slope', 6, { m: 'r1', jx: 60, jk: 0.34, cx: 318, cy: 152, z: 1.25 }],
  ['他打算过后把约瑟拉上来', 'slope', 6, { m: 'r2', cx: 246, cy: 186, z: 1.7 }],
  ['约瑟喘着气到了', 'slope', 6, { m: 'c1', cx: 214, cy: 156, z: 1.05 }],
  ['好几只手抓住了他', 'slope', 6, { m: 'g1', cx: 240, cy: 178, z: 1.5 }],
  ['然后，他脚下空了', 'pit', 5, { m: 'a1', cx: 200, cy: 170, z: 1.05 }],
  ['只看见一小块天', 'up', 7, { cx: 206, cy: 124, z: 1.12 }],
  ['上面，他们坐下吃饭', 'pit', 7, { m: 'b1', cx: 200, cy: 92, z: 0.72 }],
  ['一队骆驼从基列那边过来', 'slope', 7, { m: 'v1', cx: 170, cy: 156, z: 1 }],
  ['犹大放下手里的饼', 'slope', 6, { m: 'v2', cx: 300, cy: 172, z: 1.75 }],
  ['我们把他卖给以实玛利人', 'slope', 6, { m: 'v3', cx: 268, cy: 154, z: 1.15 }],
  ['一根绳子垂进坑里', 'pit', 7, { m: 'c1', rope: 1, cx: 200, cy: 156, z: 1.2 }],
  ['看见的是骆驼', 'slope', 7, { m: 'o1', cx: 232, cy: 160, z: 1.15 }],
  ['银子放在秤上', 'scale', 7, { cx: 206, cy: 142, z: 1.2 }],
  ['骆驼站起来，走了', 'leave', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['流便回到坑边', 'slope', 6, { m: 'k1', cx: 226, cy: 184, z: 1.7, dusk: 1 }],
  ['他撕裂了自己的衣服', 'slope', 6, { m: 'k2', cx: 290, cy: 158, z: 1.4, dusk: 1 }],
  ['地上还丢着那件长袍', 'robe', 7, { m: 'a1', cx: 200, cy: 168, z: 1.4 }],
  ['把一个布包放在', 'mourn', 7, { m: 'a1', cx: 210, cy: 162, z: 1.3 }],
  ['布包打开了', 'robe', 6, { m: 'b1', cx: 200, cy: 156, z: 1.35 }],
  ['是我儿子的袍子', 'mourn', 6, { m: 'b1', cx: 176, cy: 178, z: 1.9 }],
  ['腰间围上粗麻布', 'mourn', 7, { m: 'c1', cx: 190, cy: 168, z: 1.3, night: 0.5 }],
  ['那十个儿子也在里面', 'mourn', 6, { m: 'c2', cx: 320, cy: 158, z: 1.6, night: 0.5 }],
  ['我要一路哀悼着下到阴间', 'mourn', 7, { m: 'd1', cx: 170, cy: 176, z: 1.75, night: 1 }],
  ['可是约瑟还活着', 'sand', 6, { cx: 216, cy: 160, z: 1.35 }],
  ['走完了沙地，就是埃及', 'sand', 7, { m: 'b1', cx: 250, cy: 118, z: 0.7 }],
  ['他又被卖了一次', 'gate', 7, { m: 'a1', cx: 196, cy: 158, z: 1.3 }],
  ['没有那件长袍了', 'gate', 8, { m: 'b1', jx: 246, shut: 1, cx: 250, cy: 146, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, G = coatCloth(g), S = bibleStage(K, { ...MORE, robed: robedLook(g) });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, stars, ridge, flat, sky, tent, bush, rock, sheep, camel, palm, staff, dust } = S;
  const mod = (x, n = 1) => ((x % n) + n) % n;
  const veil = (a, c = '10,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const dip = (s, B) => { const i = BEATS.indexOf(B), q = BEATS[i - 1]; if (q && q.set === B.set && (q.p.m ?? '')[0] !== (B.p.m ?? '')[0]) veil(1 - ramp(s, 0, 0.5), '7,12,28'); };
  const shadow = (x, y, w = 20) => oval(x, y, w, w * 0.17, 'rgba(40,24,30,.18)');
  /** 一排人：[谁, x, y, 姿势] */
  const crowd = (rows, now) => rows.forEach(([who, x, y, o = {}], i) => { shadow(x, y + 1, 18 * (o.k ?? 1)); person(who, x, y, { breath: Math.sin(now * 1.3 + i * 1.7) * 0.6, ...o }); });
  /** 长袍摊开举着的样子，(x, y) 是下摆中点 */
  const robe = (x, y, k = 1, rot = 0, spread = 1) => put(x, y, k, () => { const a = lerp(-52, -74, spread), b = lerp(24, 37, spread); poly([[-9, -87], [9, -87], [14, -84], [b + 2, a - 5], [b, a + 8], [14, -68], [13, -44], [20, -5], [-20, -5], [-13, -44], [-14, -68], [-b, a + 8], [-b - 2, a - 5], [-14, -84]], G); poly([[-13, -44], [-20, -5], [-8, -5], [-5, -50]], 'rgba(60,20,40,.22)'); oval(0, -86.5, 7, 3, '#5a2430'); limb([[-19, -5], [19, -5]], CREAM, 2.4); limb([[b + 1, a - 4], [b, a + 7]], CREAM, 2.4); limb([[-b - 1, a - 4], [-b, a + 7]], CREAM, 2.4); }, rot);
  /** 长袍堆在地上，底在 (x, y)；wide 摊得多开；old 1 沾了土、扯破了 */
  const heap = (x, y, k = 1, { old = 0 } = {}) => put(x, y, k, () => {
    oval(2, 2, 58, 6, 'rgba(40,20,26,.25)');
    const cs = old ? DIM : BANDS, blob = () => { g.beginPath(); g.moveTo(-52, 2); g.bezierCurveTo(-58, -8, -40, -11, -34, -19); g.bezierCurveTo(-26, -31, -8, -25, 2, -30); g.bezierCurveTo(16, -36, 24, -19, 36, -17); g.bezierCurveTo(46, -13, 60, -8, 56, 3); if (old) { for (let n = 0; n < 9; n++) g.lineTo(50 - n * 12, n % 2 ? 2 : 9 + (n % 3) * 3); } else g.quadraticCurveTo(0, 8, -52, 2); g.closePath(); };
    limb([[30, -13], [58, -9], [74, 1]], cs[0], 12); limb([[46, -11], [54, -9.6]], cs[3], 12.4); limb([[64, -5], [68, -2.6]], cs[2], 12.4); limb([[75, 1], [77, 3]], cs[1], 12.4);
    limb([[-30, -10], [-56, -7], [-66, 2]], cs[5], 12); limb([[-46, -8], [-50, -7.6]], cs[1], 12.4);
    g.save(); blob(); g.fillStyle = cs[0]; g.fill(); blob(); g.clip();
    for (let n = 0; n < 15; n++) { const u = -62 + n * 9; g.beginPath(); g.moveTo(u - 8, 14); g.bezierCurveTo(u - 2, -6, u + 12, -14, u + 7 + Math.sin(n) * 7, -40); g.strokeStyle = cs[n % 12]; g.lineWidth = 9.6; g.stroke(); }
    for (const [a, b, c, d] of [[-30, 4, -14, -24], [0, 5, 6, -28], [26, 4, 20, -18]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 9, -10, c, d); g.strokeStyle = 'rgba(60,20,40,.28)'; g.lineWidth = 4; g.stroke(); }
    if (old) { g.fillStyle = 'rgba(70,44,40,.34)'; g.fillRect(-70, -44, 150, 60); }
    if (old) for (const [u, w, a, b, r] of [[-20, -8, 9, 5, 0.4], [-12, -14, 5, 6, 0], [8, -18, 8, 4.6, -0.5], [17, -9, 5, 4, 0.3], [34, -7, 7, 3.6, 0.2], [-38, -5, 4.4, 3, 0], [2, -4, 4, 2.6, 0.4]]) oval(u, w, a, b, '#5c1620', r); g.restore();
  });
  const sheaf = (x, y, k, rot = 0, tie = '#8a5a34') => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; limb([[u * 11, 0], [u * 4, -26], [u * 17, -58 + Math.abs(u) * 7]], n % 2 ? '#d8a83e' : '#bd8d38', 4.4); oval(u * 18.5, -62 + Math.abs(u) * 8, 3.4, 7.4, '#efcd72', u * 0.5); } limb([[-6, -26], [6, -26]], tie, 6); }, rot);
  const fence = (x0, x1, y) => { for (let x = x0; x <= x1; x += 26) limb([[x, y], [x + 1, y - 27]], '#7a5638', 4); for (const h of [20, 10]) limb([[x0 - 6, y - h], [x1 + 6, y - h + 1]], '#8f6846', 3.4); };
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 9, 4, '#c98f4a'); oval(0, -1, 7.4, 2.8, '#e2b06a'); });
  /** 地上的坑口 */
  const hole = (x, y) => { oval(x, y, 47, 13, '#8f7a5e'); for (let n = 0; n < 13; n++) { const t = (n / 13) * 6.283; oval(x + Math.cos(t) * 43, y + Math.sin(t) * 11, 7, 4.4, n % 2 ? '#b09a7c' : '#9c8669'); } oval(x, y, 35, 8.6, '#1d1417'); oval(x, y + 1.6, 31, 6, '#0f0a0e'); };
  const silver = (x, y, r, i) => put(x, y, r, () => { poly([[-1.2, 0.5], [-0.7, -0.7], [0.5, -0.9], [1.2, -0.2], [0.9, 0.7], [-0.4, 0.9]], i % 2 ? '#cfd8dc' : '#e6ecee'); limb([[-0.6, -0.4], [0.4, -0.6]], '#ffffff', 0.3); }, i * 1.3);
  const grassy = (y, c = '#7f9a58', n0 = 60) => { flat(y, c); for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1300, yy = y + 8 + RN[n + 60] * 74; limb([[x - 3, yy], [x - 5, yy - 7]], 'rgba(50,80,50,.35)', 1.6); limb([[x, yy], [x + 2, yy - 9]], 'rgba(50,80,50,.35)', 1.6); } };

  return {
    /** 希伯仑的家：帐篷、火、右边的羊圈 */
    camp({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, d = p.dusk, n = p.night, H = { hills: ['#a89a86', '#8f8a68'], y: 202 };
      if (d < 0.99) sky('day', v, now, { sun: [96, 30, 15], ...H }); fade(d, () => sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#7a4a68', '#5f3d5c'], y: 202 })); fade(n, () => sky('night', v, now, { sun: [70, 26, 12], hills: ['#3d3a66', '#332f58'], y: 202 }));
      lens(v, 1, () => {
        flat(222, '#b79a6c'); oval(230, 262, 420, 34, '#c4a878'); for (let k = 0; k < 26; k++) rockbit(k); bush(-120, 226, 1); bush(620, 228, 1.2);
        tent(20, 232, 1.35, m[0] === 'r' ? 0.5 : n * 0.5); tent(-190, 230, 1.05, n * 0.6, '#5a4448', '#43333a');
        if (m[0] !== 'l' && m[0] !== 'g') for (const [x, y, f] of [[420, 226, 1], [462, 228, -1], [508, 225, 1], [548, 229, -1], [486, 232, 1]]) sheep(x, y, 0.95, now, x === 508 ? '#cbb9a0' : '#f2ead9', f, mod(Math.floor(now * 0.2 + x), 3) ? 0 : 1);
        fence(392, 600, 236);
        const f = p.fire; if (f > 0.02) { limb([[246, 242], [280, 236]], '#4a3024', 6); limb([[278, 243], [248, 235]], '#4a3024', 6); }
        if (m[0] === 'a') {
          const on = ramp(s, 0.5, 2.2), dressed = m === 'a2' || on > 0.98, back = m === 'a2' ? ramp(s, 0.4, 2.4) : 0;
          crowd([[dressed ? 'robed' : 'joseph', 186, 240, { h1: [lerp(37, 24, back), lerp(-72, -46, back)], h2: [lerp(-37, -20, back), lerp(-72, -44, back)], nod: 0.2 * back }]], now);
          if (!dressed) robe(186, 240 - 54 * (1 - on), 1, 0, 1);
          crowd([['jacobold', 246 + back * 18, 240, { face: -1, lean: 0.1 * (1 - back), step: back > 0 && back < 1 ? now * 5 : null, h1: dressed ? [lerp(34, 14, back), lerp(-76, -64, back)] : [30, -84 - 20 * (1 - on)], h2: dressed ? [lerp(30, 9, back), lerp(-70, -60, back)] : [25, -80 - 20 * (1 - on)] }]], now);
        } else if (m[0] === 'b') {
          crowd([['robed', 176, 238, { h1: [22, -54] }], ['jacobold', 224, 238, { face: -1, h1: [26, -72] }]], now);
          crowd([['levi', 372, 238, { face: -1 }], ['simeon', 344, 242, { face: -1, h1: [14, -58], h2: [-4, -58], nod: -0.05 }], ['zeb', 478, 246, { face: -1 }], ['judah', 408, 246, { face: -1, h1: [22, -40] }], ['reuben', 444, 243, { face: -1 }], ['dan', 516, 242, { face: -1, h1: [14, -56] }]], now); staff(386, 246, 70, 1);
          if (m === 'b1') crowd([['gad', 552, 244, { face: -1 }], ['asher', 584, 240, { face: -1 }], ['iss', 616, 244, { face: -1 }], ['naph', 646, 240, { face: -1 }]], now);
        } else if (m[0] === 'r') {
          crowd([['jacobold', 176, 238, { nod: 0.12 }], ['robed', 226, 238, { face: -1, h1: [28, -62 - Math.sin(now * 2.4) * 4] }]], now); crowd([['simeon', 372, 246, { face: -1, k: 1 }], ['gad', 346, 242, { face: -1 }]], now); staff(388, 246, 72);
          veil(0.12);
        } else if (m[0] === 's') {
          const turn = m === 's2' || s > 2.6;
          crowd([['naph', 86, 236, { face: turn ? -1 : 1, sit: 1, seat: 15 }], ['iss', 128, 238, { face: turn ? -1 : 1, sit: 1, seat: 15, h1: turn ? null : [28, -46 + Math.sin(now * 5) * 4] }], ['zeb', 352, 237, { face: turn ? 1 : -1, sit: 1, seat: 15 }], ['judah', 396, 240, { face: turn ? 1 : -1, sit: 1, seat: 15 }], ['simeon', 318, 239, { face: turn ? 1 : -1, sit: 1, seat: 15, h1: turn ? null : [28, -48 + Math.sin(now * 4.2) * 4] }]], now);
          const w = m === 's2' ? 1 : ramp(s, 0.4, 2); crowd([['robed', lerp(168, 210, w), 242, { sit: ramp(w, 0.7, 1), seat: 15, step: w < 0.7 ? now * 6 : null, nod: m === 's2' ? 0.45 : 0.15 * w, h1: m === 's2' ? [27, -47 + Math.sin(now * 0.8) * 1.5] : null, h2: m === 's2' ? [22, -33] : null }]], now);
        } else if (m[0] === 'n') {
          const up = m === 'n1' ? ramp(s, 1.2, 2.8) : 1;
          crowd([['levi', 424, 238, { face: -1, sit: 1, seat: 15, nod: 0.05 }], ['simeon', 380, 240, { face: -1, sit: 1, seat: 15, lean: 0.12, h1: [20, -30] }], ['gad', 466, 240, { face: -1, sit: 1, seat: 15 }], ['naph', 120, 238, { sit: 1, seat: 15 }]], now);
          crowd([['robed', 212, 242, { nod: m === 'n3' ? 0.4 : 0.05 * up, h1: m === 'n1' && s < 2 ? [26, -84] : null }], ['jacobold', 318, 242, { face: -1, sit: 1 - up, seat: 15, lean: 0.06, h1: up > 0.6 ? [34, m === 'n2' ? -70 - Math.sin(now * 2.6) * 6 : -58] : null }]], now);
        } else if (m[0] === 'q') crowd([['jacobold', 318, 242, { face: -1, sit: 1, seat: 15, nod: 0.22, h1: [15, -40], h2: [22, -26] }]], now);
        else if (m[0] === 'l') { const w = s * 24; [['simeon', 250], ['reuben', 304], ['levi', 356], ['zeb', 412]].forEach(([who, x], i) => crowd([[who, x + w, 240 + (i % 2) * 5, { step: now * 5 + i }]], now)); for (let k = 0; k < 8; k++) sheep(300 + k * 30 + w, 247 + (k % 3) * 5, 0.85, now + k, k % 4 === 2 ? '#cbb9a0' : '#f2ead9'); staff(266 + w, 240, 74, 1); crowd([['robed', 150, 238, { h1: [22, -50] }], ['jacobold', 106, 238]], now); }
        else if (m[0] === 'g') crowd([['jacobold', 178, 240, { h1: [44, -72], h2: null, nod: 0.05 }], ['robed', 234, 240, { face: -1, nod: 0.18 }]], now);
        if (n > 0.02) veil(0.34 * n); if (f > 0.02) { glow(263, 220, 200, 0.24 * f, '255,170,90'); blaze(263, 240, 30, 40 * f, now, cl(f * 3)); }
      });
      dip(s, B);
      function rockbit(k) { oval(-300 + RN[k + 30] * 1000, 244 + RN[k + 60] * 50, 6 + RN[k] * 8, 2, 'rgba(110,80,50,.2)'); }
    },
    /** 早上的草坡，哥哥们看着羊 */
    meadow({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, run = p.jx < 180;
      sky('day', v, now, { sun: [60, 74, 16], hills: ['#a3ab90', '#86986a'], y: 204 });
      lens(v, 1, () => {
        grassy(218, '#8f9a5c'); bush(-60, 222, 1.1, '#6d8450'); bush(560, 224, 1.3, '#6d8450');
        const w = p.off, go = w > 1;
        for (const [x, y] of [[420, 224], [470, 230], [520, 222], [566, 232], [380, 220]]) sheep(x + w * 1.05, y, 0.85, now, x === 470 ? '#cbb9a0' : '#f2ead9', 1, go ? 0 : 1);
        const st = go ? now * 5.5 : null, f = go ? 1 : -1;
        crowd([['levi', 432 + w, 236, { face: f, step: st }], ['gad', 402 + w, 240, { face: f, step: st && st + 1, h1: go ? null : [16, -54] }], ['judah', 362 + w, 238, { face: f, step: st && st + 2 }]], now);
        const snap = m === 'b1' ? ramp(s, 1.4, 1.7) : m === 'a1' ? 0 : 1, sit = go ? 1 - cl(w / 40) : 1;
        crowd([['dan', 322 + w, 242, { face: f, sit, seat: 18, step: sit < 0.3 ? st : null, nod: go ? 0 : 0.2, h1: go ? null : [27 + snap * 4, -42], h2: go ? null : [16 - snap * 3, -40] }]], now); if (!go) { limb([[322 - 30, 200], [322 - 16, 198 - snap * 8]], '#e6c25a', 2.4); limb([[322 - 30 - snap * 8, 201 - snap * 3], [322 - 46 - snap * 4, 196 + snap * 10]], '#e6c25a', 2.4); if (snap > 0 && s < 3) oval(292, 212 + s * 8, 1.6, 1.6, '#e6c25a'); }
        const near = m === 'a2' ? ramp(s, 0.2, 1.6) : 0; crowd([['simeon', lerp(254, 242, near) + w, 240, { face: f, step: st ?? (near > 0 && near < 1 ? now * 6 : null), lean: near * 0.16, h1: near > 0.5 ? [36, -72 + Math.sin(now * 5) * 3] : null }]], now);
        const talk = m === 'a1' && !run ? Math.sin(now * 2.2) : null; crowd([['robed', p.jx, 242, { step: run ? now * 9 : null, lean: run ? 0.2 : m === 'a2' ? -0.1 : 0, nod: go ? 0.2 : 0, h1: run ? [20, -58 + Math.sin(now * 9) * 8] : talk !== null ? [30, -66 - talk * 14] : m === 'a2' ? [10, -50] : null, h2: talk !== null ? [20, -60 + talk * 12] : null }]], now);
      });
      dip(s, B);
    },
    /** 第一个梦：麦捆。中间那一捆系着袍子的颜色 */
    sheaves({ now, p }) {
      const v = cam(p, now); wash(['#3b2a5c', '#a8567a', '#f3a867', '#ffe3a3']); lens(v, 0.15, () => { glow(200, 150, 260, 0.6, '255,236,170'); });
      lens(v, 0.5, () => ridge(196, 14, '#c98d4c', 0.015, 2));
      lens(v, 1, () => {
        flat(214, '#d9a94f'); for (let n = 0; n < 60; n++) { const x = -400 + RN[n] * 1200, y = 222 + RN[n + 60] * 74; limb([[x, y], [x + 2, y - 6]], '#f0cd7c', 2); }
        const around = [[60, 218, 0.72], [118, 214, 0.7], [284, 214, 0.7], [340, 218, 0.72], [20, 232, 0.86], [382, 232, 0.86], [84, 240, 0.96], [318, 240, 0.96], [-34, 252, 1.02], [434, 252, 1.02], [140, 256, 1.05]], far = 1 - p.bow;
        glow(200, 180, 130, 0.5 * p.up, '255,250,214');
        around.forEach(([x, y, k], i) => { const side = x < 200 ? -1 : 1, b = cl(p.bow * 1.5 - (i % 5) * 0.12); sheaf(x + side * far * (52 + i * 6), y, k, -side * b * (1.0 + 0.04 * Math.sin(now * 2 + i))); });
        const u = p.up; put(200, 238, 1, () => { sheaf(0, 0, 1.45, (1 - u) * 1.45, RED); if (u > 0.9) { limb([[-8, -34], [8, -34]], YEL, 3); limb([[8, -36], [16, -26 + Math.sin(now * 3) * 2]], RED, 4); } });
      });
    },
    /** 第二个梦：太阳、月亮、十一颗星 */
    heavens({ now, p }) {
      const v = cam(p, now); wash(['#0c1034', '#2b2a66', '#6a4a86']); lens(v, 0.12, () => stars(0.45, now));
      lens(v, 1, () => { ridge(262, 22, '#2a2350', 0.012, 2.2); poly([[70, 300], [140, 246], [200, 236], [262, 247], [330, 300]], '#332a5e'); person('robed', 200, 240, { k: 0.92, nod: -0.25, h1: [22, -46], h2: [-20, -44], breath: Math.sin(now) * 0.6 }); });
      lens(v, 0.8, () => {
        const b = p.bow, star = (x, y, r, t) => { glow(x, y, r * 5, 0.5, '255,240,190'); const q = []; for (let k = 0; k < 10; k++) { const a = -1.57 + t + (k * Math.PI) / 5, w = k % 2 ? r * 0.45 : r; q.push([x + Math.cos(a) * w, y + Math.sin(a) * w]); } poly(q, '#ffeeb8'); };
        const sx = lerp(70, 44, b), sy = lerp(40, 176, b), mx = lerp(330, 358, b), my = lerp(40, 176, b);
        glow(sx, sy, 120, 0.7, '255,200,110'); oval(sx, sy, 24, 24, '#ffd27a'); glow(mx, my, 90, 0.55, '210,222,255'); g.beginPath(); g.arc(mx, my, 20, 0.484, 5.077); g.arc(mx + 9, my - 3.4, 15.4, 4.111, 1.45, true); g.closePath(); g.fillStyle = '#eef0fa'; g.fill();
        for (let n = 0; n < 11; n++) { const u = n / 10, x0 = 10 + u * 380, y0 = 22 - Math.sin(u * Math.PI) * 26, e = cl(b * 1.35 - Math.abs(n - 5) * 0.06), side = n - 5, x1 = 200 + side * 18 + (n === 5 ? 0 : Math.sign(side) * 14), y1 = 258 - Math.abs(side) * 13; if (e > 0.02 && e < 0.98) limb([[lerp(x0, x1, e - 0.12 * e), lerp(y0, y1, e - 0.12 * e)], [lerp(x0, x1, e), lerp(y0, y1, e)]], 'rgba(255,238,184,.4)', 2.4); star(lerp(x0, x1, e), lerp(y0, y1, e) + Math.sin(now * 1.4 + n) * 1.6, 7, e * Math.sign(side) * -0.5); }
      });
    },
    /** 希伯仑的山谷：父亲看着他走远 */
    valley({ now, p }) {
      const v = cam(p, now), u = p.u; sky('day', v, now, { sun: [70, 34, 15], hills: ['#a3a08a', '#8c9070'], y: 176 });
      lens(v, 1, () => {
        flat(184, '#a7a069'); const way = (t) => [lerp(150, 306, t) + Math.sin(t * 5) * 26 * (1 - t * 0.4), lerp(262, 189, t)], wide = (t) => lerp(34, 3, t);
        const a = [], b = []; for (let t = -0.4; t <= 1.02; t += 0.05) { const [x, y] = way(t); a.push([x - wide(t), y]); b.unshift([x + wide(t), y + 1]); } poly([...a, ...b], '#d9c08c');
        for (const [x, y, k] of [[60, 206, 0.6], [400, 214, 0.8], [350, 196, 0.4], [232, 196, 0.35], [470, 232, 1.1]]) bush(x, y, k, '#75895a'); S.tree(424, 236, 0.9, '#5f8052', '#4c6a44');
        const [x, y] = way(u), k = lerp(0.95, 0.13, Math.pow(u, 0.75)); if (u < 0.99) person('robed', x, y + 3, { k, step: now * 6 }); 
        g.beginPath(); g.moveTo(286, 194); g.bezierCurveTo(312, 160, 350, 152, 390, 160); g.bezierCurveTo(440, 168, 500, 186, 580, 198); g.closePath(); g.fillStyle = '#858a6a'; g.fill(); 
        tent(-24, 240, 1.35); shadow(92, 262); person('jacobold', 92, 262, { k: 1.12, h1: [16, -56], nod: -0.04, breath: Math.sin(now) * 0.6 }); staff(92 + 18, 262, 78);
      });
    },
    /** 走在路上：地往后退 */
    trek({ now, p }) {
      const v = cam(p, now), d = p.dusk, X = now * 34; sky('noon', v, now, { sun: [300, 40, 16], hills: ['#c0a184', '#a88a68'], y: 206 }); fade(d, () => sky('dusk', v, now, { sun: [330, 160, 18], hills: ['#8a5570', '#6d4460'], y: 206 }));
      const wrap = (x, w = 900) => mod(x - X, w) - 260;
      lens(v, 1, () => {
        flat(222, d > 0.5 ? '#a8765a' : '#c9a472'); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#dcb882');
        for (const [x, k] of [[40, 1], [330, 1.3], [610, 0.8]]) bush(wrap(x), 228, k, '#7a8452'); for (const [x, k] of [[180, 0.9], [480, 1.2], [780, 0.7]]) rock(wrap(x), 232, k); for (let n = 0; n < 16; n++) oval(wrap(n * 56, 900), 246 + (n % 3) * 5, 5, 1.6, 'rgba(110,70,40,.3)');
        dust(246, now, 0.14); person('robed', 200, 252, { step: now * 5.4, lean: 0.1, nod: 0.06, h1: [18, -54] }); staff(219, 250, 74); for (let n = 0; n < 5; n++) { const u = mod(now * 0.9 + n / 5); oval(190 - u * 44, 250 - u * 12, 4 + u * 9, 2 + u * 4, `rgba(236,206,160,${0.4 * (1 - u)})`); } limb([[190, 246], [208, 246]], 'rgba(214,178,130,.8)', 5);
      });
    },
    /** 示剑的草地：空的 */
    grass({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('noon', v, now, { sun: [330, 24, 15], hills: ['#a3ab80', '#86986a'], y: 200 });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.4], [82, 0.5], [106, 0.42], [128, 0.36]]) S.house(x, 206, k); });
      lens(v, 1, () => {
        grassy(216, '#8fa65c'); S.tree(-40, 228, 1.2); bush(500, 226, 1.2, '#6d8450'); oval(348, 252, 26, 6, '#6e6250'); for (const [x, y] of [[326, 253], [340, 257], [360, 256], [370, 251], [350, 247]]) rock(x, y, 0.32); limb([[340, 251], [356, 249]], '#2f2624', 4); for (let n = 0; n < 9; n++) oval(120 + n * 26, 262 + (n % 3) * 4, 3, 1.6, 'rgba(70,56,36,.4)');
        if (m === 'a1') { const t = s * 0.95, x = 200 + Math.sin(t) * 90, dir = Math.cos(t) >= 0 ? 1 : -1; crowd([['robed', x, 244, { face: dir, step: now * 5.4, nod: -0.08, h1: [13, -100] }]], now); }
        else if (m[0] === 'b') { const w = Math.abs(p.mx - 292) > 4; crowd([['robed', 204, 244, { h1: m === 'b1' && s > 2.6 ? [28, -58] : null, nod: m === 'b2' ? -0.05 : 0 }], ['man2', p.mx, 244, { face: m === 'b2' && s > 0.6 ? 1 : -1, step: w ? now * 5 : null, h1: m === 'b2' ? [42, -88] : [18, -44] }]], now); if (m === 'b1') staff(p.mx + 14, 244, 74); }
        else { const turn = s > 2.8, x = 200 + Math.max(0, s - 3.4) * 22; crowd([['robed', x, 244, { face: turn ? 1 : -1, step: s > 3.4 ? now * 5.4 : null, nod: turn ? 0 : -0.06 }]], now); }
      });
      dip(s, B);
    },
    /** 约瑟挥着手走来；坡上是哥哥们 */
    wave({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [60, 26, 15], hills: ['#c0a184', '#a88f68'], y: 204 });
      lens(v, 1, () => { poly([[-1500, 226], [180, 222], [330, 186], [470, 160], [1900, 140], [1900, 900], [-1500, 900]], '#c4a46c'); poly([[-1500, 248], [160, 244], [372, 184], [384, 186], [240, 262], [-1500, 276]], '#dcc08a'); ['simeon', 'levi', 'judah', 'gad', 'reuben', 'dan', 'zeb'].forEach((w, i) => person(w, 344 + i * 13, 190 - i * 4, { k: 0.26, face: -1 })); bush(30, 232, 0.9); rock(300, 232, 0.8); const q = now * 5.6; person('robed', 150, 254, { step: q, lean: 0.12, h1: [18 + Math.sin(now * 6) * 11, -114] , nod: -0.06 }); });
    },
    /** 多坍的坡：坑在中间偏左，哥哥们在右 */
    slope({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, d = p.dusk, k0 = m[0]; sky('noon', v, now, { sun: [300, 20, 15], hills: ['#c0a184', '#a88f68'], y: 200 }); if (d > 0.01) fade(d, () => sky('dusk', v, now, { sun: [110, 168, 18], hills: ['#8a5570', '#6d4460'], y: 200 }));
      lens(v, 1, () => {
        poly([[-1500, 206], [140, 208], [300, 216], [1900, 204], [1900, 1200], [-1500, 1200]], d > 0.5 ? '#a67c5c' : '#c4a46c'); if ('ahr'.includes(k0)) poly([[-1500, 209], [60, 209], [150, 222], [260, 262], [190, 268], [96, 226], [0, 214], [-1500, 215]], '#dcc08a');
        for (const [x, y, k] of [[-80, 214, 0.7], [560, 222, 1.1], [640, 216, 0.8]]) bush(x, y, k, '#7d8a58'); rock(520, 232, 1); rock(-10, 250, 0.9);
        const far = 'v'.includes(k0); if (far) for (let n = 0; n < 5; n++) camel(170 - n * 44 + s * 5 - 60, 209, 0.32, now + n, { load: 1, go: 1, face: 1 });
        const P = 'cg'.includes(k0) ? 104 : 160, Y = 'cg'.includes(k0) ? 262 : 256, pit = () => hole(P, Y), small = () => { if (p.jk > 0.02) { shadow(p.jx, lerp(209, 240, p.jk) + 1, 18 * p.jk); person('robed', p.jx, lerp(208, 240, p.jk), { k: p.jk, step: now * 6, h1: [16 + Math.sin(now * 6) * 10, -112] }); } };
        if (k0 === 'a') {
          small(); if (m === 'a1' && s > 1.5) glow(p.jx, 200, 26, 0.35 + 0.2 * Math.sin(now * 3), '255,240,190');
          for (const [x, y] of [[470, 226], [504, 230], [540, 224]]) sheep(x, y, 0.8, now, '#f2ead9', 1, 1); pit();
          crowd([['gad', 404, 240, { face: -1 }], ['simeon', 316, 244, { face: -1, h1: m === 'a2' ? [42, -80] : [14, -100] }], ['levi', 356, 246, { face: -1, h1: m === 'a2' ? [15, -58] : null }], ['judah', 446, 246, { face: -1 }], ['zeb', 276, 252, { face: -1, sit: 1, seat: 14, nod: -0.1 }]], now);
        } else if (k0 === 'h') { small(); const q = Math.sin(now * 2.2) * 2; crowd([['gad', 122, 246, { lean: 0.25 }], ['levi', 306, 246, { face: -1, lean: 0.3 }], ['simeon', 156, 254, { lean: 0.42, h1: [24, -44 + q] }], ['judah', 272, 254, { face: -1, lean: 0.4, h1: [20, -46] }], ['dan', 336, 252, { face: -1, lean: 0.2 }]], now); }
        else if (k0 === 'r') { if (m === 'r1') small(); pit(); if (m === 'r1') crowd([['levi', 392, 246, { face: -1, h1: [18, -44] }], ['simeon', 356, 242, { face: -1, lean: 0.12, h1: [24, -56] }], ['gad', 430, 242, { face: -1 }], ['judah', 466, 246, { face: -1 }]], now); const w = m === 'r2' ? ramp(s, 0.3, 2.4) : 0; crowd([['reuben', lerp(296, 246, w), 248, { face: m === 'r2' ? -1 : 1, step: w > 0 && w < 1 ? now * 5 : null, h1: m === 'r1' ? [38, -76 + Math.sin(now * 2) * 2] : [16, -56], h2: m === 'r1' ? [-30, -60] : null, nod: 0.35 * w }]], now); if (m === 'r2') crowd([['simeon', 366, 240, { face: 1 }], ['levi', 398, 242, { face: -1 }]], now); }
        else if (k0 === 'c') { const w = ramp(s, 0, 2.4); crowd([['gad', 332, 238, { face: -1 }], ['dan', 372, 240, { face: -1 }]], now); pit(); crowd([['robed', lerp(60, 226, w), 250, { step: w < 1 ? now * 7 : null, lean: w < 1 ? 0.14 : 0.24 + Math.sin(now * 5) * 0.03, h1: w < 1 ? null : [12, -40], nod: w < 1 ? 0 : -0.2 }]], now); const c = ramp(s, 2.2, 4); crowd([['simeon', lerp(330, 282, c), 252, { face: -1, step: c > 0 && c < 1 ? now * 5 : null }], ['levi', lerp(40, 178, c), 262, { step: c < 1 ? now * 5 : null }], ['judah', 330, 256, { face: -1 }]], now); }
        else if (k0 === 'g') { const off = ramp(s, 1.2, 2.6), dn = ramp(s, 3, 4.2); crowd([['gad', 372, 240, { face: -1 }]], now); pit(); const sh = off < 1 ? Math.sin(now * 14) * 2 * (1 - off) : 0; crowd([[off > 0.1 ? 'joseph' : 'robed', 218 + sh, 250, { lean: 0.12, nod: 0.3, h1: [30, -62], h2: [-30, -60] }]], now); if (off > 0.1 && dn < 1) robe(lerp(218, 262, off) + dn * 66, lerp(250, 212, off) + dn * 60, lerp(1, 0.8, dn), 0.25 * off + dn, 1 - 0.4 * off); if (dn >= 1) heap(334, 260, 0.85); crowd([['levi', 176, 254, { lean: 0.1, h1: [24, -62], h2: [28, -54] }], ['simeon', 262, 254, { face: -1, lean: 0.08, h1: dn < 0.4 && off > 0.3 ? [6, -112] : [22, -60], h2: [20, -54] }]], now); }
        else if (k0 === 'v') {
          pit(); heap(96, 262, 0.6); const jd = m === 'v3' ? ramp(s, 0.2, 1.8) : 0, yes = m === 'v3' ? Math.max(0, Math.sin((s - 3.2) * 4)) * 0.22 * (s > 3.2 && s < 5 ? 1 : 0) : 0, look = m === 'v1' && s > 1.6 ? -1 : null;
          crowd([['levi', 398, 240, { face: -1, sit: 1, seat: 14, nod: yes }], ['simeon', 250, 246, { face: look ?? 1, sit: 1, seat: 14, nod: yes, h1: [25, -38] }], ['gad', 356, 238, { face: -1, sit: 1, seat: 14, nod: yes }], ['judah', 306, 254, { face: jd > 0.5 ? -1 : m === 'v2' ? 1 : -1, sit: 1 - jd, seat: 14, lean: m === 'v2' ? 0.12 : 0, h1: jd > 0.6 ? [42, -74] : m === 'v2' ? [30, lerp(-44, -20, ramp(s, 0.4, 1.8))] : [22, -46] }], ['dan', 440, 246, { face: -1, sit: 1, seat: 14, nod: yes }]], now); box(322, 254, 60, 4, '#d8c9a0', 2); bread(336, 252); bread(352, 253); bread(368, 251); if (m === 'v1') bread(284, 206, 0.7);
        } else if (k0 === 'o') {
          camel(388, 242, 1.05, now, { face: -1, load: 1 }); camel(492, 238, 1, now + 2, { face: -1, load: 1 }); pit(); const u = ramp(s, 0.2, 2); crowd([['trader2', 92, 250, { h1: [34, -46], h2: [28, -40], lean: -0.12 }], ['trader', 286, 252, { face: -1, h1: [15, -56] }]], now); limb([[126, 204], [158, lerp(238, 216, u)], [196, lerp(262, 214, u)]], '#c9a26a', 2.6); g.save(); g.beginPath(); g.rect(60, -200, 400, 458); g.clip(); person('joseph', lerp(166, 200, u), lerp(330, 256, u), { sit: u > 0.9 ? 0.9 : 0, seat: 16, legs: 'cross', lean: 0.12, nod: -0.22, h1: [18, -84], h2: [8, -30] }); g.restore();
        } else if (k0 === 'k') {
          const tear = m === 'k2'; pit(); if (!tear) crowd([['reuben', 224, 254, { face: -1, sit: 1, seat: 13, legs: 'cross', lean: 0.75, nod: 0.3, h1: [38, -14], h2: [26, -8] }]], now);
          else { const t = ramp(s, 0.4, 1.3), w = 14 + t * 14; heap(196, 264, 0.6); crowd([['levi', 392, 244, { face: 1, nod: 0.25 }], ['judah', 356, 248, { face: -1, nod: 0.35 }], ['simeon', 430, 250, { face: 1, nod: 0.2 }], [t > 0.4 ? 'reubentorn' : 'reuben', 274, 252, { h1: [w, -70 - Math.sin(now * 2) * 2], h2: [-w + 8, -66], nod: -0.12 }]], now); if (t > 0.4) for (const [x, y, f] of [[274 + w, 182, 1], [274 - w + 8, 186, -1]]) poly([[x - 4, y - 3], [x + 6 * f, y + 2], [x + 9 * f, y + 24], [x + 3 * f, y + 17], [x - 3 * f, y + 30], [x - 6 * f, y + 12]], FOLK.reuben.cloth); }
        }
        if (d > 0.01) veil(0.14 * d);
      });
      dip(s, B);
    },
    /** 坑的剖面：地面在 y=0，坑底在 y=240 */
    pit({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('noon', v, now, { hills: null });
      lens(v, 1, () => {
        const top = () => { if (m === 'b1' || m === 'a1') return; }; top();
        ridge(4, 16, '#b0946a', 0.02, 2); box(-1600, 0, 3600, 1300, '#6d4e3a'); box(-1600, 0, 3600, 9, '#c4a46c'); for (let n = 0; n < 46; n++) oval(-300 + RN[n] * 1000, 26 + RN[n + 46] * 330, 9 + RN[n + 92] * 16, 4 + RN[n + 92] * 5, n % 2 ? '#7c5b45' : '#5e4231');
        const cave = () => { g.beginPath(); g.moveTo(170, -1); g.lineTo(172, 44); g.bezierCurveTo(168, 80, 104, 96, 92, 160); g.quadraticCurveTo(84, 236, 110, 246); g.lineTo(290, 246); g.quadraticCurveTo(316, 236, 308, 160); g.bezierCurveTo(296, 96, 232, 80, 228, 44); g.lineTo(230, -1); g.closePath(); }; cave(); const q = g.createLinearGradient(0, 0, 0, 246); q.addColorStop(0, '#6a5550'); q.addColorStop(0.35, '#3a2a30'); q.addColorStop(1, '#241a22'); g.fillStyle = q; g.fill();
        g.save(); cave(); g.clip(); poly([[174, -4], [226, -4], [268, 250], [140, 250]], 'rgba(255,232,180,.13)'); poly([[186, -4], [214, -4], [236, 250], [168, 250]], 'rgba(255,232,180,.13)'); for (let n = 0; n < 9; n++) limb([[96 + n * 24, 242 + (n % 2) * 2], [106 + n * 24, 243]], '#4a3a3c', 3); oval(200, 246, 74, 7, '#5a4642');
        const br = Math.sin(now * 1.6) * 0.7;
        if (m === 'a1') { const f = cl(s / 0.95), y = lerp(-70, 242, f * f), l = ramp(s, 0.95, 1.4); person('joseph', 200, y, f < 1 ? { h1: [24, -112], h2: [-24, -110], nod: -0.2 } : { sit: l, seat: 13, legs: 'cross', lean: 0.5 * l, nod: 0.3, h1: [30, -10], h2: [16, -8], breath: br }); if (f >= 1) for (let n = 0; n < 8; n++) { const u = cl((s - 0.95) / 2.4); oval(200 + (n - 3.5) * (10 + u * 14), 240 - u * 14, 5 + u * 7, 3 + u * 4, `rgba(190,160,140,${0.45 * (1 - u)})`); } }
        else if (m === 'c1') { const up = ramp(s, 1.6, 3); person('joseph', 188, 242, { sit: 1 - up, seat: 13, legs: 'cross', nod: -0.35, h1: up > 0.1 ? [12, lerp(-50, -113, up)] : null, h2: up > 0.6 ? [11, -98] : null, breath: br }); }
        else person('joseph', 198, 242, { sit: 1, seat: 13, legs: 'cross', nod: m === 'a2' ? -0.55 : 0.32, lean: m === 'a2' ? -0.08 : 0.2, h1: [20, -16], h2: [14, -14], breath: br });
        g.restore();
        if (p.rope > 0.01) { const y1 = lerp(0, 152, p.rope), w = Math.sin(now * 1.8) * 3; g.beginPath(); g.moveTo(200, -30); g.quadraticCurveTo(200 + w, y1 * 0.5, 200 + w * 0.6, y1); g.strokeStyle = '#d9b478'; g.lineWidth = 3.4; g.lineCap = 'round'; g.stroke(); for (let y = -20; y < y1; y += 9) limb([[198.6 + (y / 152) * w * 0.8, y], [201.4 + (y / 152) * w * 0.8, y + 4]], '#a87f48', 1.4); oval(200 + w * 0.6, y1, 4.6, 5.6, '#d9b478'); }
        limb([[166, 2], [172, 2]], '#9c8669', 8); limb([[228, 2], [234, 2]], '#9c8669', 8);
        if (m === 'b1') { crowd([['gad', 60, 0, { sit: 1, seat: 13, k: 0.92, h1: [24, -44] }], ['simeon', 104, 0, { sit: 1, seat: 13, k: 0.92, h1: [26, -36 + Math.sin(now * 1.5) * 12] }], ['levi', 300, 0, { face: -1, sit: 1, seat: 13, k: 0.92, h1: [26, -36 + Math.sin(now * 1.3 + 1) * 12] }], ['judah', 344, 0, { face: -1, sit: 1, seat: 13, k: 0.92, h1: [22, -40] }], ['dan', 390, 0, { face: -1, sit: 1, seat: 13, k: 0.92, h1: [24, -30] }]], now); bread(104 + 25, -38 + Math.sin(now * 1.5) * 11, 0.75); bread(300 - 25, -38 + Math.sin(now * 1.3 + 1) * 11, 0.75); box(134, -4, 24, 4, '#d8c9a0', 1); bread(146, -6, 0.9); heap(248 + 8, 0, 0.32); }
        if (m === 'a1' && s < 3) crowd([['simeon', 140, 0, { lean: 0.3, h1: [30, -46] }], ['levi', 262, 0, { face: -1, lean: 0.3, h1: [30, -46] }]], now);
      });
      dip(s, B);
    },
    /** 从坑底往上看：一小块天，有人探头看了一眼就走开；两只手够不着 */
    up({ s, now, p }) {
      const v = cam(p, now); wash(['#1b1218', '#2a1c20', '#1b1218']);
      lens(v, 0.9, () => {
        for (let n = 0; n < 54; n++) { const t = RN[n] * 6.283, d = 74 + RN[n + 60] * 260, x = 214 + Math.cos(t) * d, y = 84 + Math.sin(t) * d * 0.9; oval(x, y, 9 + d * 0.07, 4 + d * 0.025, d < 150 ? 'rgba(128,98,84,.34)' : 'rgba(92,68,62,.3)', t + 1.57); }
        const rim = (k) => Array.from({ length: 11 }, (_, n) => { const t = (n / 11) * 6.283; return [214 + Math.cos(t) * 50 * k * (0.86 + RN[n + 7] * 0.26), 82 + Math.sin(t) * 36 * k * (0.86 + RN[n + 27] * 0.26)]; });
        poly([[172, 92], [256, 92], [330, 520], [96, 520]], 'rgba(255,232,180,.07)'); poly(rim(1.28), '#8a705a'); poly(rim(1.12), '#b0946a'); g.save(); g.beginPath(); rim(1).forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); box(120, 20, 190, 130, '#8fc4d8'); const c = now * 5; oval(170 + c % 90, 76, 26, 6, 'rgba(255,250,236,.8)'); oval(182 + c % 90, 70, 14, 7, 'rgba(255,250,236,.8)');
        const h = ramp(s, 0.2, 1) * (1 - ramp(s, 2.4, 3.6)); if (h > 0.01) { oval(258 - 12 * h + (1 - h) * 34, 62, 15, 17, '#2a1c1a'); poly([[240 + (1 - h) * 34, 74], [280 + (1 - h) * 34, 60], [300, 110], [262 + (1 - h) * 34, 112]], '#5c2d2c'); } g.restore();
      });
      lens(v, 1.15, () => { const u = Math.sin(now * 1.5) * 3; for (const [x0, x1, x2, y2, f] of [[108, 142, 164, 178, 1], [318, 276, 252, 188, -1]]) { limb([[x0, 330], [x1, 236 + u], [x2, y2 + u]], '#8a5c40', 17); limb([[x0, 330], [lerp(x0, x1, 0.7), lerp(330, 236 + u, 0.7)]], '#2c6965', 26); oval(x2, y2 - 4 + u, 10, 11, '#8a5c40'); for (let n = 0; n < 4; n++) limb([[x2 + (n - 1.5) * 5, y2 - 8 + u], [x2 + (n - 1.5) * 8 + f * 2, y2 - 25 + Math.abs(n - 1.5) * 3 + u]], '#8a5c40', 4.6); limb([[x2 + f * 8, y2 - 2 + u], [x2 + f * 17, y2 - 11 + u]], '#8a5c40', 4.6); } });
    },
    /** 近看：秤。后面站着约瑟 */
    scale({ s, now, p }) {
      const v = cam(p, now); wash(['#c9966a', '#e2b985', '#f0d6a4']); lens(v, 0.5, () => { flat(210, '#c4a070'); camel(330, 224, 1.5, now, { face: -1, load: 1, c: '#c79a68', d: '#a98154' }); person('joseph', 96, 236, { k: 1.45, nod: 0.3, h1: [15, -56], h2: [12, -54] }); limb([[96 + 24, 156], [96 + 12, 154]], '#c9a26a', 7); veil(0.26, '240,206,150'); });
      lens(v, 1, () => {
        box(-1600, 232, 3600, 500, '#7a4f38'); limb([[-1600, 233], [1900, 233]], '#9c6a48', 4);
        const cnt = Math.min(20, Math.floor(Math.max(0, s - 0.6) * 4.2) + 1), t = lerp(-0.2, 0.06, cnt / 20) + Math.sin(now * 1.7) * 0.012, bx = 200, by = 74, L = [bx - 84 * Math.cos(t), by - 84 * Math.sin(t)], Q = [bx + 84 * Math.cos(t), by + 84 * Math.sin(t)];
        limb([[bx, 232], [bx, by]], '#8a5a34', 7); box(bx - 30, 224, 60, 10, '#6b4329', 3); limb([L, Q], '#b9853f', 6); oval(bx, by, 7, 7, '#e0b060');
        const pan = ([x, y], f) => { for (const u of [-34, 34]) limb([[x, y], [x + u, y + 76]], '#d9c08c', 1.8); f?.(x, y + 76); g.beginPath(); g.ellipse(x, y + 76, 38, 15, 0, 0, Math.PI); g.fillStyle = '#c98f45'; g.fill(); limb([[x - 38, y + 76], [x + 38, y + 76]], '#f0c878', 3.4); };
        pan(L, (x, y) => { put(x - 9, y - 9, 1, () => { box(-13, -14, 26, 24, '#6f6a72', 8); }); put(x + 16, y - 5, 1, () => { box(-10, -9, 20, 18, '#8a848c', 7); }); });
        pan(Q, (x, y) => { for (let n = 0; n < cnt; n++) { const row = n < 7 ? 0 : n < 13 ? 1 : n < 17 ? 2 : 3, i = [n, n - 7, n - 13, n - 17][row], w = [7, 6, 4, 3][row]; silver(x + (i - (w - 1) / 2) * 9, y - 5 - row * 8.4, 6.2, n); } });
        const fall = mod((s - 0.6) * 4.2); if (cnt < 20 && s > 0.6) silver(Q[0] + 2, lerp(66, Q[1] + 50, fall * fall), 6.2, 3); const hx = Q[0] + 2; limb([[hx + 120, 20], [hx + 40, 44], [hx + 12, 54]], FOLK.man.skin, 19); limb([[hx + 150, 8], [hx + 62, 37]], MORE.trader.cloth, 27); limb([[hx + 58, 38], [hx + 64, 36]], '#e0a850', 27); for (const u of [-4, 3, 10]) limb([[hx + 12, 52 + u * 0.3], [hx + u - 2, 64]], FOLK.man.skin, 7);
      });
    },
    /** 走了：坡上的哥哥们越来越小 */
    leave({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 30, 15], hills: ['#c0a184', '#a88f68'], y: 204 }); const away = ramp(s, 0, 7);
      lens(v, lerp(1, 0.8, away), () => { poly([[-1500, 172], [20, 178], [90, 190], [200, 226], [320, 240], [-1500, 400]], '#b3945f'); ['reubenx', 'simeon', 'levi', 'judah', 'gad', 'dan', 'zeb'].slice(1).forEach((w, i) => person(w, 6 + i * 15, 182 + i * 2, { k: lerp(0.4, 0.26, away) })); });
      lens(v, 1, () => { flat(228, '#c9a974'); poly([[-1500, 244], [1900, 240], [1900, 262], [-1500, 268]], '#dcc08a'); dust(240, now, 0.16); const w = s * 3, st = now * 4.4; camel(420 + w, 246, 1.12, now, { load: 1, go: 1 }); camel(306 + w, 248, 1.12, now + 1.4, { load: 1, go: 1 }); person('trader', 362 + w, 258, { step: st }); limb([[214 + w, 206], [240 + w, 216], [272 + w, 206]], '#c9a26a', 2.6); shadow(196 + w, 257); person('joseph', 196 + w, 256, { face: -1, step: st, h1: [-15, -52], h2: [-18, -50], nod: -0.05 }); });
    },
    /** 近看那件长袍：a 石头上，旁边一只公山羊；b 摊开在布上 */
    robe({ s, now, p, B }) {
      const v = cam(p, now);
      if (B.p.m === 'a1') {
        sky('dusk', v, now, { sun: [96, 150, 18], hills: ['#8a5570', '#6d4460'], y: 196 });
        lens(v, 1, () => { flat(206, '#8f6650'); oval(196, 250, 240, 26, '#a0765a'); put(318, 226, 1.15, () => { sheep(0, 0, 1, now, '#5c4438', -1); limb([[-15, -23], [-13, -35], [-6, -39]], '#d8c79a', 3); limb([[-18, -22], [-20, -34], [-14, -40]], '#d8c79a', 3); limb([[-19, -15], [-20, -8]], '#d8c7a8', 3.4); }); person('simeon', 84, 226, { k: 1.05, lean: 0.35, nod: 0.25, h1: [35, -30] }); person('levi', 372, 226, { k: 1.05, face: -1, h1: [32, -36] }); heap(192, 256, 1.35); put(116, 256, 1, () => { poly([[-19, -12], [19, -12], [12, 3], [-12, 3]], '#8a5a3c'); oval(0, -12, 19, 5, '#4a2c28'); }); veil(0.26); });
      } else {
        wash(['#3c2a2c', '#5a4038']); lens(v, 1, () => { box(-1600, 120, 3600, 800, '#7a5544'); for (let k = -6; k < 10; k++) limb([[k * 70 - 60, 122], [k * 100 - 180, 420]], '#6a4839', 3); const o = ramp(s, 0.4, 2.2), w = lerp(40, 150, o); poly([[200 - w, 196], [200, 160], [200 + w, 196], [200, lerp(214, 258, o)]], '#d8c9a8'); poly([[200 - w, 196], [200, lerp(214, 258, o)], [200, lerp(210, 250, o)], [200 - w + 10, 194]], '#b7a684'); fade(ramp(s, 0.7, 1.4), () => heap(200, 214, 1.5, { old: 1 })); if (o < 0.6) { oval(200, 190, 54 * (1 - o * 0.4), 32 * (1 - o), '#c9b995'); limb([[186, 160], [200, 172], [216, 158]], '#a8966f', 7 * (1 - o)); }
          const near = ramp(s, 2, 4), sh = Math.sin(now * 9) * 1.2; limb([[360, 70], [lerp(330, 290, near), lerp(110, 146, near)], [lerp(306, 248, near), lerp(140, 178, near) + sh]], FOLK.jacobold.skin, 17); limb([[400, 40], [lerp(338, 306, near), lerp(98, 132, near)]], FOLK.jacobold.cloth, 28); for (const u of [-7, 0, 7]) limb([[lerp(306, 248, near), lerp(140, 178, near) + sh], [lerp(306, 248, near) - 12 + u * 0.3, lerp(140, 178, near) + 9 + u + sh]], FOLK.jacobold.skin, 6.4); glow(200, 180, 210, 0.22, '255,214,150'); });
      }
    },
    /** 父亲的帐篷里面 */
    mourn({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, n = p.night; wash(['#3a282b', '#5a4038', '#6f5042']);
      lens(v, 1, () => {
        for (let k = -7; k < 12; k++) poly([[k * 76 - 40, -400], [k * 76 + 2, -400], [k * 70 + 10, 214], [k * 70 - 26, 214]], 'rgba(30,18,24,.22)'); limb([[52, 214], [60, -300]], '#8a6442', 7);
        g.save(); g.beginPath(); g.moveTo(388, 218); g.quadraticCurveTo(396, 110, 440, 62); g.quadraticCurveTo(492, 110, 500, 218); g.closePath(); g.clip(); box(360, 40, 160, 190, '#e6dcb0'); if (n > 0) fade(cl(n * 2), () => { box(360, 40, 160, 190, '#2b3466'); for (let k = 0; k < 8; k++) oval(396 + RN[k] * 90, 80 + RN[k + 9] * 90, 1.2, 1.2, '#f0ecff'); }); poly([[360, 200], [430, 188], [520, 198], [520, 240], [360, 240]], n > 0.5 ? '#4a4668' : '#a8986a'); g.restore();
        flat(214, '#7a5544'); poly([[390, 216], [498, 216], [420, 300], [240, 300]], `rgba(255,230,170,${0.2 * (1 - n)})`); box(60, 244, 200, 8, '#96483f', 3); for (let k = 0; k < 10; k++) limb([[70 + k * 20, 245], [70 + k * 20, 250]], '#e0b878', 2); S.jar(28, 236, 1); 
        if (m === 'a1') { const w = ramp(s, 0.2, 2), dn = ramp(s, 1.8, 3); crowd([['jacobold', 142, 246, { sit: 1, seat: 14, nod: 0.12, h1: s > 3 ? [30, -34] : null }]], now); const x = lerp(380, 268, w), by = lerp(196, 246, dn), bx = x - lerp(24, 52, dn); crowd([['servant', x, 248, { face: -1, step: w < 1 ? now * 5 : null, lean: 0.75 * dn, h1: [lerp(24, 42, dn), lerp(-50, -20, dn)], h2: [lerp(20, 36, dn), lerp(-46, -16, dn)] }]], now); put(bx, by, 1, () => { oval(0, -11, 23, 13, '#c9b995'); poly([[-21, -9], [-4, 1], [-16, 2]], '#b19f79'); limb([[-11, -23], [0, -20], [11, -25]], '#a8966f', 6); limb([[16, -6], [22, 0]], RED, 3.4); }); crowd([['levi', 398, 244, { face: -1, nod: 0.2 }], ['simeon', 428, 246, { face: -1 }]], now); }
        else if (m === 'b1') { const q = Math.sin(now * 2.6) * 2; crowd([['jacobold', 158, 246, { sit: 1, seat: 14, lean: 0.3 + q * 0.008, nod: 0.5, h1: [25, -36 + q], h2: [18, -44 + q] }]], now); put(182, 214 + q, 0.62, () => heap(0, 0, 1, { old: 1 }), -0.12); limb([[196, 226 + q], [208, 244]], DIM[0], 9); limb([[202, 235 + q], [205, 239 + q * 0.5]], DIM[3], 9.4); limb([[210, 247], [212, 249]], DIM[1], 9); person('jacobold', -900, 0, {}); limb([[158 + 5, 192], [172, 206], [183, 210 + q]], FOLK.jacobold.cloth, 9); oval(184, 210 + q, 4.4, 4.4, FOLK.jacobold.skin); }
        else if (m[0] === 'c') { const pat = m === 'c1' ? Math.sin(now * 2) * 2 : 0; crowd([['levi', 296, 244, { face: -1, nod: 0.4 }], ['reuben', 330, 246, { face: -1, nod: 0.45, h1: [14, -40] }], ['judah', 366, 244, { face: m === 'c2' ? 1 : -1, nod: 0.45 }], ['simeon', 402, 248, { face: -1, nod: 0.35 }]], now); crowd([['jacobsack', 156, 248, { sit: 1, seat: 14, lean: 0.35, nod: 0.45, h1: [20, -26], h2: [16, -22] }], ['woman', 112, 250, { sit: 1, seat: 14, lean: 0.2, h1: [32, -46 + pat] }], ['woman2', 216, 250, { face: -1, lean: 0.35, sit: 0.9, seat: 16, h1: [30, -34 + pat] }]], now); }
        else { crowd([['jacobsack', 160, 248, { sit: 1, seat: 14, lean: 0.24 + Math.sin(now * 0.8) * 0.03, nod: 0.42, h1: [24, -26], h2: [18, -24] }]], now); heap(184, 230, 0.56, { old: 1 }); limb([[165, 200], [176, 214], [185, 218]], '#7d6d5a', 9); oval(186, 219, 4.2, 4.2, FOLK.jacobold.skin); }
        if (n > 0.01) { veil(0.34 * n); if (m[0] !== 'c' || n > 0.4) { S.oil(86, 242, 1, now, 1); glow(100, 220, 170, 0.35 * n, '255,180,100'); } }
      });
      dip(s, B);
    },
    /** 往南的沙地；b 尽头是埃及的墙 */
    sand({ s, now, p, B }) {
      const v = cam(p, now), eg = B.p.m === 'b1'; if (eg) sky('dawn', v, now, { sun: [330, 60, 17], hills: ['#c99a7a', '#d9b080'], y: 214 }); else sky('dusk', v, now, { sun: [310, 140, 19], hills: ['#a85f5a', '#8f4f56'], y: 210 });
      if (eg) { lens(v, 0.8, () => { box(300, 60, 700, 170, '#e2c48e'); for (const [x, w, h] of [[318, 74, 190], [452, 74, 190], [610, 90, 150]]) { poly([[x, 230], [x + 9, 230 - h], [x + w - 9, 230 - h], [x + w, 230]], '#d2ae74'); box(x + 4, 224 - h, w - 8, 9, '#e9cf9c', 2); poly([[x + w * 0.6, 230], [x + w * 0.58, 230 - h], [x + w - 9, 230 - h], [x + w, 230]], '#b8935c'); } box(392, 100, 60, 130, '#8a6440'); for (const x of [306, 540]) { limb([[x + 16, 230], [x + 16, 10]], '#8a5a34', 3); poly([[x + 17, 10], [x + 42, 16 + Math.sin(now * 3) * 3], [x + 17, 26]], '#b8433a'); } }); lens(v, 1, () => { palm(278, 236, 1, now); palm(560, 240, 1.2, now); }); }
      lens(v, 1, () => { ridge(eg ? 236 : 230, 12, eg ? '#dcb67c' : '#c07a54', 0.016, 1); poly([[-1500, 256], [1900, 248], [1900, 900], [-1500, 900]], eg ? '#e6c791' : '#cf8f62'); const w = s * 6, k = eg ? 0.62 : 1, X = eg ? 40 : 60, st = now * 4.4; for (let n = 0; n < 3; n++) camel(X + 78 * k + n * 112 * k + w, 252, 1.05 * k, now + n, { load: 1, go: 1 }); person('trader', X + 30 * k + 104 * k + w, 262, { k, step: st }); person('joseph', X + 104 * k * 0 + w + 30 * k, 262, { k, step: st, h1: [15, -50], h2: [12, -48], nod: eg ? -0.25 : 0.2, lean: 0.06 }); limb([[X + w + 45 * k, 262 - 50 * k], [X + w + 60 * k, 262 - 44 * k], [X + 78 * k + w - 30 * k, 262 - 58 * k]], '#c9a26a', 2.4 * k); dust(254, now, 0.18); });
    },
    /** 波提乏家的门口 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('noon', v, now, { hills: null });
      lens(v, 1, () => {
        box(-1600, 226, 3600, 900, '#dcbf8c'); box(-1600, 34, 3600, 194, '#efe0bd'); box(-1600, 22, 3600, 15, '#d8bd88'); limb([[-1600, 200], [1900, 200]], '#c96a4c', 5); limb([[-1600, 208], [1900, 208]], '#2f7fa0', 4); for (const x of [-180, 20, 480, 660]) palm(x - 60, 40, 0.9, now);
        poly([[210, 228], [220, -34], [252, -34], [250, 228]], '#e2cb98'); poly([[372, 228], [374, -34], [406, -34], [416, 228]], '#d2b67e'); box(212, -52, 204, 22, '#e9d5a6', 3); box(220, -36, 188, 6, '#2f7fa0'); box(248, 34, 126, 194, '#3a2a30'); box(262, 60, 98, 168, '#57424a'); poly([[262, 228], [360, 228], [374, 240], [248, 240]], '#7a6050'); glow(311, 130, 90, 0.35, '255,200,130');
        for (const x of [262, 288, 334]) box(x, 70, 10, 158, '#6b525a');
        if (m === 'a1') { crowd([['joseph', 152, 246, { nod: 0.32, h1: [15, -50], h2: [12, -48] }], ['trader', 108, 250, { h1: [20, -62] }], ['potiphar', 262, 248, { face: -1, h1: [34, -56], nod: 0.05 }], ['soldier', 312, 244, { face: -1 }], ['trader2', 214, 254, { h1: [21, -54] }]], now); staff(326, 246, 116); put(231, 192, 1, () => { oval(0, 0, 8, 9, '#a8804a'); limb([[-5, -9], [5, -9]], '#6b4a30', 3); }); }
        else {
          const w = Math.abs(p.jx - 246) > 3, inn = ramp(s, 2.6, 4.6), x = lerp(p.jx, 312, inn), c = ramp(s, 5, 6.8); 
          person('joseph', x, lerp(250, 226, inn), { step: w || (inn > 0 && inn < 1) ? now * 5 : null, face: !w && inn < 0.02 ? -1 : 1, nod: 0.1, h1: null, k: lerp(1, 0.94, inn), breath: Math.sin(now) * 0.5 });
          if (c > 0) for (const f of [0, 1]) { const hw = 63 * c, x0 = f ? 374 - hw : 248; box(x0, 34, hw, 194, '#9a5f3a'); box(x0, 60, hw, 8, '#d9a24a'); box(x0, 186, hw, 8, '#d9a24a'); if (c > 0.6) limb([[f ? x0 + 6 : x0 + hw - 6, 118], [f ? x0 + 6 : x0 + hw - 6, 136]], '#f0b451', 4); }
        }
      });
      dip(s, B);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
