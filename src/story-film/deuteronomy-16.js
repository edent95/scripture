// 《申命记》第 16 章故事版的画面：一年三个节期，各城设立审判官，坛旁边不栽树、不立石柱。
// 光色照第 1、12、14 章：百姓 蓝白，利未人 米白，寄居的人 灰绿，寡妇 淡紫，奴仆 天青，审判官 大一点、带一圈。上帝没有样子，只有光。
//
// ── 第 17–22 章也用 ──  从本文件引入 { ROSE, SERVE, courtProps }；const C = courtProps(K);
//   C.scales(x, y, k, tilt) 手提的天平：横梁中间在 (x, y)，tilt −1..1 往哪边沉；回 [左盘, 右盘] 的盘心
//   C.moon(x, y, r, now, a) 满月；C.phase(x, y, r, k) 月相；C.leafBooth(x, y, k, q, now, lit) 树枝搭的棚，q 搭好几成
//   C.wall(y, c) 近景的土坯墙和地；C.door(x, y, open, lit) 近景的房门，约 80 宽 120 高
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, MUD, PRIEST, SAND, STRAW, WOOD, lawland } from './deuteronomy-12.js';
import { GUEST, WIDOW } from './deuteronomy-14.js';

const RND = (() => { const r = seeded(1607); return Array.from({ length: 900 }, () => r()); })();
export const SERVE = '120,204,220', ROSE = '250,190,206';
const RICH = '236,120,104';

