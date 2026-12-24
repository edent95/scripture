// 《创世记》第 31 章故事版的画面：拉班变了脸、田野里商量、瞒着走、偷家神像、追了七天、搜帐篷、二十年的账、作见证的石堆。
// 光的说法照第 27–30 章：雅各 金，利亚 淡紫，拉结 偏玫红的粉，拉班 橙（儿子和族人 小的橙光），孩子 暖白带光圈，底拿 很淡的粉，约瑟 小的金光，仆人婢女 小的蓝白。
// 方向：哈兰在右边，迦南和基列在左边，所以逃走往左走，拉班从右边追过来。家神像只画帘子、口袋、鞍垫底下露出来的一角陶土底座，不画样子。
// 第 32–36 章也用的布景在 journey(K)，里面有第 30 章 flockHouse 和第 28 章 bethel 的全部，再加：
//   convoy(x, y, now, go, { dir -1 往左, z 大小, heads 要不要雅各领头, tail 后面跟几只羊 }) 雅各一家的队伍：雅各在 x，骆驼驮着利亚、拉结和孩子，后面是驴和羊群；go 走路的相位，停下给 0
//   family(x, y, now, 浓淡, z) 站在一处的一家：利亚、拉结、十一个儿子、底拿；cairn(x, y, k, 垒起几成) 石堆（底边中间在 x, y）；rider(x, y, k, 画光的函数, o) 骑在骆驼上的一点光
//   highland(now, { day, y }) 基列的山地；saddle(x, y, k) 骆驼的鞍垫；kin(x, y, now, a) 拉班的族人；drum、lyre 手鼓和琴
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC } from './genesis-17.js';
import { ESAU, JACOB, LABAN, LEAH, RACHEL } from './genesis-27.js';
import { bethel } from './genesis-28.js';
import { KIDS } from './genesis-29.js';
import { DINAH, JOSEPH, flockHouse } from './genesis-30.js';

const RND = (() => { const q = seeded(3131); return Array.from({ length: 700 }, q); })();
const STONEC = '206,204,220';
/** 石堆：[x, y, 半宽, 半高, 转角]，从底到顶 */
const HEAP = (() => { const q = seeded(3147), out = []; [[8, 0], [7, 12], [6, 23], [4, 33], [2, 42]].forEach(([n, h]) => { for (let m = 0; m < n; m++) out.push([(m - (n - 1) / 2) * 15 + (q() - 0.5) * 6, -h - q() * 4, 8.6 + q() * 3, 6.4 + q() * 2, (q() - 0.5) * 0.7, q()]); }); return out; })();

export function journey(K) {
  const F = flockHouse(K), B = bethel(K), { g, at, ell, fill, hills, ink, path, seg } = K, { beast, camel, child, donkey, haze, jac, leah, rachel, shape, son, who } = F;
  const rider = (x, y, k, who1, o = {}) => { camel(x, y, k, { cloth: 1, ...o }); who1(x, y - (76 - 21 * (o.kneel ?? 0)) * k); };
  /** 一家人的孩子站的地方，两排 */
  const family = (x, y, now, a = 1, z = 1) => { leah(x - 24 * z, y, now, a, 7 * z); rachel(x + 24 * z, y, now, a, 7 * z); for (let n = 0; n < 11; n++) { const X = x + (n - 5) * 13 * z, Y = y + (18 + (n % 2) * 11) * z; child(X, Y, now, a, 3.7 * z, n === 10 ? JOSEPH : KIDS); } child(x, y + 4 * z, now, a, 3.7 * z, DINAH); };
  const convoy = (x, y, now, go = 0, { dir = -1, z = 1, heads = 1, tail = 9 } = {}) => {
    const b = -dir, X = (d) => x + b * d * z, t = (n) => (go ? go + n * 1.3 : 0);
    for (let n = tail - 1; n >= 0; n--) beast(['spot', 'dark', 'stripe', 'dot', 'dark', 'spot'][n % 6], X(330 + n * 30 + RND[n] * 8), y + (4 + (n % 3) * 11) * z, 0.56 * z, { dir, t: t(n) }); for (const [d, e] of [[262, 12], [296, 2]]) donkey(X(d), y + e * z, 0.56 * z, t(d), 1, dir);
    [[52, 0, 'r'], [104, 8, 'l'], [158, 0, 'k'], [210, 9, 'k2']].forEach(([d, e, w], n) => rider(X(d), y + e * z, 0.62 * z, (a, c) => { if (w === 'r') { rachel(a, c, now, 1, 5.4 * z); child(a + 11 * z, c + 4 * z, now, 1, 3.2 * z, JOSEPH); } else if (w === 'l') { leah(a, c, now, 1, 5.4 * z); child(a + 11 * z, c + 4 * z, now, 1, 3.2 * z, DINAH); } else for (const q of [-9, 1, 11]) son(a + q * z, c + Math.abs(q - 1) * 0.4 * z, now, 1, 3.2 * z); }, { dir, t: t(n) }));
    for (let n = 0; n < 6; n++) who(FOLKC, X(76 + n * 46), y + (18 + (n % 2) * 5) * z, now, 1, 2.8 * z, 0); if (heads) { seg(X(-12), y - 34 * z, X(-14), y + 2 * z, WOODC, 1, 2 * z); jac(x, y - 16 * z, now, 1, 7 * z); }
  };
  const cairn = (x, y, k, up = 1) => at(x, y, 0, () => { g.scale(k, k); ell(0, 3, 74 * cl(up * 3), 9); fill('rgba(12,14,24,0.4)'); HEAP.forEach(([a, b, w, h, r, q], n) => { const e = ease(cl(up * (HEAP.length + 4) - n)); if (e <= 0.02) return; at(a, b - (1 - e) * 40, r, () => { path([[-w, h * 0.4], [-w * 0.9, -h * 0.5], [-w * 0.2, -h], [w * 0.7, -h * 0.75], [w, h * 0.1], [w * 0.6, h], [-w * 0.5, h * 0.95]]); g.closePath(); fill(['#5a5468', '#66607a', '#4e4a5e'][Math.floor(q * 3)]); ink(STONEC, 0.95, 1.1); seg(-w * 0.5, -h * 0.3, w * 0.25, -h * 0.45, STONEC, 0.45, 0.8); }); }); });
  /** 骆驼的鞍垫：两头各一副叉起来的木架，中间塌下去的厚垫子，搭着条纹织布，底下垂一条肚带 */
  const saddle = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, 1, 58, 7); fill('rgba(8,8,14,0.5)'); shape([[30, -8], [52, -2, 62, 2], [70, 5, 76, 1]]); ink('150,104,70', 1, 3.4); for (const e of [-1, 1]) for (const [c, w] of [[WOODC, 7], ['106,74,46', 4.6]]) { seg(e * 52, 0, e * 33, -50, c, 1, w); seg(e * 28, 0, e * 45, -50, c, 1, w); seg(e * 30, -14, e * 50, -14, c, 1, w * 0.7); } const C = () => { shape([[-47, -36], [-24, -36, 0, -25], [24, -36, 47, -36], [56, -24, 52, -6], [26, 1, 0, 0], [-26, 1, -52, -6], [-56, -24, -47, -36]]); g.closePath(); }; C(); fill('#6e3834'); g.save(); C(); g.clip(); for (const [q, c, w] of [[-30, '226,176,110', 3], [-24, '176,104,82', 3], [-18, '226,176,110', 3], [-12, '176,104,82', 3]]) { shape([[-60, q - 4], [-24, q - 2, 0, q + 9], [24, q - 2, 60, q - 4]]); ink(c, 1, w); } g.restore(); C(); ink('240,196,130', 1, 1.5); for (let q = -48; q <= 48; q += 6) seg(q, -3 + (1 - (q / 50) ** 2) * 2.4, q, 5 + (1 - (q / 50) ** 2) * 2, '240,196,130', 0.9, 1.1); });
  /** 家神像：只看得见布底下露出来的陶土底座 */
  const base = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); path([[-9, 0], [-7, -16], [7, -16], [9, 0]]); g.closePath(); fill('#a86a44'); ink('250,206,156', 1, 1.2); for (const q of [-3, -6]) seg(-8, q, 8, q, '90,50,34', 0.9, 1); });
  /** 粗毛口袋，袋边露出一角陶土底座 */
  const bundle = (x, y, k) => { base(x + 12 * k, y - 1, 0.8 * k, 0.75); F.sack(x, y, 26 * k, 25 * k); };
  const highland = (now, { day = 0.5, y = 186, night = 0 } = {}) => { B.hilltop(now, { day: night ? 0 : day, y }); };
  const kin = (x, y, now, a = 1, r = 4.4) => who(LABAN, x, y, now, a, r, 0);
  const drum = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); ell(2, 1.6, 17, 18.5); fill('#5c3a26'); ink(WOODC, 1, 1.4); ell(0, 0, 16, 17.6); fill('#cdb48a'); ink('255,238,204', 1, 1.6); });
  const lyre = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, -14], [-19, -30, -13, -48]]); ink(WOODC, 1, 4.4); shape([[13, -14], [22, -32, 17, -58]]); ink(WOODC, 1, 4.4); seg(-18, -46, 23, -57, WOODC, 1, 4.6); for (let n = 0; n < 8; n++) { const e = -10 + n * 2.9, b = Math.sin(now * 22 + n * 2) * 0.9 * Math.max(0, Math.sin(now * 2.6 + n)); shape([[e, -7], [e + 1 + b, -28, e * 1.25 + 2, -50 - n * 0.95]]); ink('255,244,214', 0.95, 0.9); } shape([[-18, 0], [-21, -15, -15, -18], [0, -13, 15, -18], [21, -15, 18, 0]]); g.closePath(); fill('#6a4426'); ink(WOODC, 1, 1.6); });
  return { ...B, ...F, hilltop: B.hilltop, rock: B.rock, base, bundle, cairn, convoy, drum, family, highland, kin, lyre, rider, saddle };
}

