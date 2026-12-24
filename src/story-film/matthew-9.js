// 《马太福音》第 9 章故事版的画面：抬来的瘫子、收税的马太、新布和新酒、首领的女儿与路上的女人、两个瞎子和一个哑巴、没有牧人的羊。
// 光的说法照第 8 章：耶稣 金，门徒 稍大的蓝白，彼得 橙，众人和税吏 蓝白，文士与法利赛人 淡紫，首领 青，患血漏病的女人 浅桃，女孩 一点小的暖白；鬼只画成红黑的影。
// 瘫子只是席边一盏弱光；死了的光只剩一圈。流血只用一根红线带过。衣服只看得见一道布边和穗子，和光分开画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, JOHN, PHAR, RND, STONE, WOOD } from './luke-3.js';
import { LEAF, SICK } from './mark-1.js';
import { CHILD, DISC, EARTH, GRAIN, PEACH, TEAL } from './luke-8.js';
import { SOIL, mattProps } from './matthew-8.js';

export const BEATS = [
  { at: '回到他自己的城迦百农', set: 'back', dur: 6.5, p: {} },
  { at: '有人抬着一个瘫痪的人', set: 'carry', dur: 7, p: {} },
  { at: '耶稣看见他们的信心', set: 'pardon', dur: 6.5, p: { free: 1 } },
  { at: '这个人在亵渎', set: 'pardon', dur: 6, p: { free: 1, mutter: 1 } },
  { at: '哪一样更容易', set: 'either', dur: 7.5, p: {} },
  { at: '拿起你的床铺', set: 'pardon', dur: 7, p: { free: 1, rise: 1 } },
  { at: '那人就起来，回家去了', set: 'homeward', dur: 7, p: {} },
  { at: '众人看见了，都很害怕', set: 'awe', dur: 7, p: {} },
  { at: '看见一个人坐在收税的地方', set: 'booth', dur: 6, p: {} },
  { at: '跟从我', set: 'booth', dur: 5, p: { call: 1, z: 1.5, cx: 200, cy: 208 } },
  { at: '他就起来，跟从了耶稣', set: 'booth', dur: 7, p: { call: 1, go: 1 } },
  { at: '来了许多税吏和罪人', set: 'dinner', dur: 7, p: {} },
  { at: '你们的老师为什么', set: 'dinner', dur: 6, p: { grum: 1, z: 1.6, cx: 276, cy: 192 } },
  { at: '健康的人用不着医生', set: 'doctor', dur: 7.5, p: {} },
  { at: '我要的是怜悯，不是祭物', set: 'mercy', dur: 7.5, p: {} },
  { at: '你的门徒为什么不禁食', set: 'fast', dur: 7, p: {} },
  { at: '新郎还和宾客在一起', set: 'wedding', dur: 7, p: {} },
  { at: '新郎要从他们那里被带走', set: 'wedding', dur: 7, p: { gone: 1 } },
  { at: '新布补在旧衣服上', set: 'patch', dur: 7.5, p: {} },
  { at: '把新酒装进旧皮袋里', set: 'burst', dur: 7.5, p: {} },
  { at: '新酒要装在新皮袋里', set: 'fresh', dur: 6.5, p: {} },
  { at: '新酒还在发酵', set: 'brew', dur: 7, p: {} },
  { at: '有一个首领来向他下拜', set: 'ruler', dur: 6.5, p: {} },
  { at: '耶稣就起来跟他去', set: 'along', dur: 6.5, p: {} },
  { at: '患血漏病已经十二年', set: 'years', dur: 7.5, p: {} },
  { at: '摸了耶稣衣服的穗子', set: 'fringe', dur: 7.5, p: {} },
  { at: '耶稣转过身来，看见她', set: 'turn', dur: 6, p: { look: 1 } },
  { at: '那女人就好了', set: 'turn', dur: 6, p: { look: 1, well: 1, z: 1.75, cx: 158, cy: 206 } },
  { at: '吹笛的人已经来了', set: 'house', dur: 7, p: {} },
  { at: '这小姑娘没有死', set: 'girl', dur: 6, p: {} },
  { at: '他们就嘲笑他', set: 'house', dur: 5.5, p: { laugh: 1 } },
  { at: '小姑娘就起来了', set: 'girl', dur: 8, p: { up: 1 } },
  { at: '这消息传遍了', set: 'news', dur: 6.5, p: {} },
  { at: '有两个瞎子跟着他', set: 'blind', dur: 7, p: {} },
  { at: '你们信我能做这件事吗', set: 'yes', dur: 6.5, p: {} },
  { at: '耶稣摸他们的眼睛', set: 'yes', dur: 6, p: { touch: 1 } },
  { at: '他们的眼睛就开了', set: 'see', dur: 8, p: {} },
  { at: '却把他的事传遍', set: 'two', dur: 7, p: {} },
  { at: '不能说话的人', set: 'mute', dur: 6.5, p: {} },
  { at: '哑巴就说话了', set: 'mute', dur: 7, p: { speak: 1 } },
  { at: '在以色列从来没见过', set: 'never', dur: 6.5, p: {} },
  { at: '他是靠鬼王赶鬼的', set: 'never', dur: 6.5, p: { sneer: 1 } },
  { at: '耶稣走遍所有的城镇', set: 'round', dur: 8, p: {} },
  { at: '像没有牧人的羊', set: 'flock', dur: 7.5, p: {} },
  { at: '要收的庄稼多', set: 'crop', dur: 6.5, p: {} },
  { at: '派工人出去收他的庄稼', set: 'crop', dur: 8, p: { send: 1 } },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { pardon: { free: 0, mutter: 0, rise: 0 }, booth: { call: 0, go: 0, ...CAM }, dinner: { grum: 0, ...CAM }, wedding: { gone: 0 }, turn: { look: 0, well: 0, ...CAM }, house: { laugh: 0 }, girl: { up: 0 }, yes: { touch: 0 }, mute: { speak: 0 }, never: { sneer: 0 }, crop: { send: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, ring, seg, sky } = K, M = mattProps(K);
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const { S, T, X, altar, boat, box, coin, curve, day, fade, far, gold, haze, hearth, house, ill, lamp, loaf, mat, mob, olive, one, pallet, plain, prints, quad, rings, road, room, say, shade, shape, sail2, spread, stones, stream, train, tufts, village, word } = M;
  const roll = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); g.beginPath(); g.roundRect(-20, -6, 40, 12, 6); fill('#7a5e40'); ink('236,206,160', 1, 1.4); ell(20, 0, 3.4, 6); fill('#a5835a'); ink('90,66,40', 1, 1.1); for (const e of [-10, 8]) seg(e, -6, e, 6, GOLD, 1, 1.8); });
  /** 四个人抬着床铺，铺上一盏弱光 */
  const bearers = (x, y, now, k = 1) => { for (const a of [-28, 28]) one(x + a * k, y - 10 * k, LAMP, 5.6 * k, 1, now); pallet(x, y + 4 * k, 27 * k); one(x, y - 5 * k, LAMP, 4.4 * k, 0.5, now); for (const a of [-31, 25]) one(x + a * k, y + 8 * k, LAMP, 5.6 * k, 1, now); };
  /** 装酒的皮口袋。full 鼓着几成，old 旧的 */
  const skin = (x, y, k, full, old) => at(x, y, 0, () => { g.scale(k, k); const w = lerp(19, 36, full), c = old ? '176,152,130' : '255,220,166'; shape([[-w * 0.6, -2], [-w * 1.12, -10, -w, -34], [-w * 0.8, -62, -8, -66], [-7, -78], [7, -78], [8, -66], [w * 0.8, -62, w, -34], [w * 1.12, -10, w * 0.6, -2], [0, 4, -w * 0.6, -2]]); g.closePath(); fill(old ? '#5a463c' : '#9c6a40'); ink(c, 1, 1.8); seg(-8, -69, 8, -69, GOLD, 1, 2.6); if (old) for (const [a, b, q, d] of [[-18, -44, -8, -34], [-8, -34, -14, -22], [10, -50, 16, -38], [16, -38, 8, -28], [-2, -16, 8, -12]]) seg(a, b, q, d, '30,22,22', 0.9, 1.2); });
  /** 收税的棚子 */
  const stall = (x) => at(x, 0, 0, () => { for (const e of [-78, 78]) seg(e, 226, e, 116, WOOD, 1, 4); shape([[-94, 114], [0, 106, 94, 114], [98, 124], [48, 130, 0, 124], [-50, 131, -98, 124]]); g.closePath(); fill('#5c4a42'); ink('226,196,160', 1, 1.3); for (let n = 1; n < 10; n++) seg(-96 + n * 19, 113, -96 + n * 19, 126, '226,196,160', 0.4, 0.9); box(-68, 208, 136, 9, '#6a4e34', WOOD, 1, 1.4); for (const e of [-60, 54]) box(e, 217, 7, 32, '#5a422c', WOOD, 1, 1); for (let m = 0; m < 3; m++) for (let n = 0; n < 4 - m; n++) coin(12 + n * 13 + m * 6, 205 - m * 5, 6); for (let n = 0; n < 2; n++) { const e = -58 + n * 22; quad([[e + 2, 207], [e, 197], [e + 11, 194], [e + 19, 198], [e + 18, 207]], '#8a5c44', '236,196,160', 1, 1); for (let m = 0; m < 2; m++) seg(e + 4, 199 + m * 3, e + 14, 199 + m * 3, '40,26,24', 0.9, 1); } });
  /** 吹的笛：两根管子并着；旁边撒出短短的声 */
  const pipes = (x, y, k, now, a = 0, c = GRAIN) => { at(x, y, a, () => { g.scale(k, k); for (const e of [-0.16, 0.16]) at(0, 0, e, () => { seg(0, 0, 40, 0, '90,62,40', 1, 5); seg(0, 0, 40, 0, GRAIN, 1, 3); for (let n = 0; n < 4; n++) { ell(14 + n * 6, 0, 1.1, 1.1); fill('#2a1c16'); } }); }); for (let n = 0; n < 5; n++) { const q = (now * 0.5 + n / 5) % 1, d = a + (RND[n + 3][0] - 0.5) * 1.1; g.beginPath(); g.arc(x + Math.cos(d) * (42 * k + q * 46), y + Math.sin(d) * (42 * k + q * 46), 5 + q * 5, d - 0.8, d + 0.8); ink(c, 0.9 * Math.sin(Math.PI * q), 1.5); } };
  /** 灭了的光：只剩一圈 */
  const out = (x, y, r, a = 1) => { ring(x, y, r, SICK, a, 1.6); ring(x, y, r * 0.5, SICK, 0.35 * a, 1); };
  /** 一根红线，从 (x, y) 拖在后面 */
  const thread = (x, y, len, a, now) => { if (a <= 0.01) return; g.beginPath(); g.moveTo(x, y); for (let t = 0; t <= 1.001; t += 0.04) g.lineTo(x - len * t + Math.sin(t * 9 + now * 0.4) * 5 * t, y + Math.min(1, t * 4) * 15 + Math.sin(t * 7) * 3); ink('204,92,88', 0.85 * a, 1.6); };
  const blindOne = (x, y, r, now, w = 0, tap = 0) => { if (w < 0.98) { const q = Math.abs(Math.sin(now * 2.6 + tap)) * 5; haze(x + r + 2, y, r * 2, r * 1.6, 0.9 * (1 - w), '6,8,16'); seg(x + r * 2.2, y - 19 - q, x + r * 2.2 + 2, y + 17 - q, WOOD, 1 - w, 2.8); } haze(x, y, r * 3, r * 2.6, 0.4 * (1 - w), SICK); ell(x, y, r, r); fill('#59617a'); ink(SICK, 0.9, 1.2); if (w > 0.02) one(x, y, LAMP, r, w, now); };
  /** 捆好的麦子，三捆横放成一堆，底边中间在 (x, y) */
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b, e] of [[-3, -5, 1], [5, -6, -1], [1, -15, 1]]) at(a, b, 0, () => { g.scale(e, 1); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(-19, n * 1.7); g.quadraticCurveTo(-4, n * 0.8, 15, n * 1.8); ink(n % 2 ? '214,176,98' : '255,226,150', 1, 1.5); ell(18, n * 2, 5, 1.8, n * 0.08); fill('#ffe09a'); } seg(-3, -4.4, -3, 4.4, '120,70,40', 1, 3); }); });

  return {
    back({ s, now }) {
      day(0.5); far(100, 0.8); stream(108, 292, now); path([[196, 292], [214, 240], [262, 212], [330, 196], [R, 186], [R, 700], [190, 700]]); g.closePath(); fill(SOIL); ink(EARTH, 1, 1.5); for (const [x, y, k] of [[560, 194, 0.9], [460, 196, 0.8], [372, 196, 0.62], [306, 208, 0.5]]) house(x, y, k, now, { lit: 0.8 }); const t = ramp(s, 0, 5.6), x = lerp(-60, 152, t), y = lerp(176, 226, t); for (let n = 0; n < 6; n++) seg(x - 70 - n * 10, y + 8 + n * 3, x - 26 - n * 16, y + 9 + n * 3, LAMP, 0.5 - n * 0.07, 1.1); boat(x, y, lerp(0.6, 1, t), Math.sin(now) * 0.018, { sail: 1 - ramp(s, 3.6, 6) * 0.9, people: sail2(-50, 0.8, now, {}) }); mob(330, 250, 70 * ramp(s, 1, 5) + 20, 22, 26, now);
    },
    carry({ s, now }) {
      day(0.5); far(108, 0.7); plain(130); for (const [x, y, k] of [[-190, 178, 0.9], [-60, 172, 0.8], [66, 170, 0.66], [190, 166, 0.56], [430, 178, 0.9], [560, 182, 1]]) house(x, y, k, now, { lit: 0.6 }); road(curve([-120, 262], [60, 270], [160, 230], [420, 250]), 34, 34, 0.7); haze(322, 232, 100, 60, 0.9); gold(322, 226, now, 11, 3); mob(372, 246, 38, 26, 10, now, { r: 5 }); const t = ramp(s, 0, 6.2), x = lerp(-40, 232, t); bearers(x, 236 + Math.sin(s * 6) * 1.2 * (t < 0.98 ? 1 : 0), now, 1.15); prints((q) => [lerp(-60, x - 30, q), 256], t, LAMP, 1.1, 0.07);
    },
    pardon({ s, now, p, B }) {
      day(0.35); far(110, 0.6); plain(136); house(-120, 184, 1, now, { lit: 0.5 }); house(470, 184, 1, now, { lit: 0.5 }); const f = p.free, m = p.mutter, r = p.rise, u = B.p.rise ? ramp(s, 1, 3.4) : 0, v = B.p.rise ? ramp(s, 3.2, 6.2) : 0; haze(116, 206, 110, 74, 0.9); gold(116, 206, now, 13, 3); mob(216, 164, 118, 10, 13, now, { r: 5 });
      if (r < 0.5) pallet(222, 244, 48, 1 - u); const x = 222 + v * 18, y = lerp(224, 212, u); if (v > 0.1) roll(x + 32, y + 8, 1.05 * cl(v * 3), -0.1); one(x, y, LAMP, lerp(6, 9.5, u), lerp(0.55, 1, Math.max(f * 0.5, u)), now); if (u > 0.5) rings(x, y, u, LAMP, 2, 15, now); // 压在他身上的，一块一块松开落下去
      for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + 0.4, q = B.p.free && !B.p.mutter && !B.p.rise ? ramp(s, 1.2 + n * 0.5, 3 + n * 0.5) : f; if (q > 0.98) continue; M.stone(222 + Math.cos(a) * (17 + q * 34), 232 + Math.sin(a) * 9 + q * 24, 0.62 * (1 - q * 0.6), n, 0); } if (f > 0.1) { haze(222, 222, 56, 38, f * 0.8); word(130, 206, 214, 218, now, f * (1 - u), GOLD, 14, 6); }
      if (m > 0.01 || r > 0) { const a = Math.max(m, r); for (const [n, q, w] of [[0, 330, 178], [1, 362, 200], [2, 344, 226]]) { one(q, w, PHAR, 7.4, a, now); if (m > 0.3) for (let e = 0; e < 3; e++) { const z = (now * 0.3 + e / 3 + n * 0.2) % 1; ell(q + Math.sin(z * 5 + n) * 6, w - 11 - z * 24, 3.4 * (1 - z * 0.4), 2.6 * (1 - z * 0.4)); fill(`rgba(120,84,150,${0.95 * m * Math.sin(Math.PI * z)})`); } } }
    },
    either({ s, now }) {
      sky(0.8); far(120, 0.6); plain(150); const a = ramp(s, 0.8, 3.4), b = ramp(s, 3.8, 6.8); haze(200, 92, 90, 60, 1); gold(200, 92, now, 12, 3); word(188, 100, 96, 196, now, 0.9, GOLD, 10, 7); word(212, 100, 300, 196, now, 0.9, GOLD, 10, 7); // 左边：心里的结松开，外面看不见；右边：看得见，起来走
      pallet(92, 240, 44); one(92, 220, LAMP, 8, lerp(0.5, 0.85, a), now); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(92 + e * (4 + a * 8), 232 + a * 8); g.bezierCurveTo(92 + e * (30 + a * 24), 226 + a * 26, 92 + e * (24 + a * 40), 204 + a * 50, 92 + e * a * 52, 206 + a * 54); ink('176,120,110', 1, 3); } if (a > 0.1) haze(92, 220, 50 * a, 36 * a, a);
      pallet(294, 240, 44); const x = lerp(294, 366, b); prints((q) => [lerp(294, 366, q), 252], b, LAMP, 1.2, 0.14); one(x, lerp(220, 212, cl(b * 3)), LAMP, 8, lerp(0.5, 1, cl(b * 3)), now); seg(200, 166, 200, 282, STONE, 0.35, 1);
    },
    homeward({ s, now }) {
      day(0.45); far(110, 0.7); plain(130); village(-190, 180, 0.7, 0.6, now, 2); olive(80, 178, 1.2, now); const P = curve([-20, 262], [110, 286], [180, 214], [312, 214]); road(P, 30, 18, 0.85); const t = ramp(s, 0, 5.6) * 0.86, k = ramp(s, 4, 6.4); house(330, 212, 1.16, now, { lit: 0.4 + 0.6 * k }); const [x, y] = P(t); prints(P, t, LAMP, 1.1, 0.06); one(x, y - 10, LAMP, 9, 1, now); rings(x, y - 10, 0.6, LAMP, 2, 14, now); roll(x + 27, y - 4, 0.85, -0.12); for (const [a, b, c] of [[318, 218, PEACH], [336, 222, CHILD], [348, 218, CHILD]]) one(lerp(330, a, k), lerp(200, b, k), c, c === CHILD ? 4.4 : 6, k, now);
    },
    awe({ s, now }) {
      const k = ramp(s, 2.6, 6), j = 1 - ramp(s, 1.6, 3); sky(0.7); K.dawn(0.4 * k); haze(200, 40, 260, 120, 1.1 * k, HOLY); far(130, 0.7); plain(152); gold(200, 238, now, 11, 3); haze(200, 238, 90, 50, 0.8); for (let n = 0; n < 40; n++) { const [u, v] = DISC[n], b = ramp(s, 0, 1.2), x0 = 200 + u * 175, y0 = 220 + v * 46, d = Math.hypot(u * 1.6, v) + 0.01, x = x0 + (u / d) * 22 * b * j + Math.sin(now * 15 + n) * 1.2 * j, y = y0 + (v / d) * 8 * b * j; if (Math.hypot((x0 - 200) / 1.5, y0 - 236) < 17) continue; one(x, y, LAMP, 4.8, 1, now); if (k > 0.05 && n % 2) for (let m = 0; m < 2; m++) { const q = (now * 0.22 + m / 2 + v) % 1, z = (q + 1) % 1; ell(x + Math.sin(z * 4 + n) * 3, y - 10 - z * 130, 1.9, 1.9); fill(`rgba(${HOLY},${0.85 * k * Math.sin(Math.PI * z)})`); } } mob(-190, 222, 170, 44, 30, now, { off: 50 }); mob(590, 222, 170, 44, 30, now, { off: 80 });
    },
    booth({ s, now, p, B }) { aim(p);
      day(0.55); far(110, 0.7); stream(118, 146, now); plain(146); road((q) => [lerp(L, R, q), 268], 30, 30, 0.7); stall(268); const go = B.p.go ? ramp(s, 0.6, 6.4) : 0, a = B.p.call ? 1 : ramp(s, 0.2, 4.6); const gx = lerp(-30, 110, a) - go * 0 + go * 70; train((q) => [lerp(gx - 190, gx, q), 268], 1, now, { gap: 0.034, wide: 20, up: 8 }); haze(gx, 256, 84, 52, 0.9); gold(gx, 256, now, 11, 3); if (p.call > 0.05 && go < 0.3) word(gx + 14, 250, 252, 194, now, p.call * (1 - go * 3), GOLD, 26, 8);
      const Q = curve([256, 188], [200, 180], [150, 220], [128, 246]), [x, y] = go > 0 ? [Q(go)[0] + go * 14, Q(go)[1]] : [256, 188]; if (go > 0) prints((q) => [Q(q)[0], Q(q)[1] + 12], go, LAMP, 1.1, 0.12); if (go < 0.2) for (let n = 0; n < 2; n++) { const q = (now * 0.4 + n / 2) % 1; coin(lerp(236, 292, q), 202 - Math.sin(q * 3.1) * 12, 4.6, 0.42, 1 - go * 5); } one(x, y, LAMP, 8.4, 1, now); if (p.call > 0.4) rings(x, y, p.call, GOLD, 1, 14, now);
      g.restore();
    },
    dinner({ s, now, p, B }) { aim(p);
      const k = B.p.grum ? 1 : 0; room(now, { FY: 178, door: 344, open: 0.5 }); for (const x of [84, 262]) { box(x - 14, 118, 28, 5, '#5a422c', WOOD, 1, 1); lamp(x, 110, now, 1, 1); } spread(186, 226, 128, 15); haze(186, 200, 140, 60, 0.8); gold(186, 194, now, 11, 3); for (let n = 0; n < 6; n++) one(70 + n * 17 + (n > 2 ? 100 : 0) - (n > 2 ? 4 : 0), 194 - (n % 2) * 6, n === 2 ? JOHN : LAMP, 5.6, 1, now); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 12], q = k || ramp(s, n * 0.28, 2.4 + n * 0.28), tx = 56 + n * 19 + a * 8, ty = 256 + (n % 2) * 15 + b * 5; one(lerp(344, tx, q), lerp(200, ty, q) + Math.sin(q * Math.PI) * 30, LAMP, 5, q > 0.01 ? 1 : 0, now); }
      const m = p.grum; if (m > 0.02) for (const [x, y] of [[334, 156], [354, 166], [342, 180]]) { one(lerp(420, x, m), y, PHAR, 7, m, now); if (m > 0.6) say(x, y, Math.PI - 0.1, now + y, PHAR, m, 46, 12, 0.4); }
      g.restore();
    },
    doctor({ s, now }) {
      day(0.4); far(112, 0.6); plain(136); // 右边几个好好的人走自己的路；左边几盏病的光，医生的油和布在他们席边
      const k = ramp(s, 0, 6.6); for (let n = 0; n < 5; n++) one(lerp(236, 330, k) + n * 17, 176 + (n % 2) * 12, LAMP, 6.6, 1, now); prints((q) => [lerp(226, 392, q), 196], 1, LAMP, 1, 0.08); const X0 = [52, 122, 192], u = Math.min(2, Math.floor(s / 2.2)), gx = lerp(u ? X0[u - 1] : 20, X0[u], ramp(s - u * 2.2, 0, 1)); X0.forEach((x, n) => { mat(x, 256, 30); ill(x, 238, 8, now, ramp(s, 1 + n * 2.2, 2.4 + n * 2.2)); }); haze(gx, 210, 60, 44, 0.9); gold(gx, 206, now, 11, 3); S.bowl(238, 250, 14); jar(268, 262, 28, 1); quad([[284, 262], [288, 250], [320, 250], [324, 262]], '#c9b996', '255,244,214', 1, 1.2); for (const e of [254, 258]) seg(287, e, 322, e, '120,100,76', 0.7, 1);
    },
    mercy({ s, now }) {
      sky(0.7); K.dawn(0.25); far(116, 0.7); plain(140); const k = ramp(s, 1.6, 5.8); fade(1 - 0.55 * k, () => altar(318, 216, 1.1, now, 1 - 0.7 * k)); haze(110, 220, 150 * k + 20, 80 * k + 12, k); gold(150, 204, now, 12, 3); spread(96, 248, 74, 11); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 71], q = ramp(s, 1 + n * 0.4, 3.4 + n * 0.4), tx = 26 + n * 17, ty = 272 + (n % 2) * 9 - (n > 5 ? 10 : 0); one(lerp(-60 - a * 60, tx, q), lerp(200 + b * 60, ty, q), LAMP, 5.6, lerp(0.45, 1, q), now); }
    },
    fast({ s, now }) {
      day(0.35); far(112, 0.7); plain(134); seg(200, 160, 200, 284, STONE, 0.3, 1); const k = ramp(s, 0.4, 4); // 左边一只空盘子，右边一席饭
      mat(92, 250, 62); S.bowl(92, 232, 22); for (const [x, y, c] of [[40, 226, LAMP], [58, 206, LAMP], [92, 198, LAMP], [128, 206, PHAR], [146, 226, PHAR]]) one(x, y, c, 7, 0.72, now); spread(306, 236, 70, 13); for (let n = 0; n < 7; n++) one(248 + n * 19, 206 - (n % 2) * 6, n === 2 ? JOHN : LAMP, 6, 1, now); haze(306, 184, 80, 50, 0.8); gold(306, 180, now, 10, 2); for (let n = 0; n < 4; n++) { const q = (now * 0.35 + n / 4) % 1; loaf(lerp(270 + n * 22, 254 + n * 34, q), lerp(232, 212, q), 5 * (1 - q * 0.8)); } one(lerp(92, 168, k), lerp(182, 172, k), LAMP, 7.6, 1, now); if (k > 0.8) say(168, 172, 0.05, now, LAMP, 1, 74, 14, 0.3);
    },
    wedding({ s, now, p, B }) {
      const e = p.gone, t = B.p.gone ? ramp(s, 0.4, 6) : 0; sky(0.8 + 0.2 * e); far(120, 0.6); plain(144, '#2c2a3e'); const lit = 1 - 0.75 * t; house(200, 190, 1.5, now, { lit, up: 1 }); for (const x of [92, 308]) { seg(x, 252, x, 192, WOOD, 1, 3); M.fire(x, 192, 6, 20 * lit + 4, now, 0.3 + 0.7 * lit); } spread(200, 252, 96, 11); if (t < 0.6) for (const [x, a] of [[34, -0.3], [368, Math.PI + 0.3]]) pipes(x, 216, 0.7, now, a);
      const gx = lerp(200, 440, t), gy = lerp(224, 172, t); for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU + (B.p.gone ? 0 : now * 0.25), x = 200 + Math.cos(a) * (124 + RND[n][0] * 24), y = 238 + Math.sin(a) * (24 + RND[n][1] * 8) - (1 - t) * Math.abs(Math.sin(now * 3 + n * 1.7)) * 7; one(x, y + t * 6, LAMP, 5.2, lerp(1, 0.45, t), now); } haze(gx, gy, 90, 60, 1 - 0.5 * t); if (t > 0) { prints((q) => [lerp(200, 440, q), lerp(238, 184, q)], t, GOLD, 1.2, 0.07); for (let n = 0; n < 4; n++) one(gx + 16 - (n % 2) * 40, gy - 10 + n * 8, FOE, 5, cl(t * 4), now); } gold(gx, gy, now, 12, 3);
    },
    patch({ s, now }) {
      room(now, { FY: 150 }); haze(200, 214, 200, 80, 0.5); quad([[14, 284], [54, 164], [350, 160], [392, 280]], '#5e5248', '176,156,136', 1, 1.6); for (let n = 1; n < 15; n++) seg(54 + n * 20, 164, 14 + n * 25.4, 284, '150,132,116', 0.35, 1); for (let n = 1; n < 6; n++) seg(54 - n * 6.6, 164 + n * 20, 350 + n * 7, 160 + n * 20, '150,132,116', 0.3, 1); // 摊平的旧布：先补上，新布缩了，把四边扯开
      const sew = ramp(s, 0, 2.8), k = ramp(s, 3.4, 6.8), w = lerp(48, 33, k), h = lerp(29, 20, k), cx = 204, cy = 222; const J = Array.from({ length: 22 }, (_, n) => { const a = (n / 22) * TAU, z = n % 2 ? 1.02 : 1.0 + 0.24 * k * (0.5 + RND[n][0]); return [cx + Math.cos(a) * 52 * z, cy + Math.sin(a) * 32 * z]; }); path(J); g.closePath(); fill('#0c0f1c'); ink('196,172,146', k * 0.9 + 0.1, 1.2); for (let n = 0; n < 22; n += 2) if (k > 0.3) { const [x, y] = J[n]; seg(x, y, x + (cx - x) * 0.12, y + (cy - y) * 0.2 + 3, '196,172,146', k, 1.1); }
      quad([[cx - w, cy + h], [cx - w * 0.94, cy - h], [cx + w * 0.96, cy - h * 0.94], [cx + w, cy + h * 0.96]], '#a8c0e4', '240,246,255', 1, 1.7); for (let n = 1; n < 7; n++) { seg(cx - w + (n * w * 2) / 7, cy - h, cx - w + (n * w * 2) / 7, cy + h, '90,112,160', 0.4, 0.9); } const N = 26; for (let n = 0; n < N * sew; n++) { const q = n / N * 4, side = Math.floor(q), f = q - side, [x, y, dx, dy] = side === 0 ? [cx - w + f * 2 * w, cy - h, 0, -6] : side === 1 ? [cx + w, cy - h + f * 2 * h, 6, 0] : side === 2 ? [cx + w - f * 2 * w, cy + h, 0, 6] : [cx - w, cy + h - f * 2 * h, -6, 0]; if (k > 0.4 && n % 3) continue; seg(x - dx * 0.6, y - dy * 0.6, x + dx, y + dy, GOLD, 1, 1.8); }
      if (sew < 1) { const q = sew * 4, side = Math.min(3, Math.floor(q)), f = q - side, [x, y] = side === 0 ? [cx - w + f * 2 * w, cy - h] : side === 1 ? [cx + w, cy - h + f * 2 * h] : side === 2 ? [cx + w - f * 2 * w, cy + h] : [cx - w, cy + h - f * 2 * h]; seg(x, y, x + 24, y - 20, '240,236,220', 1, 2.2); }
    },
    burst({ s, now }) {
      room(now, { FY: 196 }); lamp(70, 176, now, 1, 1.1); box(44, 182, 52, 6, '#5a422c', WOOD, 1, 1.2); for (const e of [50, 90]) seg(e, 188, e, 204, WOOD, 1, 3); const f = ramp(s, 0.2, 3.6), b = ramp(s, 4, 5.2), x = 226, y = 258; if (b < 0.98 && f < 0.98) { jar(300, 172, 48, 1); g.beginPath(); g.moveTo(290, 126); g.quadraticCurveTo(232, 112, x, 142); ink('150,80,150', 1, 4); } ell(x, y + 6, 30 + 118 * b, 5 + 14 * b); fill(`rgba(84,40,92,${0.95 * b})`); if (b > 0.02) for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 18], q = cl((s - 4 - c * 0.6) / 1.4); if (q > 0 && q < 1) { ell(x + (a - 0.5) * 220 * q, 212 - Math.sin(q * 3.1) * (30 + c * 36) + q * q * 48, 3.4, 4); fill('#a060a8'); } } skin(x, y, 1.45, b > 0.05 ? lerp(1.1, 0, b) : f * 1.08, true); if (b > 0.1) { path([[x - 6, y - 78], [x + 5, y - 60], [x - 9, y - 42], [x + 7, y - 22], [x - 2, y - 6]]); ink('20,10,16', 0, 3.4); path([[x - 30, y - 52], [x - 12, y - 45], [x - 3, y - 56], [x + 8, y - 44], [x + 27, y - 50], [x + 29, y - 32], [x + 12, y - 27], [x + 4, y - 18], [x - 8, y - 29], [x - 28, y - 30]]); g.closePath(); fill('#140a12'); ink('150,90,150', b, 1.6); }
    },
    fresh({ s, now }) {
      room(now, { FY: 196 }); haze(210, 210, 170, 90, 0.7); const f = ramp(s, 0.3, 4.6); jar(204, 160, 46, f < 0.98 ? 1 : 0.5); [[104, 0], [204, 0.3], [304, 0.6]].forEach(([x, d]) => { const q = cl(f * 1.7 - d); if (q > 0.02 && q < 0.98) { g.beginPath(); g.moveTo(204, 114); g.quadraticCurveTo((204 + x) / 2, 92, x, 146); ink('150,80,150', 1, 3.6); } skin(x, 258, 1.3, q, false); if (q > 0.95) haze(x, 212, 60, 56, 0.6); });
    },
    brew({ s, now }) {
      room(now, { FY: 206 }); const k = ramp(s, 0.4, 6.4), x = 200, y = 262, w = lerp(66, 112, k), h = lerp(120, 142, k); // 切开看里面：酒冒着泡，一点一点把皮袋撑圆
      const Q = () => shape([[x - w * 0.6, y], [x - w * 1.14, y - 16, x - w, y - h * 0.48], [x - w * 0.8, y - h * 0.94, x - 16, y - h], [x - 14, y - h - 26], [x + 14, y - h - 26], [x + 16, y - h], [x + w * 0.8, y - h * 0.94, x + w, y - h * 0.48], [x + w * 1.14, y - 16, x + w * 0.6, y], [x, y + 8, x - w * 0.6, y]]); Q(); g.closePath(); fill('#3a2420'); g.save(); Q(); g.closePath(); g.clip(); g.fillStyle = '#66305e'; g.fillRect(x - 160, y - h * 0.74, 320, 200); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 26], q = (now * (0.16 + c * 0.2) + b) % 1, r = (2 + a * 5) * (0.5 + 0.6 * k); ring(x + (a - 0.5) * w * 1.9 + Math.sin(q * 8 + n) * 4, y - q * h * 0.74, r, '255,196,220', 0.9 * Math.sin(Math.PI * (0.1 + q * 0.85)), 1.4); } g.restore(); Q(); g.closePath(); ink('216,170,120', 1, 4); for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 90], q = Math.PI * (1.08 + a * 0.84), X0 = x + Math.cos(q) * w * 1.02, Y0 = y - h * 0.46 + Math.sin(q) * h * 0.5; if (Math.abs(X0 - x) > 20) seg(X0, Y0, X0 + Math.cos(q) * 6, Y0 + Math.sin(q) * 6 + b * 3, '176,130,92', 0.9, 1.3); } seg(x - 17, y - h - 6, x + 17, y - h - 6, GOLD, 1, 4); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const q = x + e * (w * 1.08 + 8 + n * 9 + Math.sin(now * 3) * 2); if (k < 0.95 || n < 1) seg(q, y - h * 0.5 - 12, q, y - h * 0.5 + 12, GRAIN, (0.8 - n * 0.24) * (1 - k * 0.6), 2); }
    },
    ruler({ s, now }) {
      day(0.4); far(110, 0.7); plain(134); house(360, 186, 1, now, { lit: 0.12 }); const t = ramp(s, 0, 3.6), b = ramp(s, 3.6, 5), x = lerp(350, 200, t), y = lerp(196, 222, t) + b * 24; prints((q) => [lerp(350, 200, q), lerp(208, 240, q)], t, TEAL, 1.2, 0.08); haze(120, 220, 110, 70, 0.9); gold(120, 220, now, 12, 3); mob(44, 238, 48, 30, 14, now, { r: 5 }); out(352, 206, 5, 1); one(x, y, TEAL, 9, 1, now); if (b > 0.05) { ell(x, 258, 26 * b, 5 * b); ink(TEAL, b, 1.4); say(x, y, Math.PI + 0.4, now, TEAL, b, 34, 14); }
    },
    along({ s, now }) {
      day(0.4); far(104, 0.7); plain(124); for (const [x, y, k] of [[-200, 176, 0.9], [-60, 166, 0.7], [90, 158, 0.5], [500, 172, 1]]) house(x, y, k, now, { lit: 0.6 }); const P = curve([-40, 270], [120, 280], [230, 220], [330, 176]); road(P, 36, 15, 0.85); house(348, 168, 0.72, now, { lit: 0.12 }); const t = lerp(0.2, 0.74, ramp(s, 0, 6)), z = lerp(1.1, 0.8, t), [x, y] = P(t), [a, b] = P(t + 0.13); train(P, t, now, { gap: 0.02, wide: 18, r: 4.8 }); prints(P, t, GOLD, 1.1, 0.06); one(a, b - 8, TEAL, 8 * z, 1, now); haze(x, y - 8, 80, 54, 0.9); gold(x, y - 8, now, 11 * z, 3);
    },
    years({ s, now }) {
      room(now, { FY: 214, door: 346, open: 0.35 }); const k = s / 6.4 * 12; for (let n = 0; n < 12; n++) { const x = 46 + n * 21 + (n > 5 ? 12 : 0), y = 128 + RND[n][0] * 6, q = cl(k - n); if (q > 0) seg(x, y, x + 2 + RND[n][1] * 3, y + 34 * q, '232,222,196', 0.95, 3); } mat(170, 254, 78); one(170, 234, PEACH, 8.6, lerp(0.95, 0.5, cl(k / 12)), now); thread(164, 238, 60 + 130 * cl(k / 12), 1, now); lamp(268, 206, now, 1 - 0.6 * cl(k / 12), 1); // 墙上一年划一道，十二道
    },
    fringe({ s, now }) {
      sky(0.5); K.dawn(0.4); plain(196, '#3a3340'); haze(256, 40, 240, 190, 1.2); const w = Math.sin(now * 0.9) * 3, C = () => { shape([[206, -400], [204, 40, 166, 148 + w], [206, 164 + w, 250, 156 + w], [300, 148 + w, 344, 160 + w], [312, 40, 306, -400]]); g.closePath(); }; C(); const q = g.createLinearGradient(0, -40, 0, 170); q.addColorStop(0, '#6a5a50'); q.addColorStop(1, '#b0966e'); fill(q); g.save(); C(); g.clip(); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(222 + n * 14, -80); g.quadraticCurveTo(222 + n * 14, 70, 190 + n * 27 + w, 170); ink('70,54,46', 0.55, 2.4); } for (const d of [12, 20]) { shape([[160, 148 + w - d], [206, 164 + w - d, 250, 156 + w - d], [300, 148 + w - d, 350, 160 + w - d]]); ink('70,96,160', 1, 3.4); } g.restore(); shape([[166, 148 + w], [206, 164 + w, 250, 156 + w], [300, 148 + w, 344, 160 + w]]); ink('255,236,196', 1, 2);
      const tas = (x, y, k, hot) => { seg(x, y - 4, x, y + 10 * k, '255,240,206', 1, 3); ell(x, y + 11 * k, 4.4 * k, 4 * k); fill('#e8d6a8'); for (let n = -3; n <= 3; n++) seg(x + n * 0.9, y + 13 * k, x + n * 2.4 * k + Math.sin(now * 1.4 + n) * 1.4, y + 42 * k, n === 0 ? '96,130,214' : '255,240,206', 1, 1.8); if (hot) haze(x, y + 28 * k, 60 * hot, 54 * hot, hot); }; const h = ramp(s, 4.2, 5.4); tas(172, 152 + w, 1.15, h); tas(340, 162 + w, 1.15, 0); const t = ramp(s, 0.2, 4.4), x = lerp(20, 158, t), y = lerp(270, 212, t); thread(x - 6, y + 6, 120, 1 - h, now); prints((u) => [lerp(-10, 150, u), 276 - Math.sin(u * 2) * 14], t, PEACH, 1.3, 0.12); one(x, y, PEACH, 11, lerp(0.75, 1, h), now); if (h > 0.1) { for (let n = 0; n < 8; n++) { const u = (now * 0.5 + n / 8) % 1; ell(lerp(174, x, u), lerp(196, y, u) + Math.sin(n * 2) * 7, 2.6, 2.6); fill(`rgba(${GOLD},${h * Math.sin(Math.PI * u)})`); } }
    },
    turn({ s, now, p, B }) { aim(p);
      day(0.45); far(108, 0.6); plain(130); house(-90, 182, 1, now, { lit: 0.6 }); house(420, 176, 0.9, now, { lit: 0.6 }); const l = p.look, w = p.well, W = B.p.well ? ramp(s, 0.4, 4.4) : 0; mob(330, 210, 56, 50, 14, now, { r: 5.6 }); one(296, 182, TEAL, 7.6, 1, now); mob(56, 178, 80, 20, 12, now, { r: 5.4, off: 24 }); const gx = lerp(272, 224, l); haze(lerp(gx, 180, l), 222, lerp(80, 130, l), 70, 0.9); prints((q) => [lerp(272, 224, q), 238], l, GOLD, 1.3, 0.3); gold(gx, 220, now, 14, 3); word(gx - 16, 218, 140, 226, now, l * (1 - W * 0.6), GOLD, 14, 7); thread(118, 238, 110, 1 - W, now); one(126, lerp(236, 220, W), PEACH, lerp(9, 10, W), lerp(0.75, 1, Math.max(l * 0.3, W)), now); if (W > 0.05) { haze(126, 220, 40 * W + 1, 30 * W + 1, W, PEACH); }
      g.restore();
    },
    house({ s, now, p }) {
      const l = p.laugh; sky(0.6); K.dawn(0.2); far(112, 0.6); plain(140, '#2a293c'); house(210, 208, 1.7, now, { lit: 0.2, up: 1 }); one(268, 226, TEAL, 7.6, 0.8, now); const gx = lerp(-10, 126, l > 0.01 ? 1 : ramp(s, 0, 5)); haze(gx, 246, 80, 50, 0.9); gold(gx, 246, now, 11, 3); one(gx - 24, 256, JOHN, 6, 1, now); one(gx - 40, 246, LAMP, 5.6, 1, now); if (l < 0.6) for (const [x, y, a] of [[318, 206, 0.35], [336, 252, -0.2], [46, 200, 2.7]]) { one(x - Math.cos(a) * 8, y - Math.sin(a) * 8, LAMP, 6, 1, now); pipes(x, y, 1.1, now, a); } for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 33], x = n % 3 === 0 ? 40 + a * 60 : 226 + a * 160, y = 232 + b * 44 - (n % 3 === 0 ? 32 : 0); if (Math.abs(x - gx) < 18 && Math.abs(y - 246) < 16) continue; one(x + Math.sin(now * 5 + n * 2) * 2 + l * (n % 3 === 0 ? -16 : 26), y - l * Math.abs(Math.sin(now * 8 + n * 1.3)) * 8, LAMP, 5, 0.9, now); if (l > 0.3 && n % 4 === 1) for (let m = 0; m < 3; m++) { const q = (now * 0.9 + m / 3 + a) % 1; ell(x - 8 - q * 34, y - 8 - q * 10 - Math.abs(Math.sin(q * 9)) * 6, 2, 2); fill(`rgba(${LAMP},${l * (1 - q)})`); } }
    },
    girl({ s, now, p, B }) {
      const u = B.p.up ? ramp(s, 1.4, 3.6) : 0, v = B.p.up ? ramp(s, 3.8, 7.6) : 0; room(now, { FY: 192, door: 46, open: 0.35 + 0.4 * u, win: 316, view: () => { g.fillStyle = '#22345f'; g.fillRect(280, 70, 80, 60); } }); lamp(334, 208, now, 0.7 + 0.3 * u, 1.1); mat(226, 246, 76); const gx = B.p.up ? lerp(120, 172, ramp(s, 0, 1.8)) : lerp(56, 120, ramp(s, 0, 4.4)); haze(gx + 20 * u, 216, 90 + 40 * u, 60 + 20 * u, 0.9); gold(gx, 216, now, 13, 3); const x = lerp(226, 300, v) + Math.sin(v * 9) * 6, y = 226 - u * 12; if (u < 0.6) out(226, 226, 9.5, 1 - u); else prints((q) => [lerp(226, 300, q), 254], v, CHILD, 1, 0.12); one(x, y, CHILD, 7.4, u, now); if (u > 0.4) rings(x, y, u, CHILD, 2, 13, now); if (!B.p.up) { const q = ramp(s, 3.4, 5.4); ring(226, 226, 12 + Math.sin(now * 1.2) * 1.6, GOLD, 0.7 * q, 1.4); haze(226, 226, 34 * q + 1, 26 * q + 1, 0.8 * q); } if (B.p.up) { one(90, 224, TEAL, 8, 1, now); one(72, 242, PEACH, 7.4, 1, now); }
    },
    news({ s, now }) {
      sky(0.8); far(92, 0.8); plain(100, '#222a40'); const C = [[200, 206, 0.62], [92, 172, 0.42], [318, 176, 0.44], [54, 248, 0.6], [344, 256, 0.62], [210, 142, 0.3], [-90, 190, 0.6], [500, 200, 0.6], [-250, 240, 0.7], [660, 250, 0.7]]; C.slice(1).forEach(([x, y], n) => { const q = cl(s / 5.6 * 2.2 - RND[n][0] * 0.7), P = curve([200, 212], [lerp(200, x, 0.3), 212 + 16], [lerp(200, x, 0.7), y - 6], [x, y + 4]); road(P, 9, 6, 0.8); for (let m = 0; m < 3; m++) { const t = cl(q - m * 0.07); if (t > 0 && t < 0.97) { const [a, b] = P(t); one(a, b - 4, LAMP, 4, 1, now); } } }); C.forEach(([x, y, k], n) => { const q = n ? ramp(s, 2 + RND[n - 1][0] * 1.4, 4 + RND[n - 1][0] * 1.6) : 1; haze(x, y - 16, 70 * k * 2 * q + 1, 40 * q + 1, 0.8 * q); village(x, y, k * 0.42, 0.1 + 0.9 * q, now, n * 0.3); });
    },
    blind({ s, now }) {
      day(0.28); far(110, 0.7); plain(134); house(372, 196, 0.9, now, { lit: 0.7 }); const P = (q) => [lerp(-80, 340, q), 250 - Math.sin(q * 2.4) * 16]; road(P, 34, 26, 0.85); const t = lerp(0.42, 0.86, ramp(s, 0, 6.6)), [x, y] = P(t); prints(P, t, GOLD, 1.1, 0.05); haze(x, y - 8, 84, 54, 0.9); gold(x, y - 8, now, 11, 3); one(x + 24, y - 14, JOHN, 6, 1, now); for (const [d, e, n] of [[0.24, -6, 0], [0.33, 8, 2]]) { const [a, b] = P(t - d); blindOne(a, b - 8 + e, 8.6, now, 0, n); say(a, b - 10 + e, -0.15, now + n, LAMP, 1, 40, 13, 0.42); }
    },
    yes({ s, now, p, B }) {
      const t = p.touch; room(now, { FY: 194, door: 340, open: 0.55 }); lamp(60, 170, now, 1, 1); box(36, 176, 50, 6, '#5a422c', WOOD, 1, 1.2); for (const e of [42, 80]) seg(e, 182, e, 200, WOOD, 1, 3); const k = B.p.touch ? 1 : ramp(s, 0.2, 3.4), gx = lerp(108, 162, t); haze(gx, 216, 110, 70, 0.9); gold(gx, 218, now, 14, 3); for (const [y, n] of [[204, 0], [246, 2]]) { const x = lerp(326, 200 + n * 5, k); blindOne(x, y, 11, now, 0, n); if (!B.p.touch && k > 0.9) say(x, y, Math.PI, now + n * 0.3, LAMP, 1, 24, 15, 0.4); if (t > 0.3) { haze(x, y, 30, 26, t, HOLY); for (let m = 0; m < 4; m++) { const q = (now * 0.5 + m / 4) % 1; ell(lerp(gx + 12, x, q), lerp(218, y, q), 2.6, 2.6); fill(`rgba(${HOLY},${t * Math.sin(Math.PI * q)})`); } } }
    },
    see({ s, now }) {
      // 他们看出去：先是一片黑，然后透进光，然后看清楚了
      const k = ramp(s, 0, 6); day(0.9); haze(300, 74, 120, 90, 1, '255,226,160'); ell(300, 74, 17, 17); fill('#ffe6ac'); far(122, 1); stream(130, 176, now); plain(176, '#3c4a46'); tufts(196, 90, now, 70, '176,220,170'); olive(66, 214, 1.8, now); house(330, 218, 0.8, now, {}); X.bird(200, 90, 0.9, now * 8, 1, LAMP); X.bird(236, 76, 0.7, now * 8 + 1, 1, LAMP); haze(186, 226, 120, 70, 1); gold(186, 226, now, 14, 3); one(226, 240, JOHN, 7, 1, now); g.fillStyle = `rgba(3,4,9,${(1 - k) * 0.985})`; g.fillRect(L, -400, R - L, 1100); if (k > 0.01 && k < 0.98) { for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 5]; haze(60 + a * 280, 70 + b * 180, 150 * k, 110 * k, 0.9 * Math.sin(Math.PI * k) * 0.6, HOLY); } }
    },
    two({ s, now }) {
      day(0.45); far(96, 0.8); plain(108, '#262d44'); const P = curve([150, 196], [40, 226], [30, 160], [142, 134]), Q = curve([150, 196], [260, 206], [170, 284], [392, 258]); road(P, 16, 8, 0.85); road(Q, 16, 24, 0.85); const t = ramp(s, 0, 6.4); house(150, 188, 0.62, now, { lit: 1 }); for (const [W, xs, zz] of [[P, [[-22, 6, 0.44, 0.36], [-26, -4, 0.38, 0.66], [26, 4, 0.32, 0.95]], 0.6], [Q, [[44, 0, 0.46, 0.3], [-36, 0, 0.56, 0.62], [-8, -10, 0.7, 0.92]], 1.2]]) { for (const [ox, oy, k, d] of xs) { const x = W(d)[0] + ox, y = W(d)[1] + oy; const q = ramp(t, d - 0.12, d + 0.1); haze(x, y - 12, 60 * q + 1, 38 * q + 1, q); house(x, y, k, now, { lit: 0.12 + 0.88 * q }); mob(x, y + 8, 26, 5, 5, now, { a: q, r: 3 }); } const [x, y] = W(t), z = lerp(0.9, zz, t); prints(W, t, LAMP, z, 0.06); one(x, y - 8, LAMP, 9 * z, 1, now); rings(x, y - 8, 0.8, LAMP, 2, 13 * z, now); } village(-210, 190, 0.6, 0.5, now, 1); village(620, 190, 0.6, 0.5, now, 3);
    },
    mute({ s, now, p, B }) {
      const k = B.p.speak ? ramp(s, 0.6, 3) : 0, v = B.p.speak ? ramp(s, 3, 4.6) : 0; day(0.3); far(110, 0.7); plain(136); house(440, 186, 1, now, { lit: 0.6 }); const t = B.p.speak ? 1 : ramp(s, 0, 3.6), x = lerp(372, 252, t), y = 218; haze(106, 214, 110, 74, 0.9); gold(106, 214, now, 14, 3); if (k > 0 && k < 1) word(122, 212, x - 12, y, now, 1, GOLD, 10, 8); if (t < 1 || !B.p.speak) for (const [a, b] of [[26, -8], [28, 14]]) one(x + a, y + b, LAMP, 6.4, 1, now); else for (const [a, b] of [[26, -8], [28, 14]]) one(x + a, y + b, LAMP, 6.4, 1, now); one(x, y, LAMP, 10, lerp(0.7, 1, k), now); // 话到嘴边出不去：影子堵在前面
      if (k < 0.98) for (let n = 0; n < 4; n++) shade(x - 22 + (n % 2) * 9 + k * 150, y - 22 + n * 14 - k * 190, 0.62, now + n, 1 - k * k); if (!B.p.speak && t > 0.9) for (let m = 0; m < 3; m++) { const q = (now * 0.7 + m / 3) % 1; seg(x - 9 - q * 7, y - 5, x - 9 - q * 7, y + 5, LAMP, 1 - q, 1.8); } if (v > 0.02) { for (let n = 0; n < 3; n++) say(x, y, Math.PI + (n - 1) * 0.5, now + n * 0.3, LAMP, v, 90, 16, 0.34); rings(x, y, v, LAMP, 1, 16, now); }
    },
    never({ s, now, p, B }) {
      const m = p.sneer; day(0.4 - 0.15 * m); far(108, 0.7); plain(130); haze(188, 200, 130, 80, 0.9); gold(188, 200, now, 13, 4); one(226, 210, LAMP, 8, 1, now); if (m < 0.99) say(226, 210, -0.2, now, LAMP, 1 - m, 40, 13); for (let n = 0; n < 34; n++) { const [u, v] = DISC[n], q = ramp(s, 0.4 + RND[n][0] * 2, 1.6 + RND[n][0] * 2) * (1 - m), fr = m > 0.01 ? 1 : ramp(s, 0, 4), x = 170 + u * lerp(300, 170, fr), y = 256 + v * 26; if (y < 228) continue; if (n % 6 === 2) say(x, y, -Math.PI / 2, now + n, LAMP, q, 18, 7, 0.6); one(x, y - Math.abs(Math.sin(now * 4 + n)) * 7 * q, LAMP, 5, 1, now); } if (m > 0.02) { for (const [x, y] of [[332, 176], [358, 196], [336, 214]]) { one(x, y, PHAR, 7.6, m, now); say(x, y, Math.PI - 0.1, now + y, PHAR, m, 44, 13, 0.4); } fade(m * 0.8, () => { shade(278, 150, 1.05, now, 1); M.crown(302, 186, 1.1, 0.95); }); } // 他们嘴里说的那个「鬼王」，只在他们那一边
    },
    round({ s, now }) {
      day(0.5); far(86, 0.9); plain(94, '#242b42'); stream(94, 116, now); const C = [[30, 262, 0.7], [130, 218, 0.58], [262, 262, 0.7], [362, 218, 0.6], [270, 180, 0.46], [150, 160, 0.38], [60, 146, 0.32]], T0 = (t) => { const n = Math.min(5, Math.floor(t)), q = t - n, e = q * q * (3 - 2 * q); return [lerp(C[n][0], C[n + 1][0], e), lerp(C[n][1], C[n + 1][1], e) + 8 + Math.sin(q * Math.PI) * 6]; }; const line = []; for (let t = 0; t <= 6.001; t += 0.1) line.push(T0(Math.min(5.999, t))); path(line); ink('110,102,116', 0.9, 9); path(line); ink(GOLD, 0.45, 0.9); const t = Math.min(5.9, s / 7.2 * 5.95); C.forEach(([x, y, k], n) => { const q = cl(t - n + 0.5); haze(x, y - 18, 80 * k * q + 1, 44 * q + 1, q); house(x - 26 * k, y - 2, k * 0.62, now, { lit: 0.15 + 0.85 * q }); house(x + 34 * k, y - 4, k * 0.5, now, { lit: 0.15 + 0.85 * q, stair: 1 }); for (let m = 0; m < 5; m++) { const a = x + (m - 2) * 15 * k, b = y + 5 + (m % 2) * 6; if (m % 2) ill(a, b, 5 * k, now, q); else one(a, b, LAMP, 5 * k, 0.5 + 0.5 * q, now); } }); const [x, y] = T0(t); haze(x, y, 50, 34, 0.9); gold(x, y - 4, now, lerp(11, 6, t / 6), 3);
    },
    flock({ s, now }) {
      day(0.2); far(112, 0.8); M.slope([[L, 150], [-140, 134], [20, 156], [150, 142], [290, 160], [430, 140], [R, 156]], '#2a3440', LEAF, 40, 160, 100); stones(180, 100, 60, 20, 0.8); tufts(180, 100, now, 40); const k = ramp(s, 0.2, 5); // 羊各走各的，散开，有的倒卧在石头边；没有牧人
      [[150, 214, -1, 30], [196, 200, 1, 280], [214, 236, -1, 96], [176, 256, -1, -60], [246, 218, 1, 372], [262, 262, 1, 330], [128, 240, 1, 190], [230, 184, 1, 238]].forEach(([x, y, d, tx], n) => { const q = k, yy = lerp(y, [190, 188, 270, 236, 226, 272, 230, 172][n], q), a = lerp(x, tx, q), z = 0.5 + (yy - 170) * 0.0032; at(a, yy, 0, () => { g.scale(tx > x ? 1 : -1, 1); if (n === 6 || n === 2) { g.translate(0, 6 * q); g.rotate(0.12 * q); } X.sheep(0, 0, z, q < 0.97 && n !== 6 ? s * 6 + n : 0, n % 3 === 0 && q > 0.9 ? 0 : 0); }); }); const u = ramp(s, 2, 6.6); haze(110, 146, 170 * u + 30, 90 * u + 20, 0.9); gold(110, 138, now, 11, 3); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ell(lerp(118, 200 + (n % 3) * 50, q), lerp(142, 214, q), 2.2, 2.2); fill(`rgba(${GOLD},${u * Math.sin(Math.PI * q)})`); }
    },
    crop({ s, now, p, B }) {
      const e = p.send, k = B.p.send ? ramp(s, 0.6, 7.4) : 0; day(0.65); far(104, 0.8); plain(114, '#4a3c2a'); haze(200, 200, 520, 110, 0.5, '236,190,100'); for (let r = 0; r < 9; r++) { const y = 138 + r * 18, z = 0.62 + r * 0.09, gap = 9 * z; for (let x = L + (r % 2) * 4, n = 0; x < R; x += gap, n++) { const j = RND[(n * 7 + r * 31) % 300][0]; const cutTo = 400 * k, near = y > 170 && x > 20 - j * 20 && x < 20 + cutTo * (0.86 + j * 0.2) && r % 2 === (r > 4 ? 0 : 1); if (near) { seg(x, y, x, y - 5 * z, GRAIN, 0.6, 1.1); continue; } const w = Math.sin(now * 1.1 + x * 0.05 + r) * 2, h = (17 + j * 6) * z; seg(x, y, x + w, y - h, GRAIN, 0.85, 1.1); ell(x + w, y - h - 3 * z, 1.7 * z, 4.6 * z, w * 0.06); fill('#e2bd68'); } }
      // 一大片地，起先只有两三个人在收
      const W = [[92, 206], [120, 224], [316, 186]]; W.forEach(([x, y], n) => { one(x + (B.p.send ? 30 * k : ramp(s, 0, 6) * 24), y, LAMP, 6.6, 1, now); sheaf(x - 22, y + 14, 0.8); }); if (e > 0.01) { for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 50], q = ramp(s, a * 2, 3.4 + a * 3), tx = 40 + (n % 9) * 40 + b * 18, ty = 178 + Math.floor(n / 9) * 38 + a * 10; one(lerp(-40 - a * 120, tx, q), lerp(262 + b * 14, ty, q), LAMP, 5.8, 1, now); if (q > 0.9 && n % 2) sheaf(tx + 21, ty + 12, 0.62 * ramp(q, 0.9, 1)); } } const ax = B.p.send ? 44 : lerp(-90, 44, ramp(s, 0, 5)); haze(ax, 128, 70, 44, 0.9); gold(ax, 128, now, 10, 3); for (let n = 0; n < 5; n++) one(ax + 24 + n * 12, 134 + (n % 2) * 6, n === 1 ? JOHN : LAMP, 5, 1, now); if (e < 0.5) say(ax, 128, 0.7, now, GOLD, 1, 60, 16, 0.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