export function courtProps(K) {
  const { at, ell, fill, g, ink, seg } = K, W = lawland(K), { J, M, glow, quad, shape } = W;
  const scales = (x, y, k, tilt = 0) => { const a = tilt * 0.28, r = 50 * k, P = [-1, 1].map((e) => [x + e * r * Math.cos(a), y + e * r * Math.sin(a)]); seg(x, y - 26 * k, x, y, STRAW, 1, 2); ell(x, y - 30 * k, 4 * k, 4 * k); ink(STRAW, 1, 2); seg(...P[0], ...P[1], '236,190,120', 1, 4 * k); ell(x, y, 3.4 * k, 3.4 * k); fill('#e8c070'); return P.map(([u, v]) => { const Y = v + 46 * k; for (const e of [-1, 1]) seg(u, v, u + e * 20 * k, Y, STRAW, 0.9, 1.1); shape([[u - 22 * k, Y], [u, Y + 15 * k, u + 22 * k, Y]]); g.closePath(); fill('#8a5a3a'); ink('250,214,150', 1, 1.3); return [u, Y + 3 * k]; }); };
  const moon = (x, y, r, now, a = 1) => { glow(x, y, r * 5, 0.35 * a, '214,226,255'); ell(x, y, r, r); fill(`rgba(238,242,255,${a})`); for (const [u, v, q] of [[-0.42, 0.3, 0.26], [-0.1, 0.58, 0.18], [-0.62, -0.12, 0.13]]) { ell(x + u * r, y + v * r, q * r, q * r); fill(`rgba(196,206,232,${a})`); } };
  /** 月相：k 0..1 从一弯到圆、再到一弯 */
  const phase = (x, y, r, k) => { const p = Math.min(0.99, Math.max(0.12, 1 - Math.abs(2 * k - 1))), e = k < 0.5 ? 1 : -1, m = Math.cos(Math.PI * p); glow(x, y, r * 2.6, 0.12 + 0.3 * p, '214,226,255'); g.beginPath(); for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + (i / 24) * Math.PI; g.lineTo(x + e * Math.cos(a) * r, y + Math.sin(a) * r); } for (let i = 24; i >= 0; i--) { const a = -Math.PI / 2 + (i / 24) * Math.PI; g.lineTo(x + e * Math.cos(a) * r * m, y + Math.sin(a) * r); } g.closePath(); fill('#eef2ff'); };
  const leafBooth = (x, y, k, q = 1, now = 0, lit = 1) => at(x, y, 0, () => { g.scale(k, k); if (lit > 0) { g.fillStyle = `rgba(255,206,130,${0.34 * lit * cl(q * 2 - 1)})`; g.fillRect(-34, -48, 68, 48); } for (const [u, d] of [[-38, 0], [38, 0.05], [-24, 0.1], [26, 0.14]]) { const p = ramp(q, d, d + 0.2); if (p > 0) seg(u, 0, u, -52 * p, WOOD, 1, Math.abs(u) > 30 ? 4 : 2.6); } for (let n = 0; n < 4; n++) { const p = ramp(q, 0.3 + n * 0.05, 0.42 + n * 0.05); if (p > 0) seg(-46, -52 - n * 2, -46 + 92 * p, -53 - n * 2, WOOD, 1, 2.4); } for (let n = 0; n < 15; n++) { const p = ramp(q, 0.45 + n * 0.03, 0.55 + n * 0.03); if (p <= 0) continue; const u = -46 + n * 6.6, v = -56 - (n % 3) * 4 - (1 - p) * 22; at(u, v, (n % 2 ? 0.25 : -0.3) + Math.sin(now * 0.8 + n) * 0.03, () => { g.globalAlpha *= p; seg(-13, 0, 15, 0, '92,130,84', 1, 1.8); for (let m = 0; m < 6; m++) for (const e of [-1, 1]) { ell(-10 + m * 4.6, e * 3.6, 4.4, 1.7, e * 0.8); fill(m % 2 ? '#4f8a5c' : '#68a670'); } }); } });
  const door = (x, y, open, lit = 1) => { quad([[x - 40, y], [x - 40, y - 112], [x + 40, y - 112], [x + 40, y]], '#0c0f1c'); const q = g.createLinearGradient(0, y - 112, 0, y); q.addColorStop(0, `rgba(170,110,60,${0.7 * lit * open})`); q.addColorStop(1, `rgba(255,216,140,${0.95 * lit * open})`); g.fillStyle = q; g.fillRect(x - 40, y - 112, 80, 112); const w = lerp(80, 16, open); quad([[x - 40, y], [x - 40, y - 112], [x - 40 + w, y - 112 + open * 6], [x - 40 + w, y + open * 5]], '#5c4028', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) seg(x - 40 + (w * n) / 5, y - 110, x - 40 + (w * n) / 5, y, WOOD, 0.4, 1); for (const v of [-88, -26]) seg(x - 40, y + v, x - 40 + w, y + v + open * 2, WOOD, 1, 3); for (const e of [-1, 1]) quad([[x + e * 40, y + 2], [x + e * 40, y - 114], [x + e * 51, y - 114], [x + e * 51, y + 2]], '#6a4a2e', WOOD, 1, 1.4); quad([[x - 58, y - 112], [x - 58, y - 126], [x + 58, y - 126], [x + 58, y - 112]], '#6a4a2e', WOOD, 1, 1.4); };
  const wall = (y = 214, c = '#372f3e') => { J.day(0.2); g.fillStyle = c; g.fillRect(L - 300, 34, R - L + 600, y - 34); for (let n = 0; n < 110; n++) { const x = L + RND[n] * (R - L), v = 44 + RND[n + 110] * (y - 54); shape([[x, v], [x + 9, v + 2, x + 18 + RND[n] * 14, v]]); ink(MUD, 0.4, 1); } seg(L - 300, 34, R + 300, 34, MUD, 1, 4); M.earth(y, '#33303a', SAND, 0.6); };
  return { door, leafBooth, moon, phase, scales, wall };
}

