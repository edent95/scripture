// 《创世记》第 29 章故事版的画面：井口的大石头、拉结带着羊来、七年像几天、夜里换了新娘、再做七年、利亚的四个儿子。
// 光的说法照第 27 章（jacobHouse）：雅各 金，拉班 橙，利亚 淡紫，拉结 偏玫红的粉；牧人与客人 蓝白，婢女 小的蓝白，孩子 蓝白的小光带一道光圈（KIDS，和后面几章的众兄弟同色）。
// 夜里换了新娘：屋里从梁上垂下一整幅平的布帘，帘子后面透出一点分不出颜色的灰白光；早晨帘子往旁边拉开，才看见是淡紫。
// 第 30–36 章也用的布景在 labanHouse(K)：well(x, y, k, 石头滚开几成) 井和石头，trough(x, y, k, 水几成) 石槽，lying(x, y, k, 朝向) 趴着的羊，
//   room(now, { door, day, win }) 泥砖屋里（地面 y 208 起），home(x, y, k, 灯) 拉班家的院子（中间在 x，底在 y），curtain(x, y, 宽, now, 拉开几成, 颜色, 光在帘后的 x) 从梁上垂下的布帘和帘后的光（x 是帘子左边，y 是帘脚），son(x, y, now, 浓淡, 大小) 孩子，
//   years(x, y, 间隔, k, 几颗) 一年一颗的石子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC } from './genesis-17.js';
import { JACOB, LABAN, LEAH, RACHEL, jacobHouse } from './genesis-27.js';

export const KIDS = '196,214,255';
const RND = (() => { const q = seeded(2929); return Array.from({ length: 500 }, q); })();
const STONEC = '206,204,220';

