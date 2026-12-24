// 《出埃及记》第 6 章故事版的画面：耶和华重申应许、百姓听不进去、摩西和亚伦的家谱。
// 光的说法照第 1 章开头：摩西 金加一根牧羊的杖，亚伦 橙，以色列人 蓝白，长老与各家族的首领 稍大的蓝白，法老 大的红加冠，埃及人 红；上帝说话只是荆棘里那团火。埃及在左（西），应许之地在右（东）。
// 这一章另有：亚伯拉罕 金、以撒 蓝白加光圈、雅各 橙金（和创世记一样）；摩西的母亲约基别 与亚伦的妻子以利沙巴 淡紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, FIRE, JACOB, MUD, RED, SAND, STRAW, WOOD, exodusProps } from './exodus-1.js';

const WIFE = '214,190,240', BARK = '150,120,96';
export const BEATS = [
  { at: '现在你要看见', set: 'meet', dur: 6.5, p: { come: 1, give: 0 } },
  { at: '强有力的手逼着放他们走', set: 'gate', dur: 7.5, p: { on: 1 } },
  { at: '至于我的名字耶和华', set: 'fathers', dur: 7.5, p: { on: 1 } },
  { at: '要把迦南地给他们', set: 'canaan', dur: 7, p: { own: 1, enter: 0 } },
  { at: '听见了以色列人的呻吟', set: 'moan', dur: 7, p: { on: 1 } },
  { at: '从埃及人的重担底下领出来', set: 'burden', dur: 7, p: { on: 1 } },
  { at: '用伸出来的膀臂', set: 'redeem', dur: 7.5, p: { on: 1 } },
  { at: '收作我的百姓', set: 'mine', dur: 6.5, p: { on: 1 } },
  { at: '领进那块地', set: 'canaan', dur: 7, p: { own: 1, enter: 1 } },
  { at: '因为喘不过气来', set: 'unheard', dur: 7, p: { on: 1 } },
  { at: '你进去对埃及王法老说', set: 'charge', dur: 6.5, p: { on: 1 } },
  { at: '我又是个嘴唇不灵的人', set: 'lips', dur: 7, p: { on: 1 } },
  { at: '给摩西和他的哥哥亚伦下了命令', set: 'both', dur: 7, p: { on: 1 } },
  { at: '长子流便有四个儿子', set: 'tree', dur: 7, p: { zoom: 0, levi: 0, grand: 0 } },
  { at: '革顺、哥辖、米拉利', set: 'tree', dur: 6.5, p: { zoom: 0.55, levi: 1, grand: 0 } },
  { at: '革顺两个', set: 'tree', dur: 6.5, p: { zoom: 1, levi: 1, grand: 1 } },
  { at: '她给他生了亚伦和摩西', set: 'birth', dur: 7.5, p: { on: 1 } },
  { at: '以斯哈的大儿子叫可拉', set: 'cousins', dur: 6.5, p: { on: 1 } },
  { at: '亚伦娶了以利沙巴', set: 'sons', dur: 6.5, p: { on: 1 } },
  { at: '生了非尼哈', set: 'lamps', dur: 7, p: { on: 1 } },
  { at: '按着他们的队伍', set: 'hosts', dur: 7, p: { on: 1 } },
  { at: '我对你说的一切话', set: 'meet', dur: 6.5, p: { come: 1, give: 1 } },
  { at: '摩西还是那句话', set: 'alone', dur: 7, p: { on: 1 } },
];
const START = {
  meet: { come: 0, give: 0 }, gate: { on: 0 }, fathers: { on: 0 }, canaan: { own: 0, enter: 0 }, moan: { on: 0 }, burden: { on: 0 }, redeem: { on: 0 }, mine: { on: 0 }, unheard: { on: 0 }, charge: { on: 0 }, lips: { on: 0 }, both: { on: 0 },
  tree: { zoom: 0, levi: 0, grand: 0 }, birth: { on: 0 }, cousins: { on: 0 }, sons: { on: 0 }, lamps: { on: 0 }, hosts: { on: 0 }, alone: { on: 0 },
};
const RND = (() => { const r = seeded(8467); return Array.from({ length: 900 }, () => r()); })();
// 围成一圈的人：彼此隔开
const CROWD = (() => { const r = seeded(311), out = []; for (let n = 0; n < 4000 && out.length < 120; n++) { const a = r() * TAU, d = 0.42 + r() * 1.5, x = Math.cos(a) * d * 150, y = Math.sin(a) * d * 40; if (out.every((o) => Math.hypot(o[0] - x, (o[1] - y) * 2.2) > 17)) out.push([x, y]); } return out.sort((a, b) => a[1] - b[1]); })();
// 迦南那块地的边：地上一圈不规则的线（近大远小）
const LAND = [[86, 154], [150, 144], [226, 147], [300, 143], [352, 158], [372, 184], [356, 214], [318, 236], [246, 246], [170, 242], [96, 246], [48, 226], [36, 196], [54, 170]];

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, moon, palm, path, ring, seg, sky } = K;
  const P = exodusProps(K), { babe, boss, box, column, cradle, curve, day, desert, drying, earth, elder, fade, far, foe, folk, glow, hall, holy, home, house, lamp, longTent, moses, one, pharaoh, prints, pylon, pyramid, quad, rock, room, say, shape, sheep, shrub, stack } = P;

  /** 挑重担的人：一点光，肩上一根扁担，两头吊着砖。drop 担子往下掉了多少 */
  const yoke = (x, y, k, drop = 0, a = 1) => fade(a, () => at(x, y + drop, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-34, -7); g.quadraticCurveTo(0, -17, 34, -7); ink(WOOD, 1, 3.2); for (const e of [-1, 1]) { const X = e * 31; path([[X - 11, 16], [X, -9], [X + 11, 16]]); ink(STRAW, 0.9, 1); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(X - 12 + c * 12.4, 10 - r * 7 + 7, 11.8, 6.6, (c + r) % 2 ? '#7a5544' : '#694736', SAND, 0.95, 0.9); } }));
  /** 砖场的底子：天、远处的塔门、晾着的砖、泥坑 */
  const yard = (now, k) => { day(k); far(120, 0.6); pyramid(-150, 124, 0.5); pylon(-40, 126, 0.42); earth(126, '#3a2c36', SAND, 0.55); palm(392, 130, 48, 0.8); palm(470, 132, 54, 0.8); };
  const town = (y) => { for (const [x, w, h] of [[246, 40, 30], [300, 44, 34], [352, 40, 28], [404, 46, 36], [462, 42, 30], [520, 46, 34], [590, 42, 30], [660, 46, 36], [730, 42, 30]]) house(x, y, w, h, 0.8); };
  const dots = (Q, t, c, now, k = 1, n0 = 14) => { for (let n = 0; n < n0; n++) { const u = (n + 0.5) / n0; if (u > t) break; const [x, y] = Q(u); ell(x, y + (n % 2 ? 3 : -1) * k, 3 * k, 1.7 * k); fill(`rgba(${c},${0.55 + 0.35 * Math.sin(now * 2 - n * 0.6)})`); } };

  // ── 家谱的树 ──
  const REU = [68, 150], SIM = [156, 116], LEV = [286, 156], SONS = [[232, 104], [292, 84], [352, 108]], GRAND = [[[206, 66], [238, 58]], [[258, 38], [282, 26], [306, 28], [328, 42]], [[356, 64], [384, 78]]];
  const bough = (x0, y0, x1, y1, a, w) => { if (a <= 0) return; const mx = lerp(x0, x1, 0.3), my = lerp(y0, y1, 0.62); g.beginPath(); for (let t = 0; t <= a + 0.001; t += 0.1) { const u = 1 - t; g.lineTo(u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1); } ink(BARK, 1, w); };
  const kin = (s, t0, now, { levi = 0, grand = 0, dim = 0 } = {}) => {
    far(238, 0.5); earth(246, '#1c2038'); bough(200, 250, 200, 196, 1, 9); for (const e of [-1, 1]) bough(200, 238, 200 + e * 26, 250, 1, 4);
    const fan = (x, y, n0, a, spread, len, up = -Math.PI / 2) => { for (let n = 0; n < n0; n++) { const b = ramp(a * (n0 + 1), n, n + 1.4), t = up + (n - (n0 - 1) / 2) * spread, x1 = x + Math.cos(t) * len * (n % 2 ? 1.16 : 1), y1 = y + Math.sin(t) * len * (n % 2 ? 1.16 : 1); if (b <= 0) continue; bough(x, y, lerp(x, x1, b), lerp(y, y1, b), 1, 1.8); folk(x1, y1, b, 4); } };
    fade(1 - dim * 0.72, () => { const a = ramp(s, t0 + 0.2, t0 + 1.2), b = ramp(s, t0 + 2.4, t0 + 3.4); bough(200, 204, ...REU, a, 4.6); bough(200, 200, ...SIM, b, 4.6); if (a > 0.95) { fan(...REU, 4, ramp(s, t0 + 1.1, t0 + 3), 0.46, 42, -1.95); elder(...REU, 1, 6); } if (b > 0.95) { fan(...SIM, 6, ramp(s, t0 + 3.4, t0 + 6), 0.36, 48, -1.68); elder(...SIM, 1, 6); } });
    bough(200, 206, ...LEV, ramp(levi, 0, 0.3), 5.4); if (levi > 0.29) elder(...LEV, 1, 7);
    SONS.forEach(([x, y], n) => { const a = ramp(levi, 0.3 + n * 0.18, 0.62 + n * 0.18); if (a <= 0) return; bough(...LEV, x, y, a, 3.4); if (a > 0.95) { GRAND[n].forEach(([x1, y1], m) => { const b = ramp(grand, 0.08 + n * 0.22 + m * 0.07, 0.3 + n * 0.22 + m * 0.07); if (b <= 0) return; bough(x, y, lerp(x, x1, b), lerp(y, y1, b), 1, 2); one(x1, y1, LAMP, 4, b, now); }); elder(x, y, 1, 5.4); } });
  };
  /** 镜头：把 (x, y) 放到画面中间，放大 z 倍 */
  const cam = (x, y, z, f) => { g.save(); g.translate(200, 150); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };

  return {
    meet({ s, now, p }) {
      // 埃及的夜里：砖场在左边，摩西走到那团火跟前。后来火里的话一点一点落到他身上，他带着往王宫去
      const v = p.give, X = lerp(292, 316, v); sky(1); far(150, 0.8); pylon(28 - v * 6, 164, lerp(0.42, 0.62, v)); earth(162, '#231f33'); house(-150, 172, 46, 32, 0.6); house(-90, 170, 40, 28, 0.6); palm(112, 170, 46, 0.8); palm(424, 172, 52, 0.8); palm(-200, 174, 50, 0.7); stack(56, 216, 5, 3); stack(38, 236, 3, 2); drying(-300, 196, 9, 3, 1, 0.9);
      const mx = lerp(-10, 226, p.come) - ramp(s, 3.4, 6.2) * 70 * v, my = 222; prints((t) => [lerp(-30, 226, t), 236], p.come, GOLD, 1, 0.06); holy(X, 224, 1.25, now); if (v > 0) { for (let n = 0; n < 26; n++) { const t = (now * 0.34 + RND[n]) % 1, x = lerp(X - 18, mx + 6, t), y = lerp(196 + RND[n + 30] * 24, my, t) - Math.sin(Math.PI * t) * (18 + RND[n + 60] * 26); P.tongue(x, y + 4, 8 + RND[n + 90] * 4, 4, now * 5 + n, v * Math.sin(Math.PI * t)); } glow(mx, my, 54, 0.8 * v, FIRE); }
      moses(mx, my, 1.7); 
    },
    gate({ s, now }) {
      // 王宫的门：法老挡在门口；门里的光越来越亮，把他逼到一边，门开了，人群涌出来
      const o = ramp(s, 1.6, 3.4), out = ramp(s, 2.6, 7), k = ramp(s, 1.2, 3.2); day(0.3); pyramid(-130, 200, 0.7); pyramid(530, 200, 0.7); far(196, 0.5); earth(200, '#2a2438', SAND, 0.6); glow(200, 150, 190, 0.55 * o, CORE); pylon(200, 204, 1.12, 1 + o); if (o > 0) { const q = g.createLinearGradient(0, 86, 0, 204); q.addColorStop(0, `rgba(255,236,196,${0.75 * o})`); q.addColorStop(1, `rgba(240,170,96,${0.85 * o})`); quad([[200 - 27 * o, 88], [200 + 27 * o, 88], [200 + 27 * o, 204], [200 - 27 * o, 204]], q); }
      for (let n = 0; n < 72; n++) { const t = cl(out * 1.5 - RND[n] * 0.62), a = (RND[n + 80] - 0.5) * 2; if (t <= 0) continue; folk(200 + a * (14 + 190 * t), 200 + (12 + RND[n + 160] * 46) * t, Math.min(1, t * 5), 1.8 + 2.4 * t); }
      const px = lerp(200, 74, k); for (const e of [-1, 1]) foe(lerp(200 + e * 30, e < 0 ? 40 : 108, k), 216, 1, 4.4); pharaoh(px, 208, 1.6); if (k < 1) for (let n = 0; n < 4; n++) { const x = px + 20 + n * 9; seg(x, 192 + n * 3, x + 8, 192 + n * 3, CORE, k * (1 - k) * 3, 1.6); }
      foe(330, 214, 1, 4); foe(350, 218, 1, 4);
    },
    fathers({ s, now }) {
      // 三代祖先的帐篷上，只有云后面透出来的光；到了摩西，火就在眼前
      sky(1); far(150, 0.8); earth(164, '#1f2138'); const T = [[52, 190, GOLD], [130, 198, LAMP], [208, 206, JACOB]]; T.forEach(([x], n) => glow(x, 66, 88, 0.8 * ramp(s, 0.2 + n * 1.1, 1.3 + n * 1.1), FIRE));
      for (let n = 0; n < 34; n++) { const x = -420 + n * 21.5 + (RND[n] - 0.5) * 14, r = 19 + RND[n + 40] * 15, y = 74 + (RND[n + 80] - 0.5) * 26, a = Math.min(1, (330 - x) / 90) * 0.92; if (a <= 0) continue; const hot = T.reduce((q, [u], m) => q + Math.exp(-(((x - u) / 34) ** 2)) * ramp(s, 0.2 + m * 1.1, 1.3 + m * 1.1), 0); fade(a, () => { ell(x, y, r * 1.35, r * 0.62); fill(`rgb(${lerp(34, 104, cl(hot))},${lerp(42, 66, cl(hot))},${lerp(74, 78, cl(hot))})`); for (let m = 0; m < 3; m++) { ell(x, y + m * 1.8, r * 1.35 * (1 - m * 0.18), r * 0.62 * (1 - m * 0.18), 0, Math.PI * 1.08, Math.PI * 1.92); ink(hot > 0.4 ? '255,206,146' : PALE, 0.7 - m * 0.2, m ? 0.6 : 1.1); } }); } // 一整片云，三处透着光
      T.forEach(([x, y, c], n) => { const a = ramp(s, 0.2 + n * 1.1, 1.3 + n * 1.1); longTent(x, y, 0.82, 0.3 + 0.6 * a); one(x + 6, y + 20, c, 5.8, 1, now); if (n === 1) ring(x + 6, y + 20, 11, LAMP, 0.7, 1); });
      const f = ramp(s, 3.8, 5.8); holy(326, 236, 1.35 * cl(f, 0.01), now, f); moses(272, 232, 1.8); for (let n = 0; n < 5; n++) shrub(-300 + n * 64, 214, 1); for (let n = 0; n < 5; n++) shrub(440 + n * 74, 214, 1);
    },
    canaan({ s, now, p, B }) {
      // 那块地：先是三位祖先赶着羊路过，地的边亮起来；后来百姓从埃及那边（左）走进去，支起帐篷
      const e = p.enter; day(0.62); far(128, 1); g.fillStyle = '#2b4640'; g.fillRect(L - 300, 128, R - L + 600, 700); for (let n = 0; n < 13; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) g.lineTo(x, 131 + n * n * 0.95 + Math.sin(x * 0.014 + n * 1.5) * (1.5 + n * 0.4)); ink('150,206,170', n ? 0.26 : 0.7, 0.8); }
      const a = B.p.enter ? 1 : ramp(s, 2, 5.6); P.haze(206, 194, 230, 78, 0.95 * a, GOLD); // 地界：古时候堆石头作界，一块一块亮起来
      LAND.forEach(([x, y], n) => { const t = ramp(a * LAND.length, n, n + 1), k = 0.6 + (y - 143) * 0.007; if (t > 0) glow(x, y - 6, 26 * k, 0.7 * t, GOLD); for (const [dx, dy, w, h] of [[-5, -3, 6.5, 4], [6, -3, 6, 3.8], [0.5, -9, 5.4, 3.6]]) { ell(x + dx * k, y + dy * k, w * k, h * k, 0.1); fill(t > 0.5 ? '#8a7444' : '#39424e'); ink(t > 0.5 ? GOLD : PALE, 1, 1.1); } });
      { const X = (y) => 296 + Math.sin(y * 0.09) * 9, l = [], r = []; for (let y = 146; y <= 238; y += 6) { const w = 2 + (y - 146) * 0.055; l.push([X(y) - w, y]); r.unshift([X(y) + w, y]); } quad([...l, ...r], '#3a72b4'); path(l); ink(LAMP, 0.9, 1); path(r); ink(LAMP, 0.9, 1); }
      for (let n = 0; n < 26; n++) { const x = 60 + RND[n + 200] * 280, y = 160 + RND[n + 230] * 70; if (Math.abs(x - 296) < 18) continue; if (n % 3) for (let q = -2; q <= 2; q++) { seg(x + q * 3, y, x + q * 3.4, y - 9, STRAW, 0.9, 1); ell(x + q * 3.4, y - 10, 1.2, 2.2); fill(`rgba(${STRAW},1)`); } else { seg(x, y, x, y - 8, WOOD, 1, 2); ell(x, y - 13, 10, 7); fill('#4c7a5c'); ink('170,220,170', 0.95, 1); for (const [a1, b1] of [[-4, -13], [2, -16], [5, -11]]) { ell(x + a1, y + b1, 1.3, 1.3); fill('rgba(228,206,140,1)'); } } } palm(98, 172, 34, 0.9); palm(334, 170, 34, 0.9);
      if (e < 1) fade(1 - e * 1.6, () => { const x = lerp(70, 206, B.p.enter ? 1 : ramp(s, 0, 5)); longTent(x + 52, 196, 0.62, 0.7); one(x, 208, GOLD, 5.6, 1, now); one(x - 20, 212, LAMP, 5, 1, now); one(x - 38, 208, JACOB, 5.4, 1, now); for (let n = 0; n < 5; n++) sheep(x - 62 - n * 17, 218 + (n % 2) * 9, 0.7, now, n, 1, B.p.enter ? 0 : 1); });
      if (e > 0) { const t = ramp(s, 0.4, 5.4); for (let n = 0; n < 90; n++) { const x1 = 66 + RND[n + 300] * 282, y1 = 160 + RND[n + 400] * 72, k = cl(t * 1.7 - RND[n + 500] * 0.7); if (k <= 0) continue; folk(lerp(-150, x1, k), lerp(236, y1, k), 1, 2.8); } for (const [x, y, d] of [[96, 204, 0], [152, 184, 0.3], [216, 200, 0.6], [248, 176, 0.9], [168, 226, 1.1], [336, 200, 1.3]]) { const b = ramp(s, 3.4 + d, 4.6 + d); if (b > 0) longTent(x, y, 0.54 * b, 0.8, b); } }
    },
    moan({ s, now }) {
      // 砖场里的人呻吟，声音一段段往上；高处那团光亮起来，光里是从前那三顶帐篷
      yard(now, 0.2); drying(276, 172, 4, 4, 1, 0.9); stack(16, 180, 5, 4);
      for (let n = 0; n < 9; n++) { const x = 30 + n * 42 + RND[n] * 10, y = 200 + (n % 2) * 32 + RND[n + 20] * 8; if (n % 2 === 0) yoke(x, y, 0.62); folk(x, y, 1, 4.4); const c = ramp(s, 0.1, 1.2); for (let m = 0; m < 2; m++) { const t = (now * 0.2 + RND[n + 40] + m / 2) % 1; g.beginPath(); g.arc(lerp(x, 200, t * 0.45), y - 12 - t * 96, 4 + t * 7, Math.PI * 1.2, Math.PI * 1.8); ink(LAMP, c * 0.95 * Math.sin(Math.PI * t), 1.5); } }
      boss(176, 180, 1.25, now, 1, 0.4); boss(330, 240, 1.25, now, -1, 0.4);
      const k = ramp(s, 2, 5); glow(200, 58, lerp(60, 190, k), 0.3 + 0.55 * k, FIRE); glow(200, 58, 90, 0.5 * k, CORE); fade(ramp(s, 3.6, 5.6), () => [[148, GOLD], [200, LAMP], [252, JACOB]].forEach(([x, c], n) => { longTent(x, 70, 0.56, 1); one(x, 80, c, 4.6, 1, now); if (n === 1) ring(x, 80, 8.6, LAMP, 0.8, 1); }));
    },
    burden({ s, now }) {
      // 肩上的重担一副一副掉在地上，人往右边亮的地方走去
      const k = ramp(s, 0, 6); day(0.35 + 0.2 * k); far(168, 0.7); pylon(-50, 178, 0.6); earth(176, '#2e2638', SAND, 0.6); glow(450, 176, 300, 0.75 * k, CORE); 
      const W = [[44, 200], [148, 200], [252, 200], [-4, 236], [100, 236], [204, 236], [308, 236], [-60, 200], [-110, 236], [-164, 200]]; W.forEach(([x, y], n) => { const t = ramp(s, 0.7 + (n % 5) * 0.55, 1.5 + (n % 5) * 0.55), go = ramp(s, 1.6 + (n % 5) * 0.55, 5 + (n % 5) * 0.4), dy = t * 18 - Math.sin(Math.PI * ramp(t, 0.8, 1)) * 2; yoke(x, y - 4, 0.95, dy); const lx = x + go * 62, ly = y - 5 + (1 - t) * 7 - Math.abs(Math.sin(go * 12)) * 3 * (go < 1 ? 1 : 0); if (go > 0) prints((u) => [lerp(x + 4, lx, u), y + 17], 1, LAMP, 1, 0.3); one(lx, ly, LAMP, lerp(5.4, 7.4, t), 1, now); });
    },
    redeem({ s, now }) {
      // 右边的光沿着地伸到埃及，监工退开，绑着的绳子断了，人顺着光走回来
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 2.4, 3.6), c = ramp(s, 3.2, 7); sky(1); far(140, 0.7); pyramid(-120, 150, 0.6); pylon(24, 152, 0.56); earth(150, '#231f33'); palm(-60, 156, 44, 0.7); palm(454, 160, 50, 0.7);
      const x0 = lerp(420, 40, a); { const q = g.createLinearGradient(x0, 0, 400, 0); q.addColorStop(0, `rgba(${FIRE},0.12)`); q.addColorStop(0.25, `rgba(${FIRE},0.42)`); q.addColorStop(1, `rgba(${CORE},0.6)`); const up = [], dn = []; for (let x = R; x > x0 - 30; x -= 14) { const w = 1 - Math.exp(-(x - x0 + 34) / 60); up.push([x, 208 - 33 * w + Math.sin(x * 0.05) * 3 - Math.max(0, x - 330) * 0.05]); dn.unshift([x, 210 + 34 * w + Math.sin(x * 0.043 + 2) * 4 + Math.max(0, x - 330) * 0.08]); } if (up.length) { path([...up, ...dn]); g.closePath(); g.fillStyle = q; g.fill(); } for (let n = 0; n < 5; n++) { const y = 186 + n * 10; for (let m = 0; m < 9; m++) { const u = (m / 9 + now * 0.04 + n * 0.13) % 1, x = lerp(420, x0, u); if (x < 420) seg(x, y, x + 14, y, CORE, 0.5 * Math.sin(Math.PI * u), 1.2); } } } holy(372, 236, 1.2, now);
      const F = Array.from({ length: 18 }, (_, n) => [44 + (n % 6) * 21 + (Math.floor(n / 6) % 2) * 9 + (RND[n + 700] - 0.5) * 7, 188 + Math.floor(n / 6) * 17 + (RND[n + 720] - 0.5) * 7]); for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) { const A = F[r * 6 + n], C = F[r * 6 + n + 1], d = b * 9; if (b < 1) { seg(A[0], A[1] + 5 + d, lerp(A[0], C[0], 0.5 - b * 0.4), A[1] + 8 + d, STRAW, 1 - b, 2); seg(lerp(A[0], C[0], 0.5 + b * 0.4), A[1] + 8 + d, C[0], C[1] + 5 + d, STRAW, 1 - b, 2); } }
      F.forEach(([x, y], n) => { const t = cl(c * 1.35 - (5 - (n % 6)) * 0.06), h = t > 0 && t < 1 ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0; folk(x + 172 * t, y - h, 1, 4.2); }); for (const [x, y, d] of [[30, 180, 1], [98, 174, 1], [22, 226, 1], [150, 242, -1]]) boss(lerp(x, x - 78, b), lerp(y, y + (y > 200 ? 14 : -8), b), 1.35, now, d, 0.4 * (1 - b), 1 - 0.3 * b);
    },
    mine({ s, now }) {
      // 散在各处的人，围到那团火跟前来，每个人都染上了火的颜色
      sky(1); far(146, 0.8); earth(158, '#1f2038'); for (const [x, y] of [[-250, 172], [-170, 176], [-90, 172], [14, 176], [76, 170], [328, 170], [392, 176], [470, 172], [550, 176], [630, 172]]) longTent(x, y, 0.66, 0.7); const k = ramp(s, 0.2, 4), w = ramp(s, 3, 5.6); glow(200, 200, 230, 0.35 * w, FIRE); 
      const put = ([x, y], n) => { const X = 200 + x * lerp(2.3, 0.92, k), Y = 212 + y * lerp(1.3, 0.92, k); folk(X, Y, 1 - 0.75 * w, 3.4); one(X, Y, '255,212,130', 3.8, w, now); }; CROWD.filter((c) => c[1] < 4).forEach(put); holy(200, 224, 1.7, now); CROWD.filter((c) => c[1] >= 4).forEach(put);
    },
    unheard({ s, now }) {
      // 摩西说话，挑着担子的人喘着气从他面前走过去，没有一个停下来
      yard(now, 0.7); K.light(300, 44, 13, GOLD, 1); drying(-330, 168, 9, 4, 1, 0.9); stack(330, 172, 5, 4); const t = ramp(s, 0, 6.6); 
      for (let n = 0; n < 6; n++) { const x = -170 + n * 62 + t * 335, y = 222 + (n % 2) * 26, h = Math.abs(Math.sin(s * 3 + n)) * (t < 1 ? 1.6 : 0); yoke(x, y - h, 0.78); one(x, y + 1 - h, LAMP, 5 - t, 1 - 0.2 * t, now); for (let m = 0; m < 2; m++) { const u = (now * 0.8 + n * 0.37 + m * 0.5) % 1; ell(x + 10 + u * 13, y - 5 - u * 5, 1.5 + u * 3, 1.2 + u * 2.2); ink(PALE, 0.75 * (1 - u), 1); } }
      moses(76, 188, 1.9); say(82, 190, 0.6, now, GOLD, 1 - 0.55 * ramp(s, 4.6, 6.8), 42, 22, 0.8); boss(232, 178, 1.5, now, 1, 0.45); boss(372, 206, 1.4, now, -1, 0.4);
    },
    charge({ s, now }) {
      // 从那团火到王宫的门：脚印一步一步亮过去，摩西跟着往前走
      const k = ramp(s, 0.4, 4), w = ramp(s, 2, 6.2); sky(0.9); pyramid(-140, 176, 0.7); far(166, 0.8); earth(172, '#231f33'); pylon(92, 188, 0.98); pharaoh(92, 178, 1.25); for (const x of [40, 58, 126, 144]) foe(x, 196, 1, 3.6); palm(250, 186, 54, 0.8); palm(420, 188, 56, 0.8); palm(-90, 190, 52, 0.7); holy(344, 232, 1.35, now);
      const Q = curve([290, 238], [236, 244], [150, 238], [98, 206]); dots(Q, k, GOLD, now, 1.2, 15); const [x, y] = Q(w * 0.72); moses(x, y - 8, 1.7);
    },
    lips({ s, now }) {
      // 他一开口，话就碎了，落在地上：左边到不了法老，右边到不了百姓
      sky(0.9); moon(320, 40, 1, 0); far(150, 0.8); pyramid(-130, 160, 0.6); earth(162, '#231f33'); pylon(42, 176, 0.72); pharaoh(42, 168, 1.1); town(178); const back = ramp(s, 2, 5.4); for (let n = 0; n < 26; n++) folk(296 + RND[n] * 200 + back * 26, 186 + RND[n + 30] * 34, 1 - 0.35 * back, 3);
      for (let n = 0; n < 34; n++) { const t0 = 0.4 + (n / 34) * 5, t = cl((s - t0) / 1.5), e = n % 2 ? 1 : -1; if (t <= 0) continue; const far0 = 20 + RND[n + 60] * 58, x = 200 + e * (14 + far0 * t), y0 = 196 - Math.sin(Math.PI * t * 0.75) * 34, y = t < 0.62 ? y0 : lerp(196 - Math.sin(Math.PI * 0.465) * 34, 232 + RND[n + 90] * 14, ramp(t, 0.62, 1) ** 1.4); at(x, y, e * (1.2 - t * 1.3) + RND[n + 120] * t, () => { g.beginPath(); g.arc(-6, 0, 7, -0.65, 0.65); ink(GOLD, t < 1 ? 1 : 0.6, 1.9); }); }
      moses(200, 204, 2.1);
    },
    both({ s, now }) {
      // 亚伦走到摩西身边，两个人一起站在火前；从他们脚下有两条路，一条到百姓那里，一条到王宫
      sky(1); far(150, 0.8); pyramid(-140, 158, 0.6); earth(160, '#231f33'); pylon(26, 174, 0.6); pharaoh(26, 167, 0.95); town(176); for (let n = 0; n < 22; n++) folk(300 + RND[n] * 240, 184 + RND[n + 30] * 16, 1, 2.7); const t = ramp(s, 0, 2.6), w = ramp(s, 2.6, 6.4); holy(202, 196, 1.3, now); dots(curve([142, 244], [110, 246], [66, 222], [32, 188]), w, GOLD, now, 1, 11); dots(curve([262, 242], [290, 246], [318, 226], [342, 200]), w, AARON, now, 1, 11);
      glow(200, 232, 80, 0.4 * ramp(s, 2.4, 4), FIRE); moses(156, 236, 1.7); one(lerp(400, 246, t), lerp(214, 236, t), AARON, 7.4, 1, now);
    },
    tree({ s, now, p, B }) {
      // 家谱是一棵树：树根往上，流便一枝，西缅一枝；再长出利未那一枝，镜头跟着过去
      const z = p.zoom, first = B.p.levi === 0; sky(1); cam(lerp(200, 288, z), lerp(150, 100, z), lerp(1, 1.62, z), () => kin(first ? s : 99, 0, now, { levi: B.p.grand ? 1 : first ? 0 : ramp(s, 0.6, 5.6), grand: B.p.grand ? ramp(s, 0.8, 5.8) : 0, dim: p.levi }));
    },
    birth({ s, now }) {
      // 屋里一盏灯：先是亚伦睡在筐里；他大一点，自己下来站着，筐里换成了摩西
      room(now, { door: -1, warm: 1.1 }); box(300, 112, 74, 5, '#5a4030', WOOD, 1, 1.1); P.pot(320, 112, 18); P.pot(344, 112, 14); lamp(286, 112, 1.2, now); one(130, 190, LAMP, 8, 1, now); one(158, 200, WIFE, 7.4, 1, now); const a = 1 - ramp(s, 2.4, 3.2), b = ramp(s, 4, 5.2), h = ramp(s, 2.6, 4.2); glow(236, 216, 100, 0.4 + 0.3 * b, GOLD); cradle(236, 226, 1.5, now, Math.max(a, b), a > 0.01 ? AARON : GOLD); if (h > 0) one(lerp(212, 316, h), lerp(216, 236, h) - Math.sin(Math.PI * h) * 30, AARON, 5.6, h, now);
    },
    cousins({ s, now }) {
      // 哥辖那一枝近看：暗兰的两个儿子是一橙一金，旁边以斯哈、乌薛各有三个，可拉又有三个
      sky(1); far(236, 0.5); earth(246, '#1c2038'); const A = [[74, 160], [176, 152], [258, 166], [330, 156]], root = [200, 226]; bough(200, 262, ...root, 1, 8); elder(...root, 1, 8); A.forEach(([x, y], n) => { bough(...root, x, y, 1, 4); }); 
      const kid = (x, y, x1, y1, t0, c = LAMP, r = 5) => { const b = ramp(s, t0, t0 + 0.9); if (b <= 0) return b; bough(x, y, lerp(x, x1, b), lerp(y, y1, b), 1, 2.4); one(x1, y1, c, r, b, now); return b; };
      kid(74, 160, 46, 106, -2, AARON, 7); kid(74, 160, 98, 100, -2, GOLD, 7.4); const k = kid(176, 152, 158, 98, 0.4, LAMP, 6); kid(176, 152, 188, 92, 0.8); kid(176, 152, 214, 108, 1.2); [[298, 104], [330, 94], [362, 106]].forEach(([x, y], n) => kid(330, 156, x, y, 1.8 + n * 0.4)); if (k > 0.9) [[122, 56], [154, 46], [186, 52]].forEach(([x, y], n) => kid(158, 98, x, y, 3.4 + n * 0.6, LAMP, 4.4)); A.forEach(([x, y]) => elder(x, y, 1, 6.4)); ring(158, 98, 11, LAMP, 0.8 * ramp(s, 3, 3.6), 1.1);
    },
    sons({ s, now }) {
      // 亚伦和以利沙巴站在自家门前，四个儿子一个一个走出来
      sky(1); moon(68, 44, 1, 0); far(146, 0.7); earth(168, '#231f33'); home(200, 206, 1.35, { stair: 1 }); glow(200, 190, 120, 0.4, GOLD); for (const x of [-180, -60, 40, 372, 470, 580]) palm(x, 198, 56, 0.75); house(-150, 184, 46, 32, 0.7); house(500, 184, 46, 32, 0.7);
      one(92, 224, AARON, 8.6, 1, now); one(lerp(20, 118, ramp(s, 0, 1.6)), 232, WIFE, 7.4, 1, now); for (let n = 0; n < 4; n++) { const t = ramp(s, 1.6 + n * 0.8, 2.9 + n * 0.8); if (t > 0) one(lerp(200, 178 + n * 46, t), lerp(200, 240 + (n % 2) * 5, t), AARON, 5.4, Math.min(1, t * 3), now); }
    },
    lamps({ s, now }) {
      // 亚伦、以利亚撒、非尼哈：灯从一个人手里点到下一个人手里，后面还有一长列
      sky(1); far(146, 0.7); earth(158, '#1f2038'); const N = [[62, 226, 1.5], [152, 212, 1.18], [226, 200, 0.94], [286, 191, 0.74], [334, 184, 0.58], [373, 178.5, 0.46], [406, 174.5, 0.36], [434, 171.5, 0.3]]; const T = s < 7 ? s : 7; for (let n = N.length - 1; n >= 0; n--) { const [x, y, k] = N[n], t0 = n < 3 ? 0.2 + n * 1.3 : 3 + (n - 2) * 0.6, a = ramp(T, t0, t0 + 0.8); quad([[x - 19 * k, y + 13 * k], [x - 16 * k, y + 2 * k], [x + 15 * k, y + 1 * k], [x + 20 * k, y + 13 * k]], '#3a3350', SAND, 0.9, 1.1); lamp(x, y - 8 * k, k, now, a); if (n < 3) one(x + 25 * k, y + 16 * k, AARON, 6.6 * k, 0.55 + 0.45 * a, now); else folk(x + 25 * k, y + 16 * k, 0.3 + 0.6 * a, 6 * k); if (n && a > 0 && a < 1) { const [u, v, w] = N[n - 1], q = a; P.tongue(lerp(u + 8 * w, x + 7 * k, q), lerp(v - 14 * w, y - 14 * k, q) - Math.sin(Math.PI * q) * 14, 13 * k, 5 * k, now * 5, 1); } }
    },
    hosts({ s, now }) {
      // 一队一队，从埃及的塔门走出来往东去，最前面是摩西和亚伦
      const k = ramp(s, 0, 6.6); day(0.45); pyramid(-150, 172, 0.7); far(164, 0.7); earth(170, '#2c2538', SAND, 0.6); pylon(34, 180, 0.72); const X = lerp(96, 306, k); quad([[L, 198], [R, 198], [R, 252], [L, 252]], 'rgba(170,130,100,0.14)'); 
      for (let q = 0; q < 6; q++) { const x = X - 48 - q * 74; if (x < -330) continue; elder(x + 6, 224, 1, 5.4); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { const xx = x - 10 - c * 11.5 + (RND[q * 16 + c * 4 + r] - 0.5) * 6, y = 205 + r * 12.6 + (RND[q * 16 + c * 4 + r + 120] - 0.5) * 6 - Math.abs(Math.sin(now * 3 + r + c + q)) * (k < 1 ? 1.4 : 0); folk(xx + r * -1.5, y, 1, 3); } }
      moses(X, 218, 1.7); one(X - 14, 240, AARON, 7, 1, now); prints((t) => [lerp(40, X - 20, t), 262], 1, SAND, 1, 0.05);
    },
    alone({ s, now }) {
      // 王宫的门又高又大，关着。摩西走近，停住，又退了回来
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 3.4, 6.4), t = a - b * 0.85; sky(0.85); pyramid(-120, 200, 0.8); pyramid(520, 200, 0.9); earth(200, '#231f33'); pylon(200, 206, 1.32, 1); for (let n = 0; n < 8; n++) foe(n < 4 ? 62 + n * 24 : 266 + (n - 4) * 24, 212, 1, 4); { const q = g.createLinearGradient(0, 206, 0, 264); q.addColorStop(0, 'rgba(4,6,14,0.7)'); q.addColorStop(1, 'rgba(4,6,14,0)'); quad([[120, 206], [280, 206], [312, 268], [88, 268]], q); }
      const Q = (u) => [lerp(352, 222, u), lerp(250, 222, u)], [x, y] = Q(t); prints(Q, a, GOLD, 1.1, 0.12); moses(x, y - 4, lerp(1.7, 1.35, t)); holy(396, 246, 0.9, now); say(x - 8, y - 6, -2.7, now, GOLD, ramp(s, 2, 2.8) * (1 - ramp(s, 3.6, 4.6)), 34, 12, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
