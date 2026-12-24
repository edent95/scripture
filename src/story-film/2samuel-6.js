// 《撒母耳记下》第 6 章故事版的画面：约柜先坐新车，乌撒死了；三个月后由人抬着进大卫城，大卫在它前面跳舞。
// 光：大卫 = 金加窄金额带（跳舞时额带放下，旁边是细麻布的以弗得），乌撒 = 沙黄，亚希约 = 橄榄绿，俄别以东一家 = 浅青，米甲 = 她在上卷的颜色，婢女 = 淡粉，以色列人 = 蓝白。
// 上帝不画样子，只有约柜上面的金光和从上面来的金光。乌撒那一刻不画闪电，不画击打：约柜的光亮起来，他的光灭了，车停住。约柜、车、牛和《撒母耳记上》第 6 章同一个样子。
import { GOLD, LAMP, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, MICHAL, SAUL, WOMEN, WOOD, kingdom } from './2samuel-1.js';

const UZZAH = '240,206,150', AHIO = '190,214,140', OBED = '150,214,220', BRONZE = '222,160,92';
const RND = (() => { const r = seeded(20606); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '所有挑选出来的人聚集起来', set: 'thirty', dur: 6.5, p: {} },
  { at: '大卫带着他们从巴拉犹大去', set: 'setout', dur: 7.5, p: {} },
  { at: '约柜是用万军之耶和华', set: 'cherubim', dur: 7, p: {} },
  { at: '亚希约走在约柜前面', set: 'cart', dur: 7.5, p: {} },
  { at: '有琴、瑟、鼓、摇铃和钹', set: 'music', dur: 8, p: {} },
  { at: '他们到了拿艮的禾场', set: 'stumble', dur: 7.5, p: {} },
  { at: '他死在那里，在上帝的约柜旁边', set: 'uzzah', dur: 7.5, p: {} },
  { at: '那地方起名叫毗列斯乌撒', set: 'perez', dur: 7, p: {} },
  { at: '怎么能到我这里来呢', set: 'fear', dur: 7, p: {} },
  { at: '转到迦特人俄别以东的家里', set: 'aside', dur: 7, p: {} },
  { at: '约柜在那里留了三个月', set: 'blessed', dur: 7.5, p: {} },
  { at: '欢欢喜喜地把约柜从那里抬', set: 'told', dur: 7.5, p: {} },
  { at: '抬约柜的人走了六步', set: 'six', dur: 7, p: {} },
  { at: '使尽全力旋转着跳舞', set: 'dance', dur: 8, p: {} },
  { at: '吹着羊角号', set: 'horns', dur: 7, p: {} },
  { at: '从窗户里往外看', set: 'window', dur: 8, p: {} },
  { at: '大卫为它搭的帐篷里', set: 'tent', dur: 8, p: {} },
  { at: '献完了祭', set: 'bless', dur: 6.5, p: {} },
  { at: '一个葡萄饼', set: 'share', dur: 7.5, p: {} },
  { at: '今天多么荣耀啊', set: 'michal', dur: 8, p: {} },
  { at: '我要在耶和华面前欢乐', set: 'before', dur: 8, p: {} },
  { at: '在自己眼里变得更低', set: 'lower', dur: 7.5, p: {} },
  { at: '没有生过孩子', set: 'nochild', dur: 6.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, ring, seg, sky } = K;
  const S = kingdom(K), { above, ark, box, cart, curve, dav, day, fade, folks, haze, land, lyre, mat, one, prints, pts, road, shape, shofar, veil, village, vision, who, wisp, zion } = S;
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.16 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * up, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  /** 手鼓：木圈蒙皮，侧着看 */
  const drum = (x, y, k, t = 0) => at(x, y, -0.35 + t, () => { g.scale(k, k); ell(3, 0, 15, 18); fill('#5c4028'); ink('206,150,96', 1, 1.4); ell(-2, 0, 14, 17); fill('#b99a72'); ink('255,226,170', 1, 1.5); ell(-2, 0, 10, 12.6); ink('255,240,210', 0.35, 0.8); });
  /** 摇铃：铜弯条穿三根细棍，木柄 */
  const rattle = (x, y, k, t = 0) => at(x, y, t, () => { g.scale(k, k); seg(0, 0, 0, 18, WOOD, 1, 4); shape([[-7, 0], [-11, -16, -8, -26], [0, -36, 8, -26], [11, -16, 7, 0]]); g.closePath(); ink(BRONZE, 1, 2.6); for (const v of [-8, -15, -22]) { seg(-13, v, 13, v + 1, '255,222,160', 1, 1.3); for (const e of [-3, 4]) { ell(e, v + 0.5, 2.4, 2.4); ink('255,222,160', 1, 1); } } });
  /** 钹：两片铜碟 */
  const cymbals = (x, y, k, open) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { ell(e * (4 + open * 7), 0, 4.6, 15, e * 0.18); fill('#a8743e'); ink('255,222,160', 1, 1.5); ell(e * (7 + open * 7), 0, 2.4, 4.6, e * 0.18); fill('#c8924e'); ink('255,222,160', 1, 1); } });
  const loaf = (x, y, k = 1) => { ell(x, y, 11 * k, 5 * k); fill('#a8743e'); ink('255,222,160', 1, 1.2); for (const e of [-4, 1, 5]) seg(x + e * k - 2, y - 2 * k, x + e * k + 1, y + 1.4 * k, '255,222,160', 0.6, 0.9); };
  const meat = (x, y, k = 1) => { shape([[x - 9 * k, y + 3 * k], [x - 11 * k, y - 6 * k, x - 1 * k, y - 6 * k], [x + 11 * k, y - 6 * k, x + 9 * k, y + 3 * k], [x, y + 6 * k, x - 9 * k, y + 3 * k]]); g.closePath(); fill('#8a5040'); ink('240,186,150', 1, 1.2); };
  const raisin = (x, y, k = 1) => { for (let n = 0; n < 17; n++) { const q = n * 2.4, d = Math.sqrt(n / 17); ell(x + Math.cos(q) * 10 * d * k, y + Math.sin(q) * 5.4 * d * k, 2.7 * k, 2.2 * k, q); fill(n % 2 ? '#5e4236' : '#7a5644'); ink('226,186,150', 0.7, 0.7); } };
  /** 抬约柜：两根杠的两头各两个人 */
  const borne = (x, y, k, now, glow = 1, step = 0) => { const b = -Math.abs(Math.sin(step)) * 2; ark(x, y - 16 * k + b, k, now, { glow }); for (const e of [-1, 1]) for (const d of [0, 1]) one(x + e * (74 + d * 5) * k, y - 21 * k + d * 9 * k + b, LAMP, 6.4 * k + 1.4, 1, now); };
  const cheer = (P, now, s, r = 5.2, a = 1) => folks(P.map(([x, y], n) => [x, y - Math.abs(Math.sin(s * 3.4 + n * 1.3)) * 5]), now, { r, a });
  /** 打麦的平地 */
  const floor = (x, y, rx, ry) => { ell(x, y, rx, ry); fill('#3a3444'); ink(EARTH, 0.7, 1.2); for (let n = 0; n < 60; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 60]) * 0.92, u = x + Math.cos(a) * rx * d, v = y + Math.sin(a) * ry * d; seg(u, v, u + 6, v - 2 + RND[n + 120] * 4, '232,196,120', 0.7, 1); } };
  /** 以弗得平放在席子上 */
  const laid = (x, y, k) => { S.quad([[x - 40 * k, y + 20 * k], [x - 32 * k, y - 22 * k], [x + 40 * k, y - 22 * k], [x + 32 * k, y + 20 * k]], '#5a4a34', '214,176,130', 1, 1.2); at(x, y, 0.12, () => { g.scale(1, 0.78); S.ephod(0, -22 * k, 0.86 * k); }); };
  const gone = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.9 * a, 1.6); ring(x, y, r * 1.7, c, 0.3 * a, 0.9); };
  return {
    thirty({ now, s }) {
      // 三百个光点，一点是一百人
      const t = ramp(s, 0, 5.6); day(0.4); land(126); dav(200, 146, 13, now, { crown: 1 }); for (let n = 0; n < 300; n++) { const r = (n / 30) | 0, x = 4 + (n % 30) * 13.6 + (r % 2) * 6 + (RND[n] - 0.5) * 11, y = 172 + r * 9.4 + (RND[n + 600] - 0.5) * 9, q = cl(t * 1.5 - RND[n + 300] * 0.5), e = n % 2 ? 1 : -1; if (q <= 0) continue; one(lerp(x + e * 260, x, q), y, LAMP, 3, 1, now); }
    },
    setout({ now, s }) {
      const t = ramp(s, 0, 6.8), P = curve([-60, 246], [60, 262], [190, 252], [290, 196]); day(0.45); land(148); S.mount(344, 124, 170, 214, '#232c50'); S.house(344, 128, 0.52, now, 0.9); haze(344, 116, 90, 60, 0.6 + 0.5 * t); road(P, 38, 16); prints(P, t, GOLD, 1.1, 0.05); for (let n = 0; n < 70; n++) { const [x, y] = P(cl(t - 0.05 - RND[n] * 0.62)); one(x + (RND[n + 70] - 0.5) * 12, y + (RND[n + 140] - 0.5) * 32, LAMP, 4.4, 1, now); } const [x, y] = P(t); dav(x, y - 5, 12, now, { crown: 1 }); wisp(x + 6, y - 18, 226, 124, ramp(s, 3.4, 5), GOLD, 6); vision(200, 86, 80, 46, ramp(s, 3.8, 5.6), () => ark(200, 116, 0.72, now, { glow: 1 }));
    },
    cherubim({ now, s }) {
      const t = ramp(s, 0.6, 5.6); sky(1); land(176); haze(200, 120, 90 + 170 * t, 70 + 110 * t, 1.1 * t, '255,236,190'); above(200, t, now); ark(200, 236, 1.75, now, { glow: 0.5 + 0.7 * t }); for (let n = 0; n < 46; n++) { const q = (RND[n] + now * 0.05) % 1, x = 200 + (RND[n + 50] - 0.5) * 130 * (0.4 + 0.6 * q); ell(x, 80 - q * 70, 1.8, 1.8); fill(`rgba(255,240,196,${t * Math.sin(Math.PI * q)})`); }
    },
    cart({ now, s }) {
      const t = ramp(s, 0, 7); day(0.55); land(150); S.mount(40, 118, 170, 226, '#232c50'); S.house(40, 124, 0.7, now, 0.7); road((q) => [lerp(-60, 460, q), 256], 26, 26, 0.6); const x = lerp(52, 140, t); cart(x, 252, 0.84, now, { roll: (x - 52) / 21, load: 1, gifts: 0, cows: 1, step: now * 4 }); who(x - 74, 228, 10, now, UZZAH); who(x + 206, 234, 10, now, AHIO); prints((q) => [lerp(-20, x - 62, q), 262], 1, EARTH, 1, 0.08);
    },
    music({ now, s }) {
      // 琴、瑟、鼓、摇铃、钹，一样一样响起来
      const a = (n) => ramp(s, 0.3 + n * 1.15, 1.3 + n * 1.15), b = (n) => Math.sin(s * 7 + n) * a(n); day(0.45); land(150); cart(120, 176, 0.42, now, { load: 1, gifts: 0, cows: 1, step: now * 3 }); dav(268, 164, 11, now, { crown: 1 }); cheer(pts(16, 200, 256, 190, 6, 3), now, s, 5, 0.8); [[44, 236], [122, 244], [204, 232], [280, 238], [352, 232]].forEach(([x, y], n) => { haze(x, y - 16, 60, 54, 0.8 * a(n)); fade(0.35 + 0.65 * a(n), () => { if (n === 0) lyre(x, y, 0.92, now, a(0)); else if (n === 1) lyre(x, y, 1.22, now + 2, a(1)); else if (n === 2) drum(x, y - 18, 1.15, b(2) * 0.09); else if (n === 3) rattle(x, y - 12, 1.15, b(3) * 0.2); else cymbals(x, y - 18, 1.2, 0.5 + 0.5 * b(4)); }); });
    },
    stumble({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.9, 3.6), h = ramp(s, 3.8, 5.2); day(0.45); land(146); floor(196, 234, 190, 32); for (const [x, y] of [[40, 184], [70, 178], [352, 182]]) S.sheaf(x, y, 0.9); const x = lerp(30, 122, t); at(x + 40, 252, 0.075 * k * (1 - 0.5 * h), () => cart(-40, 0, 0.9, now, { roll: (x - 30) / 22, load: 1, gifts: 0, cows: 1, step: k > 0 ? 1.6 : now * 4 })); ell(286, 258, 13, 6); fill('#565e78'); ink('196,206,230', 1, 1.2); who(lerp(x - 70, x - 50, h), lerp(236, 204, h), 11, now, UZZAH); who(x + 220, 228, 9.5, now, AHIO); S.dust(280, 258, 40, now, k * (1 - 0.6 * h));
    },
    uzzah({ now, s }) {
      const k = ramp(s, 1.2, 3), d = ramp(s, 3, 5); day(0.35 * (1 - k)); land(146); floor(196, 234, 190, 32); at(162, 252, 0.04, () => cart(-40, 0, 0.9, now, { roll: 4.2, load: 1, gifts: 0, cows: 1, step: 0 })); haze(110, 190, 90 + 90 * k, 70 + 60 * k, 1.1 * k * (1 - 0.5 * d), '255,240,204'); who(lerp(72, 46, k), lerp(204, 240, k), 11, now, UZZAH, 1 - ramp(s, 2, 3.4)); gone(46, 242, 11, UZZAH, ramp(s, 2.4, 3.6)); who(342, 228, 9.5, now, AHIO, lerp(1, 0.6, d)); veil(0.2 * d);
    },
    perez({ now, s }) {
      const t = ramp(s, 0.6, 4); sky(0.8); land(150); floor(130, 230, 140, 28); gone(104, 232, 11, UZZAH, 1); haze(292, 214, 70 + 60 * t, 60 + 40 * t, 1.1 * t, '255,120,90'); dav(292, 214, lerp(13, 17, t), now, { crown: 1 }); folks([[336, 236], [362, 224], [330, 250], [372, 246]], now, { r: 5.6, a: 0.75 }); for (let n = 0; n < 5; n++) { const a = ramp(s, 3 + n * 0.5, 3.8 + n * 0.5), [u, v] = [[52, 236], [76, 250], [104, 256], [132, 250], [156, 236]][n]; fade(a, () => { ell(u, v - (1 - a) * 14, 11, 7); fill('#565e78'); ink('196,206,230', 1, 1.2); }); }
    },
    fear({ now, s }) {
      const t = ramp(s, 0.8, 5); sky(1); land(156); zion(340, 164, 0.34, now, { lit: 0.6, wall: 1, house: 1 }); haze(104, 200, 150, 100, 0.9, '255,236,190'); ark(104, 236, 0.86, now, { glow: 1 }); prints((q) => [lerp(196, lerp(204, 296, t), q), 246], t, GOLD, 1.2, 0.09); dav(lerp(200, 318, t), 222, lerp(14, 9.5, t), now, { crown: 1, a: lerp(1, 0.6, t) });
    },
    aside({ now, s }) {
      const t = ramp(s, 0.2, 6), P = curve([-30, 244], [80, 256], [150, 254], [212, 234]); sky(0.9); land(144); zion(322, 154, 0.46, now, { lit: 0.6, wall: 1, house: 1 }); S.house(270, 220, 0.95, now, 0.5 + 0.5 * t); const [x, y] = P(t * 0.88); borne(x, y, 0.62, now, 1, t < 1 ? s * 4 : 0); who(340, 234, 9.5, now, OBED); dav(56, 200, 11, now, { crown: 1, a: 0.8 });
    },
    blessed({ now, s }) {
      // 三个月：月亮圆了三次；羊、麦、孩子越来越多
      const u = cl((s - 0.2) / 6.4) * 3, q = u % 1, t = ramp(s, 0.6, 6.4); sky(1); for (let n = 0; n < 3; n++) if (u > n + 0.6) moon(140 + n * 60, 34, 0.9, 0); if (u < 3) moon(lerp(20, 380, q), 78 - Math.sin(Math.PI * q) * 34, 0.9, Math.abs(q - 0.5) * 1.6); land(150); above(200, 0.75 * t, now); S.wheat(172, 14, now, { n: 110, a: t }); S.house(200, 214, 1.1, now, 1); haze(200, 180, 130, 80, 0.9); ark(262, 244, 0.5, now, { glow: 1 }); for (let n = 0; n < 7; n++) who(106 - n * 9 + (n % 2) * 16, 214 + n * 6, n > 2 ? 5.4 : 8, now, OBED, n < 3 ? 1 : ramp(t, n * 0.1, n * 0.1 + 0.2)); for (let n = 0; n < 9; n++) fade(n < 2 ? 1 : ramp(t, n * 0.09, n * 0.09 + 0.15), () => S.sheep(322 + (n % 4) * 22 + (n > 3 ? 10 : 0), 222 + ((n / 4) | 0) * 15, 0.62, now, 0));
    },
    told({ now, s }) {
      const t = ramp(s, 1.6, 7), P = curve([54, 238], [130, 262], [220, 256], [300, 214]); day(0.6); land(140); S.house(48, 200, 0.62, now, 0.9); zion(318, 186, 0.6, now, { lit: 0.9, wall: 1, house: 1, tent: 1 }); road(P, 30, 18); cheer(pts(14, 60, 254, 60, 7, 2).map(([x, y]) => [x + 60 * t, y]), now, s, 4.8); const [x, y] = P(0.08 + t * 0.58), [a, b] = P(0.36 + t * 0.6); borne(x, y, 0.5, now, 1, s * 4); dav(a, b - 8, 11, now, { crown: 1 }); if (s < 2.2) { const [u, v] = P(0.36); one(lerp(u + 90, u + 30, ramp(s, 0, 1)), v - 4, LAMP, 6.4, 1 - ramp(s, 1.6, 2.2), now); }
    },
    six({ now, s }) {
      const q = cl(s / 3.4) * 6, k = ramp(s, 4, 6); day(0.55); land(148); for (let m = 0; m < 6; m++) fade(cl(q - m), () => { for (const e of [0, 1]) { ell(13 + m * 22 + e * 8, 254 + e * 5, 4, 2); fill('rgba(214,196,176,0.9)'); } }); borne(lerp(30, 118, q / 6), 236, 0.84, now, 1, q < 6 ? q * Math.PI : 0); S.stoneAltar(326, 216, 0.8, now, { fire: k, smoke: k }); S.ox(232, 246, 0.72, 0.6); S.goat(288, 252, 0.78, 1, now, 0); dav(270, 182, 11, now, { crown: 1 }); above(326, 0.6 * k, now);
    },
    dance({ now, s }) {
      const t = ramp(s, 0.2, 3), a = s * 2.6, J = (e) => Math.sin(e * 5) ** 2 * 12; day(0.5); land(146); above(220, 0.6 * t, now); borne(76, 206, 0.6, now, 1, 0); for (let n = 46; n > 0; n--) { const e = s - n * 0.038, q = a - n * 0.1; if (e < 0) continue; haze(240 + Math.cos(q) * 66, 214 + Math.sin(q) * 24, 15, 12, 0.5 * (1 - n / 48)); ell(240 + Math.cos(q) * 66, 214 + Math.sin(q) * 24, 5 * (1 - n / 50), 3.6 * (1 - n / 50)); fill(`rgba(255,222,140,${0.5 * (1 - n / 48)})`); } laid(240, 214, 0.9); dav(240 + Math.cos(a) * 66, 212 + Math.sin(a) * 24 - J(s), 13, now); cheer([...pts(9, 350, 214, 26, 26, 3), ...pts(18, 200, 256, 176, 6, 5)], now, s, 5.2);
    },
    horns({ now, s }) {
      const t = ramp(s, 0, 6.6), P = curve([20, 250], [110, 262], [190, 250], [262, 216]); day(0.6); land(146); zion(290, 206, 0.82, now, { lit: 1, wall: 1, house: 1, tent: 1, gate: 1 }); road(P, 32, 20); cheer(Array.from({ length: 34 }, (_, n) => { const [x, y] = P(cl(t * 0.55 - 0.08 + RND[n] * 0.4)); return [x - 40 + RND[n + 40] * 50, y + (RND[n + 80] - 0.5) * 30]; }), now, s, 4.8); const [x, y] = P(0.14 + t * 0.62); borne(x, y, 0.56, now, 1, s * 4); for (const [u, v, r] of [[40, 196, -0.1], [104, 186, -0.05]]) { one(u - 9, v, LAMP, 7, 1, now); shofar(u, v, 0.8, r, 0.7 + 0.3 * Math.sin(s * 2 + u), now); }
    },
    window({ now, s }) {
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 3.6, 6.6), a = s * 2.6; S.cedarRoom(now, { win: 212, view: () => { box(170, 60, 90, 80, '#26335c'); box(170, 110, 90, 40, '#1a2444'); ark(lerp(180, 202, t), 122, 0.2, now, { glow: 1 }); for (let n = 0; n < 9; n++) one(176 + n * 9, 124 + (n % 2) * 3 - Math.abs(Math.sin(s * 4 + n)) * 2, LAMP, 1.9, 1, now); { const u = lerp(204, 222, t) + Math.cos(a) * 8, v = 100 - Math.sin(s * 5) ** 2 * 7; one(u, v, GOLD, 4.2, 1, now); S.crown(u, v - 5, 0.5, 1); } } }); haze(212, 104, 60, 50, 0.5); haze(176, 172, 80, 66, 0.9 * k, '70,74,120'); who(lerp(130, 176, ramp(s, 0, 1.8)), 166, lerp(14, 12.5, k), now, MICHAL, lerp(1, 0.6, k)); for (let n = 0; n < 6; n++) { const q = n / 5; ell(lerp(184, 204, q), lerp(154, 134, q), 1.5, 1.5); fill(`rgba(${MICHAL},${0.8 * (1 - k)})`); }
    },
    tent({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.6, 5.8); sky(1); land(156); K.path([[46, 224], [62, 152], [110, 140], [158, 122], [206, 140], [254, 152], [270, 224]]); g.closePath(); fill('#4a3444'); ink('255,222,160', 1, 1.8); for (const e of [74, 98, 218, 242]) { shape([[158 + (e - 158) * 0.9, 150], [e, 180, 158 + (e - 158) * 1.08, 224]]); ink('255,222,160', 0.3, 1); } K.path([[100, 224], [108, 164], [158, 154], [208, 164], [216, 224]]); g.closePath(); fill('#1a1424'); ink('255,222,160', 1, 1.4); haze(158, 190, 90, 70, t); borne(lerp(-40, 158, t), 228, 0.62, now, 1, t < 1 ? s * 4 : 0); S.stoneAltar(336, 230, 0.82, now, { fire: k, smoke: k }); dav(288, 206, 12, now, { crown: 1 }); above(200, 0.7 * k, now);
    },
    bless({ now, s }) {
      const t = ramp(s, 0.6, 4.6), P = pts(46, 200, 236, 186, 24, 6); sky(1); land(150); S.tentTop(200, 156, 1.5, now, 1); dav(200, 194, 14, now, { crown: 1 }); above(200, t, now); P.forEach(([x, y], n) => { const e = Math.abs(x - 200) / 260, a = ramp(t, e, e + 0.3); haze(x, y, 20, 16, 0.6 * a); one(x, y, a > 0.5 ? '255,240,204' : LAMP, 5, lerp(0.55, 1, a), now); if (n % 3 === 0) { const q = (now * 0.3 + RND[n]) % 1; ell(lerp(200, x, q), lerp(176, y - 6, q) - Math.sin(Math.PI * q) * 20, 1.7, 1.7); fill(`rgba(255,226,158,${t * Math.sin(Math.PI * q)})`); } });
    },
    share({ now, s }) {
      const k = ramp(s, 4.8, 7.4) * 0.8; day(0.5 * (1 - k)); land(140); zion(200, 158, 0.44, now, { lit: 1, wall: 1, house: 1, tent: 1 }); for (const x of [40, 360]) village(x, 172, 0.32, lerp(0.2, 1, k), now, x * 0.01); dav(200, 178, 11, now, { crown: 1 }); for (let n = 0; n < 7; n++) { const a = ramp(s, 0.3 + n * 0.45, 1.1 + n * 0.45), x0 = 44 + n * 52, x = lerp(x0, x0 < 200 ? 40 + n * 22 : 360 - (6 - n) * 22, k), y = lerp(208, 192 + (n % 2) * 14, k), z = lerp(1, 0.62, k); one(x, y, n % 2 ? WOMEN : LAMP, 8 * z, 1, now); fade(a, () => { loaf(x - 10 * z, y + 20 * z, 0.95 * z); meat(x + 12 * z, y + 21 * z, 0.85 * z); raisin(x + 1, y + 35 * z, z); }); }
    },
    michal({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 5); sky(1); land(166); S.cedarHouse(296, 196, 1.1, now, { lit: 0.9 }); dav(lerp(-20, 118, t), 224, 14, now, { crown: 1 }); who(lerp(282, 214, t), 222, 13, now, MICHAL); words(202, 216, 132, 218, MICHAL, now * 1.4, k, 12, 14); wisp(218, 206, 190, 146, k, MICHAL, 6); vision(124, 90, 104, 48, k, () => { box(10, 104, 240, 60, '#232c50'); laid(76, 96, 0.8); dav(122 + Math.cos(s * 3) * 9, 94 + Math.sin(s * 3) * 4, 7.4, now); for (let n = 0; n < 5; n++) one(156 + n * 11, 100 + (n % 2) * 5, WOMEN, 4, 1, now); });
    },
    before({ now, s }) {
      const t = ramp(s, 1.2, 4), k = ramp(s, 4.4, 6.6); sky(1); land(168); above(130, t, now); haze(130, 222, 130 * t + 1, 90 * t + 1, 0.7 * t); dav(130, 222 - Math.abs(Math.sin(s * 4)) * 7 * k, 15, now, { crown: 1 }); who(330, 226, 12, now, MICHAL, 0.85); gone(250, 206, 10, SAUL, 0.9); S.crown(250, 194, 1.2, 0.6); for (const [u, v] of [[222, 222], [276, 222], [236, 238], [264, 238]]) ring(u, v, 6, SAUL, 0.7, 1.3); ark(52, 200, 0.42, now, { glow: 1 }); S.motes(130, 206, 10, 130, -2, -1.14, now, k, { n: 24, flow: 0.16, k: 1.3 });
    },
    lower({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.6, 6.4); sky(1); land(156); who(360, 184, 9, now, MICHAL, 0.6); haze(200, 236, 100 * k + 1, 70 * k + 1, 0.9 * k); dav(200, lerp(176, 238, t), lerp(15, 9, t), now, { crown: 1 }); [[120, 208], [90, 230], [128, 248], [280, 208], [312, 230], [272, 248]].forEach(([x, y], n) => { who(x, y, 7.6, now, WOMEN); for (let m = 0; m < 5; m++) { const q = (now * 0.3 + m / 5 + n * 0.13) % 1; ell(lerp(x, 200, q), lerp(y, 236, q) - Math.sin(Math.PI * q) * 12, 1.9, 1.9); fill(`rgba(250,214,214,${k * Math.sin(Math.PI * q)})`); } });
    },
    nochild({ now, s }) {
      const t = ramp(s, 0.4, 5.6); S.cedarRoom(now, { win: 292, view: () => { sky(1); moon(lerp(276, 306, t), 94, 0.8, 0); } }); mat(120, 250, 50); who(178, 220, 12, now, MICHAL, lerp(1, 0.62, t)); S.lamp(238, 246, now, lerp(1, 0.3, t), 1); veil(0.18 * t);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
