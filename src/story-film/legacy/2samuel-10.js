// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 10 章故事版的画面：去安慰的人受了羞辱，亚扪人雇来亚兰人，约押和亚比筛前后两阵，亚兰人败了讲和。
// 光：大卫 金加王冠，以色列人 蓝白，约押 暗玫红，他兄弟亚比筛 黄绿（和《撒母耳记上》第 26 章同色），亚扪人和亚兰人 红；亚扪新王哈嫩、哈大底谢、别的王 = 红加冠，朔法 = 大一点的红。
// 受羞辱只画剪下来的胡子和地上割断的外衣；打仗只画光灭掉、逃开。上帝不画样子，只有从上面来的金光。
// 方位：耶路撒冷在约旦河西（左），亚扪人的城在河东（右）；大河在上（北）。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { JOAB } from './2samuel-7.js';
import { spoils } from './2samuel-8.js';

const ABISHAI = '186,226,124', SILVER = '224,232,248', BRONZE = '236,150,92';
const RND = (() => { const r = seeded(2910); return Array.from({ length: 1400 }, () => r()); })();

export function ammon(K) {
  const Z = spoils(K), { crown, folk, foe, haze, one, out, spear } = Z;
  /** 红加冠的王 */
  const lord = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.5 * a, FOE); one(x, y, FOE, r, a, now); crown(x, y - r * 1.2, r / 8.5, a); };
  /** 一队兵，散在 (x, y) 周围；red 敌人；lean 矛的斜度；off(n) 0..1 这一点灭了没有 */
  const troop = (x, y, w, h, n, { red = false, lean = 0, a = 1, seed = 0, every = 3, off = null, r = 4.8 } = {}) => { for (let m = 0; m < n; m++) { const u = x + (((m * 0.618 + RND[seed + 7]) % 1) - 0.5) * w + (RND[seed + m + 60] - 0.5) * 13, v = y + ((m + 0.5) / n - 0.5) * h + (RND[seed + m] - 0.5) * 9, d = off ? off(m) : 0; if (d > 0.5) { out(u, v, r - 0.4, red ? FOE : LAMP, 0.8 * a); continue; } if (m % every === 0) spear(u + 6, v + 8, 26, a, lean); (red ? foe : folk)(u, v, r, a); } };
  return { ...Z, lord, troop };
}

