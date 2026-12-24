// 《法华经·譬喻品》故事版的画面：火宅。佛 = 莲花座上的金光（不画样子），舍利弗 = 蓝白光，父亲 = 橙光，孩子 = 一群小金光。
// 车的分法照本站译文（梵本）：鹿车 = 声闻，羊车 = 独觉，牛车 = 菩萨。拉车的牛只画线条；诗里的鬼怪只画暗处的眼睛，不画血腥。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';

const FIRE = '240,140,74', FATHER = '236,158,96', JADE = '142,200,170';
export const BEATS = [
  { at: '又高兴，又后悔', set: 'hall', dur: 4.5, p: { sari: 1 } },
  { at: '错失了佛那样的智慧', set: 'grove', dur: 4.5, p: { far: 1 } },
  { at: '一个人到山洞', set: 'grove', dur: 5, p: { far: 0.35 }, roam: 1 },
  { at: '他也会成佛，名叫莲华光', set: 'hall', dur: 5, p: { sari: 1, bloom: 1 } },
  { at: '用金绳划成棋盘般的方格', set: 'pure', dur: 6, p: { on: 1 } },
  { at: '降下一场大花雨', set: 'hall', dur: 5.5, p: { sari: 1, bloom: 1, rain: 1 } },
  { at: '还有许多弟子听糊涂了', set: 'hall', dur: 4.5, p: { sari: 1, fog: 1 } },
  { at: '打个比方', set: 'hall', dur: 4.5, p: { sari: 1, fog: 0.3, tell: 1 } },
  { at: '他有一座大宅', set: 'house', dur: 5, p: { near: 0, kids: 0.35 } },
  { at: '这座宅子只有一扇门', set: 'house', dur: 5.5, p: { near: 1, kids: 0.35 }, rot: 1 },
  { at: '一场大火从四面八方燃起', set: 'house', dur: 5, p: { near: 0.2, fire: 0.8, kids: 0.7 } },
  { at: '他们不知道房子着火了', set: 'house', dur: 5, p: { near: 0.12, fire: 0.85, kids: 1, dad: 1, close: 1 } },
  { at: '抱在怀里带出去', set: 'house', dur: 5, p: { near: 0.1, fire: 0.9, kids: 1, dad: 1, close: 1, side: 1 }, hug: 1 },
  { at: '来呀，孩子们，快出来', set: 'house', dur: 5, p: { near: 0.1, fire: 0.95, kids: 1, dad: 1 }, call: 1 },
  { at: '一次又一次地看着父亲', set: 'house', dur: 5, p: { near: 0.12, fire: 1, kids: 1, dad: 1, close: 0.8, side: 0.55 }, glance: 1 },
  { at: '他想出了一个办法', set: 'house', dur: 4.5, p: { near: 0.1, fire: 1, kids: 1, dad: 1 }, idea: 1 },
  { at: '牛车、羊车、鹿车，「你们喜欢', set: 'three', dur: 6, p: { on: 1 } },
  { at: '谁也不等谁', set: 'house', dur: 6, p: { near: 0.1, fire: 1, kids: 1, dad: 1, run: 1 } },
  { at: '在村子露天的十字路口坐下', set: 'cross', dur: 5, p: { come: 1 } },
  { at: '把那些可爱的玩具给我们吧', set: 'cross', dur: 4.5, p: { come: 1, z: 1.9, cx: 200, cy: 212 }, ask: 1 },
  { at: '快如疾风的大牛车', set: 'cart', dur: 7, p: { on: 1 } },
  { at: '同一种颜色、同一种样式', set: 'same', dur: 5.5, p: { on: 1 } },
  { at: '他算不算说谎', set: 'weigh', dur: 5, p: { on: 1 } },
  { at: '只要保住了性命', set: 'weigh', dur: 4.5, p: { on: 1, safe: 1 } },
  { at: '佛自己，就像那位父亲', set: 'hall', dur: 4.5, p: { sari: 1, dad: 1 } },
  { at: '烧着的是生、老、病、死', set: 'world', dur: 6, p: { on: 1 } },
  { at: '却不觉得这是苦', set: 'world', dur: 5, p: { on: 1, play: 1, z: 1.6, cx: 194, cy: 168 } },
  { at: '鹿车，是听佛讲法', set: 'roads', dur: 7, p: { on: 1 } },
  { at: '都是同一辆大车：成佛的路', set: 'roads', dur: 5.5, p: { on: 1, one: 1 } },
  { at: '毒蛇和蝎子在里面做窝', set: 'dark', dur: 6, p: { on: 1 } },
  { at: '发出可怕的爆裂声', set: 'house', dur: 5, p: { near: 0.12, fire: 1.15, kids: 1, dad: 1 }, crack: 1 },
  { at: '诗里的父亲冲了进去', set: 'house', dur: 7, p: { near: 0.1, fire: 1.1, kids: 1, dad: 1 }, rush: 1 },
  { at: '今天我安心了', set: 'cross', dur: 4.5, p: { come: 1 }, rest: 1 },
  { at: '在四方四隅到处游玩', set: 'roam', dur: 6, p: { on: 1 } },
  { at: '你们是我的孩子，我是你们的父亲', set: 'hall', dur: 5, p: { sari: 1, bloom: 0.6, kin: 1 } },
  { at: '还不是终点', set: 'onward', dur: 6, p: { on: 1 } },
  { at: '常怀慈心的人', set: 'hall', dur: 5.5, p: { sari: 1, bloom: 1, pass: 1 } },
  { at: '傲慢自大的人', set: 'closed', dur: 5, p: { on: 1 } },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = {
  hall: { sari: 0.3, bloom: 0, rain: 0, fog: 0, tell: 0, dad: 0, kin: 0, pass: 0 }, grove: { far: 0 }, pure: { on: 0 },
  house: { near: 0, fire: 0, kids: 0, dad: 0, run: 0, close: 0, side: 0 }, three: { on: 0 }, cross: { come: 0, ...CAM }, cart: { on: 0 }, same: { on: 0 }, weigh: { on: 0, safe: 0 },
  world: { on: 0, play: 0, ...CAM }, roads: { on: 0, one: 0 }, dark: { on: 0 }, roam: { on: 0 }, onward: { on: 0 }, closed: { on: 0 },
};
const N = 12; // 孩子画十二个：经文说「五个、十个或二十个」
const PETALS = (() => { const r = seeded(13); return Array.from({ length: 90 }, () => [L + r() * (R - L), r(), r() * TAU, 0.7 + r() * 0.8]); })();
const TONGUES = (() => { const r = seeded(29); return Array.from({ length: 120 }, () => [r(), r() * TAU, 0.6 + r() * 0.8, r()]); })();

const sets = (K) => {
  const { g, at, bale, clouds, ell, fill, hills: ridge, ink, jar, light, moon, palm, path, ring, seg, shout, sky, dawn } = K;
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const hills = (y, ...a) => { ridge(y, ...a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#101a35') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) seg(L - 300, y + n * (4 + n), R + 300, y + n * (4 + n), PALE, n ? 0.15 : 0.8, n ? 0.6 : 1.1); };
  const kid = (x, y, a = 1) => light(x, y, 2.9, GOLD, a), dad = (x, y, a = 1, r = 5.6) => light(x, y, r, FATHER, a), sari = (x, y, a = 1) => light(x, y, 4.6, LAMP, a);
  const dots = (x0, y0, x1, y1, k, c = GOLD, bow = 0) => { for (let n = 0; n <= 22 * k; n++) { const t = n / 22; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * bow, 1.2, 1.2); fill(`rgba(${c},0.85)`); } };
  /** 一棵树：圆冠，里面一层层叶弧 */
  const tree = (x, y, h, a = 0.8) => { g.globalAlpha = a; for (const d of [-2, 2]) { g.beginPath(); g.moveTo(x + d * 1.6, y); g.quadraticCurveTo(x + d * 0.6, y - h * 0.3, x + d, y - h * 0.6); ink(PALE, 0.9, 1.1); } for (const [dx, dy, r] of [[-h * 0.24, -h * 0.66, h * 0.22], [h * 0.24, -h * 0.66, h * 0.22], [0, -h * 0.84, h * 0.28]]) { ell(x + dx, y + dy, r, r * 0.8); fill('#17284a'); ink(PALE, 0.85, 1); for (let n = 1; n < 5; n++) for (let q = 0; q < 5; q++) { const t = Math.PI * (0.1 + q * 0.2); ell(x + dx + Math.cos(t) * r * n * 0.19, y + dy + r * 0.2 - Math.sin(t) * r * n * 0.17, r * 0.12, r * 0.08, 0, Math.PI, TAU); ink(PALE, 0.4, 0.6); } } g.globalAlpha = 1; };
  /** 莲花座，(x, y) 是座底中间；open 花瓣开多大 */
  function lotus(x, y, w, open = 1) {
    for (const [row, n, k] of [[0, 9, 1], [1, 7, 0.8], [2, 5, 0.6]]) for (let q = 0; q < n; q++) { const t = (q / (n - 1) - 0.5) * 2, a = t * 1.15 * open, len = w * 0.42 * k * (1 - Math.abs(t) * 0.18); at(x + t * w * 0.34 * k, y - row * w * 0.045, a, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-len * 0.34, -len * 0.55, 0, -len); g.quadraticCurveTo(len * 0.34, -len * 0.55, 0, 0); g.closePath(); fill(['#1b2a4d', '#223459', '#2b3f69'][row]); ink(GOLD, 0.95, 1.1); for (const d of [-0.12, 0, 0.12]) { g.beginPath(); g.moveTo(0, -len * 0.1); g.quadraticCurveTo(len * d, -len * 0.5, len * d * 0.4, -len * 0.86); ink(GOLD, 0.35, 0.5); } }); }
    g.beginPath(); g.moveTo(x - w * 0.4, y); g.quadraticCurveTo(x, y + w * 0.13, x + w * 0.4, y); g.closePath(); fill('#1b2a4d'); ink(GOLD, 0.9, 1.1);
  }
  /** 佛：莲花座上的一团光，后面几圈光轮 */
  function buddha(x, y, now, k = 1) { for (let n = 0; n < 6; n++) ring(x, y, 17 + n * 9 * k, GOLD, 0.75 - n * 0.11, n % 2 ? 0.7 : 1.2); for (let n = 0; n < 48; n++) { const a = (n / 48) * TAU + now * 0.015, r0 = 17 + 45 * k; seg(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * (r0 + (n % 2 ? 7 : 14)), y + Math.sin(a) * (r0 + (n % 2 ? 7 : 14)), GOLD, 0.55, 0.8); } light(x, y, 9, GOLD, 1); }
  const petals = (a, now) => { for (const [x, t0, w, k] of PETALS) { const t = (t0 + now * 0.07) % 1; at(x + Math.sin(now * 0.7 + w) * 12, -50 + t * 300, w + now * 0.6, () => { g.beginPath(); g.moveTo(0, -5 * k); g.quadraticCurveTo(4 * k, 0, 0, 5 * k); g.quadraticCurveTo(-4 * k, 0, 0, -5 * k); fill(`rgba(240,206,196,${0.8 * a * Math.sin(Math.PI * t)})`); }); } };
  /** 一条火舌 */
  const tongue = (x, y, h, now, w, a) => { const s1 = Math.sin(now * 3.1 + w) * h * 0.13, s2 = Math.sin(now * 4.3 + w * 2) * h * 0.1; g.beginPath(); g.moveTo(x - h * 0.17, y); g.bezierCurveTo(x - h * 0.3 + s2, y - h * 0.4, x + s1 - h * 0.05, y - h * 0.6, x + s1 + s2, y - h); g.bezierCurveTo(x + s1 + h * 0.12, y - h * 0.62, x + h * 0.32 + s2, y - h * 0.36, x + h * 0.17, y); g.closePath(); fill(`rgba(190,74,40,${0.34 * a})`); ink(FIRE, 0.95 * a, 1.2); g.beginPath(); g.moveTo(x - h * 0.07, y); g.quadraticCurveTo(x - h * 0.1 + s2, y - h * 0.3, x + s1 * 0.6, y - h * 0.58); g.quadraticCurveTo(x + h * 0.13 + s2, y - h * 0.28, x + h * 0.08, y); ink(GOLD, 0.85 * a, 0.9); };
  /** 沿一条线烧起来的火 */
  const blaze = (x0, y0, x1, y1, h, n, k, now, seed = 0) => { for (let q = 0; q < n; q++) { const [u, w, z, d] = TONGUES[(q + seed) % TONGUES.length], a = cl(k * 1.6 - d * 0.6); if (a > 0.03) tongue(lerp(x0, x1, (q + 0.3 + u * 0.4) / n), lerp(y0, y1, (q + 0.3 + u * 0.4) / n), h * z * a * (0.92 + 0.08 * Math.sin(now * 5 + w)), now, w, a); } };
  const sparks = (x, y, w, h, now, a) => { for (let n = 0; n < 40; n++) { const [u, t0, z, d] = TONGUES[n], t = (now * 0.22 * z + d) % 1; ell(x + (u - 0.5) * w + Math.sin(t * 6 + t0) * 9, y - t * h, 1.3 * (1 - t) + 0.3, 1.3 * (1 - t) + 0.3); fill(`rgba(${n % 3 ? FIRE : GOLD},${a * (1 - t)})`); } };

  /** 那座老宅。地面 y=216，门在右边。fire 火多大；inside 屋里亮不亮 */
  function manor(now, { fire = 0, door = 1, inside = 1 } = {}) {
    if (fire > 0.02) { const q = g.createRadialGradient(154, 130, 20, 154, 130, 230); q.addColorStop(0, `rgba(214,96,48,${0.42 * cl(fire)})`); q.addColorStop(1, 'rgba(214,96,48,0)'); g.fillStyle = q; g.fillRect(-90, -110, 490, 480); }
    // 歪了的楼阁
    at(112, 88, -0.07, () => { g.beginPath(); g.rect(-34, -40, 68, 44); fill('#18233f'); ink(PALE, 0.85, 1.1); for (let y = -35; y < 2; y += 6) seg(-32, y, 32, y, PALE, 0.16, 0.5); path([[-46, -38], [-28, -62], [24, -60], [46, -36]]); g.closePath(); fill('#2a2a34'); ink(GOLD, 0.85, 1.2); for (let n = 0; n < 15; n++) seg(-27 + n * 3.6, -61, -44 + n * 6.2, -38, GOLD, 0.35, 0.6); for (const x of [-20, 6]) { g.beginPath(); g.rect(x, -28, 13, 16); fill(fire > 0.2 ? `rgba(${FIRE},${0.55 * cl(fire)})` : '#070b17'); ink(PALE, 0.9, 0.9); } path([[22, -40], [30, -22], [24, -10], [34, 4]]); ink('8,12,24', 0.9, 2.4); }); // 裂缝
    // 屋身：正面剖开，看得见里面
    g.beginPath(); g.rect(38, 128, 226, 88); fill('#18233f'); ink(PALE, 0.9, 1.4);
    g.beginPath(); g.rect(52, 138, 178, 78); const iq = g.createLinearGradient(0, 138, 0, 216); iq.addColorStop(0, fire > 0.1 ? `rgba(${Math.round(lerp(24, 116, cl(fire)))},${Math.round(lerp(30, 46, cl(fire)))},40,1)` : '#161d34'); iq.addColorStop(1, '#0c1226'); g.fillStyle = iq; g.fill(); ink(GOLD, 0.8, 1.1);
    for (let n = 0; n < 9; n++) seg(54, 146 + n * 8, 228, 146 + n * 8, PALE, 0.08, 0.5);
    // 柱子，根部烂掉了
    for (const x of [58, 104, 150, 196, 222]) { g.beginPath(); g.rect(x - 3.5, 138, 7, 62); fill('#26345a'); ink(PALE, 0.85, 0.9); path([[x - 3.5, 200], [x - 2, 207], [x - 0.5, 202], [x + 1, 211], [x + 2, 204], [x + 3.5, 200]]); fill('#26345a'); ink(PALE, 0.8, 0.9); for (let q = 0; q < 6; q++) seg(x - 1, 144 + q * 9, x - 0.4, 150 + q * 9, PALE, 0.35, 0.5); for (let q = 0; q < 4; q++) { ell(x - 5 + q * 3.4, 214, 1.7, 1); fill(`rgba(${PALE},0.5)`); } }
    // 剥落的墙泥
    for (const [x, y, w] of [[42, 150, 8], [43, 182, 6], [236, 142, 9]]) { path([[x, y], [x + w, y + 3], [x + w * 0.7, y + 13], [x + 1, y + 10]]); g.closePath(); fill('#0d1428'); ink(PALE, 0.6, 0.7); }
    // 门
    g.beginPath(); g.moveTo(238, 216); g.lineTo(238, 166); g.arc(249, 166, 11, Math.PI, TAU); g.lineTo(260, 216); g.closePath(); fill(fire > 0.1 ? '#5a2c22' : '#070b17'); ink(GOLD, 1, 1.5); if (door < 0.99) { g.beginPath(); g.moveTo(260, 166); g.lineTo(lerp(238, 274, door), 172); g.lineTo(lerp(238, 274, door), 221); g.lineTo(260, 216); g.closePath(); fill('#3a2f22'); ink(GOLD, 0.95, 1.1); }
    // 茅草顶，一处处往下掉
    path([[18, 136], [62, 92], [244, 92], [288, 136]]); g.closePath(); fill('#2c2a30'); ink(GOLD, 0.95, 1.5); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let x = 14; x < 294; x += 6) { const y = 92 + r * 8; seg(x + (r % 2) * 3, y, x + (r % 2) * 3 - 2 + ((x * 7) % 5), y + 9, GOLD, 0.42, 0.7); } g.restore(); for (let x = 20; x < 288; x += 5) seg(x, 135, x + Math.sin(x) * 2, 141 + ((x * 13) % 7), GOLD, 0.75, 0.9);
    for (const [x, y, w] of [[176, 106, 20], [78, 118, 14]]) { ell(x, y, w, 6, 0.1); fill('#0a0f20'); ink(GOLD, 0.8, 0.9); for (let n = -2; n <= 2; n++) seg(x + n * w * 0.35, y - 5, x + n * w * 0.35, y + 5, PALE, 0.55, 0.9); } // 破洞里露出椽子
    if (fire > 0.02) { blaze(26, 134, 280, 134, 34, 17, fire, now, 3); blaze(64, 94, 242, 94, 44, 14, fire, now, 24); blaze(80, 28, 144, 30, 28, 5, fire - 0.15, now, 44); blaze(28, 216, 50, 216, 36, 3, fire, now, 52); blaze(266, 216, 280, 216, 26, 2, fire - 0.1, now, 58); sparks(154, 90, 250, 130, now, cl(fire)); }
  }
  /** 玩具：球、陀螺、铃鼓、木马轮 */
  function toys(now) { ell(78, 209, 4.4, 4.4); fill('#5a3140'); ink(GOLD, 0.95, 0.9); seg(74, 208, 82, 210, GOLD, 0.8, 0.7); at(126, 210, Math.sin(now * 5) * 0.14, () => { path([[-5, -5], [5, -5], [0, 5]]); g.closePath(); fill('#22335a'); ink(GOLD, 0.95, 0.9); seg(0, -9, 0, -5, GOLD, 0.95, 1); }); ring(172, 207, 5.4, GOLD, 0.95, 1.2); for (let n = 0; n < 5; n++) { ell(172 + Math.cos(n * 1.26) * 5.4, 207 + Math.sin(n * 1.26) * 5.4, 1.2, 1.2); fill(`rgba(${GOLD},0.95)`); } ring(210, 208, 4.6, GOLD, 0.9, 1); for (let n = 0; n < 4; n++) seg(210, 208, 210 + Math.cos(n * 1.57 + now) * 4.6, 208 + Math.sin(n * 1.57 + now) * 4.6, GOLD, 0.8, 0.7); }
  const playing = (n, now) => { const x = 68 + ((n * 47) % 150); return [x + Math.sin(now * (1 + (n % 3) * 0.3) + n * 2) * 9, 203 - ((n * 7) % 5) * 9 - Math.abs(Math.sin(now * 2.6 + n)) * 5]; };

  /** 车：k 大小；head 车头标记 ox / goat / deer；ornate 宝车 */
  function cart(x, y, k, head, { ornate = 0, roll = 0, a = 1 } = {}) {
    at(x, y, 0, () => {
      g.scale(k, k); g.globalAlpha = a;
      const wheel = (wx, r) => { ring(wx, -r, r, GOLD, 1, 2); ring(wx, -r, r - 3, GOLD, 0.6, 0.8); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + roll; seg(wx + Math.cos(t) * 3, -r + Math.sin(t) * 3, wx + Math.cos(t) * (r - 3), -r + Math.sin(t) * (r - 3), GOLD, 0.9, 1.1); } ell(wx, -r, 3, 3); fill(`rgba(${GOLD},1)`); };
      g.beginPath(); g.moveTo(-30, -20); g.lineTo(30, -20); g.lineTo(26, -36); g.lineTo(-26, -36); g.closePath(); fill(ornate ? '#4a2c44' : '#26345a'); ink(GOLD, 1, 1.5); for (let n = 0; n < 9; n++) seg(-24 + n * 6, -35, -26 + n * 6.6, -21, GOLD, 0.45, 0.7); // 栏杆
      for (const e of [-24, 24]) seg(e, -36, e * 0.96, -66, GOLD, 1, 1.7); g.beginPath(); g.moveTo(-34, -64); g.quadraticCurveTo(0, ornate ? -96 : -84, 34, -64); g.closePath(); fill(ornate ? '#5a3140' : '#1d2b4c'); ink(GOLD, 1, 1.5); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(n * 2, ornate ? -80 : -74); g.quadraticCurveTo(n * 6, -72, n * 9.6, -64); ink(GOLD, 0.5, 0.7); }
      if (ornate) { for (let n = 0; n < 12; n++) { const bx = -32 + n * 5.8, sw = Math.sin(roll * 2 + n) * 0.8; seg(bx, -64, bx + sw, -59, GOLD, 0.8, 0.6); ell(bx + sw, -57.4, 1.7, 1.9); fill(`rgba(${GOLD},1)`); } seg(0, -80, 0, -103, GOLD, 1, 1.3); seg(-14, -101, 1, -101, GOLD, 1, 1.1); { const q = Math.sin(roll * 3) * 1.2; path([[-13, -101], [-4, -101], [-4 + q, -84], [-13 + q, -84]]); g.closePath(); fill('#7a3a3a'); ink(GOLD, 1, 0.9); } g.beginPath(); g.roundRect(-22, -44, 12, 8, 3); fill('#8a3a34'); ink(GOLD, 0.95, 0.9); g.beginPath(); g.roundRect(10, -44, 12, 8, 3); fill('#8a3a34'); ink(GOLD, 0.95, 0.9); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-24 + n * 9.6, -59); g.quadraticCurveTo(-19 + n * 9.6, -51, -14.4 + n * 9.6, -59); ink(LAMP, 0.85, 0.8); } for (const [q, c] of [[-18, '120,190,220'], [-6, '220,120,130'], [6, JADE], [18, '190,160,230']]) { ell(q, -28, 2.3, 2.3); fill(`rgba(${c},1)`); } }
      wheel(0, 17); seg(28, -24, 62, -24, GOLD, 1, 2);
      if (head !== 'none') at(68, -34, 0, () => { // 车头：一个头像标记
        ell(0, 0, 6.5, 8.5); fill('#26345a'); ink(LAMP, 1, 1.2); for (const e of [-1, 1]) { ell(e * 2.6, -1, 0.9, 0.9); fill(`rgba(${LAMP},1)`); ell(e * 8.4, -3, 3.2, 1.5, e * 0.4); fill('#26345a'); ink(LAMP, 0.95, 0.8); if (head === 'ox') { g.beginPath(); g.moveTo(e * 4, -7); g.quadraticCurveTo(e * 14, -9, e * 11, -19); ink(LAMP, 1, 1.9); } if (head === 'goat') { g.beginPath(); g.arc(e * 8, -7, 5, e > 0 ? Math.PI : 0, e > 0 ? Math.PI * 2.5 : -Math.PI * 1.5, e < 0); ink(LAMP, 1, 1.6); } if (head === 'deer') { seg(e * 3, -7, e * 8, -23, LAMP, 1, 1.5); seg(e * 4.6, -12, e * 11, -15, LAMP, 1, 1.2); seg(e * 6.6, -18, e * 13, -22, LAMP, 1, 1.2); } } ell(0, 5, 2.6, 1.6); ink(LAMP, 0.8, 0.8); });
      g.globalAlpha = 1;
    });
  }
  /** 一头白牛：侧面线条，头朝右；脚在 y=0 */
  function ox(x, y, k, step) {
    at(x, y, 0, () => {
      g.scale(k, k);
      for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, 0); ink(LAMP, 0.95, 5); g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -2); ink('66,84,128', 1, 2.6); }
      g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -68, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill('#a9b8dc'); ink('236,242,255', 1, 1.5);
      for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-32 + n * 7, -47); g.quadraticCurveTo(-28 + n * 7, -34, -33 + n * 7, -25); ink('90,108,156', 0.16, 0.7); } g.beginPath(); g.moveTo(40, -38); g.quadraticCurveTo(38, -28, 30, -22); ink('90,108,156', 0.8, 1);
      g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(GOLD, 1, 2.2); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(GOLD, 1, 2.2); ell(45, -58, 5, 2.2, 2.6); fill('#a9b8dc'); ink('236,242,255', 1, 1); ell(55, -54, 1.3, 1.3); fill('#1a2442'); ell(63, -44, 1, 0.8); fill('#1a2442');
      g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink('236,242,255', 1, 1.4); ell(-43 + Math.sin(step) * 2, -14, 2.2, 4); fill('#a9b8dc'); seg(30, -55, 38, -30, GOLD, 1, 2.2); for (let n = 0; n < 4; n++) { ell(33 + n * 1.7, -47 + n * 5, 1.5, 1.5); fill(`rgba(${GOLD},1)`); }
    });
  }
  const huts = (y, xs, k = 1) => { for (const [x, w] of xs) { g.beginPath(); g.rect(x, y - 20 * k, w, 20 * k); fill('#18233f'); ink(PALE, 0.8, 1); path([[x - 5, y - 19 * k], [x + w / 2, y - 36 * k], [x + w + 5, y - 19 * k]]); g.closePath(); fill('#22304f'); ink(GOLD, 0.8, 1); for (let n = 1; n < 6; n++) seg(x + w / 2, y - 36 * k, x - 5 + (n * (w + 10)) / 6, y - 19 * k, GOLD, 0.3, 0.5); g.beginPath(); g.rect(x + w * 0.4, y - 13 * k, 7 * k, 13 * k); fill(`rgba(${GOLD},0.55)`); ink(GOLD, 0.8, 0.8); } };

  return {
    hall({ s, now, p, B }) {
      sky(1); // 灵鹫山：几块斜斜的山岩
      for (const [x, w, h, c] of [[-60, 190, 128, '#15203f'], [460, 220, 140, '#15203f'], [60, 120, 84, '#1a2749'], [346, 130, 92, '#1a2749']]) { path([[x - w * 0.6, 222], [x - w * 0.2, 222 - h * 0.7], [x + w * 0.02, 222 - h], [x + w * 0.12, 222 - h * 0.82], [x + w * 0.34, 222 - h * 0.6], [x + w * 0.6, 222]]); g.closePath(); fill(c); ink(PALE, 0.65, 1); for (let n = 1; n < 9; n++) seg(x + w * 0.02 + n * w * 0.05, 222 - h * (1 - n * 0.1), x + w * (n * 0.06 - 0.06), 222 - h * (0.82 - n * 0.095), PALE, 0.22, 0.6); }
      ground(206); const bx = 200, by = 104, b = p.bloom;
      if (p.rain > 0.02) { petals(p.rain, now); for (let n = 0; n < 5; n++) { const x = 40 + n * 80, sw = Math.sin(now * 0.8 + n) * 7; g.beginPath(); g.moveTo(x - 26, 14 + (n % 2) * 14); g.bezierCurveTo(x - 10, 2 + sw + (n % 2) * 14, x + 8, 32 - sw + (n % 2) * 14, x + 28, 12 + (n % 2) * 14); g.bezierCurveTo(x + 14, 42 - sw + (n % 2) * 14, x - 8, 16 + sw + (n % 2) * 14, x - 26, 14 + (n % 2) * 14); g.globalAlpha = p.rain; fill('rgba(92,74,118,0.75)'); ink(GOLD, 0.85, 1); g.globalAlpha = 1; } } // 天衣
      lotus(bx, 178, 116, 0.8 + 0.2 * b); buddha(bx, by, now, 1 + 0.1 * Math.sin(now * 0.8)); if (b > 0.02) for (let n = 0; n < 3; n++) { const t = (now * 0.16 + n / 3) % 1; ring(bx, by, 66 + t * 120, GOLD, 0.45 * b * Math.sin(Math.PI * t), 1); }
      for (let n = 0; n < 46; n++) { const x = -90 + n * 13, y = 224 + (n % 4) * 7; if (Math.abs(x - 132) < 9) continue; light(x, y, 2.2, LAMP, 0.85 * (1 - 0.6 * p.fog)); if (p.fog > 0.05 && n % 3 === 0) { ell(x + 4, y - 11 + Math.sin(now + n) * 2, 7, 3.4); fill(`rgba(${PALE},${0.24 * p.fog})`); ell(x - 3, y - 9 + Math.sin(now + n) * 2, 5, 2.6); ink(PALE, 0.55 * p.fog, 0.7); } }
      const sx = 132, sy = 212; sari(sx, sy, p.sari); if (b > 0.1) { for (let n = 0; n < 3; n++) ring(sx, sy, 11 + n * 6, GOLD, b * (0.7 - n * 0.2), 1); if (!p.kin && !p.pass) lotus(sx, sy + 13, 30 * b, 1); }
      if (p.tell > 0.02) { const t = p.tell; for (const [x, y, r] of [[256, 92, 3], [268, 84, 4.6]]) { ell(x, y, r, r); fill('#1a2747'); ink(GOLD, t, 1); } ell(326, 66, 60 * t, 42 * t); fill('#0c142a'); ink(GOLD, t, 1.4); g.save(); g.clip(); at(272, 14, 0, () => { g.scale(0.36, 0.36); g.globalAlpha = t; manor(now, { fire: 0 }); g.globalAlpha = 1; }); g.restore(); }
      if (p.dad > 0.02) { const t = p.dad; dots(bx + 26, by + 6, 312, 176, t, FATHER, 24); dad(320, 178, t, 6.4); for (let n = 0; n < N; n++) kid(286 + (n % 6) * 13, 196 + Math.floor(n / 6) * 9, t); }
      if (p.kin > 0.02) for (let n = 0; n < 23; n++) dots(bx + Math.cos(Math.PI * (n / 22)) * -34, by + 40, -90 + n * 26, 222, p.kin * ramp(s, n * 0.04, 2.4 + n * 0.05), GOLD, -6); // 每一个都连着
      if (p.pass > 0.02) for (let n = 0; n < 9; n++) { const t = ramp(s, 0.4 + n * 0.25, 2 + n * 0.25), x = 172 + n * 25, y = 228 + (n % 2) * 7; dots(sx + 6, sy - 3, x, y - 5, t, GOLD, 26 + n * 4); light(x, y, 3, GOLD, t); }
    },
    grove({ s, now, p, B }) {
      sky(1); moon(334, 38, 1, 0); hills(186, L, R, 0.9); ground(196); for (const [x, h, a] of [[-130, 110, 0.6], [-60, 130, 0.8], [18, 118, 0.9], [66, 86, 0.6], [330, 124, 0.9], [398, 96, 0.7], [470, 130, 0.7]]) tree(x, 202, h, a);
      // 山洞与河
      g.beginPath(); g.moveTo(222, 198); g.quadraticCurveTo(226, 142, 266, 136); g.quadraticCurveTo(306, 142, 312, 198); g.closePath(); fill('#1a2749'); ink(PALE, 0.85, 1.2); g.beginPath(); g.moveTo(246, 198); g.quadraticCurveTo(248, 162, 267, 160); g.quadraticCurveTo(287, 162, 289, 198); g.closePath(); fill('#060a16'); ink(PALE, 0.8, 1); for (let n = 0; n < 7; n++) seg(228 + n * 3, 188 - n * 7, 238 + n * 2, 190 - n * 6, PALE, 0.35, 0.6);
      for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = L; x <= R; x += 12) { const y = 232 + n * 6 + Math.sin(x * 0.03 + now * 0.8 + n) * 1.8; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, 0.42 - n * 0.045, 0.8); }
      const x = B.roam ? 150 + Math.sin(ramp(s, 0, 5) * TAU) * 52 : 150; if (B.roam) for (let n = 0; n < 21; n++) { const t = n / 21; if (t < ramp(s, 0, 5)) { ell(150 + Math.sin(t * TAU) * 52, 222 + (n % 2) * 4, 2.3, 1.3); fill(`rgba(${LAMP},0.5)`); } } sari(x, 212, 0.75);
      if (p.far > 0.02) { g.globalAlpha = p.far; for (let n = 0; n < 5; n++) { const a = 130 + n * 34, b = 54 - Math.sin((n / 4) * Math.PI) * 20; lotus(a, b + 13, 22, 1); light(a, b, 3.6, GOLD, p.far); ring(a, b, 9, GOLD, 0.6, 0.8); } g.globalAlpha = 1; } // 远远的，别人将来的样子
    },
    pure({ s, now }) {
      sky(0.9); dawn(0.25); petals(0.5, now); const hy = 128, t = ramp(s, 0.1, 2.4); const q = g.createLinearGradient(0, hy, 0, 300); q.addColorStop(0, '#24508a'); q.addColorStop(1, '#122650'); g.fillStyle = q; g.fillRect(L, hy, R - L, 600); seg(L, hy, R, hy, GOLD, 1, 1.4);
      for (let n = -22; n <= 22; n++) seg(200 + n * 12, hy, 200 + n * 12 + n * 62 * t, hy + 190 * t, GOLD, 0.85, 1.2); for (let n = 1; n < 9; n++) { const y = hy + n * n * 2.9; if ((y - hy) / 190 < t) seg(L, y, R, y, GOLD, 0.85, 1.1); } for (let n = 0; n < 16; n++) seg(-100 + n * 40, hy + 26 + (n % 3) * 40, -76 + n * 40, hy + 20 + (n % 3) * 40, LAMP, 0.35, 0.8);
      [[-90, 154, 88], [44, 150, 82], [356, 150, 82], [490, 154, 88], [122, 142, 58], [278, 142, 58], [-20, 142, 58], [420, 142, 58], [2, 222, 150], [398, 222, 150]].forEach(([x, y, h], n) => { const k = ramp(s, 1 + n * 0.2, 2.8 + n * 0.2), H = h * k; if (k < 0.03) return; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3, y - H * 0.4, x, y - H * 0.7); ink(GOLD, 1, 2.4 * k); for (let r = 0; r < 4; r++) for (const e of [-1, 1]) { const a = y - H * (0.4 + r * 0.13), bx = x + e * H * (0.34 - r * 0.055), by = a - H * 0.13; g.beginPath(); g.moveTo(x + 1, a); g.quadraticCurveTo(x + e * H * 0.16, a - H * 0.02, bx, by); ink(GOLD, 0.95, 1.3 * k); for (let m = 1; m < 4; m++) { const lx = lerp(x, bx, m / 3), ly = lerp(a, by, m / 3); ell(lx, ly - 3, H * 0.042, H * 0.019, e * -0.6); fill('#1f4a44'); ink(JADE, 0.95, 0.7); ell(lx + e, ly + 4, H * 0.02, H * 0.023); fill(`rgba(${['220,120,130', '120,190,220', '240,206,120', '190,160,230', '236,242,255', JADE, GOLD][(m + r * 3 + n) % 7]},1)`); } } });
      light(200, 100, 6, GOLD, 1); for (let n = 0; n < 4; n++) ring(200, 100, 13 + n * 8, GOLD, 0.7 - n * 0.15, 1); lotus(200, 126, 42, 1);
    },
    house({ s, now, p, B }) {
      const f = cl(p.fire); sky(1 - 0.35 * f); if (f < 0.4) moon(352, 34, 1 - f * 2.4, 0);
      const z = lerp(lerp(0.9, 1.36, p.near), 1.75, p.close), cx = lerp(lerp(188, 146, p.near), lerp(150, 268, p.side), p.close), cy = lerp(lerp(176, 170, p.near), 182, p.close); g.save(); g.translate(200 - cx * z, 172 - cy * z); g.scale(z, z);
      hills(206, L - 200, R + 200, 0.7); ground(216, f > 0.3 ? '#1a1a2e' : '#101a35'); tree(-70, 218, 90, 0.55); tree(-130, 218, 120, 0.6); huts(214, [[430, 34], [486, 40], [560, 34]], 0.9); palm(396, 216, 44, 0.6);
      manor(now, { fire: p.fire, door: p.run > 0.05 || B.rush ? 1 : 0.25 }); toys(now);
      if (B.rot) for (let n = 0; n < 9; n++) { const t = (now * 0.3 + n * 0.21) % 1; seg(60 + n * 24, 136 + t * 76, 63 + n * 24, 141 + t * 76, GOLD, 0.8 * Math.sin(Math.PI * t), 1); } // 一直往下掉草
      if (B.crack) for (let n = 0; n < 6; n++) { const x = 60 + n * 36, y = 122 + (n % 3) * 26, k = 0.5 + 0.5 * Math.sin(now * 1.7 + n * 2); for (let q = 0; q < 7; q++) { const a = (q / 7) * TAU + n; seg(x + Math.cos(a) * 4, y + Math.sin(a) * 4, x + Math.cos(a) * (7 + 8 * k), y + Math.sin(a) * (7 + 8 * k), GOLD, 0.85 * k, 1.1); } }
      const run = B.rush ? ramp(s, 4, 7) : p.run;
      for (let n = 0; n < N; n++) { const [hx, hy] = playing(n, now); let x = hx, y = hy; const t = cl(run * 2 - n * 0.075); if (t > 0) { const a = cl(t / 0.45), b = cl((t - 0.45) / 0.55); x = lerp(hx, 249, a); y = lerp(hy, 206, a) - Math.abs(Math.sin(t * 22)) * 4; if (b > 0) { x = lerp(249, 286 + (n % 6) * 17, b); y = lerp(206, 228 + (n % 4) * 7, b) - Math.abs(Math.sin(t * 22)) * 3; } } if (B.glance) { const k = Math.max(0, Math.sin(now * 1.5 + n * 0.9)); if (k > 0.6) dots(x + 5, y - 2, x + 5 + k * 20, y - 3, 0.5, GOLD); } kid(x, y, p.kids); }
      if (p.dad > 0.02) {
        let x = 312, y = 206; if (B.hug) { const k = Math.sin(ramp(s, 0.3, 3.2) * Math.PI); x = 312 - 34 * k; dots(300, 200, 262, 194, ramp(s, 0.4, 1.8), FATHER, 8); } if (B.rush) { const a = ramp(s, 0.3, 1.8), c = ramp(s, 3.4, 4.6); x = lerp(lerp(312, 190, a), 326, c); y = 206 - 6 * a * (1 - c); if (a > 0.95 && c < 0.05) shout(x, y, 0.9, 60, FATHER); }
        dad(x, y, p.dad); if (B.call) { shout(x, y, 1, 190, FATHER); } if (B.idea) { const t = ramp(s, 0.6, 2.6); for (const [a, b, r] of [[316, 190, 2], [320, 180, 3]]) { ell(a, b, r, r); fill('#1a2747'); ink(GOLD, t, 1); } ell(318, 134, 50 * t, 34 * t); fill('#0c142a'); ink(GOLD, t, 1.4); g.save(); g.clip(); cart(286, 150, 0.36, 'deer', { a: t }); cart(320, 154, 0.36, 'goat', { a: t }); cart(306, 128, 0.36, 'ox', { a: t }); g.restore(); }
      }
      g.restore();
    },
    three({ s, now }) {
      sky(0.8); hills(170, L, R, 0.7); ground(184, '#1a1a2e'); const q = g.createRadialGradient(-20, 140, 20, -20, 140, 190); q.addColorStop(0, 'rgba(214,96,48,0.45)'); q.addColorStop(1, 'rgba(214,96,48,0)'); g.fillStyle = q; g.fillRect(-210, -60, 380, 400); // 左边是着火的门
      g.beginPath(); g.rect(-60, -100, 84, 310); fill('#18233f'); ink(PALE, 0.9, 1.4); g.beginPath(); g.moveTo(-34, 210); g.lineTo(-34, 96); g.arc(-10, 96, 24, Math.PI, TAU); g.lineTo(14, 210); g.closePath(); fill('#6a3222'); ink(GOLD, 1, 1.6); blaze(-32, 210, 12, 210, 58, 5, 1, now, 7); blaze(-60, -20, 24, -20, 36, 7, 1, now, 30);
      [['deer', 84, 206], ['goat', 196, 214], ['ox', 306, 206]].forEach(([h, x, y], n) => { const t = ramp(s, 0.3 + n * 1.1, 1.7 + n * 1.1); cart(x + (1 - t) * 90, y, 0.92, h, { roll: t * 3, a: t }); if (t > 0.9) ell(x, y + 2, 36, 4), fill('rgba(4,7,16,0.45)'); });
      for (let n = 0; n < 7; n++) kid(-24 + (n % 4) * 9, 196 - (n % 3) * 7 - Math.abs(Math.sin(now * 3 + n)) * 4); dad(52, 226, 1);
    },
    cross({ s, now, p, B }) { aim(p);
      sky(0.9); moon(330, 36, 1, 0); hills(150, L, R, 0.8); ground(162); const glow = g.createRadialGradient(-70, 130, 4, -70, 130, 120); glow.addColorStop(0, 'rgba(214,96,48,0.5)'); glow.addColorStop(1, 'rgba(214,96,48,0)'); g.fillStyle = glow; g.fillRect(-190, 10, 240, 240); at(-116, 98, 0, () => { g.scale(0.34, 0.34); manor(now, { fire: 1 }); }); // 远处还在烧
      huts(168, [[70, 36], [122, 30], [262, 34], [316, 40], [404, 34], [462, 38]], 1); 
      path([[176, 162], [224, 162], [300, 340], [100, 340]]); g.closePath(); fill('#1c2748'); ink(GOLD, 0.7, 1); path([[L, 204], [R, 204], [R, 236], [L, 236]]); g.closePath(); fill('rgba(28,39,72,1)'); seg(L, 204, R, 204, GOLD, 0.6, 1); seg(L, 236, R, 236, GOLD, 0.6, 1); for (let n = 0; n < 30; n++) seg(L + n * 42, 220, L + n * 42 + 16, 220, GOLD, 0.22, 0.8);
      dad(200, 208, 1, 6.6); if (B.rest) for (let n = 0; n < 5; n++) ring(200, 208, 13 + n * 8 + Math.sin(now * 1.2 + n) * 1.5, FATHER, 0.85 - n * 0.15, 1.2);
      for (let n = 0; n < N; n++) { const t = ramp(s, n * 0.12, 1.8 + n * 0.12), a = Math.PI * (0.02 + (n / (N - 1)) * 0.96), near = B.ask ? 1 - [0, 0.42, 0.16, 0.5, 0.3][n % 5] * ramp(s, 0, 2) : 1, x1 = 200 + Math.cos(a) * 54 * near, y1 = 212 + Math.sin(a) * 24 * (B.ask ? lerp(1, near, 0.4) : 1), done = B.ask || B.rest, k = done ? 1 : t; const x = lerp(-20 - n * 7, x1, k), y = lerp(212, y1, k) - Math.abs(Math.sin(now * (B.ask ? 5 : 2) + n)) * (B.ask ? 6 : 2.4); kid(x, y); if (B.ask && n % 3 === 0) { const q = (now * 0.4 + n * 0.1) % 1; ring(x, y, 4 + q * 16, GOLD, 0.6 * (1 - q), 0.9); } }
      g.restore();
    },
    cart({ s, now }) {
      sky(0.9); dawn(0.35); hills(180, L, R, 0.8); ground(206); const t = ramp(s, 0.2, 3.2), x = lerp(-240, 132, t), roll = x * 0.026 + Math.sin(now * 0.4) * 0.03, gait = t < 0.99 ? now * 7 : Math.sin(now) * 0.15;
      for (let n = 0; n < 12; n++) if (t < 0.98) seg(x - 90 - n * 9, 120 + n * 7, x - 130 - n * 14, 120 + n * 7, LAMP, 0.5 * (1 - t), 1); cart(x, 222, 1.62, 'none', { ornate: 1, roll }); ox(x + 136, 223, 1.18, gait); ox(x + 126, 228, 1.18, gait + 1.4); seg(x + 46, 184, x + 160, 176, GOLD, 1, 2.6);
      if (s > 3) for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU + now * 0.1, q = ramp(s, 3 + n * 0.12, 4 + n * 0.12), c = [x + Math.cos(a) * 92, 146 + Math.sin(a) * 82], r = 5 * q * (0.7 + 0.3 * Math.sin(now * 2 + n)); seg(c[0] - r, c[1], c[0] + r, c[1], GOLD, 0.9 * q, 0.9); seg(c[0], c[1] - r, c[0], c[1] + r, GOLD, 0.9 * q, 0.9); } kid(x - 10, 146, ramp(s, 3, 4));
    },
    same({ s, now }) {
      sky(0.9); dawn(0.3); hills(110, L, R, 0.8); ground(122); // 一模一样的十二辆
      for (let n = 0; n < N + 9; n++) { const r = Math.floor(n / 7), c = n % 7, k = 0.44 + r * 0.13, x = 200 + (c - 3) * (86 + r * 24) + 4, y = 152 + r * 38, t = ramp(s, 0.2 + c * 0.16 + r * 0.4, 1.4 + c * 0.16 + r * 0.4); if (t < 0.02) continue; cart(x - 14 + (1 - t) * 60, y, k, 'none', { ornate: 1, roll: now * 0.4, a: t }); g.globalAlpha = t; ox(x + 24 * (k / 0.5), y + 1, k * 0.74, Math.sin(now) * 0.2); g.globalAlpha = 1; kid(x - 14, y - 42 * k * 1.1, t); }
      dad(200, 112, 1, 6);
    },
    weigh({ s, now, p }) {
      sky(1); hills(210, L, R, 0.6); ground(218); const cx = 200, cy = 84, t = Math.sin(now * 0.7) * 0.05 * (1 - p.safe) - 0.2 * p.safe; seg(cx, 218, cx, cy - 14, PALE, 0.95, 2.6); g.beginPath(); g.moveTo(cx - 30, 219); g.quadraticCurveTo(cx, 202, cx + 30, 219); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.2); const A = [cx - Math.cos(t) * 104, cy - Math.sin(t) * 104], C = [cx + Math.cos(t) * 104, cy + Math.sin(t) * 104]; seg(...A, ...C, GOLD, 1, 2.4); ell(cx, cy, 4.6, 4.6); fill('#22304f'); ink(GOLD, 1, 1.4);
      const deep = [A[1] + 74, C[1] + 74]; [A, C].forEach(([x, y], n) => { for (const d of [-38, 38]) seg(x, y, x + d, y + 74, PALE, 0.7, 0.8); g.beginPath(); g.moveTo(x - 45, y + 74); g.quadraticCurveTo(x, y + 98, x + 45, y + 74); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); });
      for (let n = 0; n < N; n++) kid(A[0] - 27 + (n % 6) * 11, deep[0] - 1 - Math.floor(n / 6) * 10); if (p.safe > 0.02) for (let n = 0; n < 3; n++) ring(A[0], deep[0] - 5, 40 + n * 8, GOLD, p.safe * (0.7 - n * 0.2), 1); // 一头是性命，一头是三辆车
      cart(C[0] - 26, deep[1] + 1, 0.34, 'deer'); cart(C[0] + 2, deep[1] + 1, 0.34, 'goat'); cart(C[0] - 12, deep[1] - 17, 0.34, 'ox'); 
    },
    world({ s, now, p }) { aim(p);
      // 三界像一座老宅：屋顶底下是山海日月，边上全是火
      sky(0.7); const T = p.on; ground(226, '#16162a'); const glow = g.createRadialGradient(200, 140, 30, 200, 140, 260); glow.addColorStop(0, `rgba(214,96,48,${0.4 * T})`); glow.addColorStop(1, 'rgba(214,96,48,0)'); g.fillStyle = glow; g.fillRect(-80, -140, 560, 560);
      path([[10, 106], [82, 48], [318, 48], [390, 106]]); g.closePath(); fill('#2c2a30'); ink(GOLD, 1, 1.6); g.save(); g.clip(); for (let r = 0; r < 7; r++) for (let x = 4; x < 398; x += 7) seg(x + (r % 2) * 3, 48 + r * 9, x + (r % 2) * 3 - 2, 58 + r * 9, GOLD, 0.4, 0.7); g.restore();
      g.beginPath(); g.rect(40, 106, 320, 122); fill('#101a35'); ink(GOLD, 1, 1.6); g.save(); g.clip(); for (let n = 0; n < 40; n++) { ell(44 + ((n * 83) % 312), 112 + ((n * 47) % 56), 0.9, 0.9); fill(`rgba(${LAMP},0.8)`); } moon(92, 134, 0.9, 0); for (const [x, w, h] of [[150, 90, 50], [214, 110, 66], [286, 90, 44]]) { path([[x - w / 2, 196], [x, 196 - h], [x + w / 2, 196]]); g.closePath(); fill('#1a2749'); ink(PALE, 0.8, 1); for (let n = 1; n < 6; n++) seg(x, 196 - h, x - w / 2 + (n * w) / 5, 196, PALE, 0.2, 0.6); } for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = 36; x < 366; x += 7) { const y = 196 + k * 6 + Math.sin(x * 0.06 + now + k) * 2; x === 36 ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, 0.6 - k * 0.07, 0.9); } g.restore();
      for (const x of [40, 120, 280, 360]) { g.beginPath(); g.rect(x - 5, 106, 10, 112); fill('#26345a'); ink(PALE, 0.9, 1); path([[x - 5, 218], [x - 2, 227], [x, 220], [x + 2, 229], [x + 5, 218]]); ink(PALE, 0.8, 0.9); }
      for (let n = 0; n < 34; n++) { const hop = Math.abs(Math.sin(now * (1.6 + (n % 4) * 0.3) + n)) * (2 + 6 * p.play); light(54 + ((n * 59) % 294) + Math.sin(now * 0.9 + n) * (3 + 9 * p.play), 212 - (n % 3) * 9 - hop, 2.3, n % 4 ? LAMP : GOLD, 0.95); }
      blaze(14, 106, 386, 106, 36, 24, T, now, 5); blaze(84, 50, 316, 50, 46, 18, T, now, 40); blaze(16, 228, 38, 228, 44, 3, T, now, 66); blaze(362, 228, 384, 228, 44, 3, T, now, 72); sparks(200, 50, 330, 120, now, T);
      g.restore();
    },
    roads({ s, now, p }) {
      sky(0.95); hills(120, L, R, 0.7); ground(132); const one = p.one, ys = [150, 190, 230]; const burn = g.createRadialGradient(-10, 176, 6, -10, 176, 110); burn.addColorStop(0, 'rgba(214,96,48,0.5)'); burn.addColorStop(1, 'rgba(214,96,48,0)'); g.fillStyle = burn; g.fillRect(-120, 60, 230, 230); at(-66, 104, 0, () => { g.scale(0.42, 0.42); manor(now, { fire: 1 }); });
      ['deer', 'goat', 'ox'].forEach((h, n) => { const t = ramp(s, 0.2 + n * 1.5, 2.2 + n * 1.5) * (one > 0.02 ? 0 : 1) + (one > 0.02 ? 1 : 0), y0 = ys[n], y1 = lerp(y0, 176, one * 0.92), c = [LAMP, PALE, GOLD][n]; for (const d of [-6, 6]) { g.beginPath(); g.moveTo(52, 184); g.bezierCurveTo(110, 184, 130, y0 + d, 190, y0 + d); g.bezierCurveTo(240, y0 + d, 250, y1 + d, lerp(52, 400, t), y1 + d); ink(c, 0.6 * cl(t * 2), 1.1); } if (one < 0.98) cart(lerp(70, 196 + n * 26, t), y0 + 8, 0.44, h, { roll: now, a: cl(t * 2) * (1 - one) }); for (let q = 0; q < 4; q++) light(lerp(60, 160 + q * 9, t) + one * 70, lerp(y0, 176 + (n - 1) * 9, one), 2.4, c, cl(t * 2)); });
      if (one > 0.02) { g.globalAlpha = one; cart(252, 192, 0.92, 'none', { ornate: 1, roll: now }); ox(334, 193, 0.68, now * 4); g.globalAlpha = 1; } light(398, 96, 7, GOLD, 0.45 + 0.55 * one); for (let n = 0; n < 4; n++) ring(398, 96, 15 + n * 9, GOLD, (0.2 + 0.6 * one) * (1 - n * 0.2), 1);
    },
    dark({ s, now }) {
      g.fillStyle = '#080c1a'; g.fillRect(L, -400, R - L, 1100); // 屋里：梁、柱、破洞，暗处一双双眼睛
      for (let n = 0; n < 9; n++) { const x = -130 + n * 82; g.beginPath(); g.rect(x - 7, -120, 14, 340); fill('#18223f'); ink(PALE, 0.75, 1.1); for (let q = 0; q < 14; q++) seg(x - 3, -110 + q * 24, x - 1, -94 + q * 24, PALE, 0.3, 0.6); path([[x - 7, 220], [x - 3, 234], [x, 224], [x + 3, 238], [x + 7, 220]]); fill('#18223f'); ink(PALE, 0.75, 1); } g.beginPath(); g.rect(L, 42, R - L, 13); fill('#1d2948'); ink(PALE, 0.85, 1.2); for (let x = L; x < R; x += 23) seg(x, 44, x + 14, 52, PALE, 0.25, 0.6);
      ground(230, '#0d1428'); path([[150, -40], [196, -48], [238, -30], [222, 14], [170, 8]]); g.closePath(); fill('#1c2c50'); ink(GOLD, 0.7, 1.1); { const q = g.createLinearGradient(0, 0, 0, 230); q.addColorStop(0, `rgba(${LAMP},0.014)`); q.addColorStop(0.5, `rgba(${LAMP},0.009)`); q.addColorStop(1, `rgba(${LAMP},0)`); for (let n = 0; n < 14; n++) { const e = n / 13; path([[lerp(192, 158, e), 4], [lerp(198, 232, e), 4], [lerp(210, 316, e), 232], [lerp(196, 90, e), 232]]); g.closePath(); fill(q); } } // 月光从破洞照进来，边是柔的
      // 梁上的猫头鹰和秃鹫
      for (const [x, k, v] of [[82, 1, 0], [124, 0.8, 0], [262, 1, 1], [330, 0.85, 0], [-20, 1, 1], [410, 1, 1]]) at(x, 42, 0, () => { g.scale(k, k); g.beginPath(); if (v) { g.moveTo(-11, 0); g.quadraticCurveTo(-17, -22, -2, -27); g.quadraticCurveTo(3, -36, 11, -31); g.quadraticCurveTo(16, -28, 14, -23); g.quadraticCurveTo(8, -24, 8, -19); g.quadraticCurveTo(12, -8, 7, 0); } else { g.moveTo(-9, 0); g.quadraticCurveTo(-14, -20, -8, -28); g.lineTo(-7, -33); g.lineTo(-3, -29); g.lineTo(3, -29); g.lineTo(7, -33); g.lineTo(8, -28); g.quadraticCurveTo(14, -20, 9, 0); } g.closePath(); fill('#1a2442'); ink(PALE, 0.95, 1.1); if (v) { ell(8, -29, 1.3, 1.3); fill(`rgba(${GOLD},1)`); } else for (const e of [-1, 1]) { const o = Math.sin(now * 0.7 + x) > -0.93 ? 1 : 0.1; ell(e * 3.7, -22, 3, 3 * o); fill(`rgba(${GOLD},0.95)`); ell(e * 3.7, -22, 1.2, 1.2 * o); fill('#0a0f20'); } for (let n = 0; n < 3; n++) for (let m = -1; m <= 1; m++) { g.beginPath(); g.arc(m * 4, -13 + n * 5, 2.2, 0, Math.PI); ink(PALE, 0.5, 0.6); } });
      // 蛇
      for (const [x, y, k, d] of [[70, 226, 1, 1], [300, 238, 1.15, -1], [-60, 236, 1, 1]]) { const pts = []; for (let n = 0; n < 34; n++) pts.push([x + d * n * 2.7 * k, y - Math.sin(n * 0.42 + now * 1.6) * 5 * k * (1 - n / 60)]); path(pts); ink('110,150,130', 1, 5 * k); path(pts); ink('24,40,44', 1, 2.6 * k); const [hx, hy] = pts.at(-1); ell(hx + d * 3, hy - 1, 5 * k, 3.2 * k); fill('#24403c'); ink('142,200,170', 1, 1); ell(hx + d * 4.5, hy - 2, 0.9, 0.9); fill(`rgba(${GOLD},1)`); seg(hx + d * 8, hy, hx + d * 13, hy + Math.sin(now * 9) * 1.5, '220,120,110', 0.9, 0.9); }
      // 蝎子
      for (const [x, y] of [[196, 240], [246, 226]]) { ell(x, y, 6, 3.4); fill('#2a3048'); ink(PALE, 0.95, 0.9); for (let n = 0; n < 5; n++) { ell(x - 7 - n * 2.6, y - 1 - n * n * 0.9, 1.9, 1.7); fill('#2a3048'); ink(PALE, 0.9, 0.7); } for (const e of [-1, 1]) { seg(x + 5, y + e * 2, x + 12, y + e * 5, PALE, 0.95, 1); ring(x + 13.5, y + e * 5, 2, PALE, 0.95, 0.9); for (let n = 0; n < 3; n++) seg(x - 3 + n * 3, y + e * 3, x - 5 + n * 3.6, y + e * 7.5, PALE, 0.8, 0.7); } }
      for (let n = 0; n < 17; n++) { const x = -110 + ((n * 97) % 620), y = 86 + ((n * 53) % 118), t = ramp(s, 0.4 + n * 0.22, 1.2 + n * 0.22), o = Math.sin(now * 0.9 + n * 1.9) > -0.9 ? 1 : 0.08, w = 2.6 + (n % 3); for (const e of [-1, 1]) { ell(x + e * w * 1.7, y, w, w * 0.6 * o, e * 0.25); fill(`rgba(${n % 3 ? '222,120,86' : GOLD},${0.9 * t})`); ell(x + e * w * 1.7, y, w * 0.3, w * 0.5 * o); fill(`rgba(8,12,26,${t})`); } }
    },
    roam({ s, now }) {
      sky(0.8); dawn(0.55); hills(116, L, R, 0.9); ground(126, '#1a2240'); for (let n = 0; n < 9; n++) tree(-150 + n * 88, 134 + (n % 2) * 3, 34, 0.7); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.2; for (const d of [-0.05, 0.05]) seg(200, 178, 200 + Math.cos(a + d) * 470, 178 + Math.sin(a + d) * 190, GOLD, 0.28, 0.9); }
      const t = ramp(s, 0.2, 5.4); [[-1, -0.24, 0.52], [1, -0.26, 0.52], [-1.05, 0.12, 0.72], [1.02, 0.1, 0.72], [-0.6, 0.62, 0.95], [0.62, 0.62, 0.95], [0.04, -0.34, 0.44]].forEach(([dx, dy, k], n) => { const x = 200 + dx * 142 * t, y = 178 + dy * 84 * t + 12, d = dx < 0 ? -1 : 1; at(x, y, 0, () => { g.scale(d, 1); cart(0, 0, k * 0.72, 'none', { ornate: 1, roll: now * 3 }); ox(62 * k * 0.86, 1, k * 0.54, now * 6 + n); }); kid(x, y - 34 * k); kid(x - 7 * k * d, y - 32 * k); }); dad(200, 178, 1, 6.4); for (let n = 0; n < 3; n++) ring(200, 178, 12 + n * 7, FATHER, 0.7 - n * 0.2, 1);
    },
    onward({ s, now }) {
      sky(1); hills(200, L, R, 0.7); ground(212); // 半路上一座歇脚的亭子，前面还有路
      const P = (k) => [lerp(-60, 372, k), 236 - k * 46 - Math.sin(k * 5) * 10 - k * k * 66]; for (const d of [-7, 7]) { g.beginPath(); for (let k = 0; k <= 1.001; k += 0.03) { const [x, y] = P(k); k ? g.lineTo(x, y + d * (1.3 - k)) : g.moveTo(x, y + d * 1.3); } ink(GOLD, 0.8, 1.2); }
      const [ax, ay] = P(0.42); for (const e of [-26, 26]) seg(ax + e, ay - 8, ax + e, ay - 52, PALE, 0.95, 2.4); path([[ax - 40, ay - 50], [ax, ay - 78], [ax + 40, ay - 50]]); g.closePath(); fill('#22304f'); ink(PALE, 1, 1.4); for (let n = 1; n < 8; n++) seg(ax, ay - 78, ax - 40 + n * 10, ay - 50, PALE, 0.35, 0.6); 
      const t = ramp(s, 0.4, 5.4), [gx, gy] = P(1); lotus(gx + 4, gy - 6, 58, 1); light(gx + 4, gy - 40, 7.5, GOLD, 1); for (let n = 0; n < 5; n++) ring(gx + 4, gy - 40, 15 + n * 8, GOLD, 0.75 - n * 0.13, 1); for (let n = 0; n < 9; n++) { const [x, y] = P(cl(0.34 + t * 0.46 - n * 0.035)); light(x, y - 3, n ? 2.8 : 4.4, LAMP, 1); }
    },
    closed({ s, now }) {
      sky(1); hills(196, L, R, 0.6); ground(206); const t = ramp(s, 0.6, 3); // 一卷合上的经，光收在里面
      { const up = 34 * (1 - t), leaf = (y, n) => { g.beginPath(); g.rect(122 + (n % 2) * 2, y, 156 - (n % 2) * 3, 5); fill(n % 2 ? '#c6a468' : '#b08c54'); ink(GOLD, 0.9, 0.8); }; for (let n = 0; n < 9; n++) leaf(166 - n * (5.4 + 1.6 * (1 - t)), n); const y0 = 166 - 8 * (5.4 + 1.6 * (1 - t)); if (t < 0.98) light(200, y0 - 8, 18, GOLD, 0.8 * (1 - t)); for (const [y, r] of [[173, 0], [y0 - 11 - up, -0.12 * (1 - t)]]) at(200, y + 5, r, () => { g.beginPath(); g.roundRect(-84, -5, 168, 11, 4); fill('#5a4028'); ink(GOLD, 1, 1.5); for (let n = 0; n < 9; n++) { ell(-68 + n * 17, 0.4, 3, 2.4); ink(GOLD, 0.8, 0.9); } }); if (t > 0.9) { const k = ramp(s, 3, 4); for (const x of [156, 244]) for (const d of [-2, 2]) seg(x + d, y0 - 12, x + d, lerp(y0 - 12, 185, k), '200,90,80', 1, 2.2); } } // 一叠贝叶，上下两块夹板，红绳绕两道
      for (let n = 0; n < 5; n++) ring(200, 149, 64 + n * 9, GOLD, 0.45 - n * 0.08, 0.9); for (let n = 0; n < 9; n++) light(40 + n * 40, 230 + (n % 2) * 6, 2.8, PALE, 0.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