export const BEATS = [
  { at: '第一个在亚笔月', set: 'night', dur: 7.5, p: {} },
  { at: '祭牲要在上帝选的那个地方宰', set: 'sunset', dur: 7, p: {} },
  { at: '接着七天，全境都见不到酵母', set: 'flat', dur: 8, p: {} },
  { at: '那天晚上的肉', set: 'morning', dur: 7.5, p: {} },
  { at: '从镰刀开始割庄稼那天算起', set: 'weeks', dur: 8, p: {} },
  { at: '七七节到了', set: 'joy', dur: 8, p: {} },
  { at: '第三个节，在打谷场', set: 'booths', dur: 8, p: {} },
  { at: '一年三次，所有的男丁', set: 'three', dur: 8, p: {} },
  { at: '各城都要设立审判官', set: 'judges', dur: 7, p: {} },
  { at: '不可歪曲，不可看情面', set: 'bribe', dur: 8, p: {} },
  { at: '公义，只有公义', set: 'just', dur: 7.5, p: {} },
  { at: '在上帝的坛旁边', set: 'altar', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, seg, sky } = K, W = lawland(K), C = courtProps(K), { M, J, O, S, F, bend, fade, field, glow, hands, holy, kin, one, quad, shape } = W;
  const booth = C.leafBooth;
  return {
    night({ s, now }) {
      // 从前：满月的夜里，埃及的砖房门一扇扇开了，光走出来，汇成一条长队往外走
      const k = ramp(s, 1, 7.4); sky(1); C.moon(324, 52, 15, now); O.pyramid(60, 150, 0.6); J.ridge(150, 26, { seed: 3 }); M.earth(150, '#3a3440', SAND, 0.5); [[10, 192], [84, 184], [158, 194], [50, 232], [136, 236]].forEach(([x, y], n) => O.home(x, y, 0.5, { lit: ramp(s, n * 0.3, 0.8 + n * 0.3) })); const P = bend([[-10, 214], [110, 212], [220, 220], [300, 200], [390, 214], [520, 196], [700, 210]]); M.queue(P, 44, now, { r: 4, t0: 0, t1: lerp(0.12, 0.86, k), wide: 13 }); const [x, y] = P(lerp(0.14, 0.62, k)); M.moses(x, y - 8, 0.9); J.donkey(lerp(60, 246, k), 248, 0.66, 1, now, k < 1 ? 1 : 0); M.recall(s, now);
    },
    sunset({ s, now }) {
      // 太阳落到山后；一家一家牵着羊羔，从各座城走到山脚下
      const d = ramp(s, 0, 5.4), k = ramp(s, 0, 5); J.day(0.8 - 0.55 * d); J.sun(80, lerp(84, 164, d), 17, now); J.ridge(156, 52, { seed: 5 }); M.earth(158, '#2f3f3a', LEAF, 0.4); holy(236, 64, 190, 178, now, { k: 0.5, fire: ramp(s, 4, 5.6) }); J.ground(176, '#2f4a3a'); for (const [x, y] of [[-60, 186], [384, 190], [500, 184]]) M.town(x, y, 0.5, now); [[-60, 236, 150, 216], [-110, 254, 104, 242], [430, 236, 292, 218], [480, 256, 330, 246], [60, 300, 214, 250]].forEach(([a, b, c, e]) => { const x = lerp(a, c, k), y = lerp(b, e, k), z = c > a ? 1 : -1; S.beast('sheep', x + z * 20, y, 0.56, k < 1 ? now * 6 : 0, z); hands([[x, y - 6, 5.6], [x - z * 12, y, 3.8]], now); });
    },
    flat({ s, now }) {
      // 屋里：发面的盆端出门去；席子上一天一张，摆出七张薄饼
      const a = ramp(s, 0, 2.2), k = ramp(s, 1.6, 7) * 7; M.room(now, { door: 0.9, dayK: 0.3 }); O.lamp(82, 128, 0.8, now); for (let n = 0; n < 7; n++) { const p = ramp(k, n, n + 0.8), x = 46 + (n % 4) * 64 + (n > 3 ? 32 : 0), y = n < 4 ? 206 : 240; ell(x, y + 3, 28, 9); fill('rgba(10,12,28,0.35)'); if (p > 0) { glow(x, y, 32, 0.35 * p, GOLD); at(x, y - (1 - p) * 26, 0, () => { g.globalAlpha *= p; ell(0, 0, 25, 9); fill('#d8b478'); ink('255,236,190', 1, 1.3); for (let m = 0; m < 9; m++) { ell((RND[m + n * 9] - 0.5) * 34, (RND[m + n * 9 + 80] - 0.5) * 9, 2.4, 1); fill('#8a5a30'); } }); } } const x = lerp(236, 342, a), v = 1 - ramp(s, 2, 2.8); if (v > 0) fade(v, () => { O.bowl(x, 176, 0.62, 0.01); shape([[x - 24, 172], [x - 18, 152, x, 153], [x + 20, 152, x + 24, 172]]); g.closePath(); fill('#e6d8b8'); ink('255,246,220', 1, 1.2); one(x - 32, 176, LAMP, 6, 1, now); }); hands([[290, 226, 5.6], [22, 224, 5], [312, 246, 4]], now);
    },
    morning({ s, now }) {
      // 夜里席上的肉都吃光了，天亮起来；大家转身，走回一座座帐棚
      const d = ramp(s, 1.2, 4), k = ramp(s, 3.2, 7); J.day(0.12 + 0.7 * d); if (d > 0) J.sun(338, lerp(172, 88, d), 15, now); J.ridge(152, 46, { seed: 9 }); M.earth(154, '#2f3f3a', LEAF, 0.4); holy(52, 84, 110, 168, now, { k: 0.3 }); J.ground(166, '#33483a'); O.mat(118, 224, 60, 13); if (s < 1.8) fade(1 - ramp(s, 0.4, 1.8), () => W.roast(98, 222, 0.62)); if (s > 1) for (let n = 0; n < 5; n++) { ell(104 + n * 7, 222 + (n % 2) * 4, 2.2, 1.2); fill('#d8b478'); } const Q = [[262, 200], [338, 206], [292, 244], [372, 248], [440, 210]]; Q.forEach(([x, y], n) => M.longTent(x, y, 0.52, 0.3 + 0.6 * ramp(k, 0.7 + n * 0.05, 0.95))); for (let n = 0; n < 11; n++) { const an = (n / 11) * TAU, x0 = 118 + Math.cos(an) * 76, y0 = 222 + Math.sin(an) * 26, [tx, ty] = Q[n % 5], t = cl(k * 1.2 - (n % 4) * 0.05); one(lerp(x0, tx - 8 + (n % 3) * 9, t), lerp(y0, ty + 5, t), LAMP, 4.4 + (n % 3), 1, now); }
    },
    weeks({ s, now }) {
      // 镰刀伸进麦田，麦子一行一行割下来；上面一天一颗光，七颗一排，数满七排
      const k = ramp(s, 0.6, 7) * 49; field(now, { gy: 158, k: 0.32, hill: 0 }); J.ridge(158, 26, { seed: 4 }); J.ground(160, '#3f4632'); for (let n = 0; n < 49; n++) { const c = n % 7, r = Math.floor(n / 7), x = 122 + c * 26, y = 20 + r * 17 - Math.sin((c / 6) * Math.PI) * 9, a = ramp(k, n, n + 0.8); ell(x, y, 2.6, 2.6); ink(PALE, 0.35, 1); if (a > 0) light(x, y, c === 6 ? 4.6 : 3.4, c === 6 ? '255,214,130' : '255,238,196', a); } const X = lerp(20, 330, ramp(s, 0, 7)); for (let r = 0; r < 3; r++) for (let x = -300; x < 760; x += 22) if (x > X - 10) M.wheat(x, 204 + r * 26, 20, now, 0.95); for (let n = 0; n < 7; n++) if (X > 52 + n * 40) F.sheaf(28 + n * 40, 214 + (n % 2) * 28, 0.8); F.sickle(X - 6, 226, 1.15, 0.2); one(X - 24, 214, LAMP, 6.4, 1, now);
    },
    joy({ s, now }) {
      // 山脚的草地上，各色的光提着篮子来，放下，围成一个大圈一起转；中间堆着收成
      const k = ramp(s, 0, 2.8), w = now * 0.35 * ramp(s, 2.6, 4); field(now, { gy: 134, k: 0.55 }); holy(200, 62, 130, 148, now, { k: 0.34 }); J.ground(146, '#35523f'); glow(200, 212, 200, 0.5 * k, GOLD); for (let n = 0; n < 9; n++) { const p = ramp(s, 1.4 + n * 0.16, 2.4 + n * 0.16); if (p > 0) O.basket(164 + (n % 5) * 18 + (n > 4 ? 9 : 0), 206 + (n > 4 ? 16 : 0), 0.85 * p, n % 2 ? '#a8854c' : '#c8a45c'); } const c = [LAMP, LAMP, ROSE, SERVE, PRIEST, LAMP, GUEST, WIDOW]; for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU + w, r1 = n % 2 ? 1 : 0.76, x = 200 + Math.cos(a) * 150 * r1, y = 212 + Math.sin(a) * 42 * r1 - Math.abs(Math.sin(now * 3 + n)) * 5 * ramp(s, 2.6, 4), q = Math.min(1, k * 1.15); one(lerp(200 + Math.cos(a) * 420, x, q), lerp(212 + Math.sin(a) * 90, y, q), c[n % 8], n % 5 === 4 ? 3.8 : 5.2, 1, now); }
    },
    booths({ s, now }) {
      // 打谷场空了；柱子竖起来，树枝一根根铺上去，天黑了，棚子里点起灯，一家家坐在里面
      const q = ramp(s, 0.2, 5), d = ramp(s, 3.6, 6.4); J.day(0.5 * (1 - d)); J.ridge(146, 44, { seed: 6 }); M.earth(148, '#2f4038', LEAF, 0.4); if (d > 0) C.moon(60, 40, 12, now, d); J.floor(352, 176, 0.42, { heap: 0 }); J.press(30, 176, 0.36, { juice: 0.6 }); for (const [x, y, z, e] of [[92, 186, 0.66, 0.1], [246, 182, 0.62, 0.14], [-70, 214, 0.9, 0.05], [470, 214, 0.9, 0.08], [168, 246, 1.3, 0], [322, 238, 1, 0.06]]) { const p = cl((q - e) * 1.2); if (d > 0) glow(x, y - 20 * z, 70 * z, 0.5 * d, GOLD); booth(x, y, z, p, now, d); hands([[lerp(x - 60 * z, x - 14 * z, d), y - 6, 6 * z], [lerp(x + 58 * z, x + 6 * z, d), y - 4, 5.2 * z], [lerp(x + 74 * z, x + 20 * z, d), y - 3, 3.6 * z]], now); }
    },
    three({ s, now }) {
      // 三条路通到同一座山：带着青麦穗的、带着麦捆的、带着新酒的，一回一回走上来
      field(now, { gy: 132, k: 0.45 }); holy(200, 66, 110, 150, now, { k: 0.36 }); J.ground(150, '#33503f'); const Q = [[[-30, 250], [60, 222], [130, 190], [186, 160]], [[200, 290], [196, 250], [204, 200], [200, 160]], [[430, 250], [340, 222], [270, 190], [214, 160]]].map(bend); Q.forEach((P, n) => { M.prints(P, 1, SAND, 0.9, 0.05); const t = ramp(s, n * 2, 2.6 + n * 2) * 0.74; for (let m = 3; m >= 0; m--) { const u = t - m * 0.1; if (u < 0) continue; const [x, y] = P(u), z = lerp(1, 0.62, u); one(x, y - 6 * z, LAMP, 6 * z, 1, now); if (n === 0) for (const e of [-3, 0, 3]) F.barley(x + 13 * z + e, y + 2, 17 * z, now, z, 1); else if (n === 1) F.sheaf(x + 15 * z, y + 2, 0.55 * z); else J.jar(x - 15 * z, y + 2, 22 * z); } });
    },
    judges({ s, now }) {
      // 几座城的城门口，一条条石凳上，坐下了带一圈的光；百姓走过来
      const k = ramp(s, 0, 4.6); field(now, { gy: 140, k: 0.42 }); [[66, 186, 0.62, 0], [334, 184, 0.62, 0.2], [200, 212, 1.02, 0.1], [-110, 208, 0.9, 0.15], [510, 208, 0.9, 0.12]].forEach(([x, y, z, d]) => { J.town(x, y, z, now, 0.4 + 0.5 * k); const bx = x + 52 * z, by = y + 30 * z, p = ramp(k, d, d + 0.5); W.level(bx, by, 54 * z, z); for (const e of [-1, 0, 1]) M.elder(lerp(x, bx + e * 16 * z, p), lerp(y - 8, by - 18 * z, p), p, 5.8 * z); const q = ramp(k, d + 0.4, 1); hands([[lerp(bx - 130 * z, bx - 46 * z, q), by - 4 * z, 5 * z], [lerp(bx - 150 * z, bx - 62 * z, q), by + 4 * z, 4.6 * z]], now); });
    },
    bribe({ s, now }) {
      // 长老坐在石凳上，灯亮着；一小包银子从旁边推过来，他的光一点点暗下去；另一个人说的话本来是直的，弯到地上去了
      const k = ramp(s, 1.6, 6.4); C.wall(206); glow(200, 130, 150, 0.42 * (1 - k), GOLD); W.level(200, 206, 116, 1.25); M.elder(200, 172, lerp(1, 0.22, k), 10); W.silver(lerp(330, 230, ramp(s, 0.4, 2.6)), 183, 9, 1); one(lerp(362, 292, ramp(s, 0.4, 2.6)), 210, RICH, 7, 1, now); one(56, 214, LAMP, 7, 1, now); for (let n = 0; n < 16; n++) { const t = (now * 0.2 + n / 16) % 1, x = lerp(66, 184, t), y = lerp(210, 172, t), b = k * Math.pow(t, 1.2) * 74; ell(x - b * 0.2, Math.min(244, y + b), 2.2, 2.2); fill(`rgba(${LAMP},${Math.sin(Math.PI * t) ** 0.5 * (1 - k * 0.35)})`); } O.lamp(200, 100, 0.9, now, 1 - 0.75 * k); quad([[180, 110], [220, 110], [216, 118], [184, 118]], '#5a4038', SAND, 1, 1.1);
    },
    just({ s, now }) {
      // 一架天平歪着，一边压着银子；银子拿走，两边慢慢平了，城里的灯一盏盏亮
      const k = ramp(s, 1.6, 5), t = lerp(0.9, 0, k) + Math.sin(now * 2.4) * 0.12 * (1 - ramp(s, 4.6, 6.6)) * k; field(now, { gy: 176, k: 0.45 }); J.town(330, 206, 0.8, now, 0.15 + 0.85 * k); J.town(60, 206, 0.8, now, 0.15 + 0.85 * k); glow(200, 86, 160, 0.55 * k, GOLD); const [A, B] = C.scales(200, 62, 1.35, t); for (const [x, y] of [A, B]) S.stone(x - 6, y - 2, 9, 2); if (k < 1) { const p = ramp(s, 1, 3); fade(1 - ramp(p, 0.7, 1), () => W.silver(B[0] + 12 + p * 70, B[1] + 4 + p * p * 60, 7, 0.8)); } kin(200, 236, now, 1.2);
    },
    altar({ s, now }) {
      // 坛旁边插着一根雕过的木柱、一根石柱；两样都放倒了、挪开，只剩下坛和上面的火
      const k = ramp(s, 1.4, 4.2), q = ramp(s, 1.8, 4.6), z = ramp(s, 4.4, 6.6); field(now, { gy: 160, k: 0.4 }); glow(200, 150, 190, 0.3 + 0.35 * z, GOLD); fade(1 - z * 0.75, () => { at(100, 224, 0, () => { g.scale(-1, 1); J.asherah(0, 0, 1.25, { fall: k }); }); at(306, 226, 1.5 * q, () => J.stele(0, 0, 1.3, 1)); }); J.stoneAltar(200, 226, 1.2, now, { fire: 0.5 + 0.5 * z, smoke: 0.5 }); hands([[150, 246, 5.6], [262, 246, 5.6]], now); one(200, 250, PRIEST, 6.6, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