export function labanHouse(K) {
  const J = jacobHouse(K), { g, at, ell, fill, ink, path, seg } = K, { cradle, ground, haze, house, sheep, shape, who } = J;
  /** 大石头：从平盖着（t 0）到侧着立起来滚开（t 1） */
  const slabStone = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); const rx = lerp(50, 38, t), ry = lerp(14, 37, t), dx = 15 * t, dy = 17 * (1 - t), roll = t * 3.4, edge = (ox, oy) => { g.beginPath(); for (let n = 0; n <= 26; n++) { const a = (n / 26) * TAU, r = 1 + 0.05 * Math.sin(a * 3 + 1 + roll) + 0.035 * Math.sin(a * 7 + roll * 2); g.lineTo(ox + Math.cos(a) * rx * r, oy + Math.sin(a) * ry * r); } g.closePath(); }; for (let n = 6; n >= 0; n--) { edge((dx * n) / 6, (dy * n) / 6); fill(n ? '#4d485a' : '#7c778c'); if (n === 6 || !n) ink(STONEC, 1, 1.5); } for (let n = 0; n < 5; n++) { const a = roll + n * 1.3, b = a + 0.5; seg(Math.cos(a) * rx * 0.3, Math.sin(a) * ry * 0.3, Math.cos(b) * rx * 0.75, Math.sin(b) * ry * 0.75, '50,46,64', 0.75, 1.4); } });
  /** 井：一圈粗石头，(x, y) 是井口中间；open 石头滚开几成（往右滚） */
  const well = (x, y, k, open = 0, now = 0) => { at(x, y, 0, () => { g.scale(k, k); ell(0, 14, 74, 20); fill('rgba(12,14,24,0.45)'); shape([[-58, 0], [-60, 14, -54, 22], [0, 40, 54, 22], [60, 14, 58, 0]]); g.closePath(); fill('#4a4458'); ink(STONEC, 0.9, 1.3); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const u = (n + (r % 2) * 0.5) / 9; if (u === 0) continue; const a = Math.PI * (1 - u), X = Math.cos(a) * 57; seg(X, Math.sin(a) * (14 + r * 6) + r * 7, X * 0.99, Math.sin(a) * (17 + r * 6) + 7 + r * 5, STONEC, 0.6, 1); } shape([[-57, 9], [0, 34, 57, 9]]); ink(STONEC, 0.5, 1); ell(0, 0, 58, 17); fill('#5c566c'); ink(STONEC, 1, 1.4); for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU; seg(Math.cos(a) * 43, Math.sin(a) * 12, Math.cos(a) * 58, Math.sin(a) * 17, STONEC, 0.6, 1); } ell(0, 0, 43, 12); fill('#070a14'); ink(STONEC, 0.8, 1); if (open > 0.3) { ell(0, 4, 32, 7); fill(`rgba(52,104,176,${cl(open * 1.6 - 0.5)})`); for (let n = 0; n < 3; n++) seg(-18 + n * 9, 2 + n * 2, -4 + n * 10 + Math.sin(now * 1.5 + n) * 3, 2 + n * 2, LAMP, 0.8 * open, 1); } }); const t = ease(open); slabStone(x + lerp(0, 106, t) * k, y + (lerp(-15, -9, t) - Math.sin(Math.PI * t) * 9) * k, k, t); };
  /** 饮羊的石槽 */
  const trough = (x, y, k, full = 1, now = 0) => at(x, y, 0, () => { g.scale(k, k); path([[-44, -14], [44, -14], [38, 5], [-38, 5]]); g.closePath(); fill('#565068'); ink(STONEC, 1, 1.4); ell(0, -14, 44, 6); fill('#1c1a28'); ink(STONEC, 1, 1.2); if (full > 0.02) { ell(0, -13, 39 * full, 4.4 * full); fill('#3f78b8'); seg(-20 * full, -13, -2 + Math.sin(now * 2) * 4, -13, LAMP, 0.9 * full, 1); } for (const q of [-24, -4, 20]) seg(q, -6, q + 7, -2, STONEC, 0.4, 0.9); });
  /** 趴着的羊 */
  const lying = (x, y, k, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); g.beginPath(); g.rect(-60, -70, 120, 71); g.clip(); sheep(0, 12, 1, 0, 0); seg(-15, 0, 13, 0, LAMP, 0.9, 1.6); });
  /** 泥砖屋里：砖墙、木梁、方门、一口小方窗；day 外面天亮几成 */
  const room = (now, { door = 66, day = 0, win = 1, warm = 0.6 } = {}) => { const out = `rgb(${[lerp(18, 236, day), lerp(26, 190, day), lerp(54, 138, day)].map(Math.round).join()})`; g.fillStyle = '#33262a'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let r = 0; r < 26; r++) { const y = 206 - r * 13; seg(L, y, R, y, CLAY, 0.06, 0.8); for (let x = L + (r % 2) * 17; x < R; x += 34) seg(x, y, x, y - 13, CLAY, 0.05, 0.8); } if (warm > 0) haze(220, 160, 260, 130, 0.45 * warm, '255,190,110'); g.fillStyle = '#241a1c'; g.fillRect(L - 300, -500, R - L + 600, 532); for (let x = L + 10; x < R; x += 54) { const d = (x - 200) * 0.5; path([[x - 5, 32], [x + 5, 32], [x + d + 9, -160], [x + d - 9, -160]]); g.closePath(); fill('#4a3524'); ink(WOODC, 0.6, 1); } g.fillStyle = '#5a3f28'; g.fillRect(L - 300, 30, R - L + 600, 10); seg(L, 30, R, 30, WOODC, 0.9, 1.4); seg(L, 40, R, 40, WOODC, 0.9, 1.4); ground(208, '#3a2b2b', 0.5);
    g.beginPath(); g.rect(door - 26, 104, 52, 106); fill(out); ink(CLAY, 1, 1.6); g.beginPath(); g.rect(door - 36, 94, 72, 11); fill('#5a3f28'); ink(WOODC, 1, 1.4); if (day > 0.02) { haze(door, 156, 90, 90, day, '255,210,150'); path([[door - 26, 210], [door + 26, 210], [door + 104, 300], [door - 10, 300]]); g.closePath(); fill(`rgba(255,214,150,${0.24 * day})`); } if (win) { g.beginPath(); g.rect(300, 84, 24, 20); fill(out); ink(CLAY, 1, 1.4); } };
  /** 拉班家：几间泥砖平顶屋围着一个院子 */
  const home = (x, y, k = 1, lit = 0.7) => { for (const [a, b, w, h] of [[-46, -18, 44, 30], [4, -22, 54, 38], [52, -16, 40, 28], [-66, 2, 40, 26], [70, 4, 42, 28]]) house(x + a * k, y + b * k, w * k, h * k, lit); };
  /** 从梁上垂下的一整幅平布帘：x 左边、y 帘脚、w 宽，往左拉开 open 几成；帘后 lx 处一点光，拉开了才看得出颜色 c */
  const curtain = (x, y, w, now, open = 0, c = '214,214,222', lx = x + w / 2) => { const W = w * lerp(1, 0.2, open), top = 40, ly = y - 38, N = 12, X = (n) => x + (W * n) / N; if (open > 0.02) { haze(lx, ly, 70 + 40 * open, 60 + 30 * open, open, c); who(c, lx, ly, now, open, 10, 1); }
    path([[x, top], [x + W, top], ...Array.from({ length: N + 1 }, (_, n) => [X(N - n), y + (n % 2 ? 2 : 0)])]); g.closePath(); fill('#544a50'); ink('196,182,178', 0.9, 1.3); for (let n = 1; n < N; n++) seg(X(n), top, X(n), y + (n % 2 ? 2 : 0), n % 2 ? '24,18,26' : '196,182,178', n % 2 ? 0.4 : lerp(0.16, 0.45, open), n % 2 ? 1.6 : 0.9); for (const d of [12, 17]) seg(x, y - d, x + W, y - d, '196,150,110', 0.6, 1.2); for (let n = 0; n <= N; n += 2) { g.beginPath(); g.rect(X(n) - 2.5, 28, 5, 14); fill('#6a5c60'); ink('196,182,178', 0.8, 0.9); }
    if (open < 0.98) { g.save(); g.beginPath(); g.rect(x, top, W, y - top); g.clip(); haze(lx, ly, 58, 50, 1.2 * (1 - open), '226,226,234'); haze(lx, ly, 26, 24, 1.1 * (1 - open), '236,236,242'); g.restore(); } };
  /** 草席：素色，横着编 */
  const mat = (x, y, w, h) => { const P = (u, v) => [x + (u * 2 - 1) * (w - 10 + 10 * v), y + (v * 2 - 1) * h]; path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]); g.closePath(); fill('#5f5238'); ink('206,186,136', 0.9, 1.2); for (let n = 1; n < 6; n++) { const [a, b] = P(0, n / 6), [c, d] = P(1, n / 6); seg(a, b, c, d, '206,186,136', 0.35, 0.9); } for (let n = 1; n < 16; n++) { const [a, b] = P(n / 16, 0), [c, d] = P(n / 16, 1); seg(a, b, c, d, '206,186,136', 0.16, 0.8); } };
  const son = (x, y, now, a = 1, r = 4.4) => who(KIDS, x, y, now, a, r, 1);
  /** 一年一颗石子，排成一排；k 摆到几成 */
  const years = (x, y, gap, k, n = 7) => { for (let m = 0; m < n; m++) { const a = ease(cl(k * (n + 0.5) - m)), X = x + m * gap; ell(X, y + 2, 9, 3); fill('rgba(10,12,20,0.5)'); if (a > 0.01) { haze(X, y - 4, 20, 14, 0.8 * a); ell(X, y - 3 - (1 - a) * 18, 7.6, 5.4, m * 0.4); fill(`rgba(214,190,146,${a})`); ink('255,236,196', a, 1.3); } } };
  return { ...J, cradle, curtain, home, lying, mat, room, son, trough, well, years };
}