export const BEATS = [
  { at: '哈嫩接着作王', set: 'heir', dur: 6.5, p: {} },
  { at: '为哈嫩丧父的事安慰他', set: 'send', dur: 7.5, p: {} },
  { at: '查看这座城', set: 'suspect', dur: 7.5, p: {} },
  { at: '剃去他们一半的胡子', set: 'shave', dur: 7.5, p: {} },
  { at: '你们先住在耶利哥', set: 'jericho', dur: 7.5, p: {} },
  { at: '就派人去雇兵', set: 'hire', dur: 7.5, p: {} },
  { at: '派约押和全军勇士出去', set: 'march', dur: 7, p: {} },
  { at: '在城门口摆好阵势', set: 'lines', dur: 7, p: {} },
  { at: '前后都对着自己', set: 'split', dur: 7.5, p: {} },
  { at: '你就来救我', set: 'help', dur: 8, p: {} },
  { at: '为了我们的百姓', set: 'strong', dur: 7.5, p: {} },
  { at: '亚兰人就逃跑了', set: 'flee', dur: 7, p: {} },
  { at: '在亚比筛面前逃跑', set: 'gate', dur: 7.5, p: {} },
  { at: '朔法走在前头', set: 'beyond', dur: 7.5, p: {} },
  { at: '过了约旦河，来到希兰', set: 'cross', dur: 7.5, p: {} },
  { at: '七百辆战车上的人', set: 'helam', dur: 7.5, p: {} },
  { at: '跟以色列人讲和', set: 'peace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const Z = ammon(K), { above, cam, chariot, city, curve, dav, day, dots, dry, fade, foe, folk, haze, hill, house, jordan, lamp, land, lord, man, olive, one, out, ph, prints, quad, road, room, sack, say, seat, shape, spear, troop, tufts, village } = Z;
  const wood = (P, c, w) => { shape(P); ink('60,40,28', 1, w + 2); shape(P); ink(c, 1, w); };
  /** 铺在地上的一块外衣：当时的外衣是一大块长方的布，边上有穗子。part 0 上半 1 下半 */
  const cloak = (part) => { const cut = [[-74, 4], [-52, -2], [-34, 5], [-12, -1], [10, 6], [30, 0], [52, 5], [74, 0]]; const P = part ? [...cut, [82, 44], [-82, 44]] : [[-68, -42], [68, -42], ...cut.slice().reverse()]; path(P); g.closePath(); fill('#7c4438'); ink('246,206,160', 1, 1.6); { const v = part ? 33 : -32, w = 72 + v * 0.17; seg(-w, v, w, v, '236,190,110', 0.8, 5); } if (part) for (let n = 0; n < 17; n++) seg(-80 + n * 10, 44, -81 + n * 10.1, 52, '246,206,160', 0.8, 1.2); };
  /** 一绺剪下来的胡子 */
  const lock = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); for (const d of [-3, 0, 3]) { shape([[d, -9], [d + 5, -4, d, 0], [d - 5, 4, d + 1, 9]]); ink('30,22,20', 1, 3.4); shape([[d, -9], [d + 5, -4, d, 0], [d - 5, 4, d + 1, 9]]); ink('196,150,110', 1, 1.7); } });
  /** 铜剃刀：宽的一片刃，短木柄 */
  const razor = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); path([[-4, 0], [-9, -26], [0, -31], [9, -26], [4, 0]]); g.closePath(); fill('#8a4a2c'); ink(BRONZE, 1, 1.5); seg(0, 0, 0, 20, '60,40,28', 1, 6); seg(0, 0, 0, 20, '214,166,110', 1, 3.6); });
  /** 两军中间那块地：左边野外是亚兰人，右边城门口是亚扪人 */
  const field = (now, { ar = 1, am = 1, arx = 0, amx = 0, gate = 1 } = {}) => { day(0.4); land(150); ph.town(338, 190, 0.6, now, { lit: 0.8, gate }); if (ar > 0) for (const [x, y, w, n] of [[24, 180, 58, 13], [46, 216, 54, 9], [16, 250, 56, 11]]) troop(x + arx, y, w, 26, n, { red: true, lean: 0.12, seed: n * 9, a: ar }); if (am > 0) troop(346 + amx, 224, 84, 52, 20, { red: true, lean: -0.12, seed: 300, a: am }); };
  return {
    heir({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.6, 5.6); sky(0.9); land(176); ph.town(214, 214, 1.15, now, { lit: lerp(0.9, 0.55, t), gate: 0.6 }); lord(166, 246, 13, now, 1 - t); ring(166, 246, 12, FOE, 0.8 * t, 1.6); const x = lerp(266, 226, k); one(x, 244, FOE, lerp(8, 12, k), 1, now); Z.crown(x, lerp(214, 229.6, k), 1.4, k); // 老王的光灭了，冠到了儿子头上
    },
    send({ now, s }) {
      const t = ramp(s, 0.4, 7), P = curve([92, 226], [170, 262], [250, 246], [326, 216]); day(0.6); land(150); jordan(208, 150, now, 26); city(60, 204, 0.56, now, { lit: 0.8 }); ph.town(346, 192, 0.46, now, { lit: 0.6, gate: 1 }); road(P, 18, 16, 0.5); tufts(176, 90, now, 40); dav(66, 232, 11, now); lord(352, 214, 9, now); ring(330, 208, 6, FOE, 0.6, 1.2); for (let n = 0; n < 4; n++) { const [x, y] = P(cl(t * 0.93 - n * 0.075)); one(x, y - 7, LAMP, 6.4, 1, now); if (n % 2) sack(x + 10, y + 5, 0.5); } dots(P, t, GOLD, 18, 1.8);
    },
    suspect({ now, s }) {
      const t = ramp(s, 0.6, 2.6), k = ramp(s, 2.4, 6.4); room(now, { FY: 200 }); seat(70, 254, 1.25); lord(126, 222, 13, now); for (const [x, y, d] of [[186, 214, 0], [200, 236, 0.4], [178, 254, 0.8]]) { foe(x, y, 7.5); say(x, y, Math.PI, now + d, FOE, 0.8 * t, 30, 12); } Z.fade(t, () => { g.save(); ell(282, 126, 104, 78); g.clip(); sky(0.9); land(146); at(286, 160, 0, () => ph.town(0, 0, 0.5, now, { lit: 1 - 0.8 * k, gate: 0.5 })); haze(286, 140, 90, 50, 0.9 * k, FOE); for (let n = 0; n < 12; n++) { const a = Math.PI * (0.06 + (n / 11) * 0.88), x = 286 + Math.cos(a) * lerp(110, 78, k), y = 152 + Math.sin(a) * lerp(46, 28, k); folk(x, y, 4.6); fade(k, () => spear(x + 5, y + 8, 28, 1, n < 6 ? -0.35 : 0.35)); } g.restore(); for (let n = 0; n < 5; n++) { ell(282, 126, 104 - n * 1.6, 78 - n * 1.4); ink(FOE, 0.5 - n * 0.09, 1.8); } }); // 他们说的：来安慰的人在他们嘴里成了拿矛围城的
    },
    shave({ now, s }) {
      const t = ramp(s, 0.8, 3.6), k = ramp(s, 3, 6.2); room(now, { FY: 130 }); lord(52, 158, 11, now); for (const [x, y] of [[84, 172], [30, 190]]) foe(x, y, 7); for (let n = 0; n < 4; n++) one(300 + (n % 2) * 34 + n * 4, 152 + Math.floor(n / 2) * 24, LAMP, 7.5, lerp(1, 0.42, t), now); at(214, 226, -0.04, () => cloak(0)); at(lerp(214, 232, k), lerp(226, 246, k), lerp(-0.04, 0.09, k), () => cloak(1)); razor(lerp(330, 306, t), lerp(236, 226, t), 1.2, 0.5 + Math.sin(s * 5) * 0.16 * (1 - k)); for (let n = 0; n < 7; n++) { const q = cl(t * 1.7 - n * 0.11); if (q > 0) lock(298 + (n % 3) * 26 + RND[n] * 12, lerp(176, 214 + Math.floor(n / 3) * 16 + RND[n + 9] * 6, q * q), 1.05, RND[n + 20] * 2.4 - 1 + q); }
    },
    jericho({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 1.4, 7); sky(0.9); land(168); for (let n = 0; n < 5; n++) { const q = cl(k * 5 - n); fade(q * (n === 4 ? 1 : 0.55), () => { ell(72 + n * 64, 96 - Math.sin((n / 4) * Math.PI) * 36, 9, 9); fill('#f2e2b0'); if (n < 4) { ell(72 + n * 64 + 8 - n * 3.4, 95 - Math.sin((n / 4) * Math.PI) * 36, 8.6, 8.6); fill('#1a2144'); } }); } village(212, 196, 0.7, 0.85, now, 0.4); for (const [x, y, h] of [[96, 214, 1], [126, 206, 0.8], [306, 208, 0.9], [336, 218, 1.05]]) K.palm(x, y, h * 58, now); for (let n = 0; n < 4; n++) one(lerp(388, 182 + n * 24, t), 232 + (n % 2) * 12, LAMP, 7, lerp(0.35, 1, k), now); // 月亮一夜一夜圆起来，他们的光慢慢回来
    },
    hire({ now, s }) {
      const t = s / 6.8; day(0.35); land(140); ph.town(300, 206, 0.7, now, { lit: 0.8, gate: 1 }); lord(300, 232, 11, now); const G = [[34, 166, 60, 18, 0], [40, 212, 44, 7, 0.16], [60, 258, 60, 13, 0.32]]; G.forEach(([x, y, w, n, d], m) => { const q = ramp(t, d, d + 0.3), e = ramp(t, d + 0.24, d + 0.62); dots((u) => [lerp(284, x + 30, u), lerp(230, y, u)], q * (1 - 0.7 * e), SILVER, 12, 2.6); const X = lerp(x - 70, x + 62, e); troop(X, y, w, 24, n, { red: true, lean: 0.14, seed: 40 * m + 11, a: lerp(0.45, 1, e) }); if (m === 1) lord(X + 30, y - 4, 8, now, lerp(0.45, 1, e)); }); for (const [x, y] of [[276, 246], [324, 248]]) sack(x, y, 0.75);
    },
    march({ now, s }) {
      const t = ramp(s, 0, 6.6), P = curve([92, 214], [150, 246], [250, 230], [392, 236]); day(0.5); land(160); hill(330, 160, 120, 210, '#26304e'); city(76, 204, 0.74, now, { lit: 0.8 }); road(P, 18, 46, 0.5); for (let n = 17; n >= 0; n--) { const q = cl(t * 0.94 - 0.05 - n * 0.045); if (q <= 0) continue; const [x, y] = P(q), v = y - 6 + ((n % 3) - 1) * 9 * q; if (n % 2) spear(x + 6, v + 9, 28, 1, 0.12); folk(x, v, 5.2); } const [x, y] = P(t * 0.94); man(x + 6, y - 6, JOAB, 11, now); dav(76, 236, 12, now);
    },
    lines({ now, s }) {
      const t = ramp(s, 0.4, 3.2), k = ramp(s, 2.2, 5.8); field(now, { am: t, amx: lerp(10, 0, t), ar: Math.max(0.01, k), arx: lerp(-90, 0, k) });
    },
    split({ now, s }) {
      const t = ramp(s, 2, 5.6); field(now); haze(20, 214, 90, 70, 0.8 * (1 - t), FOE); haze(350, 224, 90, 60, 0.8 * (1 - t), FOE); troop(lerp(190, 142, t), 218, lerp(60, 34, t), 72, 13, { lean: lerp(0, -0.22, t), seed: 500 }); troop(lerp(196, 252, t), 218, lerp(60, 34, t), 72, 13, { lean: lerp(0, 0.22, t), seed: 540 }); man(lerp(184, 150, t), 190, JOAB, 10.5, now); man(lerp(206, 244, t), 192, ABISHAI, 10.5, now); // 一军分成两阵，背对着背
    },
    help({ now, s }) {
      const a = Math.sin(Math.PI * cl((s - 0.6) / 3)), b = Math.sin(Math.PI * cl((s - 3.8) / 3)), k = ramp(s, 6.4, 7.6); cam(1.25, 200, 220, 200, () => { field(now, { arx: 16 * a, amx: -14 * b }); troop(142 + 10 * a, 218, 34, 72, 13, { lean: -0.22, seed: 500, a: 1 - 0.35 * a }); troop(252 - 10 * b, 218, 34, 72, 13, { lean: 0.22, seed: 540, a: 1 - 0.35 * b }); man(150, 190, JOAB, 10.5, now); man(244, 192, ABISHAI, 10.5, now); for (let n = 0; n < 5; n++) { const y = 204 + n * 12; if (a > 0.03) one(lerp(238, 166, a) + n * 3, y, ABISHAI, 4.6, 1, now); if (b > 0.03) one(lerp(158, 230, b) - n * 3, y, JOAB, 4.6, 1, now); } const e = Math.max(k, 0.35); dots((q) => [lerp(226, 170, q), 182 - Math.sin(q * Math.PI) * 16], Math.max(a, k), ABISHAI, 7, 2.2 * e + 0.6); dots((q) => [lerp(168, 226, q), 196 + Math.sin(q * Math.PI) * 14], Math.max(b, k), JOAB, 7, 2.2 * e + 0.6); });
    },
    strong({ now, s }) {
      const t = ramp(s, 0.4, 4.4), k = ramp(s, 3.4, 6.8); day(0.45); land(150); above(200, 1.1 * k, now, 0); hill(70, 126, 130, 200, '#26304e'); hill(330, 120, 150, 204, '#26304e'); village(74, 146, 0.42, 0.2 + 0.8 * t, now, 0.3); village(324, 142, 0.46, 0.2 + 0.8 * t, now, 0.7); city(200, 190, 0.6, now, { lit: 0.3 + 0.7 * t }); for (let n = 0; n < 9; n++) olive(-30 + n * 58, 206 + (n % 2) * 5, 0.4, now); troop(200, 258, 320, 26, 24, { seed: 620, every: 2 }); man(182, 226, JOAB, lerp(10, 13, t), now); man(220, 226, ABISHAI, lerp(10, 13, t), now); haze(200, 226, 90, 50, 0.7 * t); // 他们身后是百姓的房子和城
    },
    flee({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2, 6.4); day(0.4); land(150); tufts(170, 90, now, 40); for (const [x, y, w, n] of [[104, 180, 70, 13], [124, 216, 64, 9], [96, 250, 70, 11]]) troop(x - 105 * k * (0.8 + (n % 3) * 0.12), y, w * (1 + 0.6 * k), 26, n, { red: true, lean: lerp(0.14, -0.4, k), seed: n * 9, off: (m) => (m % 4 === 1 && k > 0.25 + RND[m] * 0.4 ? 1 : 0) }); const X = lerp(330, 236, t) - 40 * k; troop(X, 216, 90, 80, 20, { lean: -0.3, seed: 500 }); man(X - 54, 206, JOAB, 12, now); for (let n = 0; n < 6; n++) { const u = lerp(120, 40, k) + n * 17; spear(u, 190 + (n * 37) % 70, 25, 0.8 * k, 1.45); } prints((q) => [lerp(140, 10, q), 234 + Math.sin(q * 9) * 5], k, FOE, 1, 0.05);
    },
    gate({ now, s }) {
      const t = ramp(s, 0.4, 4.6), k = ramp(s, 4.2, 6); day(0.4); land(156); ph.town(276, 212, 1.02, now, { lit: 0.7, gate: 1 - 0.85 * k }); for (let n = 0; n < 22; n++) { const q = cl(t * 1.9 - (n / 22) * 0.9), x0 = 200 + RND[n] * 130, y0 = 238 + RND[n + 30] * 34; if (q < 1) foe(lerp(x0, 276, q), lerp(y0, 202, q), lerp(5.4, 3.4, q), 1 - cl(q * 5 - 4)); } if (k > 0.02) { quad([[262, 212 - 42], [290, 212 - 42], [290, 212], [262, 212]], `rgba(74,44,34,${k})`, FOE, 0.9 * k, 1.4); for (const u of [269, 276, 283]) seg(u, 172, u, 211, '206,140,100', 0.7 * k, 1); } const X = lerp(70, 122, t) - 70 * k; troop(X, 236, 80, 54, 15, { lean: lerp(0.25, -0.05, k), seed: 540 }); man(X + 46 * (1 - k) + 6, 220, ABISHAI, 11.5, now); man(lerp(-40, 84 - 70 * k, ramp(s, 3, 6.4)), 206, JOAB, 11.5, now);
    },
    beyond({ now, s }) {
      const t = ramp(s, 0, 6.8), Q = [[L, 176], [90, 168], [220, 180], [330, 170], [R, 178]]; day(0.25); land(130); path([...Q, [R, 210], [330, 204], [220, 214], [90, 202], [L, 208]]); g.closePath(); fill('#234c78'); ink('130,190,230', 0.7, 1.2); for (let n = 0; n < 24; n++) { const x = ((n * 53 + now * 9) % 860) - 420; seg(x, 184 + (n % 4) * 6, x + 20, 184 + (n % 4) * 6, '170,214,244', 0.5, 1.1); } lord(74, 144, 10, now); for (let n = 0; n < 54; n++) { const x = 40 + (n % 9) * 40 + (RND[n + 60] - 0.5) * 26, row = Math.floor(n / 9), y = lerp(116, 276, cl(0.2 + t * 1 - row * 0.12)) + (RND[n + 120] - 0.5) * 12; if (y < 138) continue; const k = lerp(0.6, 1.1, (y - 116) / 160); if (n % 3 === 0) spear(x + 6 * k, y + 9 * k, 27 * k, 1, 0); foe(x, y, 5 * k); if (y > 176 && y < 210) seg(x - 8, y + 6, x + 8, y + 6, '200,230,250', 0.7, 1.2); } man(200, lerp(180, 284, t), FOE, 13, now); // 朔法走在前头，后面的一排排过大河来
    },
    cross({ now, s }) {
      const t = ramp(s, 0, 6.8), P = curve([64, 220], [150, 262], [240, 220], [340, 232]); day(0.55); land(150); jordan(200, 150, now, 40); city(48, 200, 0.5, now, { lit: 0.8 }); tufts(170, 70, now, 40); for (let n = 33; n >= 0; n--) { const q = t * 0.98 - n * 0.022; if (q <= 0) continue; const [x, y] = P(q), v = y + ((n % 5) - 2) * 11 * cl(q * 3); if (n % 3 === 0) spear(x + 6, v + 8, 27, 1, 0.12); folk(x, v, 5); if (x > 184 && x < 232) seg(x - 8, v + 6, x + 8, v + 6, '200,230,250', 0.8, 1.3); } const [x, y] = P(t * 0.98); dav(x + 14, y - 4, 13, now); for (let n = 0; n < 12; n++) foe(420 + RND[n] * 60, 170 + n * 8, 4.6);
    },
    helam({ now, s }) {
      const t = ramp(s, 1, 5.6), k = ramp(s, 4.4, 6.6); day(0.35); dry(156, now, 0.7); for (let n = 0; n < 6; n++) { const r = Math.floor(n / 3), x = 150 + (n % 3) * 98 + r * 26, y = 196 + r * 52, d = cl(t * 1.7 - (n % 3) * 0.3 - r * 0.15); chariot(x, y, 0.86 + r * 0.14, { down: d, team: 1 - d, now, roll: n * 0.4, a: 1 - 0.25 * d }); const X = x - 4, Y = y - 40 * (0.86 + r * 0.14); if (d < 0.6) foe(X, Y, 6, 1 - d); else out(X - 6, y - 4, 5.4, FOE, 0.85); } for (let n = 0; n < 16; n++) { const u = 140 + RND[n + 300] * 230 + 70 * t, v = 178 + RND[n + 330] * 92; if (t > 0.3 + RND[n + 360] * 0.5) out(u, v, 4.2, FOE, 0.7); else foe(u, v, 4.6); } man(330, 170, FOE, 12, now, 1 - k); ring(330, 170, 12, FOE, 0.9 * k, 1.8); troop(lerp(-20, 50, t), 224, 70, 80, 17, { lean: 0.28, seed: 700 }); dav(lerp(30, 96, t), 196, 13, now);
    },
    peace({ now, s }) {
      const t = ramp(s, 0.4, 4), k = ramp(s, 3.4, 7); day(0.55); land(154); ph.town(352, 178, 0.34, now, { lit: 0.35, gate: 0.2 }); haze(352, 168, 60, 34, 0.5, FOE); troop(56, 238, 80, 50, 13, { seed: 740 }); dav(112, 210, 14, now); for (let n = 0; n < 4; n++) { const x = lerp(400, 184 + n * 38, t), y = 204 + (n % 2) * 16; lord(x, lerp(y, y + 10, k), 8.5, now); spear(x - 4, y + 38, 34, 1, lerp(0.1, 1.5, k)); } dots((q) => [lerp(132, 290, q), 196 - Math.sin(q * Math.PI) * 14], k, GOLD, 13, 2); // 作仆人的王把矛放在地上；亚扪人的城远远的，没有人再去
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
