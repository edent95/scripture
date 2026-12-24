// 《出埃及记》第 40 章故事版的画面，全书最后一章：正月初一帐幕一件件立起来，点灯、烧香、洗手脚；云遮盖，荣光充满，摩西进不去；云升起就走，云停就停；夜里云中有火，全家都看见。
// 和第 13 章的云柱火柱（pillarProps 的 column）、第 3 章的荆棘的火（holy）呼应。上帝没有样子，只有云、火、光。
// 帐幕、院子、器物从 exodus-26.js 来，铜盆、油角、水流从 exodus-29.js 来，石版和西奈山从 exodus-32.js 的 calfProps 来（tabernacle 也有一个 sinai，参数不同，不要用错）。
// 第 33 章营外那座小帐篷不是这一座，不要混用。颜色：摩西 金加一根杖，亚伦 橙，他的儿子 小橙，以色列人 蓝白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, FIRE, SAND } from './exodus-1.js';
import { pillarProps } from './exodus-13.js';
import { LINEN, SILVER, tabernacle } from './exodus-26.js';
import { riteProps } from './exodus-29.js';
import { calfProps } from './exodus-32.js';

const RND = (() => { const r = seeded(4040); return Array.from({ length: 1200 }, () => r()); })(), OIL = '255,226,150', WATER = '150,196,250';
export const BEATS = [
  { at: '「正月初一那天」', set: 'plan', dur: 7.5, p: { on: 1 } },
  { at: '法柜放在最里面', set: 'inside', dur: 8, p: { on: 1 } },
  { at: '门外放献祭的坛', set: 'outside', dur: 7.5, p: { on: 1 } },
  { at: '要拿膏油抹帐幕和里面的一切', set: 'oil', dur: 8, p: { on: 1 } },
  { at: '门外的坛和水盆，也要一样抹过', set: 'oilout', dur: 7, p: { on: 1 } },
  { at: '「用水给他们洗身」', set: 'bathe', dur: 7, p: { on: 1 } },
  { at: '给亚伦穿上圣衣', set: 'anoint', dur: 7.5, p: { on: 1 } },
  { at: '他的儿子们也穿上内袍', set: 'ages', dur: 7.5, p: { on: 1 } },
  { at: '第二年正月初一', set: 'year', dur: 8.5, p: { on: 1 } },
  { at: '他先安好底座', set: 'raise', dur: 8.5, p: { on: 1 } },
  { at: '再把罩篷铺在帐幕上面', set: 'spread', dur: 8, p: { on: 1 } },
  { at: '他把两块石版放进柜里', set: 'tablets', dur: 8.5, p: { on: 1 } },
  { at: '柜抬进帐幕', set: 'veil', dur: 7.5, p: { on: 1 } },
  { at: '桌子放在北侧', set: 'bread', dur: 7.5, p: { on: 1 } },
  { at: '灯台放在南侧', set: 'lamps', dur: 8, p: { on: 1 } },
  { at: '金坛放在幔子的前面', set: 'incense', dur: 7.5, p: { on: 1 } },
  { at: '帐幕的门口挂上了门帘', set: 'door', dur: 7, p: { on: 1 } },
  { at: '门外是献祭的坛', set: 'burn', dur: 7.5, p: { on: 1 } },
  { at: '会幕和坛之间放着水盆', set: 'fill', dur: 7, p: { on: 1 } },
  { at: '用盆里的水「洗手洗脚」', set: 'hands', dur: 8, p: { on: 1 } },
  { at: '四围的院子立起来', set: 'court', dur: 8.5, p: { on: 1 } },
  { at: '「云彩遮盖了会幕」', set: 'cloud', dur: 8.5, p: { on: 1 } },
  { at: '耶和华的荣光充满了帐幕', set: 'glory', dur: 8.5, p: { on: 1 } },
  { at: '「摩西不能进会幕」', set: 'halt', dur: 8.5, p: { on: 1 } },
  { at: '「他们就起程」', set: 'rise', dur: 9, p: { on: 1 } },
  { at: '云彩不升起，他们就不走', set: 'wait', dur: 9, p: { on: 1 } },
  { at: '白天，云彩停在帐幕上面', set: 'byday', dur: 7.5, p: { on: 1 } },
  { at: '到了夜里', set: 'bynight', dur: 8.5, p: { on: 1 } },
  { at: '以色列全家都亲眼看见', set: 'bush', dur: 10, p: { on: 1 } },
  { at: '《出埃及记》到这里结束', set: 'road', dur: 11, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, seg, sky } = K, T = tabernacle(K), C = calfProps(K), P9 = riteProps(K), laver = P9.basin, { column } = pillarProps(K);
  const { altar, ark, bowl, cloud, court, courtView, day, earth, fade, far, folk, frontView, glow, hanging, holy, incense, lampstand, longTent, moses, near, one, outline, pot, quad, screenAt, shape, shrine, shrub, sun, table, veilAt, vest, view } = T;
  /** 刚开始的一小截先不画（太窄的帘子画不出来） */
  const some = (k) => (k < 0.06 ? 0 : cl(k));
  const land = (y = 120, d = 0.4, c = '#33293a') => { day(d); far(y - 10, 0.75); earth(y, c, SAND, 0.6); };
  const crew = (list, r = 5) => { for (const [x, y] of list) light(x, y, r, LAMP, 1); };
  /** 月亮：lit 1 满月；0.07 初一的一线月牙 */
  const moonAt = (x, y, r, lit, a = 1) => fade(a, () => { glow(x, y, r * (2.4 + 1.2 * lit), 0.16 + 0.26 * lit, '236,226,190'); if (lit < 1) { ell(x, y, r, r); fill('rgba(30,42,78,0.55)'); } g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2); const c = 1 - 2 * lit; g.ellipse(x, y, Math.abs(c) * r, r, 0, Math.PI / 2, -Math.PI / 2, c > 0); g.closePath(); fill('#f1e6bf'); });
  /** 油角倒着，油一滴滴落到 (x, y)；h 角口多高 */
  const oil = (x, y, h, now, a = 1) => fade(a, () => { P9.oilHorn(x + 2, y - h - 4, 0.5, 1); for (let n = 0; n < 5; n++) { const q = (now * 0.9 + n / 5) % 1; ell(x, y - h + 4 + q * (h - 4), 2, 3.4); fill(`rgba(${OIL},${1 - q * 0.4})`); } });
  const ripple = (x, y, w, now, a = 1) => { for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ell(x, y, w * q, w * q * 0.28); ink(WATER, a * (1 - q), 1.3); } };
  /** 帐幕四周的营地，中间空着；up 1 立着 → 0 收了 */
  const camp = (y0, k = 1, lit = 0.8, up = 1) => { if (up < 0.05) return; for (let r = 0; r < 5; r++) for (let n = 0; n < 15; n++) { const z = 0.42 + r * 0.17, x = -430 + n * 92 + (r % 2) * 44 + RND[n + r * 20] * 12, y = y0 + r * r * 5.4 + r * 13; if (Math.abs(x - 200) < 104 + r * 8) continue; at(x, y, 0, () => { g.scale(1, up); longTent(0, 0, z * k, lit, 1); }); } };
  /** 荣光：从最里间涨出来，充满整个帐幕，再溢出来 */
  const glory = (V, q) => { if (q <= 0) return; const [x, y] = V(5, 5, 3), k = V.k; g.save(); path([V(0, 0, 0), V(30, 0, 0), V(30, 10, 0), V(30, 10, 10), V(0, 10, 10), V(0, 0, 10)]); g.closePath(); g.clip(); const G = g.createRadialGradient(x, y, 2, x, y, k * (4 + 34 * q)); G.addColorStop(0, `rgba(${CORE},${0.98 * cl(q * 3)})`); G.addColorStop(0.6, `rgba(255,214,140,${0.85 * q})`); G.addColorStop(1, `rgba(${FIRE},0)`); g.fillStyle = G; g.fillRect(L - 300, -300, R - L + 600, 900); g.restore(); glow(...V(15, 5, 5), k * 26, 0.75 * q, GOLD); glow(...V(15, 5, 5), k * 14, 0.6 * q, CORE); };
  /** 帐幕里面：包金的板墙和横闩，地面从 y 开始；lit 屋里多亮 */
  const room = (y, lit) => { g.fillStyle = '#17121f'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) { const x = n * 52; quad([[x, y], [x + 50, y], [x + 50, -60], [x, -60]], n % 2 ? '#6b4a24' : '#7a5529', GOLD, 0.35 + 0.3 * lit, 1.1); } for (const v of [50, 124]) { seg(L, y - v, R, y - v, '70,44,18', 1, 7); seg(L, y - v, R, y - v, GOLD, 0.5 + 0.3 * lit, 4); } g.fillStyle = `rgba(14,10,24,${0.62 * (1 - lit)})`; g.fillRect(L - 300, -300, R - L + 600, 900); quad([[L - 60, y], [R + 60, y], [R + 60, 420], [L - 60, 420]], '#2a2130', SAND, 0.5, 1.2); };
  /** 坛上的烟 */
  const plume = (x, y, h, w, now, q) => { for (let n = 0; n < 8; n++) { g.beginPath(); for (let m = 0; m <= 24; m++) { const u = (m / 24) * q; g.lineTo(x + (n - 3.5) * (w * 0.4 + u * w) + Math.sin(u * 8 + now * 1.1 + n * 1.9) * w * u, y - u * h); } ink(n % 2 ? '206,196,210' : PALE, 0.5 * q, 1.7); } };

  return {
    plan: ({ s, now }) => {
      // 初一：一线月牙。空地上先亮起金线的样子，做好的东西还堆在旁边
      sky(1); dawn(0.12); far(136, 0.6); earth(140, '#2c2539', SAND, 0.6); C.sinai(70, 142, 120, 88, now, { cloud: 1, fire: 0.3 }); moonAt(306, 56, 15, 0.07, ramp(s, 0, 1.4)); const q = ramp(s, 1.2, 5.6), V = view({ x: 214, y: 214, k: 7 }); quad([V(-1, -1), V(31, -1), V(31, 11), V(-1, 11)], 'rgba(18,16,32,0.45)', SAND, 0.4, 1); g.save(); g.beginPath(); g.rect(L - 10, 262 - q * 170, R - L + 20, 300); g.clip(); outline(V, 1); g.restore(); glow(...V(15, 5, 5), 130, 0.35 * q, OIL); for (let n = 0; n < 7; n++) quad([[24, 270 - n * 4], [116, 266 - n * 4], [116, 262 - n * 4], [24, 266 - n * 4]], n % 2 ? '#b98a3a' : '#8a6428', GOLD, 1, 0.9); for (const [x, c, l] of [[318, '#8c332c', '240,134,108'], [352, '#a49d94', LINEN]]) { quad([[x - 26, 250], [x + 20, 248], [x + 20, 266], [x - 26, 268]], c, l, 1, 1.2); ell(x + 20, 257, 4, 9); fill(c); ink(l, 1, 1.2); } moses(78, 224, 1.7);
    },
    inside: ({ s, now }) => {
      // 金线的样子里，一件件东西先以影子的样子归位
      sky(1); dawn(0.12); far(110, 0.5); earth(118, '#2c2539', SAND, 0.5); const V = view({ x: 204, y: 214, k: 10.4 }), I = (n, f) => { const k = ramp(s, 0.2 + n * 1.05, 1.3 + n * 1.05); if (k > 0) fade(0.92 * k, f); }; quad([V(0, 0), V(30, 0), V(30, 10), V(0, 10)], 'rgba(18,16,32,0.5)'); outline(V, 0.75); I(0, () => ark(V, 5, 5, now, { turn: 1 })); if (s > 1.2) I(1, () => veilAt(V, ramp(s, 1.2, 2.4), now)); I(4, () => incense(V, 13.5, 5, now, { poles: 0, smoke: 0 })); I(2, () => table(V, 21.5, 8, now, { poles: 0 })); I(3, () => lampstand(V, 21.5, 1.8, now, { lit: 7 * ramp(s, 3.6, 4.6) })); if (s > 5.4) I(5, () => screenAt(V, ramp(s, 5.4, 6.8), now));
    },
    outside: ({ s, now }) => {
      // 从上面看：帐幕前面是水盆，再前面是坛，最后院子围起来
      day(0.3); far(76, 0.6); earth(84, '#33293a', SAND, 0.6); const V = courtView({ y: 190, k: 2.9 }), a = ramp(s, 0.2, 1.4), b = ramp(s, 1.4, 2.6), c = ramp(s, 2.8, 6.8); court(V, now, { north: some(c * 2.4), west: some(c * 2.4), east: some(c * 2.4 - 1), gate: some(c * 2.4 - 1.4), south: some(c * 2.4 - 1), inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); fade(b, () => laver(V, 61, 25, now, {})); fade(a, () => altar(V, 76, 25, now, { poles: 0 })); } }); for (const [k, X] of [[a, 76], [b, 61]]) if (k > 0) glow(...V(X, 25, 1), 34, 0.6 * k * (1 - ramp(s, 3, 5)), OIL);
    },
    oil: ({ s, now }) => {
      // 摩西拿着油角从门口一路往里走，抹过的一件件亮起来
      sky(0.9); dawn(0.12); earth(110, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 212, k: 10.6 }), q = cl(s / 6.6), X = lerp(29, 4, q); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0, table: 1, lamps: 0, incense: 1 }); lampstand(V, 22, 1.8, now, { lit: 0 }); for (const [x, y] of [[21.8, 1.8], [22, 8], [13.5, 5], [5, 5]]) { const k = cl((x - X) / 3 + 0.4); if (k > 0) { glow(...V(x, y, 2), 54, 0.75 * k, OIL); const [u, v] = V(x, y, 0); ell(u, v, 26, 7); ink(OIL, 0.8 * k, 1.3); } } glow(...V(15, 5, 6), 170, 0.45 * ramp(s, 6, 7.6), OIL); const [mx, my] = V(X, -2.2, 0); if (s < 6.8) oil(mx - 24, my - 4, 34, now); moses(mx + 16, my - 14, 1.6);
    },
    oilout: ({ s, now }) => {
      // 油先滴在坛上，再滴在盆上，两件先后亮起来
      land(120, 0.42); shrine(frontView({ x: 66, y: 146, k: 5.6 }), now, { screen: 1 }); const a = ramp(s, 0.4, 2.8), b = ramp(s, 3.6, 5.6), V = near({ x: 118, y: 250, k: 20 }), W = near({ x: 288, y: 252, k: 32 }); glow(130, 200, 130, 0.8 * a, OIL); altar(V, 0, 0, now, { poles: 0 }); laver(W, 0, 0, now, {}); glow(288, 200, 90, 0.75 * b, OIL); for (const [x, y, w, k] of [[122, 254, 74, a], [288, 254, 52, b]]) { ell(x, y, w, w * 0.16); ink(OIL, 0.9 * k, 1.6); } const m = ramp(s, 2.9, 3.6), x = lerp(130, 288, m); if (s < 6 && (m <= 0 || m >= 1)) oil(x, 180, 34, now); moses(x + 52, 132, 1.6);
    },
    bathe: ({ s, now }) => {
      // 会幕门口：摩西举着水罐，水从一个个人身上淋下来
      land(110, 0.42); shrine(frontView({ x: 312, y: 176, k: 9.4 }), now, { screen: 1 }); const P = [[196, 214, 8.6], [146, 232, 6], [108, 220, 6], [66, 236, 6], [30, 222, 6]], q = cl(s / 6.2) * 5, i0 = Math.min(4, Math.floor(q)); P.forEach(([x, y, r], n) => { const k = cl(q - n), on = k > 0 && k < 1; if (q > n) { ell(x, y + 20, 26, 6); fill('rgba(70,120,190,0.45)'); ripple(x, y + 20, 30, now + n, 0.9); } if (on && q - i0 > 0.2) { P9.stream(x + 30, y - 54, x + 2, y - 4, WATER, 3.4, now + 1); for (let m = 0; m < 9; m++) { const u = (now * 1.2 + m / 9) % 1, z = (m - 4) / 4; ell(x + z * 24 * u, y - Math.sin(u * 2.6) * 13 + u * 20, 1.4, 1.8); fill(`rgba(206,230,255,${1 - u})`); } } if (k > 0) glow(x, y, 34, 0.5 * k, WATER); one(x, y, AARON, r, 1, now); if (k >= 1) for (let m = 0; m < 4; m++) { const u = (now * 0.5 + m / 4 + n * 0.2) % 1; ell(x + (m - 1.5) * 5, y + 6 + u * 14, 1.3, 2); fill(`rgba(200,226,255,${1 - u})`); } }); const i = Math.min(4, Math.floor(q)), u = ease(cl((q - i) * 5)), a = P[Math.max(0, i - 1)], b = P[i], mx = lerp(a[0], b[0], u), my = lerp(a[1], b[1], u); if (q < 4.98) { at(mx + 40, my - 56, -1.75, () => pot(0, 13, 38)); moses(mx + 76, my - 60, 1.6); } else moses(250, 226, 1.6);
    },
    anoint: ({ s, now }) => {
      // 左边是挂着的圣衣；右边油倒在亚伦的光上，慢慢涨成一大团金色
      land(120, 0.4); const q = ramp(s, 2, 6.4); glow(96, 170, 110, 0.55 * ramp(s, 0, 2), GOLD); vest(84, 92, 0.94, now, {}); const X = 296, Y = 222; glow(X, Y, 40 + 100 * q, 0.75 * q, OIL); one(X, Y, AARON, 11 + 3 * q, 1, now); if (s > 1 && s < 6.8) oil(X, Y - 12, 62, now); moses(356, s > 6.8 ? 200 : 146, 1.7);
    },
    ages: ({ s, now }) => {
      // 一代一代往远处传：每一排接过前一排的光；两边是叠好的内袍
      sky(0.9); dawn(0.3); far(108, 0.7); earth(118, '#33293a', SAND, 0.6); const N = (r) => (r ? 4 + r : 1), X = (r, m) => { const z = 0.77 ** r; return 200 + (r ? (m - (N(r) - 1) / 2 + (r % 2 ? 0.22 : -0.22)) * (r > 4 ? 92 : 80) * z + (RND[r * 13 + m] - 0.5) * 40 * z : 0); }; for (let r = 7; r >= 0; r--) { const z = 0.77 ** r, y = 126 + 124 * z + (r ? (RND[r + 700] - 0.5) * 6 : 0), k = ramp(s, r * 0.74, r * 0.74 + 1.1), n = N(r); for (let m = 0; m < n; m++) { const x = X(r, m); if (k > 0) glow(x, y, 19 * z + 3, 0.42 * k, OIL); one(x, y, AARON, (r ? 7.4 : 10) * Math.max(0.24, z), 0.25 + 0.75 * k, now); } if (k > 0 && k < 1 && r) { const zp = 0.77 ** (r - 1); for (let m = 0; m < n; m++) light(lerp(X(r - 1, Math.min(N(r - 1) - 1, m)), X(r, m), k), lerp(122 + 128 * zp, y, k) - Math.sin(k * Math.PI) * 14, 3, OIL, 1); } } for (const [x, h] of [[42, 3], [358, 3]]) { quad([[x - 40, 266], [x - 34, 254], [x + 42, 254], [x + 38, 266]], '#4b3f34', SAND, 0.9, 1.1); for (let n = 0; n < h; n++) { const y = 260 - n * 11; quad([[x - 28, y], [x + 28, y], [x + 28, y - 9], [x - 28, y - 9]], '#a49d94', LINEN, 1, 1.2); quad([[x - 28, y - 9], [x + 28, y - 9], [x + 32, y - 14], [x - 23, y - 14]], '#c2bbb0', LINEN, 1, 1); seg(x - 26, y - 4.5, x + 26, y - 4.5, '72,70,92', 0.6, 1); } }
    },
    year: ({ s, now }) => {
      // 离开埃及那夜是满月；十二次满月过去，第二年的一线月牙升起，帐幕立在旷野里
      sky(1); dawn(0.12); far(150, 0.6); earth(158, '#2c2539', SAND, 0.6); for (const [x, w, h] of [[-40, 44, 54], [18, 32, 40], [56, 20, 25]]) { quad([[x - w, 158], [x, 158 - h], [x + w * 0.3, 158]], '#4a3a40', SAND, 0.8, 1); quad([[x + w * 0.3, 158], [x, 158 - h], [x + w, 158]], '#30283a', SAND, 0.8, 1); } const P = (t) => [lerp(40, 330, t), 118 - Math.sin(t * Math.PI) * 68], q = cl(s / 5.4) * 12; for (let n = 0; n < 12; n++) { const k = cl(q - n); if (k > 0) moonAt(...P(n / 12), 7.4, 1, k * (q > n + 1 ? 0.75 : 1)); if (q > n + 0.5 && n < 11) moonAt(...P((n + 0.5) / 12), 4.4, 0.1, ramp(q, n + 0.5, n + 0.8)); } const m = ramp(s, 5.4, 6.8); if (m > 0) moonAt(346, 66, 15, 0.07, m); const Q = (t) => [lerp(66, 226, t) + Math.sin(t * 9) * 5, 196 + Math.sin(t * 7) * 14]; T.prints(Q, cl(s / 5.6), LAMP, 1.4, 0.03); if (s < 6.4) for (let n = 0; n < 9; n++) { const [x, y] = Q(Math.max(0, cl(s / 5.6) - n * 0.03)); folk(x, y - 6, 1, 3); } const V = view({ x: 308, y: 226, k: 4.6 }); if (s > 4.8) { glow(...V(15, 5, 4), 90, 0.5 * ramp(s, 6, 8), GOLD); fade(ramp(s, 5.2, 7), () => shrine(V, now, { screen: 1 })); }
    },
    raise: ({ s, now }) => {
      // 银座先排好，板一块块竖起来，横闩穿过去，门口的柱子立起来
      land(112, 0.42); const V = view({ x: 206, y: 206, k: 9.2 }), b = ramp(s, 0.1, 1.6), sv = (X, Y) => { const [x, y] = V(X, Y, 0), [, z] = V(X, Y, 0.9); quad([[x - 3.4, y], [x + 3.4, y], [x + 2.6, z], [x - 2.6, z]], '#707c96', SILVER, 1, 0.9); }; quad([V(-0.6, -0.6), V(30.6, -0.6), V(30.6, 10.6), V(-0.6, 10.6)], 'rgba(18,16,32,0.5)'); if (s < 3.4) { for (let n = 0; n < 40 * b; n++) sv(n * 0.75 + 0.4, 10); for (let n = 0; n < 14 * b; n++) sv(0, n * 0.72 + 0.3); } shrine(V, now, { north: 20 * cl((s - 1.6) / 1.4), west: 8 * cl((s - 2.6) / 0.9), south: 20 * cl((s - 3.4) / 1.9), bars: 2 * ramp(s, 5.4, 7), linen: 0, goat: 0, ram: 0, hide: 0 }); if (s < 5.3) for (let n = 0; n < 40 * b; n++) if (n / 2 >= 20 * cl((s - 3.4) / 1.9) - 0.5) sv(n * 0.75 + 0.4, 0); if (s > 6.4) for (const Y of [0.4, 2.7, 5, 7.3, 9.6]) T.pillar(V, 30.2, Y, 10, { base: 'bronze', a: ramp(s, 6.4, 7.6) }); const u = s < 3.4 ? cl(s / 3.4) : cl((s - 3.4) / 1.9), [hx, hy] = V(30 * u, -2.4, 0); crew(s < 5.4 ? [[hx, hy], [hx + 16, hy + 5]] : [V(-2.4, 0), V(31, -3)], 6); moses(352, 240, 1.7);
    },
    spread: ({ s, now }) => {
      // 一层层铺上去：细麻、山羊毛、红公羊皮、最外面的皮料
      land(112, 0.45); const V = view({ x: 206, y: 206, k: 9.2 }), q = (n) => ramp(s, 0.1 + n * 1.7, 1.8 + n * 1.7), i = Math.max(0, Math.min(3, Math.floor((s - 0.1) / 1.7))), k = q(i); shrine(V, now, { linen: q(0), goat: q(1), ram: q(2), hide: q(3) }); if (s < 7) for (const Y of [-1.6, 11.4]) light(...V(31 - 32 * k, Y, Y < 0 ? 4 : 11.4), 6, LAMP, 1); else crew([V(4, -3.4), V(12, -4), V(20, -3.4)], 6); moses(352, 244, 1.7);
    },
    tablets: ({ s, now }) => {
      // 两块石版慢慢放进敞开的柜里；穿上杠；金盖子合上
      sky(1); dawn(0.14); earth(150, '#2a2236', SAND, 0.5); glow(196, 190, 190, 0.35, GOLD); const V = near({ x: 194, y: 250, k: 50 }), q = ramp(s, 0.5, 3.6), co = ramp(s, 5, 7.2), e = (1 - ramp(s, 3.8, 5)) * -3, rod = (d) => { const a = V(-2.4 + e, d, 0.35), b = V(2.4 + e, d, 0.35); seg(...a, ...b, '46,28,20', 1, 8.6); seg(...a, ...b, GOLD, 1, 6); return a; }, slide = s > 3.8 && s < 5; if (slide) rod(0.95); ark(V, 0, 0, now, { open: 1, cover: co, poles: s >= 5 ? 1 : 0, shine: 0.3 + 0.7 * co }); if (q < 1) { const a = V(-1.12, -0.62, 1.5), b = V(1.12, -0.62, 1.5); g.save(); path([[L - 9, -200], [R + 9, -200], [R + 9, b[1]], b, a, [L - 9, a[1]]]); g.closePath(); g.clip(); for (const d of [-1, 1]) C.slab(200 + d * 29, lerp(62, a[1] + 36, q) + d * 5 * (1 - q), 0.9, { tilt: d * 0.05, lit: 1, face: d < 0 ? 0 : 1 }); g.restore(); if (q < 0.6) glow(200, lerp(74, a[1], q), 80, 0.3, OIL); } if (slide) { const a = rod(-0.95); light(a[0] - 8, a[1], 7, LAMP, 1); } moses(350, s < 4 ? lerp(96, 176, ramp(s, 1, 4)) : 176, 1.8);
    },
    veil: ({ s, now }) => {
      // 从门口往里看：柜在最里面发着光，绣着翅膀的幔子放下来，把它遮住
      g.fillStyle = '#15111d'; g.fillRect(L - 300, -300, R - L + 600, 900); const a = ramp(s, 0, 2.4), k = ramp(s, 2.6, 6.2), x0 = 66, x1 = 334, top = 34, bot = 214; for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const f = (u) => 200 + e * (134 + u * u * 5.2), y = (u) => bot + u * u * 2.1, z = (u) => top - u * u * 1.4; quad([[f(n), y(n)], [f(n + 1), y(n + 1)], [f(n + 1), z(n + 1)], [f(n), z(n)]], n % 2 ? '#6b4a24' : '#7f592b', GOLD, 0.7, 1.1); } quad([[x0, bot], [x1, bot], [x1 + 400, 420], [x0 - 400, 420]], '#2a2130', SAND, 0.5, 1.2); for (let n = 0; n < 6; n++) quad([[x0 + n * 44.7, bot - 22], [x0 + (n + 1) * 44.7, bot - 22], [x0 + (n + 1) * 44.7, top], [x0 + n * 44.7, top]], n % 2 ? '#4e371f' : '#583f23', GOLD, 0.4, 1); glow(200, 160, 170, 0.6 * (1 - 0.6 * k), CORE); const V = near({ x: 196, y: lerp(262, 206, a), k: lerp(48, 29, a) }); ark(V, 0, 0, now, {}); if (a < 1) crew([V(-2.5, -0.95, 0.4), V(2.5, -0.95, 0.4)], 7); if (k > 0) { g.save(); g.beginPath(); g.rect(x0, top, x1 - x0, 178 * ease(k) + 4); g.clip(); hanging((u, v) => [x0 + u * 26.8, top + v * 18.4], 10, 9.6, { wings: 1, now, line: 1, s: 1.5 }); g.restore(); glow(200, 150, 130, 0.3 * k, OIL); } for (const x of [x0 + 4, 155, 245, x1 - 4]) { if (a < 1 && x > 100 && x < 300) continue; seg(x, top - 6, x, bot + 4, '70,44,18', 1, 8.4); seg(x, top - 6, x, bot + 4, GOLD, 1, 5.6); quad([[x - 8, bot + 8], [x + 8, bot + 8], [x + 5, bot - 5], [x - 5, bot - 5]], '#707c96', SILVER, 1, 1); } seg(x0 - 6, top - 3, x1 + 6, top - 3, GOLD, 1, 4); if (s > 2.6) moses(346, 246, 1.8);
    },
    bread: ({ s, now }) => {
      // 桌子靠着金板墙，左边是幔子；饼一个个叠成两排
      room(176, 0.3); hanging((u, v) => [-64 + u * 12, -40 + v * 24], 10, 9.4, { wings: 1, now, line: 0.7, s: 1.1 }); const V = near({ x: 214, y: 256, k: 74 }), z = cl(s / 6.2) * 12.2, n = Math.floor(z); table(V, 0, 0, now, { bread: Math.min(12, n), poles: 0 }); glow(214, 120, 150, 0.4 * ramp(s, 5.6, 7), OIL); if (n < 12) { const [x, y] = V(n % 12 < 6 ? -0.45 : 0.45, -0.1, 1.7 + (n % 6) * 0.14); moses(x + 44, y - 36 + (z % 1) * 12, 1.6); } else moses(352, 196, 1.8);
    },
    lamps: ({ s, now }) => {
      // 灯一盏盏点上，屋里一点点亮起来；对面的桌子也被照见
      const q = cl((s - 0.4) / 6) * 7.05; room(176, 0.08 + 0.9 * (q / 7)); fade(0.35 + 0.65 * cl(q / 7), () => table(near({ x: 66, y: 208, k: 42 }), 0, 0, now, { poles: 0 })); const V = near({ x: 232, y: 262, k: 60 }); glow(232, 110, 190, 0.7 * cl(q / 7), GOLD); lampstand(V, 0, 0, now, { lit: Math.floor(q) }); if (q < 7) { const x = 232 + (Math.floor(q) - 3) * 24; light(x + 9, 60, 5, OIL, 1); moses(x + 28, 56, 1.5); } else moses(354, 216, 1.8);
    },
    incense: ({ s, now }) => {
      // 金坛在幔子前面，香点着了，烟一缕缕往上，贴着幔子散开
      g.fillStyle = '#17121f'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) quad([[n * 52, 190], [n * 52 + 50, 190], [n * 52 + 50, -60], [n * 52, -60]], n % 2 ? '#6b4a24' : '#7a5529', GOLD, 0.4, 1.1); hanging((u, v) => [30 + u * 34, -34 + v * 24], 10, 9.3, { wings: 1, now, line: 0.9, s: 1.7 }); g.fillStyle = 'rgba(16,12,28,0.5)'; g.fillRect(L - 300, -300, R - L + 600, 900); quad([[L - 60, 190], [R + 60, 190], [R + 60, 420], [L - 60, 420]], '#2a2130', SAND, 0.5, 1.2); const V = near({ x: 194, y: 262, k: 62 }), q = ramp(s, 1, 6.2), [x, y] = V(0, 0, 1.95); glow(x, y - 20, 150, 0.5 * q, OIL); incense(V, 0, 0, now, { poles: 0, smoke: Math.max(0.01, q) }); for (let n = 0; n < 9; n++) { g.beginPath(); for (let m = 0; m <= 26 * q; m++) { const u = m / 26; g.lineTo(x + (n - 4) * (3 + u * 27) + Math.sin(u * 7 + now * 0.9 + n * 1.7) * 13 * u, y - u * 172); } ink(n % 2 ? '236,226,214' : LAMP, 0.6, 1.4); } moses(s < 1.4 ? 250 : 338, s < 1.4 ? 118 : 206, 1.8);
    },
    door: ({ s, now }) => {
      // 里面的灯光从门口透出来，门帘放下，光留在里面
      land(120, 0.45); const V = frontView({ x: 206, y: 240, k: 16.4 }), q = ramp(s, 0.6, 5.2), [x, y] = V(29.5, 5, 0); shrine(V, now, {}); glow(...V(29.5, 5, 5), 100, 0.75 * (1 - 0.65 * q), OIL); lampstand(near({ x, y, k: 25 }), 0, 0, now, { lit: 7 }); screenAt(V, Math.max(0.03, q), now); crew(q < 1 ? [V(30.4, 0, 10.4 - 9.4 * q), V(30.4, 10, 10.4 - 9.4 * q)] : [V(33, 1, 0), V(33, 9, 0)], 6); moses(356, 244, 1.8);
    },
    burn: ({ s, now }) => {
      // 坛上的火旺起来，烟往上升；一盆细面也放上去
      land(118, 0.42); shrine(frontView({ x: 80, y: 172, k: 8.6 }), now, { screen: 1 }); const V = near({ x: 214, y: 254, k: 24 }), q = ramp(s, 0.2, 2.6), b = ramp(s, 3.2, 5), [x, y] = V(0, 0, 3.2); plume(x, y - 26, 180, 15, now, q); altar(V, 0, 0, now, { poles: 0, fire: q }); if (s > 2.8) { const h = [lerp(350, x + 6, b), lerp(176, y - 2, b) - Math.sin(b * Math.PI) * 26]; if (b < 1) { bowl(...h, 0.4, 1, '238,226,196'); one(h[0] + 26, h[1] - 6, AARON, 7, 1, now); } else for (let n = 0; n < 14; n++) { const u = (now * 0.5 + RND[n]) % 1; ell(x + (RND[n + 20] - 0.5) * 60 * (1 - u * 0.4), y - 10 - u * 80, 1.7, 1.7); fill(`rgba(255,236,190,${1 - u})`); } } moses(346, 226, 1.8); if (b >= 1 || s < 2.8) one(312, 244, AARON, 7.4, 1, now);
    },
    fill: ({ s, now }) => {
      // 一罐罐水倒进铜盆，水面涨起来，映出天光
      land(118, 0.45); shrine(frontView({ x: 58, y: 160, k: 7 }), now, { screen: 1 }); altar(near({ x: 344, y: 170, k: 9 }), 0, 0, now, { poles: 0, fire: 0.7 }); const V = near({ x: 200, y: 262, k: 52 }), q = ramp(s, 0.6, 5.4), Y = 262 - 52 * 2.2, w = 52 * 1.4; laver(V, 0, 0, now, { water: 0 }); if (s > 0.6) { g.save(); ell(200, Y, w - 2.5, 52 * 0.42 - 2); g.clip(); ell(200, Y + 16 * (1 - q), w * (0.7 + 0.3 * q), 21 * (0.6 + 0.4 * q)); fill('#2f64a4'); ink(WATER, 1, 1.6); for (const [x, y] of [[-34, -4], [10, 6], [38, -5], [-8, -10]]) seg(200 + x - 9, Y + y + 6 * (1 - q), 200 + x + 9, Y + y + 6 * (1 - q), '220,236,255', 0.75 * q, 1.4); g.restore(); } if (s < 5.6) for (const e of [-1, 1]) { const x = 200 + e * 66, y = Y - 52; at(x, y, -e * 1.9, () => pot(0, 12, 34)); light(x + e * 20, y - 8, 7, LAMP, 1); if (s > 0.4) { P9.stream(x - e * 16, y + 4, x - e * 34, Y + 6, WATER, 5, now + 1 + e); ripple(x - e * 34, Y + 6, 20, now + e, 0.9); } } else { crew([[104, 240], [298, 240]], 6.4); glow(200, Y, 90, 0.4, WATER); } moses(344, 236, 1.7);
    },
    hands: ({ s, now }) => {
      // 围着铜盆洗过，再一个个往会幕走，后面留下湿脚印
      land(118, 0.45); shrine(frontView({ x: 84, y: 182, k: 10 }), now, { screen: 1 }); laver(near({ x: 274, y: 236, k: 32 }), 0, 0, now, {}); const Y = 166, P = [[218, 176], [334, 178], [212, 214], [340, 216], [364, 196], [274, 258]]; if (s < 5) { ripple(262, Y, 30, now, 0.9); ripple(290, Y + 3, 24, now + 0.5, 0.8); } P.forEach(([x, y], n) => { const go = ramp(s, 3.2 + n * 0.45, 6 + n * 0.45), dip = Math.max(0, Math.sin(s * 2.4 + n * 1.1)) * (1 - go), X = lerp(x, 274, 0.34 * dip), Z = lerp(y, 172, 0.3 * dip), ex = [150, 118, 176, 134, 196, 158][n], ey = [196, 212, 214, 232, 236, 252][n], u = lerp(X, ex, go), v = lerp(Z, ey, go); if (go > 0.1) for (let m = 0; m < 6; m++) { const t = m / 6; if (t < go) { ell(lerp(x, ex, t), lerp(y, ey, t) + 11, 3, 1.4); fill(`rgba(${WATER},0.7)`); } } for (let m = 0; m < 5; m++) { const t = (now * 0.9 + m / 5 + n * 0.3) % 1; ell(u + (m - 2) * 5, v + 6 + t * 15, 1.4, 2.4); fill(`rgba(206,230,255,${(1 - t) * (go < 1 ? 1 : 0.5)})`); } if (n) one(u, v, AARON, n === 1 ? 8.4 : 6, 1, now); else moses(u, v, 1.7); });
    },
    court: ({ s, now }) => {
      // 院子一边边围起来，大门的帘子最后挂上；工程完成，摩西站在门外
      day(0.62); far(72, 0.7); earth(80, '#3a2f3d', SAND, 0.6); const q = cl(s / 6.4), V = view({ x: 192, y: 178, k: lerp(3.3, 2.9, ramp(s, 0, 7)), ox: 50, oy: 25, ax: 0.8, ay: 0.32, bx: 0.8, by: 0.5 }); court(V, now, { north: some(q * 4), west: some(q * 4 - 0.8), south: some(q * 4 - 1.6), east: some(q * 4 - 2.4), gate: some(q * 4 - 3), inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); laver(V, 61, 25, now, {}); altar(V, 76, 25, now, { poles: 0, fire: 0.8 }); } }); glow(...V(50, 25, 4), 210, 0.4 * ramp(s, 6.4, 8), OIL); const [x, y] = V(112, 25, 0); moses(Math.min(x, 366), y, 1.6);
    },
    cloud: ({ s, now }) => {
      // 云从高处下来，慢慢盖住会幕
      day(0.4); far(112, 0.7); earth(120, '#33293a', SAND, 0.6); const V = view({ x: 206, y: 216, k: 8.4 }), q = ramp(s, 0.2, 6.2), [x, y] = V(15, 5, 10); shrine(V, now, { screen: 1 }); cloud(x, lerp(-46, y + 8, q), lerp(90, 176, q), lerp(26, 56, q), now, 0.12 + 0.25 * q, 1, 50, 20); for (let n = 0; n < 5; n++) { const e = n - 2; if (q > 0.6) cloud(x + e * 62, lerp(y - 10, y + 42 + Math.abs(e) * 5 + e * 7, ramp(s, 4, 7.6)), 50, 26, now + n, 0.2, ramp(s, 4, 5.6), 12, 60 + n * 14); } for (let n = 0; n < 46; n++) folk(L + 20 + n * 26.6 + RND[n] * 14, 262 + RND[n + 60] * 20, 1, 3.4); moses(200, 256, 1.6);
    },
    glory: ({ s, now }) => {
      // 看进去：光从最里间涨起来，充满整座帐幕，从每一条缝里透出来
      sky(1); dawn(0.1); earth(116, '#241f34', SAND, 0.4); const V = view({ x: 202, y: 224, k: 10.6 }), q = ramp(s, 0.4, 6.4); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 1, table: 1, lamps: 7, incense: 1, screen: 0 }); cloud(...V(15, 5, 12.5), 170, 24, now, 0.3 + 0.6 * q, 1, 40, 20); glory(V, q); fade(0.26 * q, () => { ark(V, 5, 5, now, { turn: 1, shine: 0 }); table(V, 22, 8, now, { poles: 0 }); incense(V, 13.5, 5, now, { poles: 0, smoke: 0 }); lampstand(V, 22, 1.8, now, { lit: 0 }); }); for (let n = 0; n < 60; n++) { const t = (now * 0.22 + RND[n]) % 1, X = RND[n + 70] * 30; if (q * 30 > X) { ell(...V(X, RND[n + 140] * 10, t * 11), 1.7, 1.7); fill(`rgba(255,250,232,${Math.sin(t * Math.PI) * q})`); } } g.beginPath(); for (let X = 0; X <= 30; X += 1.5) { g.moveTo(...V(X, 0, 0.6)); g.lineTo(...V(X, 0, 10)); } ink('255,246,214', 0.55 * q, 1.4);
    },
    halt: ({ s, now }) => {
      // 门口的光满得溢出来；摩西走到近处，停下，退后一步
      day(0.2); far(110, 0.6); earth(118, '#2c2539', SAND, 0.6); const V = frontView({ x: 134, y: 234, k: 13.6 }), pu = 0.94 + 0.06 * Math.sin(now * 1.3), [x, y] = V(30, 5, 5); shrine(V, now, { screen: 1 }); for (const [u, v, w, z] of [[-0.3, -0.3, 0, 9.8], [10.3, 10.3, 0, 9.8], [-0.3, 10.3, 9.9, 9.9], [0, 10, 0.1, 0.1]]) { seg(...V(30.3, u, w), ...V(30.3, v, z), FIRE, 0.6, 9); seg(...V(30.3, u, w), ...V(30.3, v, z), CORE, 1, 3.6); } glow(x, y, 190 * pu, 0.85, GOLD); glow(x, y, 96 * pu, 0.75, CORE); cloud(...V(15, 5, 12), 150, 34, now, 0.6, 1, 42, 20); const a = ramp(s, 0.4, 3.6), b = ramp(s, 5, 6.8); T.prints((t) => [lerp(384, 256, t), 256], a, OIL, 1.6, 0.06); moses(lerp(lerp(372, 250, a), 300, b), 240, 2);
    },
    rise: ({ s, now }) => {
      // 云升起来往前去；帐篷收了，约柜抬上肩，长长的队伍跟着动身
      day(0.6); far(104, 0.75); earth(112, '#3a2f3d', SAND, 0.6); const q = ramp(s, 0.2, 4.4), up = 1 - ramp(s, 2, 4.4), go = ramp(s, 3.6, 9); camp(138, 0.9, 0.7, up); const V = view({ x: 200, y: 190, k: 3.6 }); if (up > 0.02) fade(cl(up * 1.6), () => shrine(V, now, { screen: 1 })); for (let n = 0; n < 150; n++) { const x0 = L + RND[n] * (R - L), y0 = 172 + RND[n + 200] * 90, u = cl(go * 1.5 - RND[n + 400] * 0.4), lx = lerp(-400, 330, n / 150), ly = 218 + Math.sin(lx * 0.013) * 18 + (n % 4) * 6; folk(lerp(x0, lx, u) + go * 26, lerp(y0, ly, u) - (u > 0 && u < 1 ? Math.abs(Math.sin(s * 5 + n)) * 2 : 0), 1, 3.2); } if (go > 0) { const W = near({ x: lerp(200, 300, go), y: 218, k: 12 }); fade(cl(go * 4), () => { ark(W, 0, 0, now, {}); crew([W(-2.5, -0.95, 0.4), W(2.5, -0.95, 0.4)], 3.6); }); } moses(lerp(262, 356, go), lerp(214, 222, go), 1.5); cloud(lerp(200, 306, ramp(s, 3, 8.4)), lerp(142, 54, q), lerp(66, 76, q), lerp(18, 25, q), now, 0.25, 1, 34, 20);
    },
    wait: ({ s, now }) => {
      // 云停在帐幕上不动：日头升了又落，升了又落，营地原地不动
      const t = Math.min(s, 8.4) * 0.348, ph = t % 1, d = 0.08 + 0.62 * cl(Math.sin(cl((ph - 0.1) / 0.8) * Math.PI) * 1.6), u = (ph - 0.15) / 0.7; day(d); if (u > 0 && u < 1) sun(lerp(10, 390, u), 104 - Math.sin(u * Math.PI) * 76, 12, now, cl(Math.sin(u * Math.PI) * 3)); else { const v = ((ph + 0.15) % 1) / 0.3; moonAt(lerp(120, 330, v), 60 - Math.sin(v * Math.PI) * 22, 9, 0.35 + t * 0.16, cl(Math.sin(v * Math.PI) * 3)); } far(120, 0.75); earth(128, '#382e3c', SAND, 0.6); camp(150, 0.95, 1 - d * 0.7); shrine(view({ x: 200, y: 214, k: 4.8 }), now, { screen: 1 }); cloud(202, 150, 84, 21, now, 0.2 + 0.5 * (1 - d), 1, 36, 20); for (const [x, y] of [[62, 252], [86, 262], [120, 250], [150, 264], [262, 262], [296, 250], [326, 262], [350, 250]]) folk(x, y, 1, 4); moses(206, 256, 1.5);
    },
    byday: ({ s, now }) => {
      // 天亮了：白云立在帐幕上，太阳照着营地
      const q = ramp(s, 0, 4.4); day(lerp(0.35, 0.95, q)); sun(330, lerp(116, 52, q), 15, now, cl(q * 2)); far(126, 0.8); earth(134, '#43363f', SAND, 0.7); camp(156, 0.95, 0.3); const V = view({ x: 192, y: 222, k: 5.4 }); shrine(V, now, { screen: 1 }); column(...V(15, 5, 9), lerp(40, 158, q), lerp(24, 32, q), now, 0, 1); for (let n = 0; n < 60; n++) folk(L + RND[n] * (R - L), 246 + RND[n + 90] * 36, 1, 3);
    },
    bynight: ({ s, now }) => {
      // 天黑下来，云里透出火，照亮帐幕和一片帐篷
      const q = ramp(s, 0.4, 5.2); day(lerp(0.7, 0, ramp(s, 0, 3.4))); far(130, 0.6); earth(138, '#2a2236', SAND, 0.6); const V = frontView({ x: 206, y: 250, k: 10 }), [x, y] = V(18, 5, 10); camp(160, 1.05, 0.3 + 0.7 * q); glow(200, 268, 190, 0.35 * q, FIRE); glow(x, y - 60, 230, 0.5 * q, FIRE); shrine(V, now, { screen: 1 }); column(x, y - 14, 128, 36, now, q, 1); holy(x, y - 62, 1.05, now, 0.8 * ramp(s, 2.6, 6));
    },
    bush: ({ s, now }) => {
      // 先是荆棘里的火，旁边只有摩西一个；火升高，变成云中的火，四面八方全是看着的人
      const q = ramp(s, 4, 6.4), w = ramp(s, 5.4, 9); sky(1); dawn(0.05); far(134, 0.6); earth(142, '#2a2236', SAND, 0.6); if (q < 1) fade(1 - q, () => { for (const [x, y, k] of [[168, 220, 2.6], [232, 220, 2.6], [186, 216, 3.4], [214, 216, 3.4], [200, 214, 4]]) shrub(x, y, k); }); const V = view({ x: 200, y: 212, k: 4.4 }), top = V(15, 5, 10)[1]; glow(200, 210, 60 + 360 * w, 0.45 * w, FIRE); if (q > 0) { fade(q, () => shrine(V, now, { screen: 1 })); column(200, top - 14, 138 * Math.max(0.2, q), 27, now, 1, q); } holy(200, lerp(206, top - 46, q), 0.95, now, 1); for (let n = 0; n < 700; n++) { const x = L + RND[n] * (R - L), y = 152 + RND[(n * 7 + 31) % 1200] * 132, d = Math.hypot(x - 200, (y - 206) * 2.6), k = cl((w * 720 - d + 60) / 60); if (d < 104 || k <= 0) continue; light(x, y, 2 + (y - 150) * 0.013, n % 3 ? '255,226,186' : LAMP, k); } moses(264, 236, 1.8);
    },
    road: ({ s, now }) => {
      // 最后：夜里的旷野，长长一队光翻过一道道沙丘，中间立着云中的火；天边慢慢亮起一线
      const q = ramp(s, 0, 10.4); sky(1); dawn(lerp(0.04, 0.34, q)); far(118, 0.7); for (const [y, c, h, f] of [[136, '#2b2540', 9, 0.012], [166, '#2a2239', 11, 0.0095], [206, '#251e33', 13, 0.0078]]) { const D = (x) => y + Math.sin(x * f + y) * h; g.beginPath(); g.moveTo(L - 10, 420); for (let x = L - 10; x <= R + 10; x += 12) g.lineTo(x, D(x)); g.lineTo(R + 10, 420); g.closePath(); fill(c); g.beginPath(); for (let x = L - 10; x <= R + 10; x += 12) g.lineTo(x, D(x)); ink(SAND, 0.5, 1.2); } const P = (t) => { const z = 1 - t; return [200 + Math.sin(t * 8.4 + 0.5) * (150 * z + 26) + 40 * t, 132 + 150 * z ** 1.7, 0.36 + 0.9 * z]; }, [cx, cy] = P(lerp(0.27, 0.47, q)), move = now * 0.012; glow(cx, cy - 40, 230, 0.5, FIRE); for (let n = 0; n < 230; n++) { const [x, y, z] = P((n / 230 + move) % 1), o = (RND[n] - 0.5) * 20 * z, by = cl(1 - Math.hypot(x - cx, (y - cy) * 2) / 150); light(x + o, y + (RND[n + 300] - 0.5) * 11 * z - Math.abs(Math.sin(now * 2.4 + n)) * 1.2 * z, 3.1 * z, by > 0.3 ? '255,228,190' : LAMP, 1); } column(cx, cy + 4, 118, 22, now, lerp(1, 0.8, q), 1); holy(cx, cy - 14, 0.8, now, 0.75); const A = near({ x: cx + 38, y: cy + 14, k: 8 }); ark(A, 0, 0, now, {}); crew([A(-2.5, -0.95, 0.4), A(2.5, -0.95, 0.4)], 2.8); moses(cx + 78, cy + 16, 1.2);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
