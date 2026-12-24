// 《彼得前书》第 5 章的画面：牧养羊群、不衰残的冠冕、把谦卑束在身上、卸下忧虑、吼叫的狮子、立稳根基、从罗马寄出的信。
// 光色照 1peter-1.js 开头。西拉 绿 '150,214,190'，马可 淡粉橘 '240,196,170'。狮子照创世记的画法。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, PETER, RND, STONE, WARM, WOOD, peterKit } from './1peter-1.js';
import { stoneKit } from './1peter-2.js';

const SILAS = '150,214,190', MARK = '240,196,170';
export const BEATS = [
  { at: '基督受苦的见证人', set: 'elder', dur: 7.5, p: {} },
  { at: '牧养在你们那里的上帝的羊群', set: 'tend', dur: 7.5, p: {} },
  { at: '要作羊群的榜样', set: 'lead', dur: 7.5, p: {} },
  { at: '到了牧长', set: 'wreath', dur: 7.5, p: {} },
  { at: '把谦卑当作衣服束在身上', set: 'low', dur: 7.5, p: {} },
  { at: '敌挡骄傲的人', set: 'proud', dur: 7.5, p: {} },
  { at: '到了时候把你们升高', set: 'raise', dur: 7, p: {} },
  { at: '把一切的忧虑都卸给他', set: 'cast', dur: 7.5, p: {} },
  { at: '像吼叫的狮子', set: 'lion', dur: 8.5, p: {} },
  { at: '靠着坚固的信抵挡他', set: 'resist', dur: 8, p: {} },
  { at: '给你们立稳根基', set: 'base', dur: 8, p: {} },
  { at: '简短地写了这封信', set: 'letter', dur: 7.5, p: {} },
  { at: '在巴比伦', set: 'rome', dur: 8, p: {} },
  { at: '彼此问安。愿平安', set: 'kiss', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky } = K, P = peterKit(K), { block, lump } = stoneKit(K);
  const { blaze, bowl, box, bramble, coins, colonnade, core, cross, dark, day, fade, far, folk, god, ground, hamlet, haze, house, jesus, lamp, land, mat, olive, one, pen, prints, road, rock, rolled, room, shape, sheep, sheet, smoke, staff, tufts, village, words } = P;
  /** 黑影一样的狮子，头朝右；gape 嘴张多大，step 走路的相位 */
  const lion = (x, y, k, now, gape = 0, step = 0) => at(x, y, 0, () => {
    g.scale(k, k); const D = '#1a1220', E = '214,120,96', leg = (a, b, p, c) => { const w = Math.sin(step + p) * 9; shape([[a - 7, b], [a - 9 + w * 0.3, b + 18, a - 5 + w, -3], [a + 10 + w, -3], [a + 5 + w * 0.3, b + 20, a + 8, b]]); g.closePath(); fill(c); ink(E, 0.9, 1.2); };
    shape([[-50, -46], [-78, -40, -84, -62], [-88, -76, -98, -72]]); ink(E, 1, 2.6); shape([[-98, -78], [-112, -76, -108, -64], [-100, -62, -94, -70], [-94, -76, -98, -78]]); g.closePath(); fill('#5a3224'); ink(E, 1, 1);
    leg(-34, -34, 2.6, '#120c18'); leg(26, -36, 0.4, '#120c18'); leg(-44, -36, 0, D); leg(16, -36, 3.3, D);
    shape([[-54, -40], [-58, -60, -38, -60], [-10, -56, 10, -66], [40, -70, 46, -48], [40, -30, 18, -30], [-10, -24, -30, -32], [-48, -30, -54, -40]]); g.closePath(); fill(D); ink(E, 1, 1.6); for (const q of [-30, -16, -2]) { g.beginPath(); g.moveTo(q, -52); g.quadraticCurveTo(q - 4, -42, q + 2, -34); ink(E, 0.35, 1); }
    // 乱蓬蓬的鬃毛，往后披
    for (const [m, l, c] of [[15, 34, '#3a2020'], [13, 25, '#4c2a22']]) for (let n = 0; n < m; n++) { const a = 1.25 + (n / (m - 1)) * 3.5, q = l * (0.82 + RND[n + m][0] * 0.36) + Math.sin(now * 2 + n) * 1.2, cx = 42, cy = -64; shape([[cx + Math.cos(a - 0.3) * 9, cy + Math.sin(a - 0.3) * 9], [cx + Math.cos(a - 0.1) * q * 0.7, cy + Math.sin(a - 0.1) * q * 0.7, cx + Math.cos(a + 0.1) * q, cy + Math.sin(a + 0.1) * q + 3], [cx + Math.cos(a + 0.25) * q * 0.6, cy + Math.sin(a + 0.25) * q * 0.6, cx + Math.cos(a + 0.35) * 9, cy + Math.sin(a + 0.35) * 9]]); g.closePath(); fill(c); ink(E, 0.7, 0.9); }
    const o = 4 + 9 * gape; ell(36, -82, 5, 5); fill(D); ink(E, 1, 1.2); shape([[46, -62], [58, -60 + o * 0.4, 68, -58 + o], [60, -50 + o, 44, -52]]); g.closePath(); fill(D); ink(E, 1, 1.3); shape([[34, -80], [48, -88, 58, -80], [70, -78, 74, -70], [74, -64, 68, -64], [56, -64, 46, -60], [34, -62, 34, -80]]); g.closePath(); fill(D); ink(E, 1, 1.4); shape([[68, -77], [75, -76, 73, -70]]); g.closePath(); fill('#0a0810'); ink(E, 1, 0.8); seg(54, -76, 60, -74, '255,190,110', 1, 1.8);
    for (const [a, h] of [[67, 6], [61, 4]]) { g.beginPath(); g.moveTo(a - 2, -64); g.lineTo(a, -64 + h); g.lineTo(a + 2, -64); fill('#e8e0d0'); }
  });
  /** 叶子编的冠：now 1 新鲜，0 干枯 */
  const wreath = (x, y, k, a, fresh, gold = 0) => { if (a > 0.01) at(x, y, 0, () => { g.scale(k, k); fade(a, () => { for (const d of [-1, 1]) { g.beginPath(); for (let n = 0; n <= 14; n++) { const t = 1.45 - (n / 14) * 2.75; g.lineTo(d * Math.cos(t) * 26, Math.sin(t) * 17); } ink(WOOD, 1, 1.6); for (let n = 0; n < 9; n++) { const t = 1.35 - n * 0.3, px = d * Math.cos(t) * 26, py = Math.sin(t) * 17; for (const e of [-1, 1]) { const q = Math.atan2(-Math.cos(t) * 17, d * Math.sin(t) * 26) + e * 0.6, l = 11 * (0.55 + 0.45 * fresh); shape([[px, py], [px + Math.cos(q - 0.35) * l * 0.6, py + Math.sin(q - 0.35) * l * 0.6, px + Math.cos(q) * l, py + Math.sin(q) * l], [px + Math.cos(q + 0.35) * l * 0.6, py + Math.sin(q + 0.35) * l * 0.6, px, py]]); g.closePath(); fill(gold ? '#b08a3c' : fresh > 0.5 ? '#3f7a5c' : '#6a5644'); ink(gold ? WARM : fresh > 0.5 ? LEAF : GREY, 1, 0.8); } } } }); }); };
  return {
    elder({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 1.6, 5.6); lamp(44, 140, now, 1, 1.1); box(26, 147, 38, 5, '#5a4230', WOOD, 1, 1); mat(214, 262, 130);
      // 他坐在长老们中间讲；讲的是他亲眼看过的那座山
      one(92, 224, PETER, 11, 1, now); [[190, 236], [232, 250], [276, 234], [318, 252], [354, 232]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 0.6 + 0.4 * v, now + n); core(a, b, 8, v); words(103, 220, a, b - 6, 1, now + n * 0.3, WARM, { n: 7, bend: -26, r: 2.1 }); });
      fade(v, () => { haze(236, 112, 130, 88, 0.9); shape([[160, 150], [200, 146, 220, 126], [236, 116, 252, 126], [272, 146, 314, 150]]); ink(WARM, 0.95, 1.6); seg(236, 119, 236, 82, WOOD, 1, 5); seg(219, 88, 253, 88, WOOD, 1, 5); });
    },
    tend({ s, now }) {
      const H = 176, k = ramp(s, 1.6, 5.8), o = ramp(s, 0.2, 1.8); land(H, 0.9); olive(376, 196, 1.3, now); hamlet(60, 184, 0.7, now, 0.8); tufts(H + 14, 80, now, 90);
      // 钱袋子留在石头上不要；他拿起杖走进羊群，把走失在荆棘里的那只带回来
      rock(40, 250, 22, 3, '#2a3252'); coins(40, 232, 7); bramble(352, 248, 0.9, 6); const x = lerp(lerp(66, 316, o), 214, k), y = 240 - 4 * Math.sin(Math.PI * o); [[126, 224], [166, 212], [206, 218], [150, 252], [196, 262]].forEach(([a, b], n) => sheep(lerp(a + (n - 2) * 34, a + 20, k) + Math.sin(now * 0.6 + n * 2) * 2, lerp(b + (n % 2 ? -12 : 6), b, k), 0.62, now + n, n % 2 ? 1 : -1)); sheep(lerp(340, 238, k), 250, 0.6, now, -1); prints((t) => [lerp(66, 316, t * o), 260], 1, WARM, 1, 0.05); staff(x + 13, y + 14, 44); one(x, y, LAMP, 9.5, 1, now); core(x, y, 9.5, 0.4 + 0.6 * k);
    },
    lead({ s, now }) {
      const T = (x) => 236 - 60 * ease(cl((x - 60) / 300)), k = cl((s + 0.5) / 7), X = lerp(96, 342, k), pts = []; sky(0.9); far(180, 0.7); for (let x = L; x <= R; x += 10) pts.push([x, T(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#17233f'); path(pts); ink(PALE, 0.8, 1.3); for (let n = 0; n < 60; n++) { const [u, w] = RND[n], x = L + u * (R - L); seg(x, T(x) + 10 + w * 60, x + 1, T(x) + 4 + w * 60, LEAF, 0.6, 1.1); } god(372, 50, 170, now, 0.4 + 0.6 * k);
      // 不在后面赶，自己走在前头；羊一只跟一只
      prints((t) => { const x = lerp(20, X, t); return [x, T(x) + 6]; }, 1, WARM, 1.2, 0.045); one(X, T(X) - 12, LAMP, 10, 1, now); core(X, T(X) - 12, 10, 1); staff(X + 14, T(X) + 2, 44); for (let n = 0; n < 6; n++) { const x = X - 40 - n * 32; sheep(x, T(x) + 4 + (n % 2) * 9, 0.6, now + n, 1); }
    },
    wreath({ s, now }) {
      const H = 184, v = ramp(s, 1, 4), w = ramp(s, 3.6, 6.6); day(0.6 * v); far(H, 0.8); god(200, 40, 30 + 260 * v, now, v); ground(H); jesus(200, lerp(20, 92, v), now, v, 13);
      // 左边石头上，竞技场赢来的叶冠一天天枯了；右边给牧人的这一顶，一直是金的
      block(48, 232, 74, 26, { seed: 4 }); wreath(85, 214, 1.15, 1, 1 - ramp(s, 1.2, 4)); if (s > 3) for (let n = 0; n < 5; n++) { const q = ramp(s, 3 + n * 0.5, 4.4 + n * 0.5); at(62 + n * 12, lerp(216, 262, q), n + q * 2, () => { ell(0, 0, 4, 1.6); fill('#6a5644'); }); } sheep(330, 250, 0.6, now, -1); sheep(362, 238, 0.5, now + 1, -1); staff(268, 252, 42); one(248, 238, LAMP, 10, 0.7 + 0.3 * w, now); core(248, 238, 10, w); wreath(lerp(200, 248, w), lerp(112, 200, w), 1.2, w, 1, 1); haze(248, 204, 70 * w + 1, 44 * w + 1, w);
    },
    low({ s, now }) {
      room(now, { FY: 192 }); const v = ramp(s, 0.6, 3.6), w = ramp(s, 3.4, 6.6); lamp(330, 136, now, 1, 1.1); box(312, 143, 38, 5, '#5a4230', WOOD, 1, 1); mat(214, 258, 120); for (const [x, y] of [[96, 150], [150, 150]]) seg(x, 118, x, 126, WOOD, 1, 4); shape([[90, 122], [123, 128, 156, 122]]); ink(WARM, 1, 1.6);
      // 带子从墙上取下来，束在身上；他低下去，给坐着的人倒水
      { const x = lerp(123, 176, v), y = lerp(126, 238, v), o = 1 - v; shape([[x - 26 * o - 15 * v, y], [x, y + 8, x + 26 * o + 15 * v, y], [x + 24 * o + 15 * v, y + 40 * o + 7], [x, y + 46 * o + 13, x - 24 * o - 15 * v, y + 40 * o + 7]]); g.closePath(); fill('#8f9dc2'); ink(LAMP, 1, 1.4); for (let n = 1; n < 4; n++) seg(x - 26 * o - 15 * v + n * (13 * o + 7.5 * v), y + 4, x - 24 * o - 15 * v + n * (12 * o + 7.5 * v), y + 40 * o + 8, PALE, 0.5, 1); }
      const yy = lerp(180, 230, v); one(176, yy, LAMP, 10.5, 1, now); core(176, yy, 10.5, v); bowl(236, 256, 1.5, 1, CLAY); ell(236, 238, 17, 4); fill('#8fb4e0'); at(lerp(200, 206, w), lerp(250, 214, w), 1.1 * w, () => jar(0, 0, 30, 1)); if (w > 0.5) { shape([[222, 214], [234, 218, 236, 236]]); ink(LAMP, 0.95, 3); } [[272, 226], [308, 236], [346, 228]].forEach(([a, b], n) => { one(a, b, LAMP, 9, 0.55 + 0.45 * w, now + n); core(a, b, 9, w); });
    },
    proud({ s, now }) {
      const v = cl((s - 0.6) / 5.4), CR = [[222, 0], [244, 22], [256, 30], [270, 74], [282, 82], [290, 108], [318, 108], [326, 70], [344, 58], [356, 20], [392, 0]], CG = (x) => { for (let n = 1; n < CR.length; n++) if (x >= CR[n - 1][0] && x <= CR[n][0]) return lerp(CR[n - 1][1], CR[n][1], (x - CR[n - 1][0]) / (CR[n][0] - CR[n - 1][0])); return 0; }, G = (x) => 200 - CG(x) + 44 * Math.exp(-(((x - 120) / 80) ** 2)), pts = []; sky(0.9); far(196, 0.5); for (let x = L; x <= R; x += 5) pts.push([x, G(x)]); god(200, 14, 220, now, 1); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2140'); path(pts); ink(PALE, 0.85, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 10])); ink(PALE, 0.14, 0.8); } for (const [a, b, c, d] of [[282, 118, 276, 170], [300, 92, 306, 150], [322, 130, 332, 178], [262, 170, 256, 196], [346, 142, 350, 186]]) seg(a, b, c, d, PALE, 0.5, 1.1);
      // 恩典像雨一样下；站在高处的什么也留不住，低处的洼地里积成一汪金光
      const h = 26 * v; g.save(); path([...pts, [R, 700], [L, 700]]); g.beginPath(); let on = 0; for (const [x, y] of pts) if (x > 10 && x < 230 && y > 240 - h) { if (on) g.lineTo(x, y); else { g.moveTo(x, y); on = 1; } } g.closePath(); fill(`rgba(255,214,140,${0.75 * v})`); g.restore(); haze(120, 232, 120 * v + 1, 50 * v + 1, 1.2 * v);
      for (let n = 0; n < 70; n++) { const [u, w, z] = RND[n + 40], q = (now * 0.35 + z) % 1, x0 = 30 + u * 330, y1 = G(x0), hit = lerp(20, y1, q); ell(x0, hit, 1.4, 3); fill(`rgba(${WARM},${0.85 * Math.sin(Math.PI * Math.min(1, q * 1.05))})`); } for (let n = 0; n < 14; n++) { const q = (now * 0.25 + n / 14) % 1, x = lerp(290, 170, q); ell(x, G(x) - 2, 2, 1.6); fill(`rgba(${WARM},0.9)`); }
      one(306, 80, EVIL, 11, 1 - 0.75 * v, now); [[84, 224], [116, 232], [150, 226]].forEach(([a, b], n) => { one(a, b, LAMP, 8.5, 0.5 + 0.5 * v, now + n); core(a, b, 8.5, v); });
    },
    raise({ s, now }) {
      const H = 196, v = ramp(s, 2, 6); sky(0.9); far(H, 0.8); god(200, 20, 260, now, 1); ground(H);
      // 先一个个低伏在地上；到了时候，地托着他们升起来
      const y = lerp(250, 158, v); if (v > 0.01) { shape([[60 - 40 * v, 262], [110, 262 - 6 * v, 128, y + 14], [200, y + 4, 272, y + 14], [290, 262 - 6 * v, 340 + 40 * v, 262]]); g.closePath(); fill('#1e3a48'); ink(LEAF, 0.95, 1.5); for (let n = 0; n < 46; n++) { const [u, w] = RND[n + 260], yy = lerp(y + 22, 258, w), hw = lerp(66, 150, w * w), xx = 200 + (u - 0.5) * 2 * hw; seg(xx, yy, xx - 2, yy - 7, LEAF, 0.8 * v, 1.3); seg(xx, yy, xx + 3, yy - 6, LEAF, 0.8 * v, 1.2); } }
      for (let n = 0; n < 6; n++) { const x = 142 + n * 23, b = y - 1 + (n % 2) * 5; one(x, b, LAMP, 8.5, 0.5 + 0.5 * v, now + n); core(x, b, 8.5, 0.2 + 0.8 * v); } for (let n = 0; n < 22; n++) { const [u, w, z] = RND[n + 9], q = (now * 0.2 + z) % 1; ell(130 + u * 140, lerp(40, y - 14, q), 1.8, 2.2); fill(`rgba(${WARM},${0.9 * Math.sin(Math.PI * q)})`); }
    },
    cast({ s, now }) {
      const H = 184; land(H, 0.8); god(200, 58, 240, now, 1); olive(24, 204, 1.2, now); olive(378, 204, 1.1, now);
      // 每个人压着的黑块一个接一个抛上去，到了那团光里就没了
      [[86, 238], [142, 250], [200, 240], [258, 250], [314, 238]].forEach(([a, b], n) => { let left = 3; for (let m = 0; m < 3; m++) { const q = ramp(s, 0.9 + m * 1.5 + n * 0.3, 2.7 + m * 1.5 + n * 0.3); if (q > 0.55) left--; const x = lerp(a + 14 + (m % 2) * 9, 200, q), y = lerp(b + 5 - m * 9, 62, q) - Math.sin(Math.PI * q) * 16; lump(x, y, 9 * (1 - q * 0.5), n + m, 1 - ramp(q, 0.72, 0.98)); } const h = 1 - left / 3; one(a, b + 5 - 9 * h, LAMP, 9, 0.45 + 0.55 * h, now + n); core(a, b + 5 - 9 * h, 9, h); });
    },
    lion({ s, now }) {
      const H = 170; sky(0.6); far(H, 0.6); ground(H); K.moon(340, 48, 0.8, 0); tufts(H + 10, 90, now, 90); 
      // 夜里，狮子在外头走来走去，吼着；围着火的人都不睡，只有一个离了群
      const k = cl(s / 8), x = k < 0.6 ? lerp(60, 262, k / 0.6) : 262, roar = Math.max(0, Math.sin(now * 2.4)) * ramp(s, 1, 2); dark(0.15); haze(x, 180, 120, 70, 0.9, EVIL); smoke(x - 30, 216, 110, 60, now, 0.5, 4); lion(x, 230, 1.1, now, roar, k < 0.6 ? s * 4 : 1); for (let n = 0; n < 12; n++) { const q = (now * 0.9 + n / 12) % 1, a = (n % 5 - 2) * 0.17; ell(x + 72 + Math.cos(a) * q * 56, 164 + Math.sin(a) * q * 56, 2, 2); fill(`rgba(${EVIL},${(0.35 + 0.65 * roar) * (1 - q)})`); }
      blaze(76, 262, 22, 26, now, 1, 4); [[38, 258], [56, 268], [102, 266], [118, 256]].forEach(([a, b], n) => { one(a, b, LAMP, 7, 1, now + n); core(a, b, 7, 1); }); const f = ramp(s, 4, 7); one(lerp(352, 150, f), lerp(246, 262, f), LAMP, 7.5, 0.5 + 0.5 * f, now); core(lerp(352, 150, f), lerp(246, 262, f), 7.5, f); prints((t) => [lerp(352, 150, t * f), 268], 1, LAMP, 0.9, 0.05);
    },
    resist({ s, now }) {
      const H = 178, v = ramp(s, 1.4, 5), b = ramp(s, 3, 6.6); land(H, 0.7);
      // 他们手挨着手不退，火把一齐亮；狮子退回黑里去。远处一村一村也都亮着同样的火
      for (const [x, z] of [[-300, 0.4], [-120, 0.4], [40, 0.42], [150, 0.36], [262, 0.4], [366, 0.36], [560, 0.42], [720, 0.38]]) { hamlet(x, 176, z, now, 0.3 + 0.7 * b); blaze(x + 26, 176, 8, 14 * b + 1, now + x, b, 2); } const x = lerp(262, 960, ramp(s, 1.4, 7.4) ** 1.5); g.save(); at(x, 246, 0, () => { g.scale(s < 2.2 ? -1 : 1, 1); haze(0, -44, 100, 60, 0.8, EVIL); lion(0, 0, 1, now, s < 2.2 ? 0.8 : 0, s < 1.4 ? 1 : s * 6); }); g.restore(); smoke(x, 246, 90, 56, now, 1 - v * 0.6, 3);
      for (let n = 0; n < 6; n++) { const a = 28 + n * 25, c = 236 + (n % 2) * 12; seg(a + 11, c + 8, a + 11, c - 22, WOOD, 1, 2.8); blaze(a + 11, c - 21, 9, 12 + 12 * v, now + n, 1, 3); one(a, c, LAMP, 8, 0.75 + 0.25 * v, now + n); core(a, c, 8, v); } haze(92, 226, 130 * v + 1, 60 * v + 1, 0.9 * v);
    },
    base({ s, now }) {
      const H = 218, v = cl((s - 0.6) / 6.2), k = (a, b) => ramp(s, a, b); sky(0.9); far(H - 14, 0.7); god(200, 12, 240, now, 0.5 + 0.5 * v); ground(H + 12);
      // 歪着的房子：先垫稳地基，再一层层扶正补齐，最后屋里亮了
      for (let n = 0; n < 6; n++) { const q = k(0.5 + n * 0.3, 1.5 + n * 0.3); block(112 + n * 29, lerp(290, H, q), 29, 17, { lit: q * 0.7, seed: n, a: q }); } at(200, H, -0.13 * (1 - k(2.2, 4)), () => { for (let r = 0; r < 5; r++) for (let n = 0; n < 6; n++) { const miss = (r * 7 + n * 3) % 5 === 1, q = miss ? k(3.2 + r * 0.4, 4.2 + r * 0.4) : 1; if ((n === 2 || n === 3) && r < 3) continue; block(-78 + n * 26, -19 * (r + 1) - 26 * (1 - q), 26, 19, { seed: r * 6 + n, a: q, lit: miss ? 0.6 * q : 0.15 * v }); } box(-26, -57, 52, 57, '#0a0e1e'); box(-88, -104, 176, 9, '#6a5648', CLAY, 1, 1.3); }); fade(k(4.8, 6.6), () => { haze(200, 192, 60, 48, 1.5, '255,200,120'); core(200, 200, 9, 1); one(200, 200, LAMP, 9, 1, now); core(200, 200, 9, 1); }); folk([[52, 252], [84, 260], [318, 260], [350, 252]], now, { gold: v, r: 7 });
    },
    letter({ s, now }) {
      room(now, { FY: 196 }); const k = cl(s / 4.4), v = ramp(s, 4.6, 7); lamp(330, 140, now, 1, 1.1); box(312, 147, 38, 5, '#5a4230', WOOD, 1, 1); one(76, 206, PETER, 11, 1, now); const q = 1 - v;
      // 彼得讲，西拉写；信很短，写完卷起来，交到他手里带走
      words(88, 200, 226, 214, 1 - v, now, WARM, { n: 9, bend: -46, r: 2.4, a: q }); box(142, 240, 92, 7, '#5a4230', WOOD, 1, 1.2); for (const x of [152, 224]) seg(x, 247, x, 268, WOOD, 1, 4); fade(q, () => { sheet(188, 236, 66, 44, k); pen(168 + ((k * 5) % 1) * 38, 204 + k * 20, 0.5); }); const x = lerp(258, 330, v); one(x, 214, SILAS, 10, 1, now); fade(v, () => rolled(x - 26, 224, 1, -0.2)); if (v > 0) prints((t) => [lerp(250, x, t), 262], 1, SILAS, 1, 0.12);
    },
    rome({ s, now }) {
      const H = 204, v = ramp(s, 2.4, 6.6); sky(0.7); far(H - 6, 0.4); ground(H - 4);
      // 一座大城，密密的房子和柱廊都是冷的；只有一间小屋亮着，问安从这里出去，往东边的那几处
      const T = (x) => 200 - 56 * Math.exp(-(((x - 96) / 62) ** 2)) - 30 * Math.exp(-(((x - 214) / 44) ** 2)), pts = []; for (let x = -60; x <= 300; x += 6) pts.push([x, T(x)]); path(pts); g.lineTo(300, 206); g.lineTo(-60, 206); g.closePath(); fill('#141d38'); ink(PALE, 0.4, 1); box(52, 134, 88, 14, '#46527c', PALE, 0.9, 1); colonnade(58, 134, 134, 30, 15, 1); box(52, 98, 88, 6, '#46527c', PALE, 0.9, 1); shape([[50, 98], [96, 82], [142, 98]]); g.closePath(); fill('#39446c'); ink(PALE, 0.9, 1.1);
      for (let n = 0; n < 62; n++) { const [u, w, z] = RND[n + 300], x = -50 + u * 336, y = lerp(T(x) + 12, 206, (n / 62)), h = 13 + z * 13; if (x > 40 && x < 146 && y < 160) continue; box(x, y - h, 17 + w * 9, h, n % 3 ? '#202a4c' : '#1a2342', PALE, 0.5, 0.9); box(x - 1, y - h - 2.4, 19 + w * 9, 2.8, '#4a4460', STONE, 0.6, 0.7); box(x + 6, y - h * 0.6, 3, 4, '#0a1020'); }
      box(128, 208, 104, 50, '#6a5648', CLAY, 1, 1.5); box(136, 216, 88, 42, '#2a2434'); haze(180, 238, 90, 50, 1.3, '255,200,120'); one(156, 242, PETER, 9, 1, now); one(180, 246, MARK, 8, 1, now + 1); [[202, 240], [214, 250]].forEach(([a, b], n) => { one(a, b, LAMP, 6.5, 1, now + n); core(a, b, 6.5, 1); }); for (const [a, b] of [[318, 190], [352, 214], [368, 250]]) { hamlet(a, b, 0.62, now, 0.15 + 0.85 * v); words(222, 232, a, b - 16, v, now + a, WARM, { n: 11, bend: -34, r: 2.5 }); }
    },
    kiss({ s, now }) {
      const H = 184, k = ramp(s, 0.4, 3.6), v = ramp(s, 3.4, 6.8); land(H, 0.8); day(0.35 * v); far(H, 0.8); ground(H); god(200, 24, 230 * v + 1, now, v); house(36, 196, 1, now); house(366, 196, 1, now, { stair: 1 }); olive(300, 196, 0.9, now);
      // 两边的人迎上来，一对一对碰一碰，再合成一群
      for (let n = 0; n < 5; n++) for (const d of [-1, 1]) { const y = 220 + (n % 3) * 17, m = 130 + n * 35, x = lerp(m + d * 170, m + d * 8, k) + d * 1.5 * Math.sin(now * 1.4 + n) * v; const yy = y + d * 7 * k * (n % 2 ? 1 : -1); one(x, yy, d < 0 ? LAMP : SILAS, d < 0 ? 8.5 : 7, 0.75 + 0.25 * v, now + n); core(x, yy, d < 0 ? 8.5 : 7, v); if (k > 0.95) haze(m, y, 36 * v + 1, 28 * v + 1, 0.8 * v); } for (let n = 0; n < 26; n++) { const [u, w, z] = RND[n + 71], q = (now * 0.12 + z) % 1; ell(60 + u * 280, lerp(50, 240, q), 1.9, 2.2); fill(`rgba(${WARM},${v * Math.sin(Math.PI * q)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
