// 《薄伽梵歌》第 17 章，「讲成故事」的写法：阿周那问，不照经典却真心祭拜的人算不算数。黑天讲一条路上的三户人家，同一天、同样的事、三种做法，镜头一家一家走过去。
// 三个人的长相只在这一章用：白衣人（白布、绿腰带、挽髻）、红头巾（红头巾、金镯子）、灰毯子（灰毯子蒙着头）。肤色一样，不分高低。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const LOOKS17 = {
  white: { skin: '#a26a44', hair: '#241b20', top: null, edge: '#f6f1e4', cloth: '#f8f3e6', shade: '#d9d0ba', sash: '#4f9a7a', bun: 1, robe: 1 },
  red: { skin: '#a26a44', hair: '#1d1519', top: '#a5302b', edge: '#ffcf5a', cloth: '#dd5a30', shade: '#ad3f24', sash: '#f0b451', turban: '#d4322c' },
  grey: { skin: '#a26a44', hair: '#2b2428', top: '#5f6069', edge: '#6f7078', cloth: '#777982', shade: '#54555e', sash: '#494a53', veil: '#8b8d97', beard: '#352c30' },
  old: { skin: '#8f5b3b', hair: '#e2dccf', top: '#7a6248', edge: '#a98f6a', cloth: '#a58a63', shade: '#806a4b', sash: '#5f4a35', beard: 1 },
  beggar: { skin: '#94603d', hair: '#2b2428', top: null, edge: '#a98f6a', cloth: '#9c8a6c', shade: '#7a6b52', sash: '#6b5a44', beard: '#3a3034' },
  noble: { skin: '#a26a44', hair: '#241a22', top: '#4a3a86', edge: '#f4cf7d', cloth: '#6a55ab', shade: '#4f3f85', sash: '#f0b451', crown: 1 },
};
const START = {
  field: FIELD,
  humble: { cx: 215, cy: 160, z: 1.1 },
  road: { cx: 330, cy: 130, z: 0.7, night: 0 },
  worship: { cx: 95, cy: 150, z: 1.3 },
  ring: { cx: 200, cy: 140, z: 1.05, heart: 0 },
  meals: { cx: 380, cy: 142, z: 0.6 },
  yards: { cx: 100, cy: 160, z: 1.2, serve: 0, leave: 0 },
  walk: { cx: 110, cy: 150, z: 1.3 },
  stage: { cx: 200, cy: 142, z: 1.1, off: 0 },
  stone: { cx: 205, cy: 146, z: 1.1, heavy: 0 },
  gifts: { cx: 100, cy: 150, z: 1.3, open: 0, coin: 0, toss: 0 },
  origin: { cx: 200, cy: 130, z: 1 },
  home: { cx: 210, cy: 158, z: 1.5, days: 0 },
  drift: { go: 0 }, hollow: { cx: 200, cy: 160, z: 1.3 },
};
export const BEATS = chain(START, [
  ['黑天刚说完', 'field', 6, { z: 0.74, cx: 205, cy: 146, tell: 1 }],
  ['战车还停在两军中间', 'field', 6, { z: 1.6, cx: 182, cy: 166, tell: 0, nod: 0.42, lean: 0.2 }],
  ['他见过他们。经书上规定', 'humble', 8, { z: 1.45, cx: 205, cy: 176 }],
  ['他们的立足点是什么', 'field', 6, { cx: 214, cy: 156, z: 1.85, palm: 1, nod: -0.04, lean: 0.16 }],
  ['黑天没有说算', 'field', 7, { cx: 254, cy: 152, z: 2.3, palm: 0, tell: 1 }],
  ['一条路，三扇门，三个人', 'road', 7, { cx: 345, cy: 106, z: 0.52 }],
  ['头一家的人穿白衣', 'road', 6, { cx: 85, cy: 168, z: 1.6 }],
  ['第二家的人缠着红头巾', 'road', 6, { cx: 345, cy: 160, z: 1.4 }],
  ['第三家的人裹着一条灰毯子', 'road', 6, { cx: 600, cy: 176, z: 1.75 }],
  ['白衣人提着水走到河边', 'worship', 7, { cx: 105, cy: 152, z: 1.35 }],
  ['红头巾去拜一尊大肚子的石像', 'worship', 7, { cx: 400, cy: 158, z: 1.5 }],
  ['灰毯子去了村外的荒地', 'worship', 7, { cx: 700, cy: 156, z: 1.3 }],
  ['三个人都低着头', 'worship', 6, { cx: 405, cy: 106, z: 0.5 }],
  ['河的下游还有一个人', 'ring', 7, { cx: 200, cy: 142, z: 1.05 }],
  ['火烤着那个人', 'ring', 7, { cx: 204, cy: 142, z: 2.7, heart: 1 }],
  ['看了看自己的胸口', 'field', 6, { cx: 176, cy: 166, z: 2.6, tell: 0, nod: 0.55, lean: 0.14, chest: 1, spark: 0.7 }],
  ['太阳升到头顶', 'meals', 5, { cx: 380, cy: 112, z: 0.5 }],
  ['白衣人掀开锅盖', 'meals', 7, { cx: 112, cy: 172, z: 1.7 }],
  ['红头巾面前摆了一圈碗', 'meals', 6, { cx: 395, cy: 164, z: 1.4 }],
  ['他满头是汗', 'meals', 6, { cx: 378, cy: 174, z: 2.3 }],
  ['灰毯子没有生火', 'meals', 6, { cx: 672, cy: 166, z: 1.5 }],
  ['他端起来就吃', 'meals', 6, { cx: 662, cy: 178, z: 2.4 }],
  ['阿周那想起自己吃过的饭', 'field', 6, { cx: 176, cy: 152, z: 2.9, chest: 0, spark: 0, nod: 0.3, lean: 0.08 }],
  ['白衣人的院子里没有客人', 'yards', 7, { cx: 96, cy: 172, z: 1.65 }],
  ['火烧完了，他把饭分给', 'yards', 6, { cx: 135, cy: 170, z: 1.6, serve: 1 }],
  ['红头巾的火堆烧得比屋顶还高', 'yards', 7, { cx: 420, cy: 110, z: 0.82 }],
  ['他往火里倒油，头却转向人群', 'yards', 7, { cx: 385, cy: 145, z: 1.7 }],
  ['灰毯子的火只剩一缕烟', 'yards', 6, { cx: 738, cy: 172, z: 1.65 }],
  ['祭司没有拿到酬金', 'yards', 7, { cx: 775, cy: 156, z: 1.12, leave: 1 }],
  ['白衣人在路上遇见教过他的老师', 'walk', 7, { cx: 112, cy: 182, z: 1.75 }],
  ['邻居的牛丢了', 'walk', 7, { cx: 440, cy: 158, z: 1.15 }],
  ['后来他一个人坐在树下', 'walk', 7, { cx: 775, cy: 148, z: 1.4 }],
  ['红头巾在路口搭了一座台子', 'stage', 7, { cx: 200, cy: 142, z: 1.1 }],
  ['看热闹的人回家吃饭了', 'stage', 8, { cx: 282, cy: 164, z: 1.3, off: 1 }],
  ['灰毯子也在熬', 'stone', 6, { cx: 138, cy: 134, z: 1.75, heavy: 0.3 }],
  ['窗里亮着灯', 'stone', 7, { cx: 222, cy: 150, z: 1.15, heavy: 1 }],
  ['夜里下起雨', 'gifts', 6, { cx: 120, cy: 158, z: 1.35 }],
  ['门开了。主人双手递出', 'gifts', 7, { cx: 118, cy: 164, z: 1.95, open: 1 }],
  ['红头巾家也来了客人', 'gifts', 7, { cx: 460, cy: 150, z: 1.15 }],
  ['后来有个讨饭的也伸出手', 'gifts', 6, { cx: 336, cy: 172, z: 2.4, coin: 1 }],
  ['灰毯子半夜才开门', 'gifts', 7, { cx: 800, cy: 164, z: 1.25, toss: 1 }],
  ['雨停了。一条路', 'road', 6, { night: 1, cx: 345, cy: 104, z: 0.53 }],
  ['哪一扇门，他都觉得眼熟', 'field', 6, { cx: 190, cy: 150, z: 0.95, nod: 0.4, lean: 0.16 }],
  ['黑天说了三个字', 'field', 6, { cx: 246, cy: 146, z: 2, tell: 1, nod: 0, aura: 0.5 }],
  ['这是梵的名号', 'origin', 9, { cx: 200, cy: 146, z: 1.15 }],
  ['天又亮了。懂得这个的人', 'home', 8, { cx: 210, cy: 146, z: 1.0 }],
  ['第二个字是', 'drift', 6, { go: 0 }],
  ['灯漂走了', 'drift', 7, { go: 1 }],
  ['第三个字是', 'home', 9, { cx: 215, cy: 156, z: 1.25, days: 1 }],
  ['金盘子，鲜花', 'hollow', 8, { cx: 215, cy: 160, z: 1.1 }],
  ['阿周那又想起火边', 'humble', 6, { z: 1.9, cx: 120, cy: 182 }],
  ['他看看自己空着的手', 'field', 7, { cx: 196, cy: 188, z: 2.5, tell: 0, aura: 0, palm: 1, nod: 0.5, lean: 0.24 }],
  ['放下，到底是什么', 'field', 7, { cx: 214, cy: 150, z: 1.5, palm: 0, nod: -0.12, lean: 0.04 }],
]);

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS17), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, banner, tusker, cam, stars, ridge, flat } = S;
  const mod = (x) => ((x % 1) + 1) % 1, mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const rgb = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
  /** 碗、陶锅、热气、烟 */
  const bowl = (x, y, w, c, food, h = 0) => { if (h) oval(x, y - 1, w * 0.86, h, food); else oval(x, y, w, w * 0.24, food); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.8, y + w * 0.85, x, y + w * 0.85); g.quadraticCurveTo(x + w * 0.8, y + w * 0.85, x + w, y); g.closePath(); g.fillStyle = c; g.fill(); limb([[x - w, y], [x + w, y]], '#ffffff44', 1.4); };
  const pot = (x, y, w, c, d) => { oval(x, y - w * 0.8, w, w * 0.82, c); oval(x, y - w * 1.5, w * 0.66, w * 0.18, d); limb([[x - w * 0.7, y - w * 1.5], [x + w * 0.7, y - w * 1.5]], d, 3); };
  const steam = (x, y, now, n = 5, c = '255,250,238', a = 0.3, high = 46) => { const m = Math.ceil(n / 2), q = g.createLinearGradient(0, y, 0, y - high); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(0.3, `rgba(${c},${cl(a * 1.7)})`); q.addColorStop(1, `rgba(${c},0)`); for (let i = 0; i < m; i++) { const x0 = x + (i - (m - 1) / 2) * 12; g.beginPath(); for (let k = 0; k <= 16; k++) { const u = k / 16, X = x0 + Math.sin(u * 5.4 - now * 1.7 + i * 0.7) * (1 + u * 6); k ? g.lineTo(X, y - u * high) : g.moveTo(X, y); } g.strokeStyle = q; g.lineWidth = 4.4; g.lineCap = 'butt'; g.lineJoin = 'round'; g.stroke(); } };
  /** 月牙 */
  const moon = (x, y, r, a = 1) => { g.beginPath(); g.arc(x, y, r, Math.PI * 0.35, Math.PI * 1.55); g.arc(x + r * 0.42, y - r * 0.12, r * 0.86, Math.PI * 1.47, Math.PI * 0.42, true); g.closePath(); g.fillStyle = `rgba(240,234,212,${a})`; g.fill(); };
  const rain = (a, now) => { if (a <= 0.02) return; for (let n = 0; n < 90; n++) { const x = -300 + RN[n] * 1000 - 40, y = mod(RN[n + 90] + now * (1.1 + RN[n + 180] * 0.4)) * 420 - 90; limb([[x, y], [x - 3, y + 14]], `rgba(190,214,240,${0.34 * a})`, 1.2); } };
  const cow = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -2]], '#cdbba3', 6); limb([[-27, -38], [-33, -20]], '#cdbba3', 3); oval(0, -31, 28, 14, '#efe3cf'); oval(31, -40, 10, 8, '#efe3cf'); limb([[27, -47], [23, -58]], '#8a6a4a', 2.6); limb([[33, -47], [37, -58]], '#8a6a4a', 2.6); }, 0, f);
  const bangle = (x, y) => limb([[x - 3.6, y], [x + 3.6, y]], '#ffcf5a', 4);
  /** 三种房子，门在正中。kind 0 干净的白泥屋、1 两层镶金的红屋、2 破了顶的灰屋；lit 门里的灯；open 门开着 */
  const house = (x, y, k, kind, lit = 0, open = 0, dim = 0) => put(x, y, k, () => {
    const D = (c) => (dim > 0.01 && c[0] === '#' ? rgb([1, 3, 5].map((n) => parseInt(c.slice(n, n + 2), 16)), [20, 18, 48], dim) : c), box = (a, b, w, h, c, q) => S.box(a, b, w, h, D(c), q), poly = (q, c) => S.poly(q, D(c)), limb = (q, c, w) => S.limb(q, D(c), w);
    const door = (w, h, c) => { box(-w / 2 - 4, -h - 4, w + 8, h + 4, c); box(-w / 2, -h, w, h, open > 0.02 ? rgb([42, 28, 34], [255, 208, 128], lit) : '#5b3a2c'); if (open <= 0.02) { limb([[0, -h + 2], [0, -2]], '#3f271e', 1.6); if (lit > 0.02) limb([[-w / 2, -1], [w / 2, -1]], `rgba(255,208,128,${lit})`, 2.4); } };
    if (kind === 0) { box(-56, -70, 112, 70, '#e9dcc0'); box(-56, -12, 112, 12, '#c99b6a'); poly([[-70, -66], [-46, -108], [46, -108], [70, -66]], '#b98a4c'); limb([[-70, -66], [70, -66]], '#8f6634', 4); for (let n = -4; n < 5; n++) limb([[n * 10.5, -106], [n * 15, -68]], '#a67a40', 1.6); door(30, 50, '#4f9a7a'); box(30, -48, 16, 16, lit > 0.02 ? rgb([60, 44, 44], [255, 208, 128], lit) : '#4a3a38', 2); }
    if (kind === 1) { box(-72, -84, 144, 84, '#b8493a'); box(-50, -140, 100, 58, '#a33f34'); box(-78, -90, 156, 8, '#f0b451'); box(-56, -146, 112, 8, '#f0b451'); for (const u of [-46, 46]) { poly([[u - 11, -146], [u, -168], [u + 11, -146]], '#f0b451'); } for (const u of [-56, 56]) box(u - 5, -82, 10, 82, '#d9733f'); for (const u of [-24, 24]) box(u - 8, -126, 16, 26, lit > 0.02 ? rgb([60, 30, 36], [255, 208, 128], lit) : '#5a2530', 8); door(38, 58, '#f0b451'); }
    if (kind === 2) { poly([[-54, 0], [-58, -60], [54, -66], [56, 0]], '#82766f'); poly([[-70, -54], [-40, -96], [44, -92], [70, -60]], '#5d5450'); poly([[8, -90], [30, -89], [22, -74], [12, -78]], '#2b2428'); for (const [a, b] of [[-46, -20], [-30, -44], [36, -30]]) limb([[a, b], [a + 7, b + 8], [a + 4, b + 17]], '#5f5550', 1.6); door(28, 46, '#5f5550'); for (const u of [-50, -40, 44, 52]) limb([[u, 2], [u + 3, -13]], '#7c8052', 2); }
    if (open > 0.02 && lit > 0.02) glow(0, -26, 70, 0.6 * lit * open);
  });
  /** 远山 */
  const hills = (v, now, c1, c2) => { lens(v, 0.35, () => ridge(196, 30, c1, 0.012, 2)); lens(v, 0.6, () => ridge(210, 16, c2, 0.018, 5)); };

  return {
    field: (o) => S.field(o),
    /** 他见过的那些人：没有祭坛，几块石头围着一小堆火，各捧各的米 */
    humble({ now, p }) {
      const v = cam(p, now); wash(['#2b2756', '#7a4a78', '#e08a62', '#f8cd86']); lens(v, 0.15, () => { stars(0.25, now); glow(330, 176, 170, 0.8, '255,220,150'); }); hills(v, now, '#7a4a6c', '#5a3d58');
      lens(v, 1, () => {
        flat(226, '#6b4a42'); tree(362, 230, 1.7, '#4d6b4c', '#3c573f'); put(26, 230, 1.1, () => { box(-30, -34, 60, 34, '#8a5f45'); poly([[-42, -31], [0, -64], [42, -31]], '#5a3d38'); box(-8, -23, 16, 23, '#2b1c22'); });
        for (const u of [-24, -12, 12, 24]) oval(205 + u, 231 + (Math.abs(u) < 20 ? 5 : 0), 8, 5.4, '#8f7a72'); blaze(205, 230, 32, 38, now);
        const rice = (x, y) => { bowl(x, y, 8.4, '#b06a3c', '#fffaf0', 6); };
        [['farmer', 76, 1, 1, 0.42], ['woman', 128, 1, 1, 0.5], ['man', 330, -1, 1, 0.44], ['woman2', 282, -1, 1, 0.52]].forEach(([w, x, f, k, l], i) => { const b = Math.sin(now * 0.9 + i) * 0.04; person(w, x, 235 + (i % 2) * 4, { k, face: f, sit: 1, seat: 14, lean: l + b, nod: 0.5, h1: [39, -32], h2: [36, -30] }); rice(x + f * 42, 235 + (i % 2) * 4 - 35); });
        person('child', 160, 246, { k: 0.72, sit: 1, seat: 14, lean: 0.3, nod: 0.45, h1: [34, -34], h2: [31, -32] });
      });
    },
    /** 一条路，三扇门 */
    road({ s, now, p }) {
      const v = cam(p, now), n = p.night;
      wash([rgb([106, 128, 178], [14, 15, 42], n), rgb([214, 168, 160], [34, 36, 84], n), rgb([252, 218, 160], [74, 72, 124], n)]); lens(v, 0.15, () => { if (n > 0.02) { stars(n, now); moon(300, 40, 17, n); } if (n < 0.98) { glow(60, 150, 170, 0.8 * (1 - n), '255,236,180'); oval(60, 150, 22, 22, `rgba(255,240,196,${1 - n})`); } });
      hills(v, now, rgb([150, 134, 148], [38, 40, 84], n), rgb([116, 134, 112], [30, 38, 66], n));
      lens(v, 1, () => {
        flat(222, rgb([146, 142, 92], [38, 48, 64], n)); poly([[-1500, 240], [1900, 240], [1900, 292], [-1500, 292]], rgb([214, 176, 124], [70, 66, 92], n)); for (let i = 0; i < 40; i++) oval(-500 + i * 45 + RN[i] * 20, 250 + RN[i + 40] * 36, 5 + RN[i] * 5, 1.6, rgb([188, 148, 100], [58, 54, 80], n));
        if (n > 0.3) for (const [x, w] of [[40, 34], [250, 50], [470, 40], [640, 30]]) { oval(x, 264, w, 5, 'rgba(150,170,214,.35)'); oval(x + 6, 263, w * 0.5, 2, 'rgba(214,226,250,.35)'); }
        tree(-70, 232, 1.4, rgb([88, 140, 90], [36, 58, 70], n), rgb([66, 116, 76], [30, 48, 62], n)); tree(218, 230, 0.95, rgb([88, 140, 90], [36, 58, 70], n), rgb([66, 116, 76], [30, 48, 62], n));
        house(60, 238, 1, 0, n * 0.9, 0, n * 0.45); house(345, 238, 1.02, 1, n * 0.9, 0, n * 0.45); house(620, 238, 1, 2, 0, 0, n * 0.5);
        poly([[690, 238], [698, 166], [704, 238]], rgb([110, 92, 84], [44, 42, 62], n)); limb([[699, 190], [724, 160]], rgb([110, 92, 84], [44, 42, 62], n), 4); limb([[699, 200], [678, 176]], rgb([110, 92, 84], [44, 42, 62], n), 3.4);
        if (n < 0.5) fade(1 - n * 2, () => {
          // 扫地
          const w = Math.sin(now * 2.6); person('white', 98, 246, { lean: 0.3, nod: 0.2, h1: [27 + w * 4, -42], h2: [20 + w * 4, -54] }); limb([[116 + w * 4, 188], [134 + w * 9, 238]], '#b98a4c', 3); poly([[128 + w * 9, 232], [139 + w * 9, 231], [146 + w * 13, 247], [122 + w * 13, 247]], '#d8b068'); for (let i = 0; i < 5; i++) oval(150 + i * 6 + w * 4, 244 - RN[i] * 9, 2.6, 2, 'rgba(240,220,180,.5)');
          // 左看右看
          const f = Math.sin(now * 0.9) > 0 ? 1 : -1; person('red', 372, 247, { k: 1.04, face: f, h1: [15, -52], h2: [-13, -56], nod: -0.08 }); limb([[372 - f * 6, 172], [372 + f * 5, 178], [372 + f * 13, 171]], '#ffcf5a', 2.6);
          // 还在睡
          person('grey', 640, 246, { sit: 1, seat: 9, lean: -0.42, nod: 0.95, breath: Math.sin(now * 1.1) * 1.3, h1: [14, -12], h2: [10, -10] }); poly([[652, 236], [700, 240], [700, 249], [640, 249]], 'rgba(255,232,160,.4)');
        });
      });
    },
    /** 早上，三个地方：河边的太阳、药叉的石像、有雾的荒地 */
    worship({ now, p }) {
      const v = cam(p, now); wash(['#3f3f7c', '#b07090', '#f2a878', '#fbdc9c']); hills(v, now, '#8a6284', '#6d5674');
      lens(v, 1, () => {
        flat(226, '#6d6a50');
        // 河与太阳
        glow(176, 168, 150, 0.95, '255,226,150'); oval(176, 172, 27, 27, '#fff0be'); poly([[-1500, 226], [-1500, 196], [268, 196], [262, 206], [252, 218], [238, 236], [220, 262], [206, 300], [-1500, 300]], '#4f86a6'); for (let n = 0; n < 9; n++) { const y = 201 + n * 9; limb([[176 - 24 + Math.sin(now + n) * 9 - n * 2, y], [176 + 22 + Math.sin(now * 1.2 + n) * 9 + n * 2, y]], `rgba(255,238,180,${0.75 - n * 0.06})`, 3); } for (let n = 0; n < 12; n++) { const x = -330 + n * 32; limb([[x, 214 + (n % 4) * 12], [x + 22, 214 + (n % 4) * 12]], '#7fb0c4', 2); }
        poly([[-1500, 236], [-60, 238], [70, 236], [118, 244], [128, 300], [-1500, 300]], '#8c7d58');
        person('white', 74, 246, { lean: 0.34, nod: 0.42, h1: [42, -62], h2: [39, -60], breath: Math.sin(now * 1.2) * 0.5 }); bowl(118, 184, 9, '#c9813f', '#bfe6f2'); for (let n = 0; n < 7; n++) { const u = mod(now * 0.8 + n / 7); oval(127 + u * 4, 187 + u * u * 46, 1.7, 2.6, 'rgba(224,246,255,.95)'); }
        // 石像：大肚子、圆耳环，脚下一罐钱
        tree(306, 230, 1.5, '#557a4f', '#446542'); box(396, 212, 92, 22, '#7f7a84', 3); box(406, 200, 72, 14, '#959099', 3); { const c = '#a9a4ad', d = '#8b8690'; for (const u of [430, 456]) { limb([[u, 182], [u, 197]], d, 13); limb([[u - 4, 199], [u + 5, 199]], c, 7); } limb([[420, 150], [408, 166], [410, 176]], d, 10); oval(442, 170, 28, 24, c); oval(442, 175, 18, 14, '#b8b3bb'); limb([[418, 184], [466, 184]], d, 5); limb([[466, 150], [480, 164], [478, 152]], c, 10); limb([[480, 200], [478, 120]], '#77727c', 6); oval(478, 118, 8, 12, '#77727c'); oval(442, 134, 18, 15, c); oval(442, 121, 25, 8, d); oval(442, 114, 17, 7, '#99939e'); for (const u of [-20, 20]) { limb([[442 + u, 136], [442 + u, 143]], d, 4); oval(442 + u, 146, 5, 5, d); } oval(409, 183, 9, 10, '#77727c'); limb([[403, 175], [415, 175]], '#959099', 3); }
        for (let n = 0; n <= 12; n++) { const t = Math.PI * (n / 12); oval(442 - Math.cos(t) * 20, 152 + Math.sin(t) * 18, 2.7, 2.7, '#ffcf5a'); }
        pot(388, 234, 12, '#a8653a', '#7f4727'); for (let n = 0; n < 6; n++) oval(380 + n * 3.4, 215 - (n % 3) * 2.6, 4, 2.8, n % 2 ? '#ffe08a' : '#f0b451'); glow(388, 214, 26, 0.5, '255,216,120');
        person('red', 344, 246, { lean: 0.26, nod: 0.62, h1: [36, -62], h2: [32, -50] }); bangle(378, 185);
        // 荒地
        { const q = g.createLinearGradient(490, 0, 690, 0); q.addColorStop(0, 'rgba(44,46,70,0)'); q.addColorStop(1, 'rgba(44,46,70,.78)'); g.fillStyle = q; g.fillRect(490, -900, 1600, 1900); }
        for (const [x, h] of [[640, 15], [730, 20], [792, 13], [850, 18]]) { oval(x, 236, 28, h, '#3e4150'); oval(x - 4, 233, 20, h * 0.6, '#4d5162'); }
        limb([[846, 236], [840, 176], [820, 146]], '#2c2c3a', 7); limb([[841, 180], [866, 150], [870, 132]], '#2c2c3a', 5); limb([[830, 160], [806, 156]], '#2c2c3a', 3); limb([[858, 160], [880, 156]], '#2c2c3a', 3);
        person('grey', 676, 247, { lean: 0.3, nod: 0.55, h1: [24, -38], h2: [20, -34] });
        for (let n = 0; n < 8; n++) { const x = 716 + (n % 4) * 34 + Math.sin(now * 0.5 + n * 1.7) * 9, y = 188 - (n % 3) * 20 + Math.sin(now * 0.7 + n) * 6, k = 0.75 + (n % 3) * 0.16; fade(0.42 + 0.16 * Math.sin(now + n), () => put(x, y, k, () => { const w = Math.sin(now * 1.6 + n) * 4; g.beginPath(); g.moveTo(-9, 0); g.bezierCurveTo(-10, -17, 10, -17, 9, 0); g.bezierCurveTo(9, 15, 2 + w, 22, 5 + w * 1.6, 38); g.bezierCurveTo(-4 + w, 26, -9, 15, -9, 0); g.closePath(); g.fillStyle = '#c3cfe2'; g.fill(); })); }
        for (let n = 0; n < 9; n++) oval(610 + n * 42 + Math.sin(now * 0.3 + n) * 16, 238 + (n % 3) * 9, 58, 9, 'rgba(190,200,220,.17)');
      });
    },
    /** 单脚站在四堆火中间的人；heart 胸口里那一点光 */
    ring({ now, p }) {
      const v = cam(p, now), h = p.heart; wash(['#8f4a3a', '#d9793f', '#f6c064']); lens(v, 0.15, () => { glow(206, 34, 170, 0.95, '255,240,190'); oval(206, 34, 25, 25, '#fff6d6'); }); hills(v, now, '#b8603f', '#94503c');
      lens(v, 1, () => {
        flat(224, '#7d4a38'); box(-1500, 214, 1560, 12, '#5a8a96');
        const fire = (x, y, k) => { for (const r of [-0.3, 0.3]) put(x, y, k, () => box(-20, -4, 40, 7, '#5a3326', 3), r); blaze(x, y - 2, 34 * k, 44 * k, now + x); };
        fire(146, 226, 0.8); fire(258, 226, 0.8);
        if (h < 0.98) fade(1 - h, () => { person('woman2', 40, 238, { h1: [30, -62] }); person('man', 78, 246, { h1: [26, -58], h2: [22, -50] }); person('farmer', 340, 240, { face: -1, h1: [30, -64] }); person('woman', 376, 247, { face: -1, h1: [22, -52] }); person('child', 310, 248, { k: 0.7, face: -1 }); for (let n = 0; n < 8; n++) { const u = mod(now * 0.32 + n / 8), f = n % 2; oval(f ? lerp(322, 224, u) : lerp(98, 184, u), 180 - Math.sin(Math.PI * u) * 34 + u * 52, 3, 3, n % 3 ? '#fbd5de' : '#ffe08a'); } });
        // 他：一只脚踩地，一只脚缩起来，两手举在头上合着
        const y = 236, tr = Math.sin(now * 9) * 0.35, x = 202 + tr; limb([[x + 2, y - 47], [x + 4, y - 24], [x + 3, y]], '#7d4f34', 6.4); limb([[x + 3, y], [x + 10, y]], '#7d4f34', 5); limb([[x - 2, y - 47], [x + 21, y - 40], [x + 4, y - 27]], '#94603d', 6.4);
        limb([[x - 9, y - 80], [x - 16, y - 100], [x + 1, y - 122]], '#7d4f34', 5.6); poly([[x - 11, y - 82], [x + 12, y - 82], [x + 7, y - 46], [x - 7, y - 46]], '#94603d'); for (let n = 0; n < 4; n++) limb([[x - 7 + n * 0.6, y - 72 + n * 6], [x + 7 - n * 0.6, y - 72 + n * 6]], '#7d4f34', 1.2); poly([[x - 9, y - 52], [x + 9, y - 52], [x + 7, y - 36], [x - 7, y - 36]], '#d9793f');
        limb([[x, y - 82], [x + 1, y - 94]], '#94603d', 7); oval(x - 1, y - 99, 11, 12, '#3a2a26'); oval(x + 3, y - 97, 8.6, 10, '#94603d'); poly([[x - 4, y - 93], [x + 11, y - 95], [x + 8, y - 80], [x + 2, y - 74]], '#3a2a26'); oval(x - 1, y - 113, 6, 6, '#3a2a26'); limb([[x + 9, y - 80], [x + 17, y - 101], [x + 2, y - 123]], '#94603d', 5.6); oval(x + 1, y - 124, 4, 5, '#94603d');
        if (h > 0.02) { const f = 0.62 + 0.28 * Math.sin(now * 5.3) * Math.sin(now * 2.1); glow(x, y - 68, 30, h * f, '190,225,255'); oval(x, y - 68, 3 * h, 5 * h * (0.8 + f * 0.3), '#f2f9ff'); }
        fire(110, 262, 1.15); fire(296, 262, 1.15);
        for (let n = 0; n < 22; n++) { const u = mod(now * (0.2 + RN[n] * 0.2) + RN[n + 30]); oval(90 + RN[n + 60] * 230 + Math.sin(now * 2 + n) * 5, 246 - u * 190, 1.5, 1.5, `rgba(255,214,120,${(1 - u) * 0.8})`); }
      });
    },
    /** 三间屋子剖开来看：同一个中午，三顿饭 */
    meals({ now, p }) {
      const v = cam(p, now); wash(['#5f93c4', '#a9cbd8', '#f4e2b4']); lens(v, 0.15, () => { glow(200, -20, 140, 0.9, '255,246,206'); oval(200, -20, 22, 22, '#fffbe2'); }); hills(v, now, '#8fb09c', '#76a07c');
      lens(v, 1, () => {
        flat(236, '#9c8a58');
        const room = (x, wall, low, floor, roof) => { box(x - 130, 52, 260, 190, wall); box(x - 130, 196, 260, 36, low); box(x - 130, 230, 260, 14, floor); box(x - 138, 52, 10, 190, roof); box(x + 128, 52, 10, 190, roof); poly([[x - 146, 56], [x - 112, 20], [x + 112, 20], [x + 146, 56]], roof); };
        const win = (x, y, c) => { box(x - 21, y - 25, 42, 50, '#00000022', 3); box(x - 17, y - 21, 34, 42, c, 2); for (const u of [-10, 0, 10]) limb([[x + u, y - 20], [x + u, y + 20]], '#7a5236', 2.6); };
        // 白衣人的
        room(100, '#f1e0b8', '#dcbf88', '#b98a58', '#a8743f'); win(40, 112, '#bfe4ee'); poly([[24, 134], [57, 134], [130, 232], [70, 232]], 'rgba(255,250,214,.35)'); limb([[188, 100], [226, 100]], '#8f6634', 4); for (const u of [196, 209, 220]) pot(u, 99, 6, '#c2713f', '#9a5530'); 
        const eat = (sp) => cl(0.5 + 0.9 * Math.sin(now * sp)), hand = (e, tx = 32, ty = -20) => mix([tx, ty], [13, -52], e);
        { const e = eat(1.3); oval(116, 233, 36, 6, '#3f8a4f'); limb([[82, 233], [150, 233]], '#6cb65f', 1.6); oval(110, 228, 15, 8, '#fffbf0'); oval(110, 223, 7, 3, '#ffd766'); bowl(140, 222, 9, '#c9813f', '#fffdf6'); for (const [x, y] of [[158, 228], [170, 229], [164, 220]]) { oval(x, y, 6.4, 5.4, '#f2a93b'); oval(x - 1.6, y - 1.6, 2.4, 1.8, '#ffd27a'); } pot(196, 234, 15, '#a8653a', '#7f4727'); steam(110, 220, now); steam(196, 210, now + 2, 4); person('white', 74, 236, { sit: 1, seat: 9, legs: 'cross', lean: 0.12, nod: 0.1, h1: hand(e, 34, -11), h2: [18, -18] }); if (e > 0.25) { const [hx, hy] = hand(e, 34, -11); oval(74 + hx + 3, 236 + hy - 3, 3.4, 2.6, '#fffbf0'); } }
        // 红头巾的
        room(380, '#e0924c', '#c96f36', '#8f4a2c', '#8f2f2a'); limb([[250, 66], [510, 66]], '#f0b451', 5); for (let n = 0; n < 7; n++) poly([[262 + n * 40, 68], [282 + n * 40, 68], [272 + n * 40, 84]], n % 2 ? '#c8302a' : '#f0b451'); win(300, 124, '#ffe3a4');
        { const e = eat(2.7); blaze(452, 234, 34, 26, now); for (const u of [434, 470]) limb([[u, 234], [u, 214]], '#5a3326', 5); pot(452, 222, 18, '#6b3a2c', '#e8a03a'); for (let n = 0; n < 5; n++) { const u = mod(now * 1.4 + n / 5); oval(443 + n * 4.6, 194 - Math.sin(Math.PI * u) * 7, 3, 3, '#f6c34e'); } steam(452, 190, now * 1.5, 6, '255,236,200', 0.45, 74);
          person('red', 344, 236, { sit: 1, seat: 9, legs: 'cross', lean: 0.2, nod: 0.06, h1: hand(e, 38, -16), h2: mix([22, -12], [24, -14], e) }); limb([[338, 190], [349, 196], [360, 189]], '#ffcf5a', 2.4); if (e > 0.25) { const [hx, hy] = hand(e, 38, -16); oval(344 + hx + 3, 236 + hy - 3, 3.6, 3, '#f0a030'); }
          for (const [x, y, c] of [[374, 226, '#e8a03a'], [396, 223, '#c9552e'], [418, 226, '#d8c23c'], [384, 236, '#6f4a2a'], [408, 237, '#e8d9b8'], [364, 238, '#e2762f']]) bowl(x, y, 9.4, '#7a3f2c', c, 4); 
          for (let n = 0; n < 6; n++) { const u = mod(now * 0.8 + n / 6), sx = n % 2 ? 1 : -1; oval(355 + sx * (11 + u * 4 + (n % 3) * 2), 166 + u * 30, 1.9, 3, `rgba(206,238,255,${0.95 * (1 - u)})`); } }
        // 灰毯子的
        room(660, '#77747c', '#605c64', '#4d464a', '#4f4848'); win(594, 116, '#8c98a4'); for (let n = 0; n < 4; n++) { limb([[790, 58], [790 - 50 + n * 13, 58 + n * 14]], '#a6a4ac', 1); } limb([[752, 62], [770, 72], [786, 92]], '#a6a4ac', 1); limb([[764, 60], [777, 68], [788, 80]], '#a6a4ac', 1); for (const u of [-16, 0, 16]) oval(736 + u, 232, 12, 5, '#3b3638'); limb([[722, 230], [752, 226]], '#2c2628', 6);
        { const e = eat(1.0); pot(700, 236, 17, '#6a5148', '#4c3a34'); oval(700, 211, 11, 4, '#b5ad7c'); oval(738, 236, 13, 3, '#8f8a80'); poly([[728, 235], [747, 234], [742, 227], [733, 226]], '#a08a58'); bowl(676, 229, 10, '#5f4a42', '#b5ad7c', 5); person('grey', 636, 238, { sit: 1, seat: 9, legs: 'cross', lean: 0.24, nod: 0.16, h1: hand(e, 38, -14), h2: [24, -14] });
          if (e > 0.25) { const [hx, hy] = hand(e, 38, -14); oval(636 + hx + 3, 238 + hy - 3, 3.4, 2.6, '#b5ad7c'); } for (let n = 0; n < 3; n++) { g.beginPath(); for (let q = 0; q <= 14; q++) { const y = 206 - q * 3.6, x = 690 + n * 10 + Math.sin(q * 0.6 + now * 1.4 + n) * 4; q ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = 'rgba(186,190,110,.6)'; g.lineWidth = 2.2; g.stroke(); }
          for (let n = 0; n < 6; n++) { const x = 698 + Math.sin(now * (2.1 + n * 0.3) + n * 2) * (14 + n * 2), y = 196 + Math.sin(now * (3 + n * 0.2) + n) * 11; oval(x, y, 1.8, 1.5, '#1e1a1e'); oval(x - 1.6, y - 1.6, 1.7, 0.9, 'rgba(230,236,244,.8)'); oval(x + 1.6, y - 1.6, 1.7, 0.9, 'rgba(230,236,244,.8)'); } }
      });
    },
    /** 三个院子，三堆祭火。serve 白衣人把饭分给孩子；leave 祭司和孩子走开 */
    yards({ s, now, p }) {
      const v = cam(p, now), k = p.serve, l = p.leave; wash(['#4f6fa4', '#c79a94', '#f8cf8c']); lens(v, 0.15, () => { glow(420, 90, 150, 0.8, '255,232,170'); oval(420, 90, 22, 22, '#fff0c4'); }); hills(v, now, '#a58a94', '#8a8a74');
      lens(v, 1, () => {
        flat(228, '#a98458'); const wall = (x, c, d) => { box(x - 6, 184, 12, 54, c); box(x - 8, 180, 16, 6, d); };
        // 干净的小院：火坛、柴、勺
        house(-10, 230, 1, 0); box(-70, 228, 330, 12, '#c9a06c'); wall(262, '#d9c69c', '#b98a4c');
        for (let n = 0; n < 3; n++) box(114 - 19 - n * 6, 206 + n * 9, 38 + n * 12, 9, ['#b0603f', '#94503a', '#7a4030'][n]); const f = 1 - 0.75 * k; blaze(114, 207, 32, 40 * f, now);
        const pour = 0.5 + 0.5 * Math.sin(now * 1.5);
        if (k < 0.99) fade(1 - k, () => { person('white', 46, 240, { sit: 1, seat: 12, lean: 0.22, nod: 0.08, h1: [38, -40 - pour * 5], h2: [27, -32] }); limb([[78, 204], [108, 188 + pour * 4]], '#c9975a', 3.6); oval(109, 189 + pour * 4, 6, 3.6, '#e0b060'); if (pour > 0.45) limb([[112, 192 + pour * 4], [114, 204]], '#ffe08a', 2.4); });
        for (let n = 0; n < 3; n++) box(142, 234 - n * 5, 24, 4, n % 2 ? '#8a5636' : '#a86f42', 2);
        fade(k, () => { person('white', 156, 242, { lean: 0.3, nod: 0.24, h1: [35, -46], h2: [30, -44] }); bowl(196, 196, 9, '#b06a3c', '#fffaf0', 6); });
        person('child', 212 - k * 0, 243, { k: 0.72, face: -1, h1: k > 0.05 ? [16 + k * 6, -58] : null, h2: k > 0.05 ? [12 + k * 6, -56] : null }); person('child', 236, 247, { k: 0.62, face: -1, h1: k > 0.05 ? [18, -56] : null });
        // 高过屋顶的火堆、鼓手、客人
        house(330, 230, 0.92, 1); const X = 440; for (let n = 0; n < 5; n++) box(X - 34 - n * 5, 190 + n * 9, 68 + n * 10, 9, n % 2 ? '#8a4838' : '#a55a42'); for (let r = 0; r < 4; r++) for (let n = 0; n < 4 - (r > 2 ? 1 : 0); n++) box(X - 32 + n * 17 + (r > 2 ? 8 : 0), 182 - r * 8, 15, 7, n % 2 ? '#6b4030' : '#7d4a34', 3); blaze(X, 178, 104, 205, now);
        box(364, 214, 32, 24, '#94503a'); person('red', 382, 214, { k: 1.02, face: Math.sin(now * 0.8) > 0.3 ? 1 : -1, lean: 0.04, h1: Math.sin(now * 0.8) > 0.3 ? [35, -62] : [-20, -56], h2: Math.sin(now * 0.8) > 0.3 ? [16, -52] : [-34, -62] }); limb([[404, 156], [424, 150]], '#ffcf5a', 4); limb([[424, 152], [426, 166]], '#ffe08a', 3);
        for (const [w, x, y, fc] of [['woman', 292, 246, 1], ['man', 318, 252, 1], ['farmer', 344, 256, 1], ['noble', 492, 248, -1], ['woman2', 518, 254, -1], ['smith', 548, 248, -1]]) person(w, x, y, { k: 0.86, face: fc, h1: [22, -62 - 3 * Math.sin(now * 3 + x)], h2: [18, -58] });
        for (const [x, fc] of [[262, 1], [578, -1]]) { const b = Math.abs(Math.sin(now * 5 + x)); person('priest', x, 260, { k: 0.86, face: fc, h1: [24, -42 - b * 9], h2: [26, -34 - (1 - b) * 9] }); put(x + fc * 26, 224, 1, () => { box(-12, -11, 24, 24, '#b8433a', 5); oval(0, -11, 12, 4.4, '#f3e2c0'); limb([[-10, -6], [0, 11], [10, -6]], '#f4cf7d', 1.4); }); }
        // 快灭的火，靠着墙睡着的人
        wall(624, '#746a64', '#5d5450'); house(690, 230, 1, 2); for (let n = 0; n < 2; n++) box(764 - 19 - n * 6, 218 + n * 9, 38 + n * 12, 9, ['#7d6a60', '#66564e'][n]); for (const r of [-0.35, 0.2, 0.6]) put(764, 214, 1, () => box(-17, -3, 34, 6, '#4a3d38', 3), r); glow(764, 213, 13, 0.6, '255,130,70'); oval(764, 214, 4, 2, '#e8602c'); steam(766, 210, now, 2, '120,112,118', 0.5, 90);
        const nap = ramp(l, 0.2, 0.9); person('grey', 712, 242, { sit: 1, seat: 10, lean: lerp(0.1, -0.34, nap), nod: lerp(0.4, 0.95, nap), breath: Math.sin(now * 1.1) * 1.2, h1: [22, -14], h2: [16, -12] }); limb([[736, 238], [762, 233]], '#8f7450', 3); oval(765, 233, 6, 3, '#8f7450');
        const px = lerp(812, 908, l); person('priest', px, 244, { face: l > 0.05 ? 1 : -1, step: l > 0.02 && l < 0.98 ? now * 6 : null, nod: 0.3 * l + 0.08, h1: l > 0.05 ? [17, -46] : [24, -50], h2: [-2, -40] }); for (const [d, q] of [[840, 0.72], [866, 0.62]]) person('child', d + l * 6, 250, { k: q, face: l > 0.05 ? 1 : -1, nod: 0.35 * l, step: l > 0.02 && l < 0.98 ? now * 7 + d : null }); wall(930, '#746a64', '#5d5450');
      });
    },
    /** 白衣人的傍晚：老师和蚂蚁；丢了牛的邻居；一个人坐着 */
    walk({ now, p }) {
      const v = cam(p, now); wash(['#4d5a94', '#c98a92', '#f9c27c']); lens(v, 0.15, () => { glow(280, 160, 160, 0.85, '255,220,150'); oval(280, 160, 24, 24, '#ffeab8'); }); hills(v, now, '#8f7490', '#6f7a70');
      lens(v, 1, () => {
        flat(226, '#77804f'); poly([[-1500, 236], [640, 238], [900, 250], [1900, 250], [1900, 290], [-1500, 290]], '#c99a66');
        // 老师；一队蚂蚁
        tree(-20, 230, 1.5, '#5c8a58', '#497248'); person('elder', 156, 244, { face: -1, lean: 0.1, nod: 0.24, h1: [28, -58], h2: [2, -40] }); limb([[168, 244], [168, 168]], '#8a5a34', 3.6); person('white', 98, 244, { sit: 1, seat: 14, lean: 0.92, nod: 0.3, h1: [48, -7], h2: [44, -6] });
        for (let n = 0; n < 15; n++) { const u = mod(n / 15 + now * 0.025), x = 50 + u * 120, y = 258 + Math.sin(u * 9) * 2.6; oval(x, y, 2, 1.3, '#2a1a1c'); oval(x + 2.8, y - 0.4, 1.3, 1.1, '#2a1a1c'); limb([[x - 1, y + 2], [x + 1, y - 2]], '#2a1a1c', 0.6); }
        // 邻居喊牛
        poly([[560, 226], [640, 222], [760, 224], [760, 236], [560, 236]], '#5b94ac'); person('farmer', 356, 246, { lean: -0.06, h1: [18, -98 + Math.sin(now * 6) * 4], h2: [-14, -96 - Math.sin(now * 6) * 4], step: now * 5 }); person('white', 424, 246, { face: 1, h1: [39, -70], h2: [-5, -40] }); cow(560, 236, 0.72, -1); for (const x of [520, 532, 596, 606]) limb([[x, 236], [x + 3, 218]], '#8aa05c', 2.4);
        // 树下
        for (let n = 0; n < 4; n++) { const x = 640 + mod(now * 0.02 + n * 0.09) * 260, y = 84 + n * 7, w = Math.sin(now * 5 + n) * 3; limb([[x - 6, y - w], [x, y], [x + 6, y - w]], '#4d3f5e', 1.6); }
        tree(812, 246, 1.9, '#4f7d5a', '#3e6749'); glow(766, 206, 70, 0.55, '255,240,190'); person('white', 766, 248, { sit: 1, seat: 10, legs: 'cross', nod: 0.06, breath: Math.sin(now * 0.9) * 1, h1: [21, -14], h2: [16, -13] }); for (let n = 0; n < 5; n++) { const u = mod(now * 0.07 + RN[n]); oval(790 + RN[n + 9] * 90 - 40 + Math.sin(now + n) * 8, 120 + u * 126, 3.4, 1.7, '#d9b45a'); }
      });
    },
    /** 路口的台子：off 0 围满了人，1 天黑，人散了，他也下来走了 */
    stage({ now, p }) {
      const v = cam(p, now), o = p.off, d = ramp(o, 0, 0.5), gone = ramp(o, 0.1, 0.55), down = ramp(o, 0.45, 1);
      wash([rgb([92, 82, 142], [15, 14, 42], d), rgb([222, 128, 104], [42, 36, 84], d), rgb([252, 204, 130], [92, 68, 116], d)]); lens(v, 0.15, () => stars(d, now)); hills(v, now, rgb([150, 96, 110], [40, 34, 72], d), rgb([124, 90, 90], [34, 30, 60], d));
      lens(v, 1, () => {
        flat(226, rgb([156, 112, 80], [58, 46, 72], d)); for (let n = 0; n < 6; n++) { const x = [-110, -40, 420, 490, 560, -190][n]; house(x, 226, 0.6, n % 2 ? 0 : 2, d, 0, 0.18 + d * 0.35); }
        limb([[132, 236], [132, 70]], '#8a4b2a', 4); limb([[268, 236], [268, 70]], '#8a4b2a', 4); poly([[116, 74], [284, 74], [262, 48], [138, 48]], '#c8302a'); for (let n = 0; n < 8; n++) poly([[118 + n * 21, 74], [138 + n * 21, 74], [128 + n * 21, 86]], n % 2 ? '#f0b451' : '#c8302a');
        box(118, 190, 164, 48, '#94503a'); box(112, 184, 176, 9, '#f0b451'); for (let n = 0; n < 6; n++) box(128 + n * 26, 200, 14, 28, '#7a4030', 2);
        if (down < 0.55) { person('red', 200, 184, { k: 1.06, sit: 1, seat: 11, legs: 'cross', nod: d > 0.5 ? Math.sin(now * 2.2) * 0.3 : -0.06, face: d > 0.5 && Math.sin(now * 2.2) < 0 ? -1 : 1, a: 1 - ramp(down, 0.3, 0.55), h1: [20, -16], h2: [15, -14] }); fade(1 - ramp(down, 0.3, 0.55), () => { for (let r = 0; r < 4; r++) for (let n = 0; n <= 10; n++) { const t = Math.PI * (n / 10); oval(197 - Math.cos(t) * (11 + r * 1.6), 134 + r * 4 + Math.sin(t) * (12 + r * 5), 2.7, 2.7, ['#f6a53a', '#fbe6b0', '#e8736a', '#ffd34e'][r]); } }); }
        else { const w = ramp(down, 0.55, 1); person('red', lerp(300, 356, w), 246, { k: 1.06, step: w < 0.98 ? now * 7 : null, lean: 0.14, nod: 0.1, h1: [16, -48], a: ramp(down, 0.55, 0.7) }); for (let n = 0; n < 9; n++) oval(160 + n * 9, 182 - (n % 2) * 2.4, 3, 2.6, ['#f6a53a', '#fbe6b0', '#e8736a'][n % 3]); }
        if (gone < 0.99) fade(1 - ramp(gone, 0.5, 1), () => [['woman', 74, 1], ['man', 44, 1], ['farmer', 104, 1], ['woman2', 330, -1], ['smith', 362, -1], ['child', 304, -1]].forEach(([w, x, f], i) => { const out = gone > 0.02, X = x - f * gone * 90; person(w, X, 248 + (i % 3) * 5, { k: w === 'child' ? 0.7 : 0.94, face: out ? -f : f, step: out ? now * 7 + i : null, h1: out ? null : [26, -72 - 4 * Math.sin(now * 3 + i)], h2: out ? null : [22, -64] }); }));
        if (gone < 0.05) for (let n = 0; n < 6; n++) { const u = mod(now * 0.3 + n / 6), f = n % 2 ? 1 : -1; oval(200 + f * lerp(110, 12, u), 184 - Math.sin(Math.PI * u) * 60 - u * 24, 3, 3, n % 3 ? '#ffd34e' : '#e8736a'); }
      });
    },
    /** 夜里，举着石头站在邻居墙外 */
    stone({ now, p }) {
      const v = cam(p, now), h = p.heavy; wash(['#0f1030', '#252654', '#4c4274']); lens(v, 0.15, () => { stars(0.9, now); moon(90, 40, 15); }); hills(v, now, '#26264e', '#1f2244');
      lens(v, 1, () => {
        flat(228, '#33304a'); box(236, 74, 220, 160, '#7d6a6c'); poly([[214, 80], [256, 30], [440, 30], [480, 80]], '#544650'); limb([[214, 80], [480, 80]], '#3f3540', 5);
        box(272, 108, 84, 62, '#4c3f48', 3); box(277, 113, 74, 52, '#ffd48a', 2); glow(314, 142, 110, 0.6); g.save(); g.beginPath(); g.rect(277, 113, 74, 52); g.clip(); person('farmer', 290, 190, { k: 0.62, h1: [22, -56] }); person('woman', 338, 190, { k: 0.62, face: -1, h1: [22 + 3 * Math.sin(now * 2), -58] }); person('child', 316, 188, { k: 0.46 }); box(277, 156, 74, 12, '#8a5636'); steam(328, 156, now, 2, '255,255,250', 0.4, 22); g.restore(); limb([[314, 113], [314, 165]], '#4c3f48', 0.01); poly([[277, 165], [351, 165], [300, 236], [190, 236]], 'rgba(255,212,138,.13)');
        box(196, 188, 300, 48, '#5f5560'); box(190, 182, 312, 8, '#7d7280'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) limb([[204 + n * 32 + (r % 2) * 15, 198 + r * 14], [222 + n * 32 + (r % 2) * 15, 198 + r * 14]], '#4c4450', 1.6);
        const j = Math.sin(now * 17) * (0.6 + h * 1.4), sink = h * 11, x = 138; person('grey', x, 246, { k: 1.08, lean: 0.06 + h * 0.06, nod: 0.06 + h * 0.2, h1: [15 + j * 0.4, -112 + sink], h2: [-10 + j * 0.4, -112 + sink] }); const y = 246 - (127 - sink) * 1.08; put(x + 4 + j * 0.5, y + 1, 1.15, () => { poly([[-30, 6], [-26, -14], [-8, -24], [16, -21], [31, -8], [28, 8], [4, 13], [-18, 12]], '#8c8894'); poly([[-26, -14], [-8, -24], [16, -21], [6, -12], [-14, -8]], '#aaa6b2'); limb([[6, -12], [12, 2]], '#6d6976', 1.6); });
        if (h > 0.3) for (let n = 0; n < 4; n++) { const u = mod(now * 0.7 + n / 4); oval(x + (n % 2 ? 24 : -14), 150 + u * 40, 1.7, 2.8, `rgba(190,220,250,${0.8 * (1 - u)})`); }
      });
    },
    /** 雨夜，三扇门。open 白衣人开门；coin 红头巾松手给出一个小钱；toss 灰毯子把米扔出去 */
    gifts({ s, now, p, B }) {
      const v = cam(p, now), o = p.open; wash(['#10122e', '#232a54', '#3d4570']); hills(v, now, '#262c54', '#20274a');
      lens(v, 1, () => {
        flat(228, '#363b56'); poly([[-1500, 242], [1900, 242], [1900, 300], [-1500, 300]], '#474a68'); for (let n = 0; n < 22; n++) { const u = mod(now * 1.3 + RN[n]), x = -60 + n * 46; g.beginPath(); g.ellipse(x, 256 + RN[n + 50] * 24, u * 11, u * 3, 0, 0, TAU); g.strokeStyle = `rgba(190,210,240,${0.5 * (1 - u)})`; g.lineWidth = 1.2; g.stroke(); }
        // 第一家
        house(70, 238, 1.35, 0, 1, o); if (o > 0.02) poly([[52, 238], [90, 238], [150, 292], [40, 292]], `rgba(255,212,138,${0.25 * o})`); if (o < 0.98) glow(70, 238, 30, 0.4 * (1 - o)); const kn = Math.max(0, Math.sin(now * 7)) * 5;
        fade(ramp(o, 0.25, 0.7), () => person('white', 82, 246, { lean: 0.16, nod: 0.16, h1: [34, -52], h2: [30, -50] })); person('old', lerp(116, 152, o), 250, { face: -1, k: 0.96, lean: 0.16 + 0.12 * o, nod: 0.12, h1: o < 0.3 ? [28 + kn, -62] : [32, -46], h2: o < 0.3 ? [4, -46] : [27, -44] }); fade(ramp(o, 0.4, 0.8), () => { bowl(119, 196, 9.4, '#b06a3c', '#fffaf0', 6); steam(119, 190, now, 5, '255,250,238', 0.55, 34); }); { const x = lerp(132, 164, o); limb([[x, 250], [x + 2, 174]], '#9a7148', 3.4); }
        // 第二家
        house(400, 238, 1.12, 1, 1, 1); for (const x of [322, 478]) fade(x < 400 ? 1 - p.coin : 1, () => { limb([[x, 240], [x, 188]], '#c98a3c', 3); oil(x, 188, 1.1, now); });
        tusker(612, 252, 1.45, '#6b6f8c', -1); person('noble', 520, 250, { k: 1.06, face: -1, h1: [26, -56], h2: [22, -52], nod: 0.04 }); const c = p.coin;
        if (c < 0.98) fade(1 - c, () => { person('red', 440, 249, { k: 1.04, lean: 0.26, nod: 0.1, h1: [40, -56], h2: [36, -54] }); box(464, 184, 34, 8, '#e0559a', 3); box(466, 178, 30, 7, '#f27ab4', 3); limb([[468, 192], [466, 212]], '#e0559a', 9); limb([[492, 192], [494, 210]], '#c9427f', 8); for (let n = 0; n < 3; n++) oval(472 + n * 9, 188, 1.8, 1.8, '#ffe08a'); });
        fade(c, () => { person('red', 368, 249, { k: 1.04, face: -1, lean: -0.12, nod: -0.05, h1: [36, -50], h2: [-8, -44] }); const u = c > 0.9 ? cl((s - 4.2) / 1.1) : 0, y = lerp(202, 211, u * u); person('beggar', 296, 252, { k: 0.96, lean: 0.2, nod: -0.06, h1: [34, -38], h2: [29, -37] }); oval(330, y, 5.4, 3.6, '#c98427'); oval(330, y - 0.8, 4, 2.4, '#ffe08a'); });
        // 第三家
        house(734, 238, 1.2, 2, 0.35, p.toss > 0.02 ? 1 : 0); const t = p.toss, u = ramp(s, 1.2, 2.6) * (t > 0.02 ? 1 : 0); person('grey', 748, 249, { lean: lerp(-0.1, 0.24, u), h1: mix([20, -70], [38, -58], u), h2: [18, -44], nod: u > 0.9 ? -0.1 : 0.05, face: 1 });
        tree(908, 238, 1.5, '#2f4a56', '#273d4a'); oil(868, 250, 1.2, now); person('thug', 842, 256, { k: 0.94, sit: 1, seat: 10, lean: 0.26, nod: 0.2, h1: [30, -18], legs: 'cross' }); person('smith', 904, 256, { k: 0.94, face: -1, sit: 1, seat: 10, lean: 0.24, nod: 0.2, h1: [30 + 4 * Math.sin(now * 5), -20], legs: 'cross' }); for (const [a, b] of [[872, 254], [880, 257]]) put(a, b, 1, () => { box(-3, -3, 6, 6, '#fbf5e6', 1); oval(0, 0, 1, 1, '#4a2320'); }, a);
        if (t > 0.02) { const X = lerp(768, 822, u), Y = 178 + u * 78 - Math.sin(Math.PI * u) * 34; for (let n = 0; n < 46; n++) { const q = cl((u - 0.25 - RN[n] * 0.35) * 2.2); if (q > 0) { const sx = lerp(768, 822, 0.25 + RN[n] * 0.5); oval(lerp(sx, 784 + RN[n + 60] * 76, q), lerp(170, 256 + RN[n + 120] * 9, q * q), 1.9, 1.2, '#fffaf0'); } } put(X, Y, 1, () => { oval(0, 0, 13, 10, '#b59a6a'); poly([[9, -5], [21, -9], [20, 5], [9, 4]], '#9c8254'); }, u * 2.6); }
      });
      rain(1, now);
    },
    /** 很古的时候：一束光落下来，照出三样东西：祭司、贝叶经、祭火 */
    origin({ s, now, p }) {
      const v = cam(p, now); wash(['#090a22', '#17184a', '#3a2f6a']); lens(v, 0.15, () => stars(1, now)); lens(v, 0.4, () => ridge(216, 34, '#1d1c46', 0.012, 1));
      lens(v, 1, () => {
        flat(228, '#28244c'); const at = [88, 200, 312], on = at.map((_, i) => ramp(s, 1.2 + i * 1.7, 2.8 + i * 1.7)); glow(200, 28, 150, 0.8, '255,232,180'); at.forEach((x, i) => { poly([[196, 20], [204, 20], [x + 44, 234], [x - 44, 234]], `rgba(255,226,160,${0.17 * on[i]})`); fade(on[i], () => glow(x, 200, 70, 0.4)); }); glow(200, 26, 50, 0.95, '255,248,224');
        fade(0.12 + 0.88 * on[0], () => { person('elder', 62, 240, { sit: 1, seat: 10, legs: 'cross', h1: [22, -46], h2: [20, -44] }); person('priest', 114, 244, { sit: 1, seat: 10, legs: 'cross', face: -1, h1: [22, -46], h2: [20, -44] }); });
        fade(0.12 + 0.88 * on[1], () => { limb([[174, 240], [222, 208]], '#8a5636', 5); limb([[226, 240], [178, 208]], '#8a5636', 5); for (let n = 0; n < 6; n++) box(162 - n * 0.4, 205 - n * 3.4, 76, 2.8, n % 2 ? '#e8d3a0' : '#f8ecc8', 1); box(160, 184, 80, 4, '#a5563c', 1); for (const x of [180, 220]) { limb([[x, 183], [x, 208]], '#c8302a', 1.8); } });
        fade(0.12 + 0.88 * on[2], () => { for (let n = 0; n < 3; n++) box(312 - 20 - n * 6, 212 + n * 9, 40 + n * 12, 9, ['#b0603f', '#94503a', '#7a4030'][n]); }); blaze(312, 213, 34, 46 * on[2], now);
        for (let n = 0; n < 24; n++) { const u = mod(now * 0.07 + RN[n]); oval(200 + (RN[n + 30] - 0.5) * (20 + u * 280), 26 + u * 200, 1.3, 1.3, `rgba(255,240,200,${0.8 * Math.sin(Math.PI * u)})`); }
      });
    },
    /** 他的院子。平时：天亮，念一声，光顺着地面铺开；days：花开、下雨、天冷，火一直在 */
    home({ s, now, p, B }) {
      const d = B.p.days ? 1 : 0, y = d > 0.02 ? ramp(s, 2.6, 3.6) + ramp(s, 5.6, 6.6) : 0, wet = d > 0.02 ? 1 - cl(Math.abs(y - 1) * 1.6) : 0, cold = d > 0.02 ? cl(y - 1) : 0, hum = d > 0.02 ? 1 : ramp(s, 1.5, 6), v = cam(p, now);
      const top = rgb([84, 104, 164], wet > cold ? [66, 78, 104] : [120, 136, 164], Math.max(wet, cold)), low = rgb([250, 206, 146], wet > cold ? [138, 150, 164] : [222, 226, 232], Math.max(wet, cold));
      wash([d > 0.02 ? top : rgb([26, 26, 66], [96, 108, 170], hum), d > 0.02 ? low : rgb([92, 66, 112], [252, 210, 146], hum)], -100, 220); lens(v, 0.15, () => { if (d <= 0.02) stars(1 - hum, now); fade(1 - Math.max(wet, cold), () => glow(320, 190, 160, 0.3 + 0.6 * hum, '255,232,170')); }); hills(v, now, rgb(d > 0.02 ? [126, 122, 136] : [70, 58, 96], cold > wet ? [176, 184, 198] : [130, 118, 136], d > 0.02 ? cold : hum), rgb(d > 0.02 ? [104, 128, 100] : [56, 52, 82], cold > wet ? [150, 160, 170] : [104, 124, 100], d > 0.02 ? cold : hum));
      lens(v, 1, () => {
        flat(228, rgb(d > 0.02 ? [140, 138, 88] : [74, 64, 78], cold ? [168, 164, 150] : [146, 138, 92], d > 0.02 ? cold : hum)); house(46, 232, 1.15, 0, d > 0.02 ? 0 : 1 - hum, 0, d > 0.02 ? 0 : 0.35 * (1 - hum));
        // 声音：一层暖光贴着地面往两边铺
        if (d <= 0.02) { const w = hum * 620; const q = g.createLinearGradient(222 - w, 0, 222 + w, 0); q.addColorStop(0, 'rgba(255,222,150,0)'); q.addColorStop(0.5, `rgba(255,222,150,${0.55 * hum})`); q.addColorStop(1, 'rgba(255,222,150,0)'); g.fillStyle = q; g.fillRect(222 - w, 226, w * 2, 26); }
        // 树：开花 → 雨里浓绿 → 光秃
        const leaf = 1 - ramp(cold, 0.2, 0.9); put(352, 234, 1.6, () => { poly([[-7, 0], [-4, -50], [5, -50], [9, 0]], '#5d3d33'); for (const [a, b] of [[-26, -76], [28, -78], [0, -92], [-14, -88], [15, -90]]) limb([[0, -46], [a * 0.6, b * 0.82], [a, b]], '#5d3d33', 3.4); fade(leaf, () => { for (const [a, b, r] of [[-24, -72, 23], [26, -74, 22], [0, -92, 28], [-14, -78, 21], [16, -80, 20]]) oval(a, b, r * 1.12, r, rgb([98, 150, 92], [58, 116, 80], wet)); fade(1 - wet, () => { for (let n = 0; n < 30; n++) { const t = RN[n] * TAU, r = Math.sqrt(RN[n + 40]) * 40; oval(Math.cos(t) * r * 1.15, -80 + Math.sin(t) * r * 0.8, 3.6, 3.2, n % 3 ? '#fbc4d2' : '#fff0f2'); } }); }); });
        if (d > 0.02 && y < 0.6) for (let n = 0; n < 9; n++) { const u = mod(now * 0.1 + RN[n]); oval(290 + RN[n + 9] * 130 + Math.sin(now + n) * 9, 110 + u * 130, 3, 1.8, '#fbc4d2'); }
        // 火坛与棚
        for (const x of [168, 276]) limb([[x, 238], [x, 142]], '#8a5636', 4); poly([[150, 146], [168, 126], [276, 126], [294, 146]], '#b98a4c'); limb([[150, 146], [294, 146]], '#8f6634', 3);
        for (let n = 0; n < 3; n++) box(250 - 17 - n * 5, 212 + n * 9, 34 + n * 10, 9, ['#b0603f', '#94503a', '#7a4030'][n]); blaze(250, 213, 28, 24 + 12 * hum, now);
        const f = d > 0.02 ? 0.5 + 0.5 * Math.sin(now * 1.4) : 0; person(  'white', 196, 243, { sit: 1, seat: 11, legs: d > 0.02 ? 'front' : 'cross', lean: 0.06 + 0.14 * d, nod: d > 0.02 ? 0.12 : -0.05, breath: Math.sin(now * 0.9) * 1.1, h1: d > 0.02 ? [36, -38 - f * 6] : [21, -15], h2: d > 0.02 ? [28, -32] : [16, -14] }); if (d > 0.02) limb([[224, 203 - f * 5], [246, 199 - f * 2]], '#8a5636', 4.4);
        if (cold > 0.05) { fade(cold, () => { for (let n = 0; n < 7; n++) oval(-60 + n * 90 + Math.sin(now * 0.2 + n) * 20, 214 + (n % 3) * 14, 90, 10, 'rgba(240,244,250,.3)'); const u = mod(now * 0.5); oval(214 + u * 16, 184 - u * 4, 3 + u * 5, 2 + u * 3, `rgba(250,252,255,${0.7 * (1 - u)})`); }); }
      });
      rain(wet, now);
    },
    /** 把一盏灯放到水上，松开手，它自己漂走 */
    drift({ s, now, p }) {
      const u = p.go, x = lerp(150, 330, u) + (u > 0 ? s * 5 : 0), v = { cx: lerp(136, x - 24, u), cy: lerp(176, 164, u), z: lerp(1.75, 1.25, u) }; wash(['#2a2c66', '#8a5a88', '#f0a480']); lens(v, 0.15, () => stars(0.4, now)); lens(v, 0.4, () => ridge(196, 26, '#6a4a78', 0.012, 4));
      lens(v, 1, () => {
        box(-1600, 204, 3600, 900, '#4a5a8e'); for (let n = 0; n < 34; n++) { const y = 210 + RN[n] * 90, X = -300 + RN[n + 40] * 1100 + Math.sin(now * 0.6 + n) * 8; limb([[X, y], [X + 16 + RN[n + 80] * 26, y]], n % 3 ? 'rgba(246,186,160,.4)' : 'rgba(150,170,214,.45)', 1.8); }
        poly([[-1600, 216], [-80, 214], [70, 220], [112, 232], [104, 252], [130, 300], [-1600, 700]], '#5f5648'); for (const X of [-40, -26, 20, 34]) limb([[X, 226], [X + 4 + Math.sin(now + X) * 2, 194]], '#7f8a58', 3);
        const let1 = p.go > 0.02 ? 1 : ramp(s, 2.4, 3.6), lx = p.go > 0.02 ? x : 142 + let1 * 8, ly = 238 + Math.sin(now * 1.6) * 1.4; person('white', 88, 242, { sit: 1, seat: 14, lean: lerp(0.62, 0.3, u), nod: 0.14, h1: mix([48, -9], [36, -26], Math.max(let1 * 0.55, u)), h2: mix([43, -8], [30, -24], Math.max(let1 * 0.55, u)) });
        oval(lx, ly + 9, 26, 4, 'rgba(255,214,140,.45)'); for (let n = 0; n < 4; n++) limb([[lx - 9 - n, ly + 14 + n * 8], [lx + 9 + n, ly + 14 + n * 8]], `rgba(255,226,160,${0.6 - n * 0.13})`, 2.4); g.beginPath(); g.moveTo(lx - 20, ly); g.quadraticCurveTo(lx, ly + 13, lx + 20, ly); g.quadraticCurveTo(lx, ly - 4, lx - 20, ly); g.fillStyle = '#4f8a52'; g.fill(); for (const q of [-9, 9]) oval(lx + q, ly, 3.4, 2.6, '#f6a53a'); oil(lx, ly, 0.95, now);
      });
    },
    /** 摆得满满的供桌，风一吹成了沙 */
    hollow({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 2, 6.6); wash(['#2a2140', '#5f3f5c', '#b5785c']); lens(v, 0.35, () => ridge(206, 26, '#4c3450', 0.012, 3));
      lens(v, 1, () => {
        flat(228, '#4f3a44'); const F = (x, f) => { const k = cl((t * 1.35 - (x - 70) / 260 * 1.0) * 3.4); fade(1 - k, () => put(k * 14, k * 3, 1, f)); };
        box(70, 192, 260, 7, '#7a5038', 2); for (const x of [80, 316]) box(x, 198, 8, 40, '#5f3c2c', 1); limb([[86, 224], [320, 224]], '#5f3c2c', 4);
        for (let n = 0; n < 13; n++) { const x = 76 + n * 20; F(x, () => box(x - 10, 196, 20.6, 40, n % 2 ? '#a5302b' : '#b83a32')); F(x, () => { box(x - 10, 190, 20.6, 7, '#f0b451'); poly([[x - 9, 197], [x + 9, 197], [x, 208]], '#f0b451'); }); }
        F(100, () => { oval(100, 186, 26, 5, '#f0b451'); for (const [a, b] of [[88, 180], [100, 179], [112, 180], [94, 171], [106, 171], [100, 163]]) oval(a, b, 6.6, 6.2, b < 175 ? '#f2a93b' : '#e8763a'); });
        F(158, () => { oval(158, 187, 24, 5, '#ffcf5a'); poly([[138, 185], [178, 185], [158, 150]], '#fffaf0'); }); F(212, () => { oval(212, 187, 25, 5, '#f0b451'); for (let n = 0; n < 11; n++) oval(194 + n * 3.6, 180 - (n % 3) * 6, 5, 4.6, ['#e8736a', '#fbd5de', '#ffd34e'][n % 3]); });
        F(268, () => { oval(268, 178, 23, 15, '#b59a6a'); poly([[256, 166], [280, 166], [276, 156], [260, 156]], '#9c8254'); limb([[258, 166], [278, 166]], '#c8302a', 2.4); }); F(318, () => { pot(318, 190, 16, '#ffcf5a', '#c98a3c'); for (let n = 0; n < 5; n++) oval(309 + n * 4.4, 165 - (n % 2) * 3, 4, 3, '#ffe08a'); });
        if (t > 0) for (let n = 0; n < 110; n++) { const x0 = 70 + RN[n] * 260, b = (t * 1.35 - (x0 - 70) / 260) * 1.6; if (b <= 0) continue; const q = cl(b * (0.55 + RN[n + 110] * 0.7)); if (q >= 1) continue; oval(x0 + q * q * 260, 164 + RN[n + 220] * 66 - Math.sin(q * 3) * 26 + Math.sin(now * 3 + n) * 3, 2 + RN[n + 330], 1.4, `rgba(${n % 2 ? '240,206,140' : '214,170,120'},${1 - q})`); }
        fade(ramp(t, 0.5, 1), () => { for (let n = 0; n < 9; n++) oval(90 + n * 30, 237, 26, 3.4, '#8f7058'); });
        for (let n = 0; n < 7; n++) { const u = mod(now * 0.5 + RN[n + 7]); limb([[-200 + u * 900, 110 + n * 20], [-140 + u * 900, 108 + n * 20]], `rgba(250,226,200,${0.22 * Math.sin(Math.PI * u) * (t > 0 ? 1 : 0.2)})`, 2); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