export const BEATS = [
  { at: '雅各迈开脚步', set: 'east', dur: 7, p: { on: 1 } },
  { at: '他看见野外有一口井', set: 'field', dur: 7, p: { near: 1 } },
  { at: '牧人们才把石头滚开', set: 'field', dur: 8, p: { near: 1, open: 1 } },
  { at: '你们是哪里人', set: 'ask', dur: 7, p: { on: 1 } },
  { at: '他女儿拉结带着羊来了', set: 'ask', dur: 7, p: { on: 1, far: 1, zoom: 1.7, zx: 304, zy: 205 } },
  { at: '雅各说天还早', set: 'wait', dur: 7.5, p: { on: 1 } },
  { at: '因为她是放羊的', set: 'rachel', dur: 7.5, p: { on: 1 } },
  { at: '就上前把石头从井口滚开', set: 'roll', dur: 8, p: { on: 1 } },
  { at: '雅各亲了拉结', set: 'kiss', dur: 7, p: { on: 1 } },
  { at: '拉结就跑去告诉父亲', set: 'run', dur: 7.5, p: { on: 1 } },
  { at: '拉班跑来迎接他', set: 'meet', dur: 8, p: { on: 1 } },
  { at: '你要什么工钱', set: 'wage', dur: 7, p: { on: 1 } },
  { at: '拉班有两个女儿', set: 'sisters', dur: 7.5, p: { on: 1 } },
  { at: '我愿意为你的小女儿', set: 'offer', dur: 7.5, p: { on: 1 } },
  { at: '这七年在他眼里就像几天', set: 'seven', dur: 8, p: { on: 1 } },
  { at: '摆了筵席', set: 'feast', dur: 7.5, p: { on: 1 } },
  { at: '却是大女儿利亚', set: 'bride', dur: 8, p: { on: 1 } },
  { at: '竟是利亚！', set: 'morning', dur: 7.5, p: { on: 1 } },
  { at: '小的不能在大的以前', set: 'custom', dur: 7.5, p: { on: 1 } },
  { at: '先过满这七天', set: 'week', dur: 8, p: { on: 1 } },
  { at: '拉班把拉结给他作妻子', set: 'both', dur: 7.5, p: { on: 1 } },
  { at: '雅各爱拉结胜过爱利亚', set: 'more', dur: 7.5, p: { on: 1 } },
  { at: '就让她能生育', set: 'seen', dur: 7.5, p: { on: 1 } },
  { at: '起名叫流便', set: 'reuben', dur: 7, p: { on: 1 } },
  { at: '就起名叫西缅', set: 'simeon', dur: 7, p: { on: 1 } },
  { at: '他就叫利未', set: 'levi', dur: 7, p: { on: 1 } },
  { at: '就起名叫犹大', set: 'judah', dur: 7.5, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.field = { near: 0, open: 0 }; START.ask = { on: 0, far: 0, ...FULL };

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const H = labanHouse(K), { air, arcs, bowl, bread, camp, cradle, curtain, folk, garden, glory, ground, haze, home, house, jac, laban, lamp, leah, lying, mat, plant, pot, rachel, room, see, shape, sheaf, sheep, son, spring, steps, sun, trough, urn, walk, well, who, years } = H;
  const trek = (x, y, now, z = 1) => { seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z); jac(x, y, now, 1, 7.6 * z); };
  /** 哈兰外面的草原：平，草多，远处一道低山 */
  const plain = (now, { day = 0.6, y = 160, soil = '#3c4438', skip } = {}) => { air(day, y + 40); hills(y, L, R, 0.6); ground(y, soil); garden(y, 292 - y, 1, now, (x, u, kind) => kind === 'palm' || kind === 'fruit' || (kind === 'round' && u > 0.1) || (skip?.(x, u) ?? (u > 0.1 && x > 0 && x < 400)), 0.8); };
  /** 从上面那团光里飘下来的光粒 */
  const fall = (now, x, y0, y1, w, a) => { for (let n = 0; n < 46; n++) { const t = (now * 0.12 + RND[n]) % 1, X = x + (RND[n + 80] - 0.5) * 2 * w + Math.sin(t * 6 + n) * 5; haze(X, lerp(y0, y1, t), 6, 6, a * Math.sin(Math.PI * t), KIDS); ell(X, lerp(y0, y1, t), 1.6, 1.6); fill(`rgba(255,240,204,${a * Math.sin(Math.PI * t)})`); } };
  const shepherd = (x, y, now, a = 1) => { seg(x + 9, y - 17, x + 11, y + 11, WOODC, a, 1.9); who(FOLKC, x, y, now, a, 5.6, 0); };
  /** 三群趴着的羊 */
  const FLOCKS = [[[34, 214], [62, 208], [48, 226], [82, 222]], [[318, 206], [346, 212], [370, 204], [338, 226]], [[70, 262], [104, 268], [42, 270]]];
  const flocks = () => FLOCKS.forEach((F, m) => F.forEach(([x, y], n) => lying(x, y, 0.72, (n + m) % 2 ? -1 : 1)));
  /** 屋里的一家：利亚、孩子们、远处的雅各和拉结 */
  const nursery = (now, n) => { room(now, { door: 330, day: 0.5, win: 0, warm: 0.8 }); mat(124, 256, 92, 15); cradle(196, 268, 1.05, n ? 0.6 : 0); };

  return {
    east({ now, p }) {
      // 清早，太阳从前面升起来；他拿着杖迎着太阳往东走，身后一长串脚印
      const k = ease(p.on), x = lerp(76, 246, k); plain(now, { day: lerp(0.35, 0.7, k) }); sun(340, lerp(150, 96, k), 16, now); hills(160, L, R, 0.5); walk(-60, 262, x - 14, 240, 1); trek(x, 226, now, 1.15);
    },
    field({ now, p }) {
      // 野外的井，大石头盖着，三群羊趴在旁边；然后牧人一起把石头滚开，水打进石槽，羊起来喝
      const n = ease(p.near), o = ease(p.open); plain(now, { day: 0.72 }); if (o < 0.5) flocks(); else { FLOCKS[1].forEach(([x, y], m) => lying(x + 62, y + 2, 0.72, m % 2 ? -1 : 1)); sheep(44, 250, 0.9, now * 2, 0.9); sheep(24, 224, 0.8, 0, 0.4); at(152, 262, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.9, 0, 0.9); }); sheep(74, 212, 0.75, 0, 0); } well(196, 226, lerp(0.86, 0.96, n), p.open, now); if (o > 0.02) see(o, () => trough(98, 262, 0.8, o, now)); for (const [x, y, d] of [[176, 194, 0], [208, 190, 1], [240, 196, 2]]) shepherd(x - 24 - o * 14, y - 4 * Math.sin(o * Math.PI), now); if (p.near < 1 || o < 0.02) trek(lerp(-10, 40, n), lerp(196, 186, n), now, 0.8);
    },
    ask({ now, p }) {
      // 他在井边和三个牧人说话；牧人往右边远处指，远远有一点粉光领着一小群羊
      zoomIn(p);
      const k = ease(p.on), f = ease(p.far); plain(now, { day: 0.72 }); FLOCKS[0].forEach(([x, y], n) => lying(x, y, 0.7, n % 2 ? -1 : 1)); well(120, 240, 0.8, 0, now); home(-70, 176, 0.6); jac(lerp(330, 232, k), 238, now, 1, 8); if (k > 0) walk(350, 262, 246, 258, k); for (const [x, y] of [[156, 202], [188, 196], [120, 196]]) shepherd(x, y, now); arcs(236, 236, Math.PI * 1.15, now, JACOB, k * (1 - f), 60); arcs(188, 196, lerp(0.7, -0.05, f), now, FOLKC, 0.95, lerp(44, 90, f)); see(f, () => { const x = lerp(384, 330, f); for (let n = 0; n < 5; n++) at(x + 20 + n * 13, 184 + (n % 2) * 5, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.32, now * 6 + n); }); haze(x, 172, 40, 26, 0.9, RACHEL); rachel(x, 174, now, 1, 5); });
      g.restore();
    },
    wait({ now, p }) {
      // 太阳还高高的，石头还压着；羊群没有到齐，牧人坐着等，远处才有别的羊群慢慢过来
      const k = ease(p.on); plain(now, { day: 0.9 }); sun(lerp(70, 206, k), lerp(74, 40, k), 15, now); well(200, 238, 1.12, 0, now); lying(54, 246, 0.95, 1); lying(92, 258, 0.95, -1); lying(336, 256, 0.95, -1); for (const [x, y] of [[136, 214], [262, 212], [296, 226]]) { ell(x, y + 10, 12, 4); fill('#565068'); ink(STONEC, 0.8, 1); who(FOLKC, x, y, now, 1, 5.6, 0); } jac(232, 270, now, 1, 7.8); arcs(262, 212, Math.PI * 0.72, now, FOLKC, 0.8, 44); for (const [d, y, m] of [[-1, 178, 5], [1, 172, 5]]) for (let n = 0; n < m; n++) { const x = d < 0 ? lerp(-20, 74, k) - n * 13 : lerp(420, 326, k) + n * 13; at(x, y + (n % 2) * 4, 0, () => { g.scale(-d, 1); sheep(0, 0, 0.3, now * 5 + n); }); }
    },
    rachel({ now, p }) {
      // 拉结领着父亲的一群羊走到近前来
      const k = ease(p.on), go = k < 0.97 ? now * 6 : 0, x = lerp(360, 214, k); plain(now, { day: 0.72 }); home(352, 180, 0.55); for (const [dx, y, z] of [[34, 224, 0.95], [84, 214, 0.9], [66, 250, 1.1], [120, 240, 1.05], [152, 220, 0.95], [168, 262, 1.15], [212, 244, 1.05], [250, 226, 0.95]]) at(x + dx, y, 0, () => { g.scale(-1, 1); sheep(0, 0, z * 0.86, go && go + dx); }); walk(384, 268, x + 14, 262, 1, RACHEL, 0.5); seg(x + 13, 214, x + 17, 256, WOODC, 1, 2.4); rachel(x, 234, now, 1, 9); well(56, 236, 0.7, 0, now); jac(118, 214, now, 1, 7);
    },
    roll({ now, p }) {
      // 近看：雅各到石头旁边一推，大石头滚到一边，井里的水亮出来；拉结的羊围到石槽边喝
      const k = p.on, o = cl(k * 1.5), d = ease(cl(k * 2.4 - 1.3)); plain(now, { day: 0.72 }); well(178, 224, 1.28, o, now); jac(lerp(78, 104, ease(o)), 222, now, 1, 9.4); trough(96, 276, 0.95, d, now); if (d > 0.05) { shape([[140, 226], [118, 224, 112, 258]]); ink('120,180,236', d, 4.5); } sheep(lerp(-60, 34, d), 272, 1.05, d < 0.95 ? now * 7 : 0, 0.8 * d); at(lerp(250, 168, d), 284, 0, () => { g.scale(-1, 1); sheep(0, 0, 1.05, d < 0.95 ? now * 7 : 0, 0.8 * d); }); rachel(34, 196, now, 1, 7.6);
    },
    kiss({ now, p }) {
      // 井边，金光和粉光靠到一起，他的泪落下来
      const k = ease(p.on), x = lerp(120, 184, k); plain(now, { day: 0.6 }); well(330, 216, 0.72, 1, now); lying(40, 240, 0.8); lying(76, 258, 0.9, -1); haze(200, 214, 130 * k + 20, 80 * k + 10, 0.9 * k, RACHEL); haze(190, 214, 120 * k, 70 * k, 0.6 * k); rachel(lerp(268, 216, k), 214, now, 1, 10); jac(x, 214, now, 1, 10); spring(x - 8, 226, now, cl(k * 2 - 0.9), '255,240,206');
    },
    run({ now, p }) {
      // 粉光一路跑回右边的家，脚印一串；羊和雅各留在井边；家门口亮起橙光
      const k = ease(p.on), x = lerp(116, 282, k), y = lerp(236, 206, k); plain(now, { day: 0.6 }); home(332, 196, 0.86, 0.8); well(22, 236, 0.62, 1, now); sheep(-20, 262, 0.8, 0, 1); sheep(46, 270, 0.8, 0, 1); jac(76, 216, now, 1, 7.4); walk(110, 252, 280, 220, k, RACHEL); for (let n = 1; n < 6; n++) light(x - n * 9, y + n * 1.6, 5 - n * 0.7, RACHEL, 0.5 - n * 0.09); rachel(x, y, now, 1, 7.6); laban(312, 212, now, ease(cl(p.on * 2.4 - 1)), 7); arcs(x, y, -0.1, now, RACHEL, k, 36);
    },
    meet({ now, p }) {
      // 拉班跑出来，和雅各靠在一起；两道光圈并成一道，家里的灯都亮着
      const k = p.on, m = ease(cl(k * 1.7)), t = ease(cl(k * 2 - 1)); plain(now, { day: lerp(0.55, 0.25, t) }); home(292, 206, 1.3, lerp(0.4, 0.95, t)); haze(292, 190, 170, 60, 0.7 * t, '255,196,112'); walk(262, 262, 152, 262, m, LABAN); laban(lerp(270, 146, m), 238, now, 1, 9); jac(lerp(60, 128, m), 238, now, 1, 9); haze(132, 238, 90, 56, 1.3 * t, '255,214,140'); rachel(224, 236, now, 1, 7); walk(156, 270, 236, 250, t, '255,214,140', 0.6);
    },
    wage({ now, p }) {
      // 屋里，拉班把可以当工钱的东西一样样摆出来：银块、羊毛、粮食；雅各的光朝门外那点粉光看
      const k = p.on, q = (n) => ease(cl(k * 3 - n * 0.6)); room(now, { door: 330, day: 0.6, win: 0, warm: 0.9 }); mat(150, 258, 110, 14); see(q(0), () => { for (let n = 0; n < 9; n++) at(66 + (n % 3) * 17 + (n > 5 ? 7 : 0), 260 - Math.floor(n / 3) * 7, 0.2 * (n % 3 - 1), () => { g.beginPath(); g.rect(-8, -4, 16, 8); fill('#c2ccdf'); ink('240,245,255', 1, 1); }); }); see(q(1), () => { for (const [x, y] of [[138, 256], [156, 258], [147, 246]]) { ell(x, y, 13, 8); fill('#b4c1e0'); ink('240,245,255', 1, 1.2); g.beginPath(); g.arc(x - 3, y, 5, 0, 4); ink('90,108,156', 0.7, 1); } }); see(q(2), () => { urn(206, 266, 48); sheaf(236, 266, 0.9); }); laban(108, 206, now, 1, 9); arcs(108, 206, 0, now, LABAN, 1 - 0.5 * ease(k), 60); jac(230, 206, now, 1, 9); rachel(334, 196, now, 1, 6.4); for (let n = 0; n < 8; n++) { const u = (n + ((now * 0.5) % 1)) / 8; ell(lerp(246, 322, u), lerp(204, 197, u) - Math.sin(Math.PI * u) * 6, 1.7, 1.7); fill(`rgba(${GOLD},${ease(k) * Math.sin(Math.PI * u)})`); }
    },
    sisters({ now, p }) {
      // 院子里两个女儿：左边利亚，光柔柔的、光圈发虚；右边拉结，光清清亮亮，身边开着花
      const k = ease(p.on); camp(now, { day: 0.4, far: 0, soil: '#3a3634' }); home(200, 182, 1.15, 0.6); haze(112, 226, 60 + 30 * k, 46 + 18 * k, 1.2, LEAH); light(112, 226, 9, LEAH, 0.72); for (let n = 0; n < 7; n++) { const t = n * 0.9 + now * 0.1; g.beginPath(); g.arc(112 + Math.cos(t) * 3 * k, 226 + Math.sin(t) * 3 * k, 18 + (n % 3) * 4, t, t + 1.4); ink(LEAH, 0.34, 3.2); } haze(288, 226, 110 * k, 80 * k, 0.8, RACHEL); rachel(288, 226, now, 1, lerp(8, 11.5, k)); ring(288, 226, 33, RACHEL, 0.7 * k, 1.3); for (const [x, y, z] of [[244, 262, 1.5], [330, 262, 1.7], [270, 272, 1.3], [308, 272, 1.4], [352, 246, 1.2]]) plant('flower', x, y, z * ease(cl(k * 2 - Math.abs(x - 288) / 90)), now, x);
    },
    offer({ now, p }) {
      // 雅各和拉结之间，隔着七个空位；他一颗一颗摆下七颗石子；拉班在旁边点头
      const k = p.on; plain(now, { day: 0.5 }); home(330, 184, 0.7, 0.7); for (let m = 0; m < 7; m++) { ell(104 + m * 32, 250, 11, 4); ink(GOLD, 0.7, 1.2); } years(104, 250, 32, k); jac(58, 226, now, 1, 9); rachel(350, 226, now, 1, 9); laban(200, 194, now, 1, 7.6); arcs(58, 226, -0.25, now, JACOB, 1 - 0.5 * k, 56); arcs(200, 194, Math.PI / 2, now, LABAN, cl(k * 2 - 1.2), 30);
    },
    seven({ now, p }) {
      // 太阳一个接一个很快地划过天，树绿了又枯、枯了又绿，麦子一季一季；他放着羊，离拉结越来越近
      const k = p.on, y7 = cl(k) * 7, f = y7 % 1, year = k >= 0.999 ? 7 : Math.floor(y7), leaf = k >= 0.999 ? 1 : 0.5 - 0.5 * Math.cos(f * TAU); plain(now, { day: 0.45 + 0.35 * Math.sin((k >= 0.999 ? 0.5 : f) * Math.PI) }); for (let n = 0; n < 7; n++) { const u = (n + 0.5) / 7, X = 26 + u * 348, Y = 104 - Math.sin(u * Math.PI) * 66; if (n < year) { haze(X, Y, 26, 26, 0.6); ell(X, Y, 10, 10); fill('rgba(255,214,130,0.95)'); ring(X, Y, 14, '255,226,158', 0.8, 1.2); } else ring(X, Y, 10, PALE, 0.35, 1); } if (k < 0.999) { const u = (year + f) / 7; sun(26 + u * 348, 104 - Math.sin(u * Math.PI) * 66, 11, now); }
      at(54, 222, 0, () => { g.scale(1.9, 1.9); seg(0, 0, 0, -26, PALE, 0.95, 2.4); for (const e of [-1, 1]) { seg(0, -18, e * 12, -32, PALE, 0.9, 1.4); seg(e * 6, -25, e * 5, -38, PALE, 0.8, 1.1); } if (leaf > 0.05) for (const [x, y, r] of [[-10, -29, 10], [10, -30, 10], [0, -40, 13]]) { ell(x, y, r * leaf, r * 0.92 * leaf); fill('#1f4048'); ink('150,206,186', 0.95, 1.1); } }); for (let n = 0; n < 8; n++) plant('wheat', 118 + n * 12, 214 + (n % 2) * 6, 1.15 * (0.25 + 0.75 * leaf), now, n); const x = lerp(96, 286, ease(k)); sheep(x - 78, 268, 0.9, k < 0.98 ? now * 6 : 0); sheep(x - 44, 274, 0.95, k < 0.98 ? now * 6 + 2 : 0); trek(x, 244, now, 1.1); rachel(334, 240, now, 1, 9);
    },
    feast({ now, p }) {
      // 夜里院子里点满了灯，席上摆满吃的，四邻八舍的光从两边来坐下
      const k = p.on, m = ease(cl(k * 1.6)); camp(now, { night: 1, far: 0, soil: '#33292a' }); home(200, 182, 1.25, 0.95); haze(200, 220, 260, 80, 0.9, '255,190,110'); mat(200, 250, 130, 15); for (const [n, x] of [[0, 96], [1, 148], [2, 252], [3, 304]]) see(ease(cl(k * 3 - n * 0.4)), () => (n % 2 ? bread(x, 252, 17, 2) : bowl(x, 262, 38, '#a85a34'))); urn(200, 264, 44); for (let n = 0; n < 26; n++) { const s = n % 2 ? 1 : -1, back = n < 14, X = 200 + s * (18 + Math.floor(n / 2) % 7 * 23 + RND[n] * 9), Y = back ? 218 + RND[n + 30] * 9 : 276 + RND[n + 30] * 7; folk(lerp(X + s * 190, X, ease(cl(m * 1.5 - (n % 5) * 0.1))), Y, now, 1, 4.4, n % 4 ? FOLKC : '255,226,158'); } for (const x of [30, 370]) lamp(x, 232, 1.5, now, 1); laban(168, 206, now, 1, 8); jac(226, 206, now, 1, 9);
    },
    bride({ now, p }) {
      // 夜里，屋中间垂着一整幅布帘；拉班把人送到帘子后面就退回门口，帘后只透出一点灰白，看不出是谁。雅各在帘子这边
      const k = ease(p.on); room(now, { door: 58, day: 0, win: 0, warm: 0.15 }); for (const [a, b, r] of [[44, 126, 1.2], [70, 118, 1], [54, 146, 0.9]]) { ell(a, b, r, r); fill('rgba(214,224,248,0.9)'); } curtain(108, 250, 186, now, 0, LEAH, lerp(128, 204, k)); laban(lerp(98, 58, k), 224, now, 1, 8.4); who(FOLKC, lerp(84, 30, k), 250, now, 0.9, 4.2, 0); walk(100, 266, 62, 262, k, LABAN, 0.5); jac(lerp(362, 334, k), 236, now, 1, 9.4);
    },
    morning({ now, p }) {
      // 天亮了，日光从门口进来，帘子往旁边拉开：后面是淡紫的光。雅各的光往后一退
      const k = p.on, o = ease(cl(k * 1.7 - 0.25)), j = ease(cl(k * 2.6 - 1.2)); room(now, { door: 58, day: ease(cl(k * 1.8)), win: 0, warm: 0.3 }); curtain(108, 250, 186, now, o, LEAH, 204); jac(lerp(320, 346, j) + Math.sin(now * 24) * 1.4 * j * (1 - 0.6 * k), lerp(236, 226, j), now, 1, 9.4); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(346, 226, 26 + n * 6, 2.5, 3.8); ink(JACOB, j * (0.95 - n * 0.25), 1.8); } laban(58, 196, now, cl(k * 3 - 1.8), 7.4);
    },
    custom({ now, p }) {
      // 一道方门：拉班站在旁边，大的（淡紫）先走出门去，小的（粉）在后面等着
      const k = ease(p.on), x = lerp(150, 286, k); camp(now, { day: 0.45, far: 0, soil: '#3a3634' }); g.beginPath(); g.rect(L - 300, 92, 500 - L, 118); path([[L - 300, 96], [196, 96], [196, 210], [L - 300, 210]]); g.closePath(); fill('#4d3c32'); ink(CLAY, 1, 1.6); for (let r = 1; r < 9; r++) { seg(L, 96 + r * 13, 196, 96 + r * 13, CLAY, 0.24, 0.8); for (let q = (r % 2) * 15; q < 600; q += 30) seg(196 - q, 96 + r * 13, 196 - q, 83 + r * 13, CLAY, 0.2, 0.8); } for (let q = 0; q < 14; q++) { ell(184 - q * 34, 104, 3.6, 3.2); fill('#5a3f28'); ink(WOODC, 1, 1); } g.beginPath(); g.rect(84, 128, 60, 82); fill('#d99a54'); ink(CLAY, 1, 1.6); g.beginPath(); g.rect(74, 118, 80, 10); fill('#5a3f28'); ink(WOODC, 1, 1.4); haze(114, 176, 70, 56, 0.9, '255,196,112');
      path([[84, 210], [144, 210], [380, 292], [120, 292]]); g.closePath(); fill('rgba(255,214,150,0.14)'); walk(150, 256, x - 12, 256, k, LEAH, 0.8); leah(lerp(114, x, cl(k * 3)), lerp(196, 238, cl(k * 3)), now, 1, lerp(6, 9.4, k)); rachel(114, lerp(188, 194, k), now, 0.9, 6.4); laban(178, 226, now, 1, 9); arcs(178, 226, 0, now, LABAN, 0.8, 54); jac(352, 232, now, 1, 8.6);
    },
    week({ now, p }) {
      // 七盏灯，一晚点一盏；七盏都亮了，旁边又摆出七颗石子：再七年
      const k = p.on, a = cl(k * 1.9), b = cl(k * 2.1 - 1.1); room(now, { door: 384, day: 0, win: 0, warm: 0.6 * a }); [[58, 128], [98, 176], [142, 112], [186, 162], [226, 118], [264, 172], [302, 126]].forEach(([x, y], n) => { g.beginPath(); g.rect(x - 17, y - 32, 36, 34); fill('#1d1417'); ink(CLAY, 0.9, 1.3); lamp(x - 1, y, 0.95, now, ease(cl(a * 7.5 - n))); }); years(66, 256, 41, b); leah(120, 214, now, 1, 7.6); jac(160, 214, now, 1, 8.4); laban(300, 214, now, 1, 8); arcs(300, 214, Math.PI, now, LABAN, b, 60);
    },
    both({ now, p }) {
      // 拉班把拉结领来，后面跟着小小一点婢女的光；利亚和她的婢女已经在另一边
      const k = ease(p.on), x = lerp(376, 254, k); camp(now, { day: 0.3, far: 0, soil: '#38322f' }); home(334, 186, 0.85, 0.9); house(70, 196, 70, 44, 0.8); house(208, 192, 70, 44, 0.8); leah(64, 232, now, 1, 8); who(FOLKC, 40, 250, now, 1, 4.2, 0); walk(372, 264, x + 8, 258, k, RACHEL); rachel(x, 236, now, 1, 9); who(FOLKC, x + 26, 252, now, 1, 4.2, 0); laban(x + 46, 230, now, 1, 7.6); jac(200, 236, now, 1, 9); haze(227, 260, 100, 32, 0.5 * cl(k * 2.5 - 1.5), RACHEL);
    },
    more({ now, p }) {
      // 两间屋：右边金光和粉光挨在一起，屋里暖亮；左边淡紫一个人，灯小。前面又是七颗石子
      const k = ease(p.on); camp(now, { night: 1, far: 0, soil: '#2b2a32' }); house(84, 214, 96, 62, lerp(0.7, 0.18, k)); house(296, 214, 110, 70, lerp(0.7, 1, k)); haze(296, 200, 130, 80, 1.1 * k, '255,196,112'); leah(84, 232, now, lerp(1, 0.62, k), lerp(8, 6.6, k)); rachel(316, 234, now, 1, 9.6); const x = lerp(196, 284, k); walk(170, 250, x - 8, 250, k); jac(x, 234, now, 1, 9.6); years(84, 272, 38, p.on);
    },
    seen({ now, p }) {
      // 上面那团光照到左边利亚这里，她的空摇篮亮起来；右边拉结的摇篮还是空的
      const k = ease(p.on); camp(now, { day: 0.12, night: 1, far: 0, soil: '#2b2a32' }); house(70, 196, 80, 50, 0.6); house(320, 196, 80, 50, 0.6); glory(118, 14, k, now, 72); fall(now, 118, 40, 236, 60, k); haze(118, 236, 110, 56, 1.1 * k); leah(84, 232, now, 1, lerp(7, 9, k)); cradle(144, 268, 1.2, k); see(k, () => son(144, 246, now, 1, 5)); rachel(344, 230, now, 0.85, 8); cradle(284, 268, 1.2, 0);
    },
    reuben({ now, p }) {
      // 看见：一道光从上面照下来，照着利亚和第一个孩子；她朝门口望，雅各在外面
      const k = ease(p.on); nursery(now, 1); glory(120, 34, k, now, 50); fall(now, 124, 60, 226, 52, k); haze(124, 210, 100, 60, 0.8 * k); leah(118, 220, now, 1, 10); son(196, lerp(256, 238, k), now, 1, lerp(4, 7, k)); jac(334, 186, now, 0.85, 5.6); for (let n = 0; n < 9; n++) { const u = (n + ((now * 0.4) % 1)) / 9; ell(lerp(138, 322, u), lerp(216, 188, u) - Math.sin(Math.PI * u) * 14, 1.7, 1.7); fill(`rgba(${LEAH},${k * Math.sin(Math.PI * u)})`); }
    },
    simeon({ now, p }) {
      // 听见：她的声音一圈圈往上去，上面的光一圈圈应下来；第二个孩子
      const k = ease(p.on); nursery(now, 1); glory(120, 34, 0.9, now, 50); arcs(112, 214, -Math.PI / 2, now, LEAH, 1, 120); for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(120, 34, 40 + t * 110, Math.PI * 0.32, Math.PI * 0.68); ink('255,240,204', k * (1 - t), 1.7); } leah(112, 220, now, 1, 10); son(68, 244, now, 1, 6.6); son(196, lerp(256, 238, k), now, 1, lerp(3, 7, k)); jac(334, 186, now, 0.85, 5.6); rachel(352, 190, now, 0.8, 4.6);
    },
    levi({ now, p }) {
      // 依恋：三个孩子围着她，一根三股拧成的绳子从她这里往门口的金光伸过去，搭到他身边
      const k = ease(p.on), F = (u, m) => { const x = lerp(134, lerp(150, 326, k), u), y = lerp(222, lerp(206, 190, k), u) + Math.sin(u * Math.PI) * 20; return [x, y + Math.sin(u * 26 + m * 2.1) * 3.2]; }; nursery(now, 1); haze(118, 220, 100, 60, 0.7, LEAH); for (let m = 0; m < 3; m++) { path(Array.from({ length: 61 }, (_, n) => F(n / 60, m))); ink(['226,186,136', LEAH, KIDS][m], 1, 2.2); } leah(118, 220, now, 1, 10); son(60, 240, now, 1, 6.8); son(92, 256, now, 1, 6.6); son(196, lerp(258, 240, k), now, 1, lerp(3, 7, k)); jac(336, 188, now, 0.9, 6.4);
    },
    judah({ now, p }) {
      // 赞美：她和四个孩子的光一起往上亮，满屋的小光点升到上面那团光里
      const k = ease(p.on); nursery(now, 1); glory(150, 30, 1, now, lerp(46, 78, k)); haze(150, 200, 190, 110, 0.9 * k); for (let n = 0; n < 60; n++) { const t = (now * 0.13 + RND[n]) % 1, x = 150 + (RND[n + 60] - 0.5) * 210 * (1 - 0.75 * t) + Math.sin(t * 8 + n) * 4; ell(x, lerp(236, 40, t), 1.9, 1.9); fill(`rgba(${n % 3 ? '255,226,158' : LEAH},${k * Math.sin(Math.PI * t)})`); } arcs(140, 206, -Math.PI / 2, now, LEAH, k, 90); leah(140, 212, now, 1, lerp(10, 12, k)); son(62, 238, now, 1, 7); son(92, 256, now, 1, 7); son(246, 240, now, 1, 7); son(196, lerp(258, 238, k), now, 1, lerp(3, 7.4, k));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
