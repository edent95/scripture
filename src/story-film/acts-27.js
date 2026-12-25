// 《使徒行传》第 27 章，「讲成故事」的写法：没有人听的那个囚犯，在十四天的风暴里成了全船的人都听的那一个；船碎了，人一个没少。
// 人物长相与布景在 bible-stage.js。p 里的 cx、cy、z 是镜头；m、act 是正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, barracks, prisoner } from './acts-stage.js';

const START = {
  quay: { cx: 220, cy: 130, z: 0.8, m: 0 },
  sidon: { cx: 230, cy: 140, z: 0.95, m: 1, x: 236 },
  myra: { cx: 160, cy: 110, z: 0.72, m: 3 },
  sail: { cx: 210, cy: 140, z: 1.1, storm: 0.12, dark: 0, night: 0, wind: 0, head: 0, land: 0, sail: 1, skiff: 0, band: 0 },
  blow: { cx: 200, cy: 140, z: 0.9, storm: 0.1, dark: 0, night: 0, wind: 0, head: 0, land: 1, sail: 1, skiff: 0, band: 0 },
  drift: { cx: 200, cy: 130, z: 0.9, storm: 1, dark: 1, night: 0, wind: 0.2, head: 0, land: 0, sail: 0.02, skiff: 0, band: 1 },
  anchor: { cx: 200, cy: 150, z: 1.1, storm: 0.45, dark: 1, night: 1, wind: 0, head: 0, land: 0, sail: 0.02, skiff: 0, band: 1, anch: 0 },
  deck: { cx: 200, cy: 150, z: 0.95, m: 0, act: 0 },
  gird: { cx: 200, cy: 130, z: 1, n: 0 },
  palms: { cx: 200, cy: 150, z: 1.2 },
  hold: { cx: 200, cy: 150, z: 0.9, m: 0, light: 0, all: 0 },
  holdLate: { cx: 214, cy: 150, z: 1.4, m: 3, light: 0, all: 0 },
  lead: { cx: 170, cy: 90, z: 1, floor: 262, drop: 0 },
  rope: { cx: 200, cy: 130, z: 1, cut: 0 },
  bread: { cx: 200, cy: 150, z: 1.1, br: 0 },
  bay: { cx: 260, cy: 140, z: 0.7, x: -80, hit: 0, broke: 0, swim: 0 },
  swim: { cx: 200, cy: 150, z: 1 },
  beach: { cx: 200, cy: 150, z: 1.1, out: 0, rain: 0, men: 0, m: 0 },
};
export const BEATS = chain(START, [
  ['码头上，囚犯排成一行', 'quay', 7, { cx: 230, cy: 142, z: 0.95 }],
  ['从被捕到现在，已经两年多了', 'quay', 8, { cx: 312, cy: 176, z: 2.3 }],
  ['押送他们的是一个百夫长', 'quay', 6, { cx: 400, cy: 160, z: 1.7 }],
  ['写书的人也在船上', 'deck', 8, { m: 20, cx: 226, cy: 176, z: 1.5 }],
  ['船在西顿靠岸', 'sidon', 7, { x: 350, cx: 345, cy: 158, z: 1.35 }],
  ['船要开的时候，保罗回来了', 'sidon', 6, { m: 2, x: 252, cx: 240, cy: 140, z: 0.95 }],
  ['风就顶着船头吹', 'sail', 7, { head: 1, storm: 0.24, land: 0.5, cx: 214, cy: 136, z: 1.25 }],
  ['我们换上一条从埃及来的大船', 'myra', 7, { cx: 190, cy: 128, z: 0.86 }],
  ['停进一个叫「佳澳」的小港', 'sail', 7, { head: 0.3, land: 1, storm: 0.1, sail: 0.4, cx: 230, cy: 120, z: 0.8 }],
  ['再晚一点，就没有船敢出海了', 'sail', 8, { head: 0, land: 1, storm: 0.14, dark: 0.55, sail: 0.05, cx: 200, cy: 84, z: 1.05 }],
  ['保罗走到犹流', 'deck', 8, { m: 0, act: 0, cx: 226, cy: 166, z: 1.35 }],
  ['多数人不同意', 'deck', 6, { m: 0, act: 1, cx: 190, cy: 150, z: 0.95 }],
  ['又想想这个囚犯', 'deck', 6, { m: 0, act: 2, cx: 224, cy: 164, z: 2 }],
  ['他信了舵手和船主', 'deck', 5, { m: 0, act: 3, cx: 170, cy: 158, z: 1.15 }],
  ['保罗没有再说什么', 'deck', 6, { m: 0, act: 4, cx: 330, cy: 164, z: 1.9 }],
  ['南风轻轻吹起来了', 'blow', 6, { cx: 206, cy: 118, z: 1.15 }],
  ['小艇拖在船尾，晃晃悠悠', 'blow', 6, { cx: 104, cy: 184, z: 2.1 }],
  ['一股狂风从岛上扑下来', 'blow', 7, { cx: 214, cy: 100, z: 0.82, dark: 1, wind: 1, storm: 0.75, sail: 0.5 }],
  ['舵手松开了手', 'deck', 6, { m: 3, cx: 60, cy: 164, z: 1.5 }],
  ['我们抓住绳子，把小艇拉了上来', 'deck', 7, { m: 1, cx: 120, cy: 176, z: 1.15 }],
  ['水手拿粗缆绳从船底兜过去', 'gird', 8, { n: 1, cx: 210, cy: 116, z: 1.2 }],
  ['南边是赛耳底', 'drift', 7, { cx: 206, cy: 134, z: 0.72 }],
  ['他们把货物抛进海里', 'deck', 7, { m: 2, cx: 330, cy: 166, z: 1.35 }],
  ['他们把船上的器具也扔了', 'deck', 7, { m: 7, cx: 300, cy: 150, z: 1 }],
  ['手上就没有事可以做了', 'palms', 6, { cx: 200, cy: 158, z: 1.4 }],
  ['白天没有太阳，夜里没有星星', 'drift', 7, { night: 1, storm: 1.2, cx: 200, cy: 104, z: 0.62 }],
  ['大家连饭都不想吃了', 'hold', 8, { cx: 150, cy: 180, z: 1.25 }],
  ['一天。又一天', 'hold', 7, { cx: 290, cy: 186, z: 1.6 }],
  ['有一个人站了起来', 'hold', 7, { m: 1, cx: 214, cy: 150, z: 1.05 }],
  ['舵手低下了头', 'hold', 5, { m: 1, cx: 106, cy: 186, z: 2.2 }],
  ['但现在我劝你们放心', 'hold', 7, { m: 1, cx: 220, cy: 158, z: 1.7 }],
  ['外面的浪还是那么高', 'drift', 5, { night: 0.4, storm: 1.25, cx: 206, cy: 160, z: 1.35 }],
  ['保罗说，就在昨夜', 'hold', 8, { m: 2, light: 1, cx: 230, cy: 150, z: 1.2 }],
  ['保罗，不要怕', 'hold', 9, { m: 2, light: 1, cx: 224, cy: 168, z: 2.1 }],
  ['所有同船的人。兵，水手', 'hold', 7, { m: 2, light: 1, all: 1, cx: 200, cy: 150, z: 0.8 }],
  ['所以各位，放心吧', 'holdLate', 7, { cx: 216, cy: 150, z: 2 }],
  ['坐下以前，他又加了一句', 'holdLate', 6, { cx: 190, cy: 156, z: 0.95 }],
  ['有个水手忽然不动了', 'deck', 7, { m: 4, cx: 330, cy: 160, z: 1.6 }],
  ['他们把拴着铅坠的绳子放下去', 'lead', 9, { floor: 196, drop: 1, cx: 214, cy: 140, z: 1 }],
  ['他们从船尾抛下四个锚', 'anchor', 8, { anch: 1, cx: 176, cy: 160, z: 1.05 }],
  ['几个水手把小艇放了下去', 'deck', 7, { m: 5, cx: 350, cy: 190, z: 1.2 }],
  ['没有一个人在搬锚', 'deck', 6, { m: 5, cx: 206, cy: 162, z: 1.35 }],
  ['保罗去找犹流和那些兵', 'deck', 6, { m: 6, cx: 170, cy: 162, z: 1.75 }],
  ['这一次，兵拔出刀', 'rope', 8, { cut: 1, cx: 214, cy: 140, z: 1.05 }],
  ['保罗在人中间走来走去', 'deck', 7, { m: 8, act: 0, cx: 196, cy: 172, z: 1.35 }],
  ['你们提心吊胆地等着', 'deck', 8, { m: 8, act: 1, cx: 214, cy: 160, z: 1.9 }],
  ['他拿起一个饼', 'bread', 7, { br: 1, cx: 200, cy: 150, z: 1.25 }],
  ['他先吃了起来', 'deck', 5, { m: 8, act: 2, cx: 216, cy: 150, z: 2.3 }],
  ['一个水手伸出手', 'deck', 7, { m: 8, act: 3, cx: 170, cy: 182, z: 1.6 }],
  ['船上一共二百七十六人', 'deck', 7, { m: 8, act: 3, cx: 206, cy: 120, z: 0.68 }],
  ['他们把麦子全抛进海里', 'deck', 7, { m: 9, cx: 350, cy: 176, z: 1.25 }],
  ['可是看得见一个海湾', 'bay', 7, { x: 92, cx: 246, cy: 146, z: 0.82 }],
  ['他们砍掉锚，松开舵', 'bay', 7, { x: 176, cx: 180, cy: 150, z: 1.25 }],
  ['船底猛地一震，搁浅了', 'bay', 6, { x: 236, hit: 1, cx: 250, cy: 168, z: 1.7 }],
  ['船尾一块一块散开了', 'bay', 7, { x: 236, hit: 1, broke: 1, cx: 190, cy: 164, z: 1.45 }],
  ['兵拔出了刀，打算把囚犯都杀掉', 'deck', 7, { m: 10, act: 0, cx: 200, cy: 156, z: 1.1 }],
  ['犹流挡在前面', 'deck', 6, { m: 10, act: 1, cx: 214, cy: 160, z: 1.7 }],
  ['会游水的，先跳', 'bay', 8, { x: 236, hit: 1, broke: 1, swim: 1, cx: 300, cy: 176, z: 1.6 }],
  ['浪把人举起来，又放下去', 'swim', 8, { cx: 204, cy: 152, z: 1.3 }],
  ['一个人爬上沙滩', 'beach', 8, { out: 1, cx: 220, cy: 168, z: 1.3 }],
  ['二百七十六。', 'beach', 6, { out: 1, m: 1, cx: 210, cy: 140, z: 0.76 }],
  ['船没有了', 'beach', 7, { out: 1, m: 1, cx: 190, cy: 128, z: 1.6 }],
  ['雨下起来了，很冷', 'beach', 8, { out: 1, m: 2, rain: 1, men: 1, cx: 350, cy: 158, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...ACTS_FOLK, mate: ACTS_FOLK.aristarchus,
    pilot: { skin: '#94603d', hair: '#d8d0c2', top: '#3f6f8f', edge: '#e8cf9a', cloth: '#6a5a48', shade: '#524536', sash: '#e0a85a', beard: '#d8d0c2' },
    owner: { skin: '#b07850', hair: '#241a1a', top: '#5c4a7f', edge: '#f4cf7d', cloth: '#5c4a7f', shade: '#453661', sash: '#f0b451', gown: 1, beard: '#241a1a', turban: '#d98a3c' },
    sailor3: { skin: '#7d4d34', hair: '#1d1518', top: '#a8643e', edge: '#e8cf9a', cloth: '#5a4a3e', shade: '#463a30', sash: '#e0a85a' },
    con1: { skin: '#9a623f', hair: '#1d1518', top: '#8a8272', edge: '#a89f8c', cloth: '#8a8272', shade: '#6c6558', sash: '#5a5348', gown: 1 },
    con2: { skin: '#a86f48', hair: '#6a5a4a', top: '#7a7a70', edge: '#a89f8c', cloth: '#7a7a70', shade: '#5f5f57', sash: '#5a5348', gown: 1, beard: '#6a5a4a' },
  });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, oil, cam, flat, sky, above, house, palm, jar, rain } = S;
  const A = actsStage(S, K), { roman } = barracks(S, A, K), chained = prisoner(S, A);
  const person = (who, x, y, o) => (who === 'julius' ? roman('julius', x, y, o) : who === 'soldier' ? roman('legion', x, y, o) : S.person(who, x, y, o));
  const seaAt = S.seaY, sea = S.sea;
  const about = (x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); g.translate(-x, -y); f(); g.restore(); };
  const wrap = (x) => ((x % 1) + 1) % 1;
  const curve = (a, c, b, col, w) => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
  /** 两点之间垂下来的锁链 */
  const links = (a, b, sag, n, w = 1.6) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * sag; g.beginPath(); g.ellipse(x, y, w * 1.5, w, i % 2 ? 0.9 : -0.5, 0, TAU); g.strokeStyle = '#8a8f99'; g.lineWidth = w * 0.62; g.stroke(); } };
  /** 手上有锁链的人（保罗、囚犯）。画法和 21–28 章共用 */
  const bound = (who, x, y, o = {}) => chained(x, y, { k: 1, ...o, who });
  const paul = (x, y, o) => bound('paulold', x, y, o);
  const sword = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -34]], '#dfe6ea', 3.4); limb([[-5, 0], [5, 0]], '#d0a850', 2.6); limb([[0, 0], [0, 7]], '#5a3a2a', 3.4); }, rot);
  const sack = (x, y, k = 1, c = '#c9a871') => put(x, y, k, () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-19, -18, -7, -29); g.lineTo(7, -29); g.quadraticCurveTo(19, -18, 13, 0); g.closePath(); g.fillStyle = c; g.fill(); limb([[-7, -28], [7, -28]], '#7a5a3a', 2.6); limb([[-7, -28], [-10, -35]], c, 4); limb([[7, -28], [10, -35]], c, 4); limb([[-6, -20], [-8, -6]], '#a88a58', 1.6); });
  const mite = (x, y, k, c, d = '#8f5a3a') => { box(x - 2.4 * k, y - 11 * k, 4.8 * k, 11 * k, c, 2 * k); oval(x, y - 13.4 * k, 2.4 * k, 2.6 * k, d); };
  const clouds = (now, a = 1, night = 0) => lens(NOW, 0.2, () => { for (let n = 0; n < 12; n++) oval(-380 + n * 118 + Math.sin(now * 0.3 + n) * 14, -12 + (n % 3) * 25, 112, 31, n % 2 ? (night ? `rgba(14,18,28,${a})` : `rgba(26,33,45,${a})`) : (night ? `rgba(20,25,38,${a})` : `rgba(35,44,58,${a})`)); });
  /** 白天的云：两种颜色，不透明 */
  const banks = (now, c, d) => lens(NOW, 0.2, () => { for (let n = 0; n < 12; n++) oval(-380 + n * 118 + Math.sin(now * 0.3 + n) * 14, -30 + (n % 3) * 22, 100, 17, n % 2 ? c : d); });
  let NOW = { cx: 200, cy: 138, z: 1 };
  const gale = (now, a) => { if (a < 0.02) return; for (let n = 0; n < 34; n++) { const t = wrap(now * 0.75 + RN[n]), x0 = 640 - RN[n + 40] * 640, q = []; for (let j = 0; j <= 9; j++) { const u = cl(t * 1.5 - 0.5 + j * 0.05); q.push([x0 - 230 * u + Math.sin(u * 6 + n) * 12, -110 + 300 * u * (0.6 + 0.4 * u)]); } limb(q, `rgba(220,232,240,${0.55 * a * Math.sin(Math.PI * t)})`, 1.4 + RN[n + 80] * 3); } };
  const spray = (x, y, r, u, n0 = 0) => { if (u <= 0 || u >= 1) return; for (let n = 0; n < 16; n++) { const t = -Math.PI * (0.12 + 0.76 * RN[n + n0]), d = r * (0.4 + RN[n + n0 + 30]) * u; oval(x + Math.cos(t) * d, y + Math.sin(t) * d * 1.3 + 70 * u * u, 1.5 + RN[n + 9] * 2.2, 1.5 + RN[n + 9] * 2.6, `rgba(232,244,246,${0.75 * Math.sin(Math.PI * u)})`); } };
  const plank = (x0, x1, y, h, c, d) => { box(x0, y, x1 - x0, h, c); for (let n = 1; n < h / 9; n++) limb([[x0, y + n * 9], [x1, y + n * 9]], d, 1.2); for (let n = 0; n < 16; n++) { const x = x0 + RN[n + 60] * (x1 - x0), k = Math.floor(RN[n + 80] * (h / 9 - 0.2)); limb([[x, y + k * 9 + 1], [x, y + k * 9 + 8]], d, 1.2); } };
  const skiff = (x, y, k, r = 0) => put(x, y, k, () => { poly([[-40, -15], [-30, -8], [28, -8], [44, -18], [32, 8], [-28, 8]], '#9a6440'); limb([[-40, -15], [-30, -8], [28, -8], [44, -18]], '#e0b87a', 2.6); limb([[-32, 1], [34, 0]], '#6d3f28', 1.6); }, r);

  /** 运麦子的大船。(x, y) 是吃水线中点，船头朝右；船尾有弯回来的天鹅颈。band 捆了几道绳；broke 船尾散了多少 */
  function grain(x, y, k, { sail = 1, fore = 0, rot = 0, now = 0, band = 0, broke = 0, deck } = {}) {
    put(x, y, k, () => {
      limb([[4, -12], [4, -158]], '#6b4530', 6); limb([[-58, -142], [66, -142]], '#6b4530', 4.4); limb([[broke > 0.02 ? 4 : -104, broke > 0.02 ? -156 : -34], [4, -156], [104, -34]], '#4a3427', 1.4);
      const h = lerp(11, 92, sail), b = 15 * sail + Math.sin(now * 2) * 3 * sail;
      g.beginPath(); g.moveTo(-54, -140); g.lineTo(62, -140); g.quadraticCurveTo(62 + b, -140 + h / 2, 56, -140 + h); g.quadraticCurveTo(4, -134 + h, -48, -140 + h); g.quadraticCurveTo(-54 + b, -140 + h / 2, -54, -140); g.fillStyle = '#e6d5ae'; g.fill();
      if (sail > 0.3) for (const u of [-30, 4, 38]) curve([u, -140], [u + b, -140 + h / 2], [u * 0.96, -137 + h], '#c9b487', 2); else for (let n = 0; n < 6; n++) limb([[-44 + n * 19, -141], [-44 + n * 19, -129]], '#8a5a34', 2);
      // 船头那面小帆
      limb([[84, -30], [112, -84]], '#6b4530', 4); if (fore > 0.02) { g.beginPath(); g.moveTo(92, -80); g.lineTo(130, -82); g.quadraticCurveTo(142 + Math.sin(now * 3) * 3, -62, 124, -80 + 38 * fore); g.quadraticCurveTo(108, -74 + 38 * fore, 88, -80 + 38 * fore); g.closePath(); g.fillStyle = '#f0e2c0'; g.fill(); } limb([[90, -80], [132, -82]], '#6b4530', 3);
      if (deck) put(0, -14, 1, deck);
      const c = '#7d4a30', hull = () => { g.beginPath(); g.moveTo(-124, -46); g.quadraticCurveTo(-100, -18, -60, -16); g.lineTo(72, -16); g.quadraticCurveTo(100, -18, 120, -46); g.quadraticCurveTo(108, 22, 66, 30); g.lineTo(-62, 30); g.quadraticCurveTo(-112, 22, -124, -46); g.closePath(); };
      const paint = () => { hull(); g.fillStyle = c; g.fill(); g.save(); hull(); g.clip(); for (let n = 0; n < 4; n++) curve([-130, -26 + n * 13], [0, 4 + n * 12], [130, -26 + n * 13], '#5d3523', 2); g.restore(); curve([-124, -46], [-104, -18], [-60, -16], '#e0b060', 3.6); limb([[-60, -16], [72, -16]], '#e0b060', 3.6); curve([72, -16], [100, -18], [120, -46], '#e0b060', 3.6); };
      if (broke < 0.02) paint(); else {
        g.save(); g.beginPath(); g.rect(-34, -170, 300, 300); g.clip(); paint(); g.restore(); poly([[-34, -18], [-44, -8], [-32, 0], [-46, 12], [-34, 30], [-28, 30], [-28, -18]], '#3a231a');
        for (let n = 0; n < 9; n++) { const q = cl(broke * 1.7 - n * 0.08), bx = -46 - n * 8.5, by = -12 + (n % 4) * 10; put(bx - q * (26 + n * 9), by + q * (10 + (n % 3) * 7) + Math.sin(now * 1.6 + n) * 4 * q, 1, () => { box(-15, -4.4, 32, 8, n % 2 ? '#7d4a30' : '#69402b', 1); }, q * (n % 2 ? -1 : 1) * (0.5 + n * 0.12)); }
      }
      if (broke < 0.4) fade(1 - broke * 2.5, () => { g.beginPath(); g.moveTo(-122, -44); g.bezierCurveTo(-140, -72, -128, -98, -112, -88); g.bezierCurveTo(-104, -82, -108, -74, -116, -76); g.strokeStyle = '#e8c87a'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); limb([[-98, -26], [-116, 32]], '#a87850', 5); limb([[-112, 20], [-119, 40]], '#a87850', 10); });
      for (let n = 0; n < 4; n++) { const a = cl(band * 4 - n); if (a > 0.02 && (n || broke < 0.02)) curve([-48 + n * 30, -17], [-54 + n * 32, 6], [-48 + n * 30, lerp(-17, 30, a)], '#d8c79a', 3.4); }
    }, rot);
  }

  /** 岛和海岸 */
  const coast = (k, now, a) => { if (a < 0.02) return; fade(Math.min(1, a * 2), () => put(330, 196, k, () => { poly([[-420, 20], [-380, -8], [-300, -40], [-210, -70], [-120, -118], [-50, -96], [30, -142], [130, -104], [230, -120], [420, -60], [900, -30], [900, 20]], '#8f8496'); poly([[-340, 20], [-260, -20], [-120, -50], [20, -72], [150, -46], [320, -58], [900, -10], [900, 20]], '#a3937a'); for (let n = 0; n < 5; n++) house(-40 + n * 34, -30 - (n % 2) * 9, 0.42); for (const x of [-120, 150, 190]) palm(x, -22, 0.4, now); })); };
  const crew = (paulThere = 1) => () => { person('pilot', -76, -6, { k: 0.52, h1: [22, -44] }); person('sailor', -36, 0, { k: 0.5, face: -1, h1: [18, -58] }); person('julius', 24, 0, { k: 0.5 }); if (paulThere) person('paulold', 52, 0, { k: 0.5 }); person('sailor2', 82, -4, { k: 0.5, h1: [18, -50] }); };
  /** 海上远看那条船 */
  const voyage = ({ now, p }) => {
    const v = (NOW = cam(p, now)), st = p.storm; sky('day', v, now, { hills: null, sun: [310, 62, 15] });
    if (p.dark > 0.02) fade(p.dark, () => { wash(p.night > 0.5 ? ['#05070f', '#0c1220', '#18222f'] : ['#141a25', '#2b3645', '#526370']); clouds(now, 1, p.night > 0.5); });
    lens(v, 0.6, () => fade(1 - 0.72 * p.dark, () => coast(lerp(0.55, 0.95, p.land), now, p.land)));
    lens(v, 1, () => {
      const nightSea = p.night > 0.5 ? ['#1c2938', '#172230', '#121b27', '#0d141e', '#0a1018'] : null, base = 192; sea(0, now, { storm: st, base, c: nightSea?.[0] });
      const x = 200, y = seaAt(x, 1.2, now, st, base), r = cl((seaAt(x + 56, 1.2, now, st, base) - seaAt(x - 56, 1.2, now, st, base)) / 130, -0.4, 0.4);
      if (p.skiff || p.land > 0.9 && st < 0.5) { const sx = 82, sy = seaAt(sx, 1.4, now, st, base) + 3; curve([124, y - 12], [100, sy + 2], [sx + 22, sy - 8], '#e0cfa0', 1.5); skiff(sx, sy, 0.56, Math.sin(now * 1.7) * 0.08); }
      if (p.anch !== undefined) { for (let n = 0; n < 4; n++) { const a = ramp(p.anch, n * 0.14, 0.5 + n * 0.14); if (a > 0.01) { const ex = lerp(128, 60 - n * 34, a), ey = lerp(y - 14, 262 + n * 7, a); curve([130 - n * 2, y - 16], [lerp(130, 104 - n * 14, a), lerp(y, 214, a)], [ex, ey], '#d8c79a', 2); } } for (const [rx, ry, rk] of [[352, 214, 1.5], [398, 208, 2.2], [452, 216, 1.8], [330, 224, 0.9]]) { S.rock(rx, ry, rk, '#28323e', '#1d2530'); const u = wrap(now * 0.4 + rx * 0.01); spray(rx - 14 * rk, ry - 8, 26 * rk, u, rx % 40); limb([[rx - 24 * rk, ry + 2], [rx, ry + 5], [rx + 24 * rk, ry + 1]], 'rgba(226,240,240,.5)', 3); } }
      grain(x, y, 0.6, { sail: p.sail, rot: r, now, band: p.band, deck: crew() }); if (p.night > 0.5) { glow(x - 40, y - 26, 34, 0.55); oval(x - 40, y - 26, 2, 2.6, '#ffe3a0'); }
      for (let k = 2; k < 5; k++) sea(k, now, { storm: st, base: base + (k - 2) * 10, c: nightSea?.[k] });
      if (st > 0.6) for (let n = 0; n < 2; n++) spray(n ? 268 : 134, y + 2, 46, wrap(now * 0.45 + n * 0.5), n * 50);
    });
    if (p.head > 0.02) lens(v, 0.9, () => { for (let n = 0; n < 13; n++) { const t = wrap(now * 0.32 + RN[n + 7]), x = 480 - t * 420, y = 40 + RN[n + 17] * 128, q = []; for (let j = 0; j < 9; j++) q.push([x + j * 9, y + Math.sin(j * 0.6 + now * 2 + n) * 3]); limb(q, `rgba(255,255,255,${0.6 * p.head * Math.sin(Math.PI * t)})`, 2); } });
    if (p.wind > 0.02) lens(v, 0.7, () => gale(now, p.wind)); if (st > 0.5 && p.dark > 0.5) rain(now, 0.36 * cl(st));
  };

  /** 甲板：大船的侧面，人站在 y=236，船尾在左 */
  function hull(now, over, { night = 0, tiller = 1, yard = 1 } = {}) {
    limb([[-62, 192], [-40, 206], [440, 206], [476, 184]], '#7a4a30', 7); for (let n = 0; n < 13; n++) limb([[-30 + n * 38, 206], [-30 + n * 38, 190]], '#6b4530', 4); limb([[-46, 189], [452, 189]], '#8f5b3a', 4);
    limb([[214, 240], [214, -110]], '#5d3d2b', 14); limb([[210, 240], [210, -110]], '#7a5238', 4); if (yard) { limb([[70, -44], [358, -44]], '#5d3d2b', 8); for (let n = 0; n < 9; n++) { oval(90 + n * 31, -36, 17, 8, '#d9c8a2'); limb([[105 + n * 31, -45], [105 + n * 31, -27]], '#8a5a34', 2.4); } }
    for (const [x, w] of [[-60, 1.8], [30, 1.4], [398, 1.4], [462, 1.8]]) limb([[x, 192], [214, -94]], '#4a3427', w);
    g.beginPath(); g.moveTo(-86, 180); g.bezierCurveTo(-122, 128, -106, 78, -74, 92); g.bezierCurveTo(-58, 102, -66, 118, -80, 112); g.strokeStyle = '#d8b56a'; g.lineWidth = 11; g.lineCap = 'round'; g.stroke();
    poly([[-88, 176], [-60, 196], [-50, 206], [-50, 250], [-60, 246]], '#6b4530'); poly([[498, 166], [474, 190], [450, 206], [450, 250], [462, 246]], '#6b4530');
    plank(-56, 456, 208, 42, '#a87850', '#855a3a'); if (tiller) { limb([[-58, 196], [-6, 176]], '#8a5a34', 5); }
    over();
    poly([[-88, 176], [-58, 246], [460, 246], [498, 166], [470, 310], [420, 350], [-20, 350], [-64, 310]], '#7a4730'); limb([[-88, 176], [-58, 246], [460, 246], [498, 166]], '#e0b060', 5); for (let n = 0; n < 3; n++) limb([[-60 + n * 7, 262 + n * 16], [464 - n * 7, 262 + n * 16]], '#5d3523', 2.4);
    for (const x of [40, 130, 290, 380]) if (night !== 9) limb([[x, 246], [x - 6, 350]], '#d8c79a', 6);
  }
  const heave = (now, k = 0.42) => { const t = wrap(now * k); return [ramp(t, 0, 0.45), ramp(t, 0.45, 1)]; };
  const DECK = {
    // 佳澳：保罗劝他们
    0({ s, now, q }) {
      const a = q.act, w = Math.sin(now * 1.8) * 3;
      if (a < 3) { person('pilot', 128, 236, { face: 1, h1: a === 1 ? [36, -86 + w] : null, nod: a === 0 ? 0.1 : 0 }); person('owner', 84, 236, { h1: a === 1 ? [16, -66] : [12, -48], h2: [14, -52] }); person('julius', 196, 236, { face: a === 2 ? (s < 2.6 ? -1 : 1) : 1, nod: a === 2 ? 0.08 : 0 }); person('sailor2', 40, 236, { h1: a === 1 ? [30, -92 + w] : null }); if (a === 1) person('sailor', 330, 236, { face: -1, h1: [24, -90 - w] }); else person('sailor', 346, 236, { face: 1, h1: [24, -46] }); }
      if (a === 0) paul(264, 236, { face: -1, h1: [27, -66 + w * 0.6], h2: [18, -52] });
      if (a === 1 || a === 2) paul(264, 236, { face: -1, nod: 0.05, h1: [14, -46], h2: [6, -42] });
      if (a === 3) { const u = ramp(s, 0.4, 3.8), st = s > 0.4 && s < 3.8 ? now * 6 : null; person('sailor2', 20, 236, {}); person('pilot', lerp(128, 66, u), 236, { face: -1, step: st }); person('owner', lerp(84, 106, u), 236, { face: u > 0.6 ? 1 : -1, h1: [22, -58] }); person('julius', lerp(196, 146, u), 236, { face: -1, step: st, h1: u > 0.9 ? [20, -56] : null }); paul(278, 236, { face: -1, nod: 0.16, h1: [14, -44], h2: [6, -42] }); }
      if (a === 4) { person('julius', 90, 236, { face: -1 }); person('pilot', 44, 236, { h1: [24, -60] }); paul(336, 234, { face: 1, lean: 0.12, nod: 0.08, h1: [28, -46], h2: [20, -46] }); }
    },
    // 讲故事的人、亚里达古、保罗
    20({ now }) { person('luke', 178, 236, { h1: [22, -58 + Math.sin(now * 1.6) * 3] }); person('mate', 292, 236, { face: -1, h1: [14, -48] }); paul(236, 236, { face: 1, h1: [16, -46], h2: [8, -42] }); person('sailor3', 80, 236, { face: -1, h1: [26, -78], h2: [22, -66] }); limb([[52, 170], [50, 20]], '#d8c79a', 2); person('soldier', 372, 236, { face: -1 }); },
    // 拉小艇
    1({ now }) { const o = Math.sin(now * 1.8) * 0.12, y = 250 + Math.sin(now * 0.9) * 8; limb([[62, 186], [-46, 184], [-100, y - 34]], '#e0cfa0', 3.4); ['sailor', 'luke', 'sailor2', 'mate'].forEach((w, n) => { const x = 40 + n * 46; person(w, x, 236, { face: -1, lean: -0.26 - o, nod: 0.18, h1: [30 - n, -54 + n], h2: [18, -52] }); }); limb([[62, 186], [212, 182 + o * 20]], '#e0cfa0', 3.4); person('pilot', 268, 236, { face: -1, h1: [30, -74] }); },
    // 扔货
    2({ now }) {
      for (const [x, k] of [[96, 1], [122, 0.9]]) jar(x, 238, k * 1.1); sack(166, 238, 1); const [c, f] = heave(now);
      person('sailor', 212, 236, { h1: [33, -50], h2: [28, -44], lean: 0.2 }); sack(247, 204, 0.86); person('soldier', 300, 236, { h1: [31, -56], h2: [27, -48], lean: 0.12 }); box(320, 168, 28, 24, '#a8864f', 5); limb([[320, 180], [348, 180]], '#5a3d2c', 2.2);
      person('sailor2', 392, 236, { lean: lerp(-0.18, 0.42, c), h1: [lerp(16, 38, c), lerp(-76, -88, c)], h2: [lerp(12, 34, c), lerp(-70, -82, c)] }); put(lerp(lerp(412, 436, c), 580, f), lerp(lerp(150, 142, c), 340, f * f), 1, () => jar(0, 14, 1), f * 2.2); person('sailor3', 54, 236, { h1: [30, -30], h2: [26, -26], lean: 0.4 });
    },
    // 舵手松开了手
    3({ now }) { const w = Math.sin(now * 2.2); limb([[-58, 196], [2 + w * 5, 172 + w * 8]], '#a06a3e', 6); person('pilot', 60, 236, { face: -1, lean: -0.16, nod: 0.1, h1: [22, -66], h2: [12, -60] }); person('sailor', 126, 236, { face: -1, lean: 0.2, h1: [30, -50] }); person('julius', 178, 236, { face: -1, lean: 0.08, h1: [-30, -60] }); },
    // 扔船上的器具：一根长横杆
    7({ now, s }) { const u = ramp(s, 1.4, 3.4), f = ramp(s, 3.6, 5.6), ty = 160 - u * 26; if (f < 0.98) put(lerp(250, 300, u) + f * 210, ty + f * f * 200, 1, () => { limb([[-150, 0], [150, -4]], '#6b4530', 9); limb([[-110, -4], [-60, 8], [-20, -4], [30, 9], [80, -4]], '#d8c79a', 3); }, 0.02 + f * 0.5); ['sailor3', 'soldier', 'mate', 'sailor', 'sailor2'].forEach((w, n) => person(w, 120 + n * 58 + u * 22, 236, { lean: 0.05 + u * 0.14, h1: f > 0.3 ? null : [22, ty - 232], h2: f > 0.3 ? null : [10, ty - 231], nod: f > 0.3 ? 0.3 : -0.15 })); },
    // 半夜，有个水手侧着头听
    4({ now }) { person('sailor3', 350, 236, { lean: 0.22, nod: 0.1, h1: [15, -92], h2: [30, -46] }); person('sailor', 292, 236, { nod: 0.05, h1: [14, -48] }); oil(254, 236, 1.2, now); person('sailor2', 214, 238, { sit: 1, seat: 11, lean: 0.35, nod: 0.45 }); person('con2', 150, 238, { sit: 1, seat: 11, lean: 0.3, nod: 0.5 }); },
    // 偷偷放小艇
    5({ now }) { const y = 286 + Math.sin(now * 0.9) * 6; person('sailor', 350, 236, { lean: 0.18, h1: [30, -52 + Math.sin(now * 2) * 4], h2: [24, -46] }); person('sailor3', 414, 236, { face: -1, lean: 0.16, h1: [28, -52 - Math.sin(now * 2) * 4], h2: [22, -46] }); person('sailor2', 300, 236, { face: -1, nod: 0.1, h1: [14, -92] }); paul(190, 236, { face: 1, nod: 0.05, h1: [14, -44], h2: [6, -42] }); person('mate', 128, 238, { sit: 1, seat: 11, lean: 0.35, nod: 0.5 }); oil(232, 238, 1.1, now); LATE = () => { limb([[374, 186], [366, y - 12]], '#d8c79a', 2.6); limb([[394, 186], [420, y - 14]], '#d8c79a', 2.6); skiff(392, y, 1); }; },
    // 找犹流
    6({ now }) { person('julius', 128, 236, { h1: [12, -46], nod: 0.02 }); person('soldier', 84, 236, { h1: [16, -56] }); person('soldier', 44, 236, {}); paul(202, 236, { face: -1, lean: 0.12, h1: [30, -62 + Math.sin(now * 2) * 3], h2: [22, -52] }); oil(166, 238, 1.3, now); person('sailor', 372, 236, { h1: [28, -48], h2: [22, -44] }); person('sailor3', 420, 236, { face: -1, h1: [26, -48] }); },
    // 天亮以前的饼
    8({ s, now, q }) {
      const a = q.act, eat = (n) => (a === 3 ? [15, -86 + Math.sin(now * 2.2 + n) * 5] : null), seatd = (w, x, f, n, o = {}) => { person(w, x, 240, { face: f, sit: 1, seat: 12, lean: a ? 0.06 : 0.32, nod: a ? -0.05 : 0.45, h1: a === 3 ? [17, -50 + Math.sin(now * 2 + n) * 4] : null, ...o }); if (a === 3) put(x, 240, 1, () => oval(18, -52 + Math.sin(now * 2 + n) * 4, 6, 4, '#d9a860'), 0, f); };
      person('soldier', 42, 236, { h1: a === 3 ? eat(1) : null, nod: a ? 0 : 0.3 }); if (a === 3) oval(57, 150 + Math.sin(now * 2.2 + 1) * 5, 6, 4, '#d9a860');
      seatd('con2', 88, 1, 1); seatd('sailor3', 344, -1, 2); seatd('pilot', 390, -1, 3); person('julius', 300, 236, { face: -1, nod: a ? 0 : 0.2, h1: a === 3 ? [16, -60] : null }); if (a === 3) oval(283, 175, 6, 4, '#d9a860');
      if (a < 3) seatd('sailor', 142, 1, 4); else { const u = ramp(s, 0.5, 2); person('sailor', 142, 240, { sit: 1, seat: 12, lean: 0.2 * u, nod: -0.1, h1: [lerp(17, 37, u), lerp(-24, -44, u)] }); }
      if (a === 0) paul(196, 238, { face: -1, lean: 0.42, nod: 0.14, h1: [40, -46], h2: [26, -36] }); if (a === 1) paul(214, 236, { face: Math.sin(now * 0.6) > -0.6 ? -1 : 1, h1: [28, -60 + Math.sin(now * 1.7) * 4], h2: [18, -50] });
      if (a === 2) { const m = Math.sin(now * 2.4) * 3; paul(214, 236, { face: -1, h1: [15, -88 + m], h2: [18, -56] }); oval(196, 146 + m, 7, 5, '#d9a860'); oval(194, 178, 11, 7, '#d9a860'); }
      if (a === 3) { paul(216, 236, { face: -1, lean: 0.2, nod: 0.12, h1: [36, -48], h2: [22, -44] }); oval(181, 190, 9, 6, '#d9a860'); limb([[176, 188], [186, 187]], '#a8743a', 1.4); }
      oil(256, 240, 1.2, now); put(160, 246, 1, () => { poly([[-16, -10], [16, -10], [11, 0], [-11, 0]], '#a8844f'); for (const u of [-7, 2, 9]) oval(u, -11, 6, 4, '#d9a860'); });
    },
    // 麦子倒进海里
    9({ now }) {
      [['sailor3', 256, 0], ['soldier', 326, 1], ['sailor', 402, 2]].forEach(([w, x, n]) => { const k = 0.5 + 0.5 * Math.sin(now * 1.1 + n * 1.4); person(w, x, 236, { lean: 0.18 + 0.14 * k, h1: [34, -66], h2: [26, -58] }); if (n === 2) FALL = 1; put(x + 38, 166, 1, () => sack(0, 14, 0.9), 0.9 + k * 0.6); });
      person('con2', 190, 236, { h1: [31, -46], h2: [26, -40], lean: 0.15, step: now * 3 }); sack(222, 202, 0.9); person('luke', 122, 236, { h1: [28, -40], h2: [22, -36], lean: 0.25 }); sack(150, 210, 0.9); for (const x of [40, 66]) sack(x, 239, 1);
      LATE = () => { for (let n = 0; n < 84; n++) { const t = wrap(now * 0.8 + RN[n]), m = n % 3; oval([300, 370, 447][m] + 6 + t * 14 + (RN[n + 60] - 0.5) * (6 + t * 26), 172 + t * t * 170, 1.7, 2.5, n % 2 ? '#f0cf74' : '#d8a83e'); } };
    },
    // 兵要杀囚犯，犹流挡住
    10({ now, s, q }) {
      const a = q.act; bound('con1', 306, 236, { face: -1, lean: -0.1, h1: [14, -52], h2: [6, -48] }); bound('con2', 350, 236, { face: -1, lean: -0.08 }); paul(262, 236, { face: -1, h1: [14, -46], h2: [6, -42] });
      const up = a ? 1 : ramp(s, 0.5, 2); [40, 88, 136].forEach((x, n) => { const h = [22, lerp(-46, a ? -52 : -84 - n * 4, up)]; person('soldier', x - (a ? 14 : 0), 236, { lean: a ? -0.06 : 0.1, h1: h }); sword(x - (a ? 14 : 0) + 22, 236 + h[1], a ? 0.5 : 0.4 + n * 0.1); });
      if (a) person('julius', 200, 236, { face: -1, lean: 0.06, h1: [36, -74 + Math.sin(now * 2)], h2: [-32, -66] }); else person('julius', 408, 236, { face: -1, lean: 0.1 });
    },
  };
  let LATE = null, FALL = 0;
  const ON = { 0: 'day', 20: 'day', 1: 'storm', 2: 'storm', 3: 'storm', 7: 'storm', 4: 'night', 5: 'night', 6: 'night', 8: 'pre', 9: 'pre', 10: 'grey' };

  const HOLDERS = [['pilot', 104, 240, 1], ['sailor2', 58, 238, 1], ['con1', 20, 242, 1], ['luke', 152, 236, 1], ['mate', 296, 238, -1], ['julius', 338, 240, -1], ['con2', 384, 240, -1], ['soldier', 428, 242, -1]];
  /** 船舱 */
  const below = ({ s, now, p, B }) => {
    const m = B.p.m, v = cam(p, now), dim = m === 2 ? 1 : 0; wash(['#17110f', '#241813', '#2c1d16']);
    lens(v, 1, () => about(200, 100, Math.sin(now * 1.1) * 0.045, () => {
      box(-900, -60, 2200, 310, '#3a271d'); for (let n = 0; n < 10; n++) limb([[-900, -40 + n * 30], [1300, -40 + n * 30]], '#2b1c15', 1.6); for (let n = 0; n < 24; n++) { const x = -640 + n * 78; g.beginPath(); g.moveTo(x, -60); g.quadraticCurveTo(x - 16, 130, x + 12, 246); g.strokeStyle = '#52382a'; g.lineWidth = 12; g.lineCap = 'round'; g.stroke(); } box(-900, -70, 2200, 34, '#4a3225'); for (let n = 0; n < 9; n++) sack(-190 + n * 27 + (n > 5 ? 420 : 0), 236 - (n % 2) * 2, 1.1, n % 2 ? '#a88a58' : '#97794a'); plank(-900, 1300, 236, 100, '#5a3f2e', '#3f2b20');
      for (const x of [-130, 520, 590, -70]) mite(x, 240, 3.4, x > 0 ? '#5a4a40' : '#4a3f3a', '#6b4632');
      const lx = 236 + Math.sin(now * 1.1) * 16; if (!dim) { limb([[236, -40], [lx, 40]], '#8a6a44', 2); glow(lx, 60, 230, m ? 0.62 : 0.42); oil(lx, 62, 1.2, now); }
      if (dim) { fade(1 - p.all, () => above(276, 232, p.light, now)); if (p.all > 0.02) for (let n = 0; n < 5; n++) above(20 + n * 96, 232, p.all * 0.6, now); }
      const up = m === 1 || m === 3 ? 1 : 0, stand = m === 1 && B.at.startsWith('有一个人') ? ramp(s, 0.6, 2.6) : up;
      HOLDERS.forEach(([w, x, y, f], n) => { const calm = m === 3, shy = m === 1 && w === 'pilot'; person(w, x, y, { face: f, sit: 1, seat: 11, lean: calm ? 0.02 : dim ? 0.4 : shy ? 0.34 : up ? 0.12 : 0.3 + Math.sin(now * 1.1 + n) * 0.05, nod: calm ? -0.14 : dim ? 0.55 : shy ? 0.62 : up ? -0.05 : 0.5 }); });
      if (dim) paul(218, 240, { face: 1, sit: 0.9, seat: 13, lean: 0.02, nod: -0.24, h1: [22, -50], h2: [16, -44] }); else { const w = Math.sin(now * 1.7) * 3; paul(222, 240, { face: s % 5 > 2.6 && up ? -1 : 1, sit: 1 - stand, seat: 12, lean: (1 - stand) * 0.3, nod: (1 - stand) * 0.4, h1: up ? [26, lerp(-30, -62, stand) + w] : null, h2: up ? [17, lerp(-26, -52, stand)] : null }); }
      if (dim) fade(0.62 * (1 - p.all * 0.8), () => { const q = g.createLinearGradient(-60, 0, 500, 0); q.addColorStop(0, 'rgba(11,8,8,.8)'); q.addColorStop(0.42, 'rgba(11,8,8,0)'); q.addColorStop(0.66, 'rgba(11,8,8,0)'); q.addColorStop(1, 'rgba(11,8,8,.8)'); g.fillStyle = q; g.fillRect(-900, -80, 2300, 420); });
    }));
  };

  return {
    quay: port, sidon: port, myra: port,
    sail: voyage, blow: voyage, drift: voyage, anchor: voyage,
    deck({ s, now, p, B }) {
      const q = B.p, kind = ON[q.m], st = { day: 0.06, storm: 0.85, night: 0.5, pre: 0.3, grey: 0.5 }[kind], v = (NOW = cam(p, now)), r = Math.sin(now * 1.15) * 0.06 * st + (q.m === 10 ? 0.045 : 0); LATE = null;
      if (kind === 'day') { sky('day', v, now, { hills: null, sun: [330, 40, 14] }); if (q.m === 0) lens(v, 0.5, () => coast(0.9, now, 1)); } else if (kind === 'pre') { wash(['#1d2745', '#4d4a6e', '#b9778a', '#efb487']); banks(now, '#2f3355', '#393a5d'); lens(v, 0.14, () => glow(380, 176, 190, 0.5, '255,206,150')); } else if (kind === 'grey') { wash(['#6d7f8c', '#9fb0b4', '#d3d6c8']); banks(now, '#66757f', '#73838c'); } else { wash(kind === 'night' ? ['#05070f', '#0d1424', '#1d2937'] : ['#141a25', '#2b3645', '#526370']); clouds(now, 1, kind === 'night'); }
      const cN = kind === 'night' ? ['#1c2938', '#172230', '#101823', '#0c121b'] : kind === 'pre' ? ['#4a5a78', '#3d4c69', '#2f3c56', '#242f45'] : kind === 'grey' ? ['#5f7f8a', '#4f6f7b', '#3f5d69', '#314b56'] : null;
      lens(v, 0.8, () => { sea(0, now, { storm: st, base: 182, c: cN?.[0] }); if (st > 0.2) sea(1, now + 2, { storm: st * 0.9, base: 188, c: cN?.[1] }); });
      lens(v, 1, () => { about(200, 280, r, () => { hull(now, () => DECK[q.m]({ s, now, p, q }), { night: q.m === 0 || q.m === 20 || q.m === 3 || q.m === 1 ? 9 : 0, tiller: q.m !== 3, yard: q.m !== 7 && q.m < 8 || q.m === 20 }); LATE?.(); if (q.m === 1) skiff(-124, 262 + Math.sin(now * 0.9) * 8, 1.15, -0.24); }); sea(3, now, { storm: st * 0.55, base: q.m === 0 || q.m === 20 ? 282 : 264, c: cN?.[2] }); sea(4.4, now + 1, { storm: st * 0.6, base: 272, c: cN?.[3] }); if (st > 0.4 && kind !== 'pre') { const u = wrap(now * 0.36); spray(-112, 262, 70, u); spray(524, 258, 70, wrap(u + 0.5), 60); } });
      if (kind === 'storm') rain(now, 0.3); if (kind === 'night') rain(now, 0.14);
    },
    /** 船身的侧面：缆绳从船底兜过去 */
    gird({ s, now, p }) {
      const v = (NOW = cam(p, now)), r = Math.sin(now * 1.1) * 0.05; wash(['#141a25', '#2b3645', '#526370']); clouds(now); lens(v, 0.8, () => sea(0, now, { storm: 0.7, base: 150 }));
      lens(v, 1, () => { about(200, 150, r, () => {
        [['sailor', 60, 0], ['sailor2', 146, 1], ['sailor3', 232, 0], ['mate', 318, 1]].forEach(([w, x, n]) => person(w, x, 124, { face: n ? -1 : 1, lean: 0.34 + Math.sin(now * 2.2 + x) * 0.1, nod: 0.2, h1: [28, -36], h2: [22, -32] }));
        const h = () => { g.beginPath(); g.moveTo(-260, 30); g.quadraticCurveTo(-190, 92, -60, 94); g.lineTo(440, 94); g.quadraticCurveTo(600, 84, 650, 20); g.quadraticCurveTo(630, 230, 470, 252); g.lineTo(-80, 252); g.quadraticCurveTo(-240, 230, -260, 30); g.closePath(); }; h(); g.fillStyle = '#7a4730'; g.fill(); g.save(); h(); g.clip(); for (let n = 0; n < 8; n++) limb([[-300, 112 + n * 19], [700, 112 + n * 19]], '#5d3523', 2.6); for (let n = 0; n < 26; n++) limb([[-240 + RN[n] * 860, 112 + (n % 8) * 19], [-240 + RN[n] * 860, 130 + (n % 8) * 19]], '#5d3523', 2); g.restore(); limb([[-60, 94], [440, 94]], '#e0b060', 6);
        for (let n = 0; n < 4; n++) { const a = ramp(s, 0.5 + n * 0.9, 1.7 + n * 0.9), x = 86 + n * 86; if (a > 0.01) { for (const o of [-6, 6]) { limb([[x + o, 94], [x + o - 4, lerp(94, 252, a)]], '#b8a070', 8); limb([[x + o, 94], [x + o - 4, lerp(94, 252, a)]], '#e6d5a4', 5); } for (let j = 0; j < 9 * a; j++) limb([[x - 9, 104 + j * 17], [x + 8, 98 + j * 17]], '#b8a070', 1.6); oval(x, 92, 11, 7, '#e6d5a4'); } }
      }); sea(3, now, { storm: 0.5, base: 212 }); sea(4.4, now + 1, { storm: 0.5, base: 222 }); spray(420, 214, 60, wrap(now * 0.4)); spray(20, 214, 50, wrap(now * 0.4 + 0.5), 40); }); rain(now, 0.32);
    },
    /** 勒破了的手，空着 */
    palms({ now, p }) {
      const v = cam(p, now); wash(['#1f1a1c', '#33272a', '#3d2f2c']); lens(v, 1, () => {
        plank(-900, 1300, -80, 480, '#6a4a36', '#4e3526'); glow(200, 130, 220, 0.35, '170,190,215');
        for (const f of [-1, 1]) put(200 + f * 56, 176 + Math.sin(now * 1.1 + f) * 2, 1, () => { limb([[52, 170], [20, 74]], '#6f8f7a', 44); limb([[26, 92], [8, 40]], '#a86e49', 27); put(8, 0, 1, () => { /* 自己看手心，大拇指朝外 */ poly([[-20, 34], [-24, -8], [20, -14], [26, 26], [12, 46]], '#b57c55'); limb([[-20, 34], [-22, -6], [18, -12], [24, 26]], '#b57c55', 9); for (const [u, a, b] of [[-19, -27, -50], [-6, -8, -62], [8, 8, -60], [20, 24, -44]]) { limb([[u, -10], [a, b]], '#b57c55', 11); limb([[u + (a - u) * 0.5, -10 + (b + 10) * 0.5 - 2], [u + (a - u) * 0.5 + 5, -10 + (b + 10) * 0.5 - 1]], '#9a6442', 1.6); } limb([[-22, 24], [-44, 2]], '#b57c55', 13); limb([[-20, 4], [2, 8], [24, 0]], '#b8503f', 4.4); limb([[-14, 17], [6, 20], [22, 14]], '#c46a52', 2.6); limb([[-14, 30], [-2, 14]], '#9a6442', 1.6); }, 0, -1); }, 0, f);
        for (let n = 0; n < 14; n++) { const t = wrap(now * 0.5 + RN[n]); if (t < 0.4) { const x = 40 + RN[n + 20] * 320, y = 30 + RN[n + 40] * 230; g.beginPath(); g.ellipse(x, y, 1 + t * 16, 0.6 + t * 8, 0, 0, TAU); g.strokeStyle = `rgba(200,220,235,${0.6 * (1 - t / 0.4)})`; g.lineWidth = 1.4; g.stroke(); } }
      }); rain(now, 0.16);
    },
    hold: below, holdLate: below,
    /** 水下的剖面：铅坠碰到底，再放一次，浅了 */
    lead({ s, now, p }) {
      const v = cam(p, now); wash(['#05070f', '#0d1424', '#1d2937'], -160, 60); const two = s > 4.2, fl = lerp(262, 198, ramp(s, 3.4, 5.6)), dx = -ramp(s, 3.4, 5.6) * 60;
      lens(v, 1, () => {
        const y = 66 + Math.sin(now * 0.9) * 4; grain(196, y, 0.72, { sail: 0.02, rot: Math.sin(now * 0.9) * 0.05, now, band: 1, deck: () => { person('sailor3', 66, 0, { k: 0.52, lean: 0.3, nod: 0.25, h1: [28, -46] }); person('sailor', 36, 0, { k: 0.52, h1: [18, -50] }); person('pilot', -70, -4, { k: 0.5 }); } }); glow(230, y - 34, 40, 0.6); oval(230, y - 34, 2.4, 3, '#ffe3a0');
        const q = [[-900, 900]]; for (let x = -900; x <= 1300; x += 20) q.push([x, 68 + Math.sin(x * 0.03 + now) * 5]); q.push([1300, 900]); poly(q, 'rgba(26,62,88,.86)'); for (let n = 0; n < 3; n++) limb(q.slice(1, -1).map(([x, yy]) => [x, yy + n * 26 + (n ? 14 : 0)]), `rgba(160,200,216,${0.4 - n * 0.13})`, 2);
        const b = [[-900, 900]]; for (let x = -900; x <= 1300; x += 22) b.push([x, fl + 10 * Math.sin((x - dx) * 0.017) + 5 * Math.sin((x - dx) * 0.05) - Math.max(0, x - 220) * 0.12]); b.push([1300, 900]); poly(b, '#6a6250'); limb(b.slice(1, -1), '#8f8468', 3); for (const [x, k] of [[90, 0.8], [300, 1.1], [372, 1.6], [10, 0.7]]) S.rock(x + dx, fl + 10 - Math.max(0, x - 220) * 0.12, k, '#544d42', '#433d35');
        const d = two ? ramp(s, 5, 6.6) : ramp(s, 0.5, 2.6), ly = lerp(76, fl + 2 + 10 * Math.sin((250 - dx) * 0.017), d) ; limb([[250, y - 26], [252, y], [250, ly - 8]], '#e6d5a4', 2); poly([[245, ly - 10], [255, ly - 10], [259, ly + 3], [241, ly + 3]], '#a9b0b8'); if (d > 0.98) for (let n = 0; n < 6; n++) { const u = wrap(now * 0.4 + n / 6); oval(250 + (n - 2.5) * 10 * (0.4 + u), ly + 3 - u * 9, 4 + u * 5, 2 + u * 3, `rgba(170,156,124,${0.5 * (1 - u)})`); }
      });
    },
    /** 砍断小艇的绳子 */
    rope({ s, now, p }) {
      const v = (NOW = cam(p, now)), hit = 2.2, c = ramp(s, hit, hit + 0.25), go = ramp(s, hit + 0.2, 7); wash(['#05070f', '#0d1424', '#1d2937']); clouds(now, 1, 1); lens(v, 0.8, () => sea(0, now, { storm: 0.55, base: 168, c: '#1c2938' }));
      lens(v, 1, () => {
        const sx = lerp(286, 366, go), sy = lerp(222, 196, go) + Math.sin(now * 1.2) * 6; person('julius', 66, 214, { nod: 0.04 }); person('soldier', 112, 214, { h1: [20, -54] }); const up = ramp(s, 0.5, 1.7), sw = lerp(up * 1, -0.2, c), hx = lerp(26, 36, c), hy = lerp(-58 - 44 * sw, -52, c); person('soldier', 176, 214, { lean: lerp(-0.08, 0.3, c), h1: [hx, hy] }); sword(176 + hx, 214 + hy, lerp(-0.3, 1.9, c), 1.15);
        limb([[214, 150], [262, 138]], '#6b4530', 8); if (c < 0.5) { limb([[258, 140], [sx - 24, sy - 10]], '#e6d5a4', 3); limb([[258, 140], [sx + 30, sy - 14]], '#e6d5a4', 3); } else { const w = Math.sin(now * 3) * 5; curve([258, 140], [262 + w, 156], [256 + w, 172], '#e6d5a4', 3); curve([sx - 24, sy - 10], [sx - 34, sy + 2], [sx - 46, sy + 4], '#e6d5a4', 3); curve([sx + 30, sy - 14], [sx + 10, sy - 16], [sx, sy - 6], '#e6d5a4', 3); }
        poly([[-900, 156], [196, 156], [226, 148], [212, 250], [180, 360], [-900, 360]], '#7a4730'); limb([[-900, 156], [196, 156], [226, 148]], '#e0b060', 5); for (let n = 0; n < 5; n++) limb([[-900, 176 + n * 18], [214 - n * 5, 176 + n * 18]], '#5d3523', 2.4); for (const x of [30, 120]) limb([[x, 156], [x - 6, 360]], '#d8c79a', 6);
        fade(1 - go * 0.62, () => skiff(sx, sy, lerp(1.05, 0.62, go), Math.sin(now * 1.4) * 0.1)); oil(20, 156, 1.2, now); sea(3, now, { storm: 0.4, base: 206, c: '#121b27' }); sea(4.4, now + 1, { storm: 0.4, base: 224, c: '#0c121b' });
      }); rain(now, 0.18);
    },
    /** 掰开的饼 */
    bread({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 2.4, 4); wash(['#2a2a4a', '#6a4f6a', '#c98672']); lens(v, 0.6, () => { glow(200, 110, 260, 0.6, '255,206,150'); for (const [x, w, f] of [[36, 'sailor', 1], [368, 'julius', -1], [100, 'con2', 1], [312, 'mate', -1]]) person(w, x, 236, { k: 1.1, face: f, nod: 0.12 }); fade(0.4, () => box(-900, -300, 2200, 900, '#4a3550')); });
      lens(v, 1, () => { const d = u * 30, w = Math.sin(now * 1.5) * 1.5;
        for (const f of [-1, 1]) put(200 + f * d, 146 + w, 1, () => {
          limb([[120, 150], [84, 58]], '#8f6a3f', 48); limb([[74, 36], [96, 86]], '#6d4f2d', 5); limb([[82, 52], [54, 18]], '#a26a44', 25); oval(72, 38, 17, 11, '#8f949c', 0.9); oval(72, 38, 14, 7, '#b9bdc4', 0.9);
          g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(58, -36, 60, 0); g.quadraticCurveTo(58, 26, 0, 25); for (let n = 1; n < 6; n++) g.lineTo((n % 2 ? 6 : 0) * Math.min(1, u * 3), 25 - n * 10); g.closePath(); g.fillStyle = '#cf9a50'; g.fill(); if (u > 0.05) { limb([[1, -30], [5, -16], [1, -4], [6, 8], [2, 21]], '#f6e6c0', 7); } limb([[14, -4], [52, -10]], '#a8743a', 3); limb([[20, -30], [26, 22]], '#a8743a', 2.4); limb([[10, -30], [40, -27]], '#e6bd7c', 3);
          for (let n = 0; n < 4; n++) limb([[56 - n * 7, 21 - n * 2], [38 - n * 8, 13 - n * 7]], '#b57c55', 9); limb([[58, 12], [46, -6], [36, -8]], '#a26a44', 10);
        }, 0, f);
        links([200 - d - 70, 190 + w], [200 + d + 70, 190 + w], 44, 19, 4.6); if (u > 0.1) for (let n = 0; n < 9; n++) { const t = cl((s - 2.6 - n * 0.09) / 1.2); if (t > 0 && t < 1) oval(200 + (RN[n] - 0.5) * 50, 150 + t * t * 110, 2, 1.6, `rgba(246,230,192,${1 - t})`); }
      });
    },
    /** 海湾：船对着沙滩冲过去 */
    bay({ s, now, p, B }) {
      const v = (NOW = cam(p, now)), st = 0.34; wash(['#7f97a6', '#b7c3bd', '#ecd9b4']); banks(now, '#7b8f9b', '#8a9da6');
      lens(v, 0.5, () => { poly([[150, 200], [230, 160], [330, 140], [440, 118], [620, 110], [1900, 90], [1900, 300], [150, 300]], '#9a9384'); poly([[-1500, 200], [-1500, 150], [-300, 140], [-60, 168], [40, 200]], '#a7a596'); });
      lens(v, 1, () => {
        sea(0, now, { storm: st, base: 186, c: '#5f8b96' }); poly([[470, 200], [560, 160], [700, 150], [1900, 120], [1900, 178], [900, 188], [560, 198]], '#b3a27a'); for (const x of [520, 580, 660]) S.bush(x, 196, 1);
        const x = p.x, hit = p.hit, y = seaAt(x, 1.2, now, st, 192), shake = hit && B.at.startsWith('船底') ? Math.sin(s * 34) * 3 * Math.exp(-Math.max(0, s - 2) * 2) * ramp(s, 1.6, 2) : 0, r = hit > 0.9 ? 0.07 : Math.sin(now * 1.2) * 0.07;
        grain(x + shake, lerp(y, 196, hit), 0.72, { sail: 0.02, fore: hit > 0.5 ? 0.3 : ramp(p.x, 10, 80), rot: r * 1, now, band: 1, broke: p.broke, deck: () => { const f = p.swim; for (let n = 0; n < 7; n++) put(-20 + n * 15, f * [0, 0, 0, 0, 1, 4, 9][n], 1, () => mite(0, 0, 2.7, ['#a83f3a', '#8f6a3f', '#7a8f9a', '#8a8272', '#a83f3a', '#6f8f7a', '#c98a5a'][n]), f * [-0.12, 0.3, 0, 0.45, 0.2, 0.8, 1.25][n]); if (f < 0.1) person('julius', 86, -3, { k: 0.42, h1: [32, -72] }); } });
        if (hit > 0.6) { for (let n = 0; n < 2; n++) spray(x - 66 - n * 22, 196, 74, wrap(now * 0.5 + n * 0.5), n * 44); }
        for (let k = 2; k < 5; k++) { const q = [[-1500, 900]], b = 192 + (k - 2) * 12, lim = 460; for (let u = -1500; u <= lim; u += 14) q.push([u, seaAt(u, k, now, st, b) ]); q.push([lim + 16, 900]); poly(q, ['#4f7f8c', '#437180', '#376272'][k - 2]); for (let u = -300; u < lim - 20; u += 58) limb([[u, seaAt(u, k, now, st, b) + 4], [u + 12, seaAt(u + 12, k, now, st, b) + 3], [u + 22, seaAt(u + 22, k, now, st, b) + 5]], 'rgba(236,246,244,.5)', 2.4);
          if (p.swim > 0.02 && k < 4) for (let n = 0; n < 6; n++) { const u = lerp(258, 336, cl(p.swim * 0.75 + RN[n + k * 9] * 0.5 - 0.3)) + n * 5 - 14 + (k - 2) * 8, yy = seaAt(u, k, now, st, b) + 2; if (n % 2) { limb([[u - 9, yy + 1], [u + 10, yy - 2]], '#8f5a3a', 4); } limb([[u, yy - 2], [u + 8, yy - 7 + Math.sin(now * 4 + n) * 3]], '#a26a44', 2.2); oval(u, yy - 6, 3.4, 3.7, ['#2a1c1a', '#8a7a6a', '#3a2a22'][n % 3]); oval(u + 1.2, yy - 5.4, 2.4, 2.8, '#a26a44'); } }
        { const w = Math.sin(now * 0.9) * 5, edge = [[1900, 166], [900, 180], [560, 190], [440, 200], [388, 212], [350, 232], [300, 270], [230, 340], [120, 480], [-60, 900]]; poly([...edge.map(([a, b]) => [a - (b > 195 ? 9 + w : 0), b - 1]), [1900, 900]], '#eef3e8'); poly([...edge.map(([a, b]) => [a - (b > 195 ? w * 0.6 : 0), b + 1]), [1900, 900]], '#c4ab78'); poly([...edge.map(([a, b]) => [a + 20, b + 5]), [1900, 900]], '#dcc592'); }
        if (p.swim > 0.5) for (let n = 0; n < 5; n++) fade((p.swim - 0.5) * 2, () => mite(404 + n * 17, 226 - n * 3 + (n % 2) * 9, 1.8, ['#a83f3a', '#8a8272', '#6f8f7a', '#7a8f9a', '#a83f3a'][n]));
      });
    },
    /** 水里的保罗，抱着一块木板 */
    swim({ now, p }) {
      const v = (NOW = cam(p, now)), st = 0.5; wash(['#7f97a6', '#b7c3bd', '#e4d8bd']); banks(now, '#7b8f9b', '#8a9da6'); lens(v, 0.5, () => poly([[230, 180], [330, 150], [480, 128], [1900, 110], [1900, 300], [230, 300]], '#b3a27a'));
      lens(v, 1, () => {
        sea(0, now, { storm: st, base: 160, c: '#5f8b96' }); put(20, 162, 0.36, () => grain(0, 0, 1, { sail: 0.02, rot: 0.06, now, broke: 1 })); { const x = 318, y = seaAt(x, 1, now, st, 168); person('sailor', x, y + 62, { k: 0.8, face: 1, lean: 0.5, h1: [44, -62 + Math.sin(now * 3) * 12] }); } sea(1, now, { storm: st, base: 170, c: '#4f7f8c' });
        const x = 196, y = seaAt(x, 2, now, st, 176), r = cl((seaAt(x + 40, 2, now, st, 176) - seaAt(x - 40, 2, now, st, 176)) / 100, -0.3, 0.3); put(x, y, 1.25, () => { paul(-8, 58, { lean: 0.42, nod: -0.32, h1: [40, -56], h2: [32, -58] }); box(-16, -4, 88, 10, '#8f5a3a', 2); limb([[-12, 1], [68, 1]], '#6d3f28', 1.4); oval(33, -5, 5, 4.4, '#a26a44'); }, r);
        { const q = 78, yy = seaAt(q, 2, now, st, 178); box(q - 34, yy - 5, 62, 9, '#7a4a30', 2); person('con2', q - 10, yy + 56, { lean: 0.4, nod: -0.1, h1: [36, -54], h2: [28, -55] }); } sea(2, now, { storm: st, base: 178, c: '#437180' }); sea(3, now, { storm: st, base: 190, c: '#376272' }); sea(4, now, { storm: st, base: 206, c: '#2b5262' }); spray(150, 196, 50, wrap(now * 0.4)); spray(300, 200, 50, wrap(now * 0.4 + 0.5), 40);
      });
    },
    /** 沙滩 */
    beach({ s, now, p, B }) {
      const m = B.p.m, v = (NOW = cam(p, now)); wash(m === 2 ? ['#4f5f70', '#7f8f98', '#b3b5a8'] : ['#7f97a6', '#b7c3bd', '#ecdcb8']); banks(now, m === 2 ? '#414e5c' : '#7b8f9b', m === 2 ? '#4b5967' : '#8a9da6');
      lens(v, 0.7, () => { sea(0, now, { storm: 0.25, base: 152, c: '#5f8b96' }); if (B.at.startsWith('船没有') || m === 2) { for (let n = 0; n < 7; n++) { const x = 100 + n * 27, y = seaAt(x, 0, now, 0.25, 152); put(x, y + 1, 0.7, () => box(-13, -3, 28, 6, n % 2 ? '#7d4a30' : '#69402b', 1), Math.sin(now + n) * 0.2 + (n % 2 ? 0.5 : -0.2)); } } else put(160, 156, 0.42, () => grain(0, 0, 1, { sail: 0.02, rot: 0.08, now, broke: 1 })); sea(1, now, { storm: 0.22, base: 156, c: '#4f7f8c' }); sea(2, now, { storm: 0.18, base: 160, c: '#437180' }); poly([[330, 176], [420, 140], [560, 118], [1900, 80], [1900, 300], [330, 300]], '#a59a80'); });
      lens(v, 1, () => {
        const e = [[-1600, 900]]; for (let x = -1600; x <= 1900; x += 24) e.push([x, 192 + Math.sin(x * 0.02 + now * 0.5) * 4 - Math.max(0, x - 260) * 0.05]); e.push([1900, 900]); poly(e, '#e8efe6'); poly(e.map(([x, y]) => [x, y < 800 ? y + 5 + Math.sin(now * 0.9) * 2 : y]), '#c4ab78'); poly(e.map(([x, y]) => [x, y < 800 ? y + 22 : y]), '#dcc592');
        for (const [x, y, r] of [[60, 262, 0.2], [330, 268, -0.3], [150, 222, 0.5]]) put(x, y, 1, () => box(-20, -3, 42, 7, '#8f5a3a', 2), r);
        if (m === 0) {
          const crawl = (w, x, y, t0, f = 1) => { const u = ramp(s, t0, t0 + 2.6); person(w, x + f * u * 26, y + u * 12, { face: f, k: 0.94, sit: 0.75, seat: 22, lean: 1.05 - 0.2 * u, nod: -0.1, h1: [44, -6], h2: [36 + 6 * Math.sin(now * 3) * (1 - u), -4] }); };
          person('sailor2', 84, 222, { sit: 1, seat: 9, lean: 0.4, nod: 0.4, k: 0.9 }); crawl('sailor', 118, 212, 0); crawl('con1', 168, 206, 1.4); crawl('soldier', 40, 236, 2.4); person('mate', 272, 226, { face: -1, lean: 0.34, nod: 0.2, h1: [34, -40], h2: [28, -38] }); person('julius', 334, 240, { face: -1, h1: [34, -62 + (Math.sin(now * 3) > 0 ? 5 : 0)], nod: 0.06 });
        } else {
          for (let n = 0; n < 46; n++) if (m < 2 || RN[n + 5] < 0.78) mite(-150 + RN[n + 5] * 640, 210 + RN[n + 55] * 14, 2.3, ['#8a8272', '#a83f3a', '#7a8f9a', '#6f8f7a', '#c98a5a', '#7a7a70'][n % 6], n % 2 ? '#a26a44' : '#8f5a3a');
          person('julius', 316, 244, { face: -1, nod: 0.1 }); paul(236, 246, { face: m === 2 ? 1 : -1, nod: m === 2 ? 0 : -0.04 }); person('luke', 192, 246, { face: 1, h1: m === 2 ? [14, -56] : null, h2: m === 2 ? [10, -54] : null }); person('pilot', 118, 246, { sit: 1, seat: 9, lean: 0.35, nod: 0.3 }); person('sailor3', 68, 248, { sit: 1, seat: 9, lean: 0.3, nod: 0.35 }); person('soldier', 14, 246, { face: 1 });
        }
        if (p.men > 0.01) [['man2', 0], ['woman2', 1], ['man', 2]].forEach(([w, n]) => { const x = 520 - p.men * 84 + n * 32, y = 224 + n * 5, k = 0.62 + n * 0.03; person(w, x, y, { k, face: -1, step: now * 5 + n, h1: [24, -78] }); if (n !== 1) { limb([[x - 24 * k, y - 78 * k], [x - 27 * k, y - 104 * k]], '#6b4530', 3); S.blaze(x - 27 * k, y - 102 * k, 9, 17, now); } });
      }); if (p.rain > 0.02) rain(now, 0.4 * p.rain);
    },
  };

  /** 码头：该撒利亚、西顿、每拉共用。右边是岸，左边是船 */
  function port({ s, now, p, B }) {
    const m = B.p.m, v = cam(p, now); sky(m === 3 ? 'noon' : 'day', v, now, { hills: null, sun: [70, 44, 14] }); lens(v, 0.5, () => poly(m === 3 ? [[330, 200], [420, 110], [520, 60], [640, 90], [760, 40], [1500, 60], [1500, 260], [330, 260]] : [[420, 196], [470, 160], [560, 138], [1500, 110], [1500, 260], [420, 260]], m === 3 ? '#8f8f8a' : '#b7a47c'));
    lens(v, 1, () => {
      sea(0, now, { base: 200 }); const big = m === 3; if (big) grain(20, 226, 1.62, { sail: 0.05, now, rot: Math.sin(now * 0.8) * 0.01, deck: () => { person('sailor', -40, 0, { k: 0.56, h1: [18, -92] }); person('owner', 28, 0, { k: 0.56, face: 1, h1: [22, -60] }); } }); else S.ship(42, 232, 1.5, { now, sail: 0.06, rot: Math.sin(now * 0.9) * 0.012, deck: () => { person('sailor3', -30, 0, { k: 0.62, h1: [18, -92], nod: -0.2 }); person('sailor', 6, 0, { k: 0.62, face: 1, h1: [24, -40] }); if (m === 0) person('con2', 40, 0, { k: 0.62, face: -1, nod: 0.3 }); } }); sea(2, now, { base: 208 });
      for (const [x, y, k] of [[430, 206, 1.1], [512, 196, 1.2], [600, 190, 1.3], [700, 184, 1.3], [800, 182, 1.4], [920, 180, 1.3], [1060, 176, 1.4]]) house(x + (m === 3 ? 60 : 0), y, k); palm(566, 208, 1, now); poly([[196, 236], [440, 236], [520, 214], [1900, 170], [1900, 700], [196, 700]], '#c9b083'); box(196, 236, 1700, 9, '#a68c64'); for (let n = 0; n < 30; n++) limb([[200 + n * 52, 248], [200 + n * 52, 290]], '#a68c64', 2);
      poly([[126, 204], [220, 232], [220, 239], [126, 211]], '#8a5a34'); for (let n = 0; n < 5; n++) limb([[142 + n * 16, 209 + n * 4.8], [142 + n * 16, 214 + n * 4.8]], '#5d3d2b', 2); limb([[208, 238], [208, 214]], '#6b4530', 8);
      if (m === 0) { const go = B.at.startsWith('码头'), u = go ? ramp(s, 0.6, 5.5) : 1, st = go && s > 0.7 && s < 5 ? now * 5 : null, X = (x) => x - u * 34; bound('con1', X(204), lerp(232, 224, u), { face: -1, step: st, nod: 0.35, k: 0.96 }); bound('con2', X(284), 240, { face: -1, step: st, nod: 0.35 }); paul(X(346), 240, { face: -1, step: st, nod: 0.04 }); person('soldier', 374, 242, { face: -1 }); limb([[352, 242], [352, 150]], '#d8b777', 2.4); poly([[352, 138], [348, 152], [356, 152]], '#dfe6ea'); person('julius', 420, 242, { face: -1, h1: [32, -62 + (Math.sin(now * 3.4) > 0 ? 6 : 0)], nod: 0.04 }); person('luke', 470, 238, { face: -1, k: 0.95 }); }
      if (m === 1 || m === 2) { const st = Math.abs(p.x - B.p.x) > 2 ? now * 6 : null, near = m === 1 && !st; paul(p.x, 240, { face: m === 1 ? 1 : -1, step: st, h1: near ? [22, -62] : null, h2: near ? [14, -54] : null }); person('friend1', 396, 238, { face: -1, h1: m === 2 ? [24, -96 + Math.sin(now * 5) * 5] : [30, -66], h2: m === 2 ? null : [22, -56] }); person('woman2', 436, 238, { face: -1, h1: [22, -48], h2: [17, -45] }); if (m === 1) { oval(414, 187, 12, 5, '#a8844f'); oval(414, 183, 8, 5, '#d9a860'); } person('soldier', 300, 238, { face: m === 1 ? 1 : -1, a: 1 }); if (m === 2) person('julius', 216, 240, { face: 1 }); }
      if (big) { for (let n = 0; n < 4; n++) { const t = wrap(now * 0.05 + n / 4), x = lerp(430, 132, t), y = x < 220 ? lerp(206, 239, (x - 126) / 94) : 239; person(['sailor3', 'servant', 'sailor2', 'servant'][n], x, y, { face: -1, step: now * 5 + n, lean: 0.26, k: 0.96, h1: [10, -92], h2: [-2, -88] }); sack(x + 2, y - 84, 0.86); } for (const [x, y] of [[450, 240], [476, 240], [463, 216], [500, 238]]) sack(x, y, 1); person('julius', 330, 246, { face: -1, h1: [30, -62] }); paul(370, 248, { face: -1 }); }
    });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