export const BEATS = [
  { at: '雅各听见拉班的儿子们说', set: 'talk', dur: 7, p: { on: 1 } },
  { at: '雅各看拉班的脸色，对他已经', set: 'face', dur: 7, p: { on: 1 } },
  { at: '回你祖先的地', set: 'voice', dur: 7.5, p: { on: 1 } },
  { at: '叫到田野里他的羊群那里', set: 'field', dur: 7, p: { on: 1 } },
  { at: '把我的工钱改了十次', set: 'ten', dur: 8, p: { on: 1 } },
  { at: '拉班改口说有条纹的归他', set: 'turn', dur: 7.5, p: { on: 1 } },
  { at: '他又说自己做过一个梦', set: 'dream', dur: 7.5, p: { on: 1 } },
  { at: '我是伯特利的上帝', set: 'stone', dur: 7.5, p: { on: 1 } },
  { at: '他不是把我们当外人了吗', set: 'agree', dur: 7.5, p: { on: 1 } },
  { at: '让儿子们和妻子们骑上骆驼', set: 'mount', dur: 7.5, p: { on: 1 } },
  { at: '那时拉班剪羊毛去了', set: 'shear', dur: 7, p: { on: 1 } },
  { at: '拉结偷了她父亲的家神像', set: 'steal', dur: 7.5, p: { on: 1 } },
  { at: '过了大河', set: 'river', dur: 8, p: { on: 1 } },
  { at: '第三天，有人告诉拉班', set: 'told', dur: 7, p: { on: 1 } },
  { at: '追了七天的路程', set: 'chase', dur: 8, p: { on: 1 } },
  { at: '好话坏话都不可。」雅各在山上', set: 'warn', dur: 7.5, p: { on: 1 } },
  { at: '像刀剑下的俘虏一样带走', set: 'sword', dur: 7, p: { on: 1 } },
  { at: '打着手鼓、弹着琴', set: 'music', dur: 7.5, p: { on: 1 } },
  { at: '可你为什么偷我的神', set: 'gods', dur: 7, p: { on: 1 } },
  { at: '谁就不得活', set: 'oath', dur: 7, p: { on: 1 } },
  { at: '拉班进了雅各的帐篷', set: 'search', dur: 8, p: { on: 1 } },
  { at: '放在骆驼的鞍垫里', set: 'saddle', dur: 7, p: { on: 1 } },
  { at: '拉班把整个帐篷摸了一遍', set: 'saddle', dur: 8, p: { on: 1, hunt: 1 } },
  { at: '雅各发了怒，同拉班争吵', set: 'quarrel', dur: 7, p: { on: 1 } },
  { at: '羊被野兽撕碎了', set: 'beast', dur: 8, p: { on: 1 } },
  { at: '白天受炎热煎熬', set: 'heat', dur: 8, p: { on: 1 } },
  { at: '十四年为了两个女儿', set: 'twenty', dur: 8, p: { on: 1 } },
  { at: '女儿是我的女儿', set: 'mine', dur: 7.5, p: { on: 1 } },
  { at: '把它立作石柱', set: 'pillar', dur: 7.5, p: { on: 1 } },
  { at: '他们就拿石头垒了一堆', set: 'heap', dur: 8, p: { on: 1 } },
  { at: '拉班叫它伊迦尔撒哈杜他', set: 'name', dur: 7, p: { on: 1 } },
  { at: '石堆又叫米斯巴', set: 'watch', dur: 8, p: { on: 1 } },
  { at: '我不会越过这石堆', set: 'border', dur: 7.5, p: { on: 1 } },
  { at: '雅各在山上献了祭', set: 'meal', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.saddle = { on: 0, hunt: 0 };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, rage, ring, seg, voice } = K;
  const J = journey(K), { air, altar, arcs, base, beast, bowed, bread, bowl, bundle, cairn, camel, child, convoy, drum, ewe, family, fire, folk, glory, goat, ground, hamper, haze, herd, highland, home, house, inside, jac, kin, laban, lamp, leah, longTent, lyre, mat, meadow, rachel, rider, river, rock, room, saddle, see, shape, son, stairs, sun, sword, urn, walk, who } = J;
  const staff = (x, y, z = 1) => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z);
  const silver = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 3], [-11, -3, -4, -5], [3, -8, 9, -4], [12, 1, 7, 5], [-2, 7, -9, 3]]); g.closePath(); fill('#a9b4cc'); ink('240,245,255', 1, 1.1); seg(-4, -2, 3, -3, '255,255,255', 0.9, 1); });
  /** 剪过毛的绵羊：身子光光的、小一圈 */
  const shorn = (x, y, k, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); for (const lx of [-12, -7, 8, 13]) seg(lx, -15, lx, 0, '240,226,220', 1, 2.6); shape([[-17, -25], [-4, -29, 10, -26], [18, -30, 22, -34], [30, -36, 34, -28], [32, -23, 24, -25], [18, -18, 14, -14], [0, -11, -14, -14], [-20, -18, -17, -25]]); g.closePath(); fill('#c9aca6'); ink('250,238,234', 1, 1.4); shape([[22, -33], [15, -34, 15, -29]]); ink('250,238,234', 1, 1.6); ell(28, -31, 1.1, 1.1); fill('#2a1a22'); });
  const fleece = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const pass of [0, 1]) for (const [a, b, r] of [[-18, -5, 8], [-7, -7, 9], [6, -6, 9], [18, -5, 8], [-11, -15, 8], [2, -17, 9], [12, -14, 7]]) { ell(a, b, r, r * 0.8); if (pass) fill('#b4c1e0'); else ink('240,245,255', 1, 1.8); } for (const [a, b] of [[-14, -8], [-2, -14], [9, -8], [3, -5]]) { g.beginPath(); g.arc(a, b, 3.4, 0.2, 3.6); ink('90,108,156', 0.7, 0.9); } });
  /** 想着的、说起的事：一团没有边的亮 */
  const thought = (x, y, w, h, a, c = '255,236,206') => haze(x, y, w, h, 0.8 * a, c);
  const niche = (x, y, k, full, now) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-54, -74, 108, 74); fill('#4a3428'); ink(CLAY, 1, 1.8); path([[-54, -74], [-46, -64], [46, -64], [54, -74]]); g.closePath(); fill('#2c1d1a'); path([[-54, -74], [-46, -64], [-46, -8], [-54, 0]]); g.closePath(); fill('#38261f'); seg(-46, -8, 54, -8, CLAY, 0.5, 1); if (full > 0.5) haze(0, -22, 60, 36, 0.8, '255,196,112'); for (const q of [-33, 1, 34]) { if (full > 0.5) base(q, -1, 1.5); else { ell(q, -4, 15, 3.2); fill('rgba(30,18,16,0.55)'); ink('226,190,150', 0.7, 1); } } shape([[-54, -74], [54, -74], [54, -15], [40, -8, 27, -14], [13, -7, 0, -14], [-13, -7, -27, -14], [-40, -8, -54, -15]]); if (full > 0.5) { g.closePath(); fill('#5a4650'); ink('226,196,170', 1, 1.3); for (let q = -44; q <= 44; q += 11) { shape([[q, -73], [q + 2, -44, q, -14]]); ink('226,180,150', 0.45, 1); } } path([[-62, 0], [62, 0], [62, 7], [-62, 7]]); g.closePath(); fill('#5a3f28'); ink(WOODC, 1, 1.4); });
  const kinCamp = (now) => { longTent(330, 214, 96, { door: 0 }); };
  const G = (dx, y, c, z, dir) => [dx, y, z, c, dir];

  return {
    talk({ now, p }) {
      // 羊圈边，拉班的三个儿子凑在一起说话；雅各从屋后走来，在墙角停住，话传到他这里
      const k = ease(p.on), x = lerp(376, 286, k); meadow(now, { day: 0.55 }); house(214, 218, 78, 60, 0.6); herd(now, [G(322, 196, 'spot', 0.6, 1), G(360, 204, 'dark', 0.64, -1), G(392, 194, 'stripe', 0.6, 1), G(440, 214, 'dot', 0.7, -1)]); [[70, 232], [104, 246], [128, 226]].forEach(([a, b], n) => { kin(a, b, now, 1, 7); arcs(a, b, [-0.2, 0, 0.1][n], now + n, LABAN, 1, lerp(30, 130, k)); }); herd(now, [G(28, 262, 'ewe', 0.9, 1), G(-30, 246, 'plain', 0.86, 1)]); walk(390, 262, x + 6, 256, k); jac(x, 236, now, 1, 9);
    },
    face({ now, p }) {
      // 院子里，拉班本来挨着他、暖暖的；现在转身走开，光冷下去、暗下去
      const k = ease(p.on), x = lerp(172, 78, k), c = k < 0.5 ? LABAN : '176,140,136'; meadow(now, { day: lerp(0.6, 0.35, k), soil: '#3a3a36' }); home(210, 186, 1.1, lerp(0.8, 0.3, k)); haze(x, 230, 80 * (1 - k) + 10, 50 * (1 - k) + 8, 1.1 * (1 - k), LABAN); who(LABAN, x, 230, now, 1 - k, 10, 1); who(c, x, 230, now, k, 9, 1); if (k > 0.1) { walk(170, 254, x + 6, 254, k, LABAN, 0.7); for (let n = 0; n < 9; n++) { const t = (now * 0.12 + n / 9) % 1; ell(x + 24 + t * 150, 222 + Math.sin(n * 2.2) * 24, 5 + t * 5, 2); fill(`rgba(150,170,214,${0.45 * k * Math.sin(Math.PI * t)})`); } } jac(238, 230, now, 1, 10);
    },
    voice({ now, p }) {
      // 夜里的羊群中间，上面的光亮起来；往左边远山的路一段段亮了
      const k = ease(p.on), W = (u) => [lerp(230, -20, u) + Math.sin(u * 8) * 22, lerp(262, 176, u ** 0.8)]; meadow(now, { night: 1, soil: '#262e33' }); glory(230, 20, k, now, 78); for (let n = 0; n < 26; n++) { const u = n / 25, [x, y] = W(u), a = cl(k * 28 - n); if (a > 0) { haze(x, y, 20 * (1 - u * 0.6), 9 * (1 - u * 0.6), a); ell(x, y, 4 * (1 - u * 0.6), 2 * (1 - u * 0.6)); fill(`rgba(${GOLD},${a})`); } } herd(now, [G(300, 212, 'spot', 0.8, -1), G(352, 232, 'dark', 0.9, -1), G(296, 262, 'stripe', 1, 1), G(140, 268, 'dot', 1, 1), G(430, 250, 'spot', 1, -1), G(-50, 252, 'dark', 1, 1)]); voice(230, 216, k); jac(230, 226, now, 1, 10);
    },
    field({ now, p }) {
      // 两姐妹从家里走出来，走到田野里他和羊群这边
      const k = ease(p.on); meadow(now, { day: 0.7 }); home(352, 186, 0.7, 0.6); herd(now, [G(36, 206, 'spot', 0.7, 1), G(86, 200, 'dark', 0.7, 1), G(28, 250, 'stripe', 0.95, 1), G(84, 266, 'dot', 1, -1), G(-40, 226, 'dark', 0.8, 1), G(-90, 262, 'spot', 1, 1)]); jac(142, 228, now, 1, 9.4); staff(142, 228); const r = lerp(330, 206, k), l = lerp(356, 238, k); walk(330, 236, r + 6, 256, k, RACHEL); walk(362, 228, l + 6, 250, k, LEAH); rachel(r, lerp(208, 238, k), now, 1, 8.4); leah(l, lerp(202, 222, k), now, 1, 8.4); arcs(142, 228, 0, now, JACOB, k, 50);
    },
    ten({ now, p }) {
      // 拉班指着什么，席上当工钱的羊就换成什么：带点的、有条纹的、深色的……换一次，底下多一颗石子，一共十颗
      const k = p.on, n10 = k >= 0.999 ? 10 : Math.floor(cl(k * 1.12) * 10), c = ['dot', 'stripe', 'dark', 'spot', 'dot', 'dark', 'stripe', 'spot', 'dark', 'dot', 'stripe'][n10], f = (cl(k * 1.12) * 10) % 1; meadow(now, { day: 0.6 }); home(-140, 190, 0.8); laban(80, 206, now, 1, 10); jac(326, 206, now, 1, 10); arcs(80, 206, 0.1, now, LABAN, 1, 60); haze(204, 200, 80, 60, 0.8); see(k >= 0.999 ? 1 : cl(Math.min(f, 1 - f) * 8 + 0.25), () => beast(c, 200, 226, 1.7)); J.years(66, 262, 30, n10 / 10.5, 10); glory(326, 46, 0.55 * ease(k), now, 44);
    },
    turn({ now, p }) {
      // 一群小羊先全是带点的；拉班改口的声音扫过去，从左到右，一只只全变成有条纹的
      const k = p.on, e = lerp(-160, 560, ease(cl(k * 1.4 - 0.3))); meadow(now, { day: 0.7 }); laban(40, 184, now, 1, 9); arcs(40, 184, 0.5, now, LABAN, 1, 90); jac(356, 184, now, 1, 9); for (const [x, y, z, d] of [[-120, 226, 0.9, 1], [-60, 262, 1.1, 1], [20, 232, 0.95, 1], [84, 216, 0.88, -1], [146, 230, 0.95, 1], [212, 214, 0.88, 1], [276, 228, 0.95, -1], [342, 218, 0.9, -1], [52, 270, 1.15, 1], [128, 272, 1.15, -1], [206, 268, 1.12, 1], [284, 272, 1.15, -1], [356, 266, 1.12, -1], [440, 236, 1, -1], [510, 262, 1.1, -1]]) { const a = cl(1 - Math.abs(x - e) / 34); haze(x, y - 20, 50, 38, 1.4 * a, '255,240,206'); goat(x, y, z, { dir: d, coat: x < e ? 'stripe' : 'dot', young: 1 }); }
    },
    dream({ now, p }) {
      // 他睡着了；上面一团亮里，跳出来的公山羊都是有条纹的、带点的、带花斑的，更高处有一点天使的光看着
      const k = p.on; meadow(now, { night: 1, soil: '#262e33' }); thought(200, 112, 230, 90, ease(cl(k * 2)), '255,236,206'); glory(200, 6, ease(k), now, 46); [[92, 'stripe', 1], [200, 'dot', 1], [308, 'spot', 1]].forEach(([x, c], n) => { const q = ease(cl(k * 3 - n * 0.6)); see(cl(q * 2), () => goat(lerp(x - 70, x, q), 146 - Math.sin(Math.PI * q) * 24 + (n % 2) * 8, 1.3, { coat: c, t: q < 0.98 ? now * 7 + n : 0 })); }); bowed(150, 244, now, 1, JACOB, 8); seg(172, 254, 226, 258, WOODC, 1, 2.4); herd(now, [G(296, 236, 'ewe', 0.8, -1), G(346, 252, 'plain', 0.9, -1), G(48, 250, 'ewe', 0.9, 1), G(-40, 240, 'plain', 0.9, 1), G(440, 240, 'ewe', 0.9, -1)]);
    },
    stone({ now, p }) {
      // 梦里回到伯特利：淡淡的长阶，那块立起来浇过油的石头又亮了；一行脚印从他这里往那边去
      const k = ease(p.on); highland(now, { night: 1 }); stairs(1, now, 0.3 * k); glory(172, 8, k, now, 64); rock(150, 256, 1.5, 1, k); haze(150, 214, 90 * k + 10, 70 * k + 10, 1.1 * k); walk(330, 262, 190, 264, k); jac(338, 236, now, 1, 9.4); voice(338, 226, 0.8);
    },
    agree({ now, p }) {
      // 屋里拉班跟前的一堆银子一块块没了；两姐妹离开他，带着孩子走到雅各这边
      const k = p.on, m = ease(cl(k * 1.7 - 0.45)); room(now, { door: 350, day: 0.55, win: 0, warm: 0.7 }); mat(96, 262, 74, 14); for (let n = 0; n < 12; n++) { const q = cl((1 - k) * 13 - n - 0.6); if (q > 0) see(q, () => silver(56 + (n % 5) * 19 + (n > 4 ? 10 : 0), 264 - Math.floor(n / 5) * 9, 1)); } for (let n = 0; n < 5; n++) { ell(58 + n * 18, 266, 7, 2.2); fill('rgba(240,245,255,0.16)'); } laban(62, 216, now, 1, 10); jac(306, 214, now, 1, 10); leah(lerp(118, 262, m), lerp(214, 226, m), now, 1, 8.6); rachel(lerp(146, 238, m), lerp(206, 206, m), now, 1, 8.6); walk(130, 246, 250, 246, m, LEAH, 0.6); for (let n = 0; n < 11; n++) child(262 + (n % 6) * 18 + (RND[n + 5] - 0.5) * 9 + (n > 5 ? 8 : 0), 250 + Math.floor(n / 6) * 15 + (RND[n + 25] - 0.5) * 9, now, 1, 3.8, n === 10 ? JOSEPH : KIDS); child(286, 238, now, 1, 3.8, DINAH);
    },
    mount({ now, p }) {
      // 骆驼跪着，妻子和孩子的光一个个上了鞍，骆驼站起来；雅各拄着杖在最前面
      const k = p.on, up = (n) => ease(cl(k * 2.6 - 1.1 - n * 0.16)), on = (n) => ease(cl(k * 2.6 - n * 0.2)); meadow(now, { day: 0.5 }); home(372, 180, 0.6, 0.2); herd(now, [G(440, 230, 'spot', 0.9, -1), G(490, 256, 'dark', 1, -1), G(540, 232, 'stripe', 0.9, -1), G(588, 260, 'dot', 1, -1)]); [[108, 238], [186, 254], [264, 236], [340, 256]].forEach(([x, y], n) => { const u = up(n), o = on(n), z = 0.94; camel(x, y, z, { dir: -1, kneel: 1 - u, cloth: 1 }); const S = (dx, r, f) => f(lerp(x + 50, x + dx, o), lerp(y + 6, y - (76 - 21 * (1 - u)) * z, o) - Math.sin(Math.PI * o) * 14, r); if (n === 0) { S(0, 6.6, (a, b, r) => rachel(a, b, now, 1, r)); S(14, 4, (a, b, r) => child(a, b + 4, now, 1, r, JOSEPH)); } else if (n === 1) { S(0, 6.6, (a, b, r) => leah(a, b, now, 1, r)); S(14, 4, (a, b, r) => child(a, b + 4, now, 1, r, DINAH)); } else for (let m = 0; m < 5; m++) S((m - 2) * 9, 3.8, (a, b, r) => son(a, b + Math.abs(m - 2) * 2, now, 1, r)); }); staff(44, 230, 1.1); jac(44, 230, now, 1, 9);
    },
    shear({ now, p }) {
      // 远处的剪羊毛场：拉班和儿子们忙着，绵羊一只只剪成光光的，羊毛越堆越高
      const k = p.on; meadow(now, { day: 0.85, soil: '#454a38' }); sun(330, 60, 13, now); for (const [x, y, n] of [[200, 214, 0], [168, 222, 0.14], [232, 222, 0.26], [146, 238, 0.4], [200, 238, 0.5], [254, 238, 0.62], [182, 230, 0.72], [218, 232, 0.8]]) { const q = ease(cl(k * 1.2 * 3 - n * 3)); if (q > 0.02) fleece(x, y - (1 - q) * 20, 0.95 * q); } [[48, 224, 0.94, 1, 0.1], [92, 262, 1.1, 1, 0.45], [306, 262, 1.1, -1, 0.3], [356, 224, 0.94, -1, 0.65]].forEach(([x, y, z, d, n], m) => { if (k > n + 0.12) shorn(x, y, z, d); else ewe(x, y, z, { dir: d }); kin(x + d * 44, y - 38, now, 1, m ? 5.4 : 5.4); }); laban(290, 206, now, 1, 9); for (const [x, y] of [[-40, 240], [-90, 218], [450, 240], [500, 216]]) ewe(x, y, 0.9, { dir: x < 0 ? 1 : -1 });
    },
    steal({ now, p }) {
      // 没人的屋里，墙洞挂着帘子，帘子底下露出几个陶土底座；拉结过去，再看时墙洞空了，她身边多了一个口袋
      const k = p.on, a = ease(cl(k * 2.4)), took = k > 0.46, b = ease(cl(k * 2.2 - 1.05)), x = took ? lerp(168, 270, b) : lerp(330, 168, a); room(now, { door: 346, day: 0.5, win: 0, warm: 0.4 }); niche(116, 176, 1.15, took ? 0 : 1, now); lamp(40, 232, 1.1, now, 0.9); if (took) { walk(172, 262, x - 4, 262, b, RACHEL); bundle(x + 34, 264, 1.35); } else walk(330, 262, x + 6, 262, a, RACHEL); rachel(x, 226, now, 1, 9.4);
    },
    river({ now, p }) {
      // 一家人和牲畜排成长队，从右边蹚过大河，往左边的山地去
      const k = ease(p.on), x = lerp(226, 60, k), go = k < 0.985 ? now * 5 : 0; air(0.34, 200); hills(166, L, R, 0.6); ground(166, '#33403a'); { const RV = Array.from({ length: 33 }, (_, n) => { const u = n / 32; return [214 + Math.sin(u * 5.4) * 20 * (0.4 + u), 166 + u ** 1.5 * 150, lerp(9, 88, u ** 1.3)]; }), sd = (e) => RV.map(([a, b, w]) => [a + e * w, b]); path([...sd(-1), ...sd(1).reverse()]); g.closePath(); fill('#244a80'); for (const e of [-1, 1]) { path(sd(e)); ink(LAMP, 0.9, 1.3); } for (let n = 0; n < 44; n++) { const u = (RND[n] + now * 0.03) % 1, i = Math.floor(u * 31), [a, b, w] = RV[i], X = a + (RND[n + 60] - 0.5) * 1.6 * w, l = lerp(3, 13, u); seg(X - l, b, X + l, b, LAMP, 0.5 * Math.sin(Math.PI * u), 0.9); } } convoy(x, 236, now, go, { z: 0.92 }); g.save(); { const RV = Array.from({ length: 17 }, (_, n) => { const u = n / 16; return [214 + Math.sin(u * 5.4) * 20 * (0.4 + u), 166 + u ** 1.5 * 150, lerp(9, 88, u ** 1.3)]; }); path([...RV.map(([a, b, w]) => [a - w, b]), ...RV.map(([a, b, w]) => [a + w, b]).reverse()]); g.closePath(); g.clip(); g.fillStyle = 'rgba(36,74,128,0.72)'; g.fillRect(60, 229, 300, 12); g.fillRect(60, 241, 300, 6); } g.restore(); for (let n = 0; n < 9; n++) { const X = 170 + n * 11, t = (now * 0.8 + n * 0.3) % 1; g.beginPath(); g.ellipse(X, 240 + (n % 3) * 7, 5 + t * 9, 1.6 + t * 2.6, 0, 0, TAU); ink(LAMP, 0.7 * (1 - t) * (go ? 1 : 0.6), 1); }
    },
    told({ now, p }) {
      // 剪羊毛场边，一个报信的从左边跑来，脚印一长串；拉班一听，光一下子发红
      const k = p.on, a = ease(cl(k * 1.15)), b = ease(cl(k * 3.4 - 2.3)), x = lerp(-60, 222, a); meadow(now, { day: 0.6, soil: '#454a38' }); fleece(348, 232, 1.3); fleece(312, 252, 1.2); fleece(372, 258, 1.2); shorn(386, 214, 0.8, -1); home(-120, 186, 0.7, 0.1); walk(-60, 262, x - 6, 252, 1, FOLKC); who(FOLKC, x, 234, now, 1, 7, 0); for (let n = 1; n < 5; n++) light(x - n * 9, 235, (4.6 - n * 0.8) * (1 - a * 0.9), FOLKC, 0.5 * (1 - a)); arcs(x, 234, -0.05, now, FOLKC, cl(a * 3 - 2), 44); laban(292, 224, now, 1, lerp(9, 11, b)); rage(292, 224, b); for (const [m, n] of [[330, 206], [262, 204], [362, 196]]) kin(m, n, now, 1, 5.4);
    },
    chase({ now, p }) {
      // 山路弯弯绕绕，一处一处的火堆，一天一处，亮到第七处；橙色的一队从右边赶上来，前头山坳里是雅各的帐篷
      const k = p.on, P = [[404, 266], [322, 270], [252, 256], [292, 232], [346, 214], [270, 200], [196, 210], [128, 222], [84, 204]], W = (u) => { const v = cl(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(v)); return [lerp(P[i][0], P[i + 1][0], v - i), lerp(P[i][1], P[i + 1][1], v - i)]; }, u = 0.9 * ease(k); highland(now, { day: 0.22, y: 168 }); for (let n = 0; n < 72; n++) { const [x, y] = W(n / 71), z = lerp(0.5, 1, (y - 190) / 80); ell(x, y, 5 * z, 2 * z); fill(`rgba(${n / 71 < u ? LABAN : CLAY},0.85)`); } for (let n = 0; n < 7; n++) { const v = 0.08 + n * 0.125, [x, y] = W(v), q = ease(cl((u - v) * 14)); if (q > 0.02) fire(x, y - 9, 0.5 * q, now); } longTent(52, 200, 70, { door: 0.1 }); jac(48, 212, now, 1, 5.4); rachel(64, 214, now, 1, 3.8); leah(36, 214, now, 1, 3.8); for (let n = 4; n >= 0; n--) { const [x, y] = W(u - n * 0.035), z = lerp(0.36, 0.6, (y - 190) / 80), l = W(u - n * 0.035 + 0.01)[0] < x ? -1 : 1; if (u - n * 0.035 < 0) continue; rider(x, y + 3, z, (a, b) => (n ? kin(a, b, now, 1, 5 * z) : laban(a, b, now, 1, 9 * z)), { dir: l, t: k < 0.98 ? now * 6 + n : 0 }); }
    },
    warn({ now, p }) {
      // 夜里的山上，左边雅各的帐篷，右边拉班的帐篷；一团光停在拉班那边上头，他伏下去
      const k = ease(p.on); highland(now, { night: 1 }); longTent(70, 220, 104, { door: 0.1 }); longTent(300, 226, 130, { door: 0 }); jac(74, 240, now, 1, 6.4); for (const [x, y] of [[352, 244], [376, 236], [250, 246]]) kin(x, y, now, 0.8, 4.4); glory(298, 40, k, now, 76); voice(298, 238, k); bowed(298, 252, now, k, LABAN, 9); haze(298, 250, 80, 34, 0.6 * k);
    },
    sword({ now, p }) {
      // 拉班指着雅各说；在他的话里，一把铜剑横在上头，紫的粉的几点光低着，排成一行往左被带走
      const k = ease(p.on); highland(now, { day: 0.55 }); thought(200, 96, 210, 90, k, ESAU); see(k, () => { sword(130, 62, 1.75, 0.06); const d = lerp(60, 0, k); walk(330, 148, 100 + d, 148, 1, '240,150,130', 0.5); leah(130 + d, 124, now, 1, 7); rachel(166 + d, 124, now, 1, 7); for (let n = 0; n < 7; n++) child(194 + d + n * 16, 126, now, 1, 3.8); }); laban(270, 236, now, 1, 10); arcs(270, 236, Math.PI, now, LABAN, 1, 74); jac(128, 236, now, 1, 10); for (const [x, y] of [[320, 226], [346, 244], [372, 228]]) kin(x, y, now, 1, 5);
    },
    music({ now, p }) {
      // 他说起本来可以有的送行：手鼓、琴、跳着的光，外孙们围在他身边；底下雅各这边静静的
      const k = ease(p.on); highland(now, { day: 0.3 }); thought(200, 112, 240, 100, k, '255,206,140'); see(k, () => { lyre(268, 132, 1.25, now); drum(92, 114, 1.1, -0.25 + Math.sin(now * 6) * 0.08); drum(146, 92, 0.85, 0.25 + Math.sin(now * 6 + 1) * 0.08); arcs(92, 114, -2.2, now, '255,232,190', 1, 34); arcs(146, 92, -0.7, now + 0.4, '255,232,190', 1, 34); arcs(272, 88, -1.57, now + 0.2, '255,244,214', 1, 40); for (let n = 0; n < 14; n++) { const x = 58 + n * 22, h = Math.abs(Math.sin(now * 3 + n * 1.3)) * 9; folk(x, 152 - h, now, 1, 4, n % 3 ? '255,206,150' : FOLKC); } }); laban(270, 238, now, 1, 10); arcs(270, 238, Math.PI, now, LABAN, 0.9, 60); jac(120, 238, now, 1, 9); for (let n = 0; n < 5; n++) child(44 + n * 13, 252 + (n % 2) * 9, now, 0.9, 3.8);
    },
    gods({ now, p }) {
      // 他说到家里的墙洞：帘子掀开了，里面空空的，只剩几个底座的印子
      const k = p.on, a = ease(cl(k * 2)); highland(now, { day: 0.55 }); thought(200, 88, 190, 90, a); see(a, () => niche(200, 134, 1.25, k < 0.5 ? 1 : 0, now)); laban(282, 236, now, 1, 10); arcs(282, 236, Math.PI, now, LABAN, 1, 80); jac(110, 236, now, 1, 10); for (const [x, y] of [[326, 224], [354, 244], [380, 226]]) kin(x, y, now, 1, 5);
    },
    oath({ now, p }) {
      // 雅各当着两边族人的面起誓；后面帐篷边的拉结慢慢缩回去，她身边是那副鞍垫
      const k = ease(p.on); highland(now, { day: 0.55 }); longTent(76, 214, 120, { door: 0.1 }); saddle(54, 262, 0.62); base(94, 268, 0.46, 0.25); jac(196, 232, now, 1, 11); for (const d of [0, Math.PI, -1.57]) arcs(196, 232, d, now, JACOB, 1, 90); laban(296, 230, now, 1, 9); for (const [x, y] of [[334, 218], [352, 244], [380, 228], [320, 262]]) kin(x, y, now, 1, 5); rachel(lerp(120, 76, k), lerp(244, 212, k), now, lerp(1, 0.5, k), lerp(9.4, 4.6, k)); leah(148, 214, now, 1, 6);
    },
    search({ now, p }) {
      // 三顶帐篷排开，拉班一顶一顶进去又出来，门口翻出来的东西扔了一地，手里还是空的
      const k = p.on, v = cl(k * 1.08) * 3, X = [82, 204, 326], i = Math.min(2, Math.floor(v)), f = k >= 0.92 ? 1 : v - i, inn = Math.sin(Math.PI * cl(f * 1.2)); highland(now, { day: 0.6 }); X.forEach((x, n) => { longTent(x, 216, 114, { door: 0, lit: n < i || (n === i && f > 0.3) ? 1 : 0.2 }); const q = ease(cl((v - n) * 2.4 - 1)); if (q > 0.02) see(q, () => { hamper(x - 24, 250, 0.42, 1); urn(x + 4, 252, 18); J.robe(x + 34, 250, 0.24, 0.5, [['#8a3a34', '240,150,120'], ['#5a4a86', '204,178,246'], ['#4a5a7a', '206,220,250']][n]); }); }); jac(38, 268, now, 1, 7); leah(204, 274, now, 1, 6); for (const x of [312, 332]) who(FOLKC, x, 276, now, 1, 4.6, 0); const x = X[i] + (f > 0.55 && i < 2 ? (f - 0.55) * 2.2 * 122 * 0.9 : 0); laban(x, lerp(236, 206, inn), now, lerp(1, 0.55, inn), lerp(8.6, 5, inn)); if (k > 0.9) laban(364, 240, now, ease(cl(k * 10 - 9)), 8);
    },
    saddle({ now, p }) {
      // 帐篷里：拉结守着地上的骆驼鞍垫，垫子底下露出一角陶土底座；拉班进来把帐里翻了一圈，最后空手退到门口
      const k = ease(p.on), h = p.hunt, T = [[62, 224], [70, 262], [140, 272], [362, 232], [360, 270], [66, 224]], v = cl(h * 1.15) * 5, i = Math.min(4, Math.floor(v)), f = ease(v - i); inside(now, { door: 62, gap: 24, warm: 0.7 }); hamper(118, 236, 0.8, ease(cl(h * 3 - 0.8))); urn(342, 236, 44); if (h > 0.3) see(ease(cl(h * 4 - 1.2)), () => { J.robe(132, 266, 0.4, 0.4); J.robe(94, 252, 0.34, -0.5, ['#4a5a7a', '206,220,250']); bread(368, 266, 12, 2); }); base(312, 270, 1, 0.42); base(327, 272, 0.9, 0.7); saddle(254, 266, 1.15); haze(318, 262, 26 + 6 * Math.sin(now * 2), 18, 1.2 * k, '255,196,112'); rachel(lerp(110, 178, ease(cl(p.on * 1.5))), lerp(232, 226, k), now, 1, 9); if (h < 0.01 && k < 0.98) walk(100, 262, lerp(110, 176, k), 262, k, RACHEL, 0.6); laban(h > 0.01 ? lerp(T[i][0], T[i + 1][0], f) : 62, h > 0.01 ? lerp(T[i][1], T[i + 1][1], f) : 224, now, h > 0.01 ? 1 : ease(cl(p.on * 3 - 1.9)), 9); if (h > 0.05) for (let n = 0; n < 26; n++) { const w = (n / 26) * 5; if (w > v) break; const m = Math.floor(w), q = w - m; ell(lerp(T[m][0], T[m + 1][0], q), lerp(T[m][1], T[m + 1][1], q) + 16, 3.4, 1.6); fill(`rgba(${LABAN},0.8)`); } arcs(178, 226, -2.2, now, RACHEL, cl(h * 3) * (1 - 0.4 * h), 70);
    },
    quarrel({ now, p }) {
      // 他的东西全摆在两边族人中间的席上，没有一样是拉班的；雅各发了怒，朝拉班走近，拉班往后退
      const k = ease(cl(p.on * 1.3 - 0.3)), x = lerp(70, 162, k); highland(now, { day: 0.5 }); mat(204, 262, 116, 14); hamper(140, 264, 0.6, 1); urn(188, 266, 34); bowl(222, 266, 30); J.robe(262, 262, 0.4, 0.2); for (const [a, b] of [[34, 226], [54, 246], [26, 262], [66, 216]]) who(FOLKC, a, b, now, 1, 5, 0); for (const [a, b] of [[338, 214], [362, 234], [380, 256], [390, 214]]) kin(a, b, now, 1, 5); laban(lerp(230, 316, k), 218, now, 1, 9); rage(x, 218, 0.4 + 0.6 * k); haze(x, 218, 80, 56, 0.9); jac(x, 218, now, 1, lerp(9, 11.5, k)); arcs(x, 218, 0, now, JACOB, 1, 96);
    },
    beast({ now, p }) {
      // 夜里一头狮子从羊群边走开，白羊里空出一个位置；雅各把自己的一只花羊赶过去补上
      const k = p.on, a = ease(cl(k * 1.9)), b = ease(cl(k * 2.2 - 1.05)); meadow(now, { night: 1, soil: '#262e33' }); see(lerp(1, 0.75, a), () => J.lion(lerp(262, 336, a), lerp(236, 206, a), lerp(0.9, 0.62, a), now)); herd(now, [G(76, 206, 'ewe', 0.74, 1), G(130, 200, 'ewe', 0.72, 1), G(50, 242, 'ewe', 0.92, 1), G(112, 268, 'ewe', 1.06, 1), G(-40, 226, 'ewe', 0.86, 1), G(-70, 264, 'ewe', 1, 1)]); ell(196, 240, 38, 9); fill('rgba(10,12,20,0.55)'); ink('240,96,78', 0.8 * (1 - b), 1.4); if (b < 0.6) for (const [m, n] of [[178, 236], [204, 243], [216, 234], [190, 246]]) { ell(m, n, 6, 3); fill(`rgba(214,224,248,${1 - b})`); } if (b > 0.01) { haze(lerp(330, 196, b), 220, 60, 42, 1.2 * b); goat(lerp(330, 196, b), lerp(270, 240, b), 0.96, { dir: -1, coat: 'spot', t: b < 0.98 ? now * 6 : 0 }); } jac(lerp(316, 246, b), lerp(262, 230, b), now, 1, 9); staff(lerp(316, 246, b), lerp(262, 230, b)); laban(376, 262, now, 0.85 * b, 7); arcs(376, 262, Math.PI, now, LABAN, b, 40);
    },
    heat({ now, p }) {
      // 先是毒日头，地晒得发烫，羊挤在一处；一转眼夜里下霜，满地白霜，他守在小火边，还醒着
      const k = p.on, n = ease(cl(k * 2.6 - 1.15)); if (n < 0.5) { meadow(now, { day: 1, soil: '#6a5636', clear: 0.02, x0: L, x1: R }); sun(200, lerp(30, 80, n * 2), 22, now); for (let m = 0; m < 14; m++) { const x = -20 + m * 34, pts = []; for (let y = 0; y <= 60; y += 5) pts.push([x + Math.sin(y * 0.13 + now * 2.4 + m) * 4, 236 - y]); path(pts); ink('255,220,160', 0.5, 1.4); } } else { meadow(now, { night: 1, soil: '#2a3444' }); K.moon(330, 40, 1); for (let m = 0; m < 160; m++) { const x = L + RND[m] * (R - L), y = 172 + RND[m + 200] * 118, s = 1.6 + RND[m + 400] * 2.6; for (const t of [0, 1.05, 2.1]) seg(x - Math.cos(t) * s, y - Math.sin(t) * s * 0.7, x + Math.cos(t) * s, y + Math.sin(t) * s * 0.7, '232,242,255', 0.85, 0.8); } fire(214, 254, 0.8, now); } herd(now, [G(70, 226, 'ewe', 0.9, 1), G(104, 236, 'ewe', 0.95, -1), G(56, 254, 'plain', 1, 1), G(330, 236, 'ewe', 0.95, -1), G(364, 254, 'plain', 1, -1), G(300, 250, 'ewe', 1, 1), G(-60, 244, 'ewe', 1, 1), G(470, 246, 'ewe', 1, -1)], 0, { eat: 0 }); jac(180 + (n > 0.5 ? Math.sin(now * 26) * 0.8 : 0), 232, now, n < 0.5 ? 0.85 : 1, 9.4); staff(180, 232); if (n < 0.5) K.jar(214, 256, 22);
    },
    twenty({ now, p }) {
      // 一年一颗石子：七颗给了利亚，七颗给了拉结，六颗给了羊群；二十颗摆完，上面的光站到他这一边
      const k = p.on, t = cl(k * 1.35) * 20, q = ease(cl(k * 2.4 - 1.4)); highland(now, { day: 0.35 }); const row = (x, y, n, from, c) => { for (let m = 0; m < n; m++) { const a = ease(cl(t - from - m)), X = x + m * 25; ell(X, y + 2, 9, 3); fill('rgba(10,12,20,0.5)'); if (a > 0.01) { haze(X, y - 4, 18, 13, 0.9 * a, c); ell(X, y - 3 - (1 - a) * 18, 7.6, 5.4, m * 0.4); fill(`rgba(214,190,146,${a})`); ink(c, a, 1.8); } } }; row(144, 212, 7, 0, LEAH); row(144, 238, 7, 7, RACHEL); row(144, 264, 6, 14, '232,240,255'); leah(112, 208, now, 1, 7); rachel(112, 234, now, 1, 7); beast('spot', 104, 270, 0.6); laban(362, 232, now, 1, 8.6); glory(48, 60, q, now, 58); haze(48, 200, 70, 90, 0.9 * q); jac(48, 228, now, 1, lerp(8.4, 11, q));
    },
    mine({ now, p }) {
      // 拉班的橙色圈一个个套住女儿、孩子、羊群；套上了又松开、淡掉，他们都还站在雅各那边
      const k = p.on, a = (n) => ease(cl(k * 4 - n * 0.5)), off = ease(cl(k * 2.6 - 1.5)); highland(now, { day: 0.55 }); family(130, 206, now, 1, 0.92); herd(now, [G(60, 268, 'spot', 0.8, 1), G(112, 272, 'dark', 0.82, 1), G(164, 268, 'stripe', 0.8, 1)]); jac(218, 226, now, 1, 9.4); laban(330, 226, now, 1, 10); arcs(330, 226, Math.PI, now, LABAN, 1 - 0.7 * off, 90); [[130, 204, 44, 17], [130, 230, 76, 18], [112, 254, 88, 24]].forEach(([x, y, w, h], n) => { for (let m = 0; m < 6; m++) { const t0 = (m / 6) * TAU + off * 0.7; ell(x + Math.cos(t0) * off * 26, y + Math.sin(t0) * off * 12, w, h, 0, t0, t0 + (TAU / 6) * lerp(1, 0.4, off)); ink(LABAN, a(n) * (1 - 0.72 * off), 2); } }); for (const [x, y] of [[362, 214], [382, 238]]) kin(x, y, now, 1, 4.8);
    },
    pillar({ now, p }) {
      // 雅各把一块躺着的大石头立起来，拉班在另一边看着
      const k = p.on, u = ease(cl(k * 1.7 - 0.2)); highland(now, { day: 0.6 }); ell(200, 262, 60, 10); fill('rgba(20,22,34,0.5)'); rock(200, 260, 1.9, u, 0); haze(200, 200, 100 * u, 80 * u, 0.6 * u); jac(lerp(120, 142, u), 226, now, 1, 10); laban(290, 226, now, 1, 9.4); for (const [x, y] of [[336, 214], [356, 238], [378, 220]]) kin(x, y, now, 1, 5); for (const [x, y] of [[36, 222], [60, 242], [84, 222]]) who(FOLKC, x, y, now, 1, 5, 0);
    },
    heap({ now, p }) {
      // 两边的族人各抱一块石头过来，石堆一层层垒高，旁边席上摆开饼和碗
      const k = p.on, u = cl(k * 1.35), m = ease(cl(k * 3 - 2)); highland(now, { day: 0.55 }); rock(96, 214, 0.86, 1, 0); cairn(204, 244, 1.25, u); for (let n = 0; n < 10; n++) { const s = n % 2 ? 1 : -1, t = u < 1 ? (now * 0.22 + n * 0.137) % 1 : 0.25 + (n % 3) * 0.1, x = 204 + s * lerp(210, 78, Math.sin(Math.PI * t)), y = 222 + (n % 5) * 9; if (t < 0.5 && u < 1) { ell(x - s * 9, y - 2, 6, 4.4, n); fill('#66607a'); ink(STONEC, 1, 1); } who(s > 0 ? LABAN : FOLKC, x, y, now, 1, 5, 0); } see(m, () => { mat(204, 274, 100, 9); bread(150, 274, 13, 2); bowl(204, 278, 24); bread(262, 274, 13, 2); }); jac(134, 200, now, 1, 8.4); laban(276, 200, now, 1, 8.4);
    },
    name({ now, p }) {
      // 两个人各在石堆一边，各用自己的话叫它；一边橙的声音、一边金的声音，都落在同一堆石头上
      const k = ease(p.on); highland(now, { day: 0.45 }); { const q = ease(cl(p.on * 2.4 - 1.2)); haze(200, 214, 150 * q + 20, 94 * q + 10, 1.5 * q); } cairn(200, 254, 1.3, 1); const u = lerp(0, 84, k), t = ease(cl(p.on * 2.4 - 0.9)); walk(-20, 250, u - 4, 250, k, JACOB, 0.7); walk(420, 250, 404 - u, 250, k, LABAN, 0.7); jac(u, 226, now, 1, 10); laban(400 - u, 226, now, 1, 10); arcs(u, 226, 0, now, JACOB, t, 84); arcs(400 - u, 226, Math.PI, now, LABAN, t, 84); for (const [x, y] of [[24, 212], [36, 246], [70, 262]]) who(FOLKC, x, y, now, 1, 5, 0); for (const [x, y] of [[374, 212], [366, 246], [330, 262]]) kin(x, y, now, 1, 5);
    },
    watch({ now, p }) {
      // 天黑下来，石堆在山头当中，上面的光照着两边；拉班往右走远，雅各带着利亚、拉结往左走远
      const k = ease(p.on); highland(now, { night: 1 }); glory(200, 14, k, now, 80); haze(200, 214, 150, 60, 1.1 * k); haze(200 - 110 * k, 210, 70, 40, 0.9 * k); haze(200 + 100 * k, 210, 70, 40, 0.9 * k); cairn(200, 246, 1.05, 1); rock(262, 238, 0.72, 1, 0); const d = lerp(0, 104, k), y = lerp(238, 206, k), z = lerp(1, 0.62, k); walk(146, 258, 140 - d, y + 14, k); walk(286, 258, 290 + d * 0.8, y + 14, k, LABAN); jac(140 - d, y, now, 1, 9 * z); leah(158 - d, y - 6 * z, now, 1, 7 * z); rachel(162 - d, y + 13 * z, now, 1, 7 * z); laban(290 + d * 0.8, y, now, 1, 9 * z);
    },
    border({ now, p }) {
      // 石堆和石柱当中，一道亮线从山后一直划到脚前；两个人走到线边，各自停住，隔着线相对
      const k = p.on, a = ease(cl(k * 1.8)), b = ease(cl(k * 2.2 - 0.8)), X = (u) => 200 + Math.sin(u * 5) * 12; highland(now, { day: 0.4 }); for (let n = 0; n < 40; n++) { const u = n / 39; if (u > a) break; const y = 188 + u * 104, z = lerp(0.4, 1.4, u); haze(X(u), y, 14 * z, 5 * z, 1); shape([[X(u) - 2.6 * z, y], [X(u), y - 2 * z, X(u) + 2.6 * z, y], [X(u), y + 2 * z, X(u) - 2.6 * z, y]]); fill('rgba(255,236,186,0.95)'); } cairn(160, 246, 0.7, 1); rock(246, 246, 0.95, 1, 0); jac(lerp(-10, 78, b), 238, now, 1, 10.4); laban(lerp(410, 316, b), 238, now, 1, 10.4); walk(-40, 262, 74, 262, b); walk(440, 262, 322, 262, b, LABAN); see(ease(cl(k * 4 - 2.8)), () => { arcs(78, 238, -1.57, now, JACOB, 1, 46); arcs(316, 238, -1.57, now, LABAN, 1, 46); });
    },
    meal({ now, p }) {
      // 山上，石坛上有火和烟；两边的族人围坐在席边吃饼，帐篷里亮着灯，星星满天
      const k = p.on, m = ease(cl(k * 1.35 - 0.2)); highland(now, { night: 1 }); longTent(48, 208, 84, { door: 0.1 }); longTent(352, 208, 84, { door: 0 }); { const q = ease(cl(k * 2.2 - 0.7)); altar(200, 206, 1, 1, now, q); haze(200, 160, 110, 80, q, '255,180,100'); J.smoke(200, 158, 100 * q + 1, now, 0.9 * q, 10); } mat(200, 256, 112, 13); for (const [x, n] of [[134, 0], [266, 1], [200, 2]]) see(ease(cl(k * 3 - n * 0.4)), () => (n === 2 ? bowl(200, 262, 36) : bread(x, 257, 16, 2))); for (let n = 0; n < 16; n++) { const s = n % 2 ? 1 : -1, q = Math.floor(n / 2), X = 200 + s * (22 + (q % 4) * 27 + RND[n] * 7), Y = q < 4 ? 232 + RND[n + 30] * 6 : 276 + RND[n + 30] * 6, x = lerp(X + s * 170, X, ease(cl(m * 1.4 - (q % 4) * 0.1))); if (s > 0) kin(x, Y, now, 1, 4.6); else who(FOLKC, x, Y, now, 1, 4.6, 0); } jac(lerp(20, 88, m), 238, now, 1, 8.6); laban(lerp(380, 312, m), 238, now, 1, 8.6);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
