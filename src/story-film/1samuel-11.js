// 《撒母耳记上》第 11 章故事版的画面：扫罗救雅比，在吉甲立为王。
// 光：扫罗 = 紫加王冠，撒母耳 = 暖白，以色列人 = 蓝白，亚扪人 = 红（拿辖 = 大的红），从前轻看扫罗的那几个 = 灰褐。
// 方位：约旦河在中间，雅比与亚扪人在河东（右），基比亚、比色、吉甲在河西（左）。右眼那一段只画成对的灯，不画伤。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, SAMUEL } from './1samuel-1.js';
import { SAUL, king } from './1samuel-10.js';

const STONE = '222,204,170', WOOD = '196,150,100', HIDE = '232,170,140', DULL = '156,138,142', JUDAH = '255,214,150';
const RND = (() => { const r = seeded(1511); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '对着基列的雅比城安营', set: 'siege', dur: 7, p: {} },
  { at: '加在全以色列身上的羞辱', set: 'lamps', dur: 6.5, p: {} },
  { at: '请宽限我们七天', set: 'seven', dur: 7.5, p: {} },
  { at: '全体百姓就放声大哭', set: 'weep', dur: 7, p: {} },
  { at: '跟在牛群后面从田里回来', set: 'field', dur: 7, p: {} },
  { at: '他怒气大发', set: 'anger', dur: 6.5, p: {} },
  { at: '他拿了一对牛，切成块', set: 'pieces', dur: 7.5, p: {} },
  { at: '他们就像一个人一样出来了', set: 'asone', dur: 7, p: {} },
  { at: '扫罗在比色', set: 'bezek', dur: 7.5, p: {} },
  { at: '他们叫使者回去对雅比的人说', set: 'glad', dur: 7.5, p: {} },
  { at: '救兵要来的事', set: 'trick', dur: 7, p: {} },
  { at: '扫罗把百姓分成三队', set: 'three', dur: 7, p: {} },
  { at: '没有两个人还在一起', set: 'scatter', dur: 7, p: {} },
  { at: '把他们交出来，我们要杀了他们', set: 'judge', dur: 6, p: { free: 0 } },
  { at: '今天不可杀死一个人', set: 'judge', dur: 6.5, p: { free: 1 } },
  { at: '来，我们到吉甲去', set: 'march', dur: 7.5, p: {} },
  { at: '在耶和华面前立扫罗为王', set: 'renew', dur: 7, p: {} },
  { at: '他们又献平安祭', set: 'feast', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'judge' ? { free: 0 } : {}]));

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = king(K), { circlet, above, blade, bowl, box, crown, curve, day, dots, fade, fire, foe, folk, gust, haze, hill, house, jordan, lamp, land, mat, oak, olive, one, out, ox, prints, quad, rings, road, sam, saul, say, shape, shield, smoke, spear, stoneAltar, tears, tent, tool, town, tufts, twelve, village } = S;
  /** 拿辖：大的红光，旁边一根矛 */
  const nahash = (x, y, r, now, a = 1) => { one(x, y, FOE, r, a, now); ring(x, y, r * 1.6, FOE, 0.6 * a, 1.2); spear(x + r * 1.9, y + r * 1.4, r * 4.4, a); };
  /** 套在两头牛脖子上的轭 */
  const yoke = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); for (const e of [-38, -16, 16, 38]) { seg(e, -4, e + Math.sign(e) * 2, 21, WOOD, 1, 3.4); seg(e, -4, e + Math.sign(e) * 2, 20, '90,62,38', 1, 1.4); } shape([[-46, -2], [-26, -12, 0, -5], [26, -12, 46, -2], [44, 5], [26, -3, 0, 4], [-26, -3, -44, 5]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.6); seg(-3, -6, -3, 5, GOLD, 1, 2); seg(3, -6, 3, 5, GOLD, 1, 2); });
  const parcel = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-12, -2], [-13, -13, -2, -14], [12, -15, 13, -4], [13, 3, 0, 3], [-12, 3, -12, -2]]); g.closePath(); fill('#7a4438'); ink(HIDE, 1, 1.3); seg(-11, -6, 12, -7, GOLD, 0.9, 1.2); seg(0, -14, 1, 3, GOLD, 0.9, 1.2); });
  /** 掉眼泪：单独一滴，落下去就没了 */
  const weep = (x, y, now, a) => S.tears(x, y, y + 32, now, a);
  const noon = (x, y, now, a = 1) => fade(a, () => { haze(x, y, 130, 110, 1.4, '255,214,130'); ell(x, y, 17, 17); fill('#ffe29e'); ink('255,244,214', 1, 1.4); });
  const rise = (x, y, now, a, { n = 7, dx = 20, fan = 0.16, reach = 80, c = LAMP } = {}) => { for (let k = 0; k < n; k++) { const e = k - (n - 1) / 2, dir = Math.sin(e * fan), up = -Math.cos(e * fan); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + k * 0.37 + m / 3) % 1, r = q * reach, l = 13, X = x + e * dx + dir * r, Y = y + up * r, w = k % 2 ? 2.4 : -2.4; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + dir * l * 0.5 + w, Y + up * l * 0.5, X + dir * l, Y + up * l); ink(k % 2 ? c : LAMP, 0.95 * a * Math.sin(Math.PI * q), 1.6); } } }; // 声音顺着各个方向散出去：一根根短线，不画一叠弧线（像 Wi-Fi）
  return {
    siege({ now, s }) {
      day(0.35); land(176); const t = ramp(s, 0, 5); hill(128, 150, 190, 180); town(120, 176, 0.96, now, 0.7); tufts(212, 60, now, 40); for (let n = 0; n < 14; n++) folk(46 + n * 14 + RND[n] * 5, 128 + RND[n + 20] * 6, 3); for (let n = 0; n < 9; n++) { const k = ramp(s, 2 + n * 0.25, 3 + n * 0.25); fade(k, () => tent([276, 312, 348, 384, 294, 334, 374, 420, 460][n], [180, 178, 181, 179, 196, 197, 195, 184, 194][n], 0.95, 0.6, FOE)); }
      for (let n = 0; n < 78; n++) { const x1 = 30 + RND[n] * 360, y = 214 + RND[n + 100] * 42 - Math.max(0, x1 - 260) * 0.05; const x = lerp(x1 + 330, x1, t); foe(x, y, 3.6); if (n % 3 === 0) spear(x + 5, y + 6, 26, 0.9); } nahash(lerp(470, 214, t), 206, 11, now); const v = ramp(s, 4.6, 6); say(118, 162, 0.6, now, LAMP, v, 34, 12);
    },
    lamps({ now, s }) {
      // 城墙前面，每个人跟前两盏灯；红影从东边压过来，右边那一盏眼看要灭。还没有发生，所以都剩一点火星
      const t = ramp(s, 1, 5); sky(0.7); town(-36, 170, 1.15, now, 0.5); town(330, 170, 1.15, now, 0.5); S.ground(170, '#1b2240'); { const q = g.createLinearGradient(lerp(620, 160, t), 0, lerp(860, 560, t), 0); q.addColorStop(0, 'rgba(120,30,24,0)'); q.addColorStop(1, 'rgba(160,44,32,0.8)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } const nx = lerp(500, 366, t); nahash(nx, 116, 19, now); say(nx, 116, 2.5, now, FOE, 1, 80, 32);
      for (let n = -3; n < 7; n++) { const x = 52 + n * 98, k = ramp(s, 1.2 + (6 - n) * 0.36, 2.6 + (6 - n) * 0.36); one(x, 200, LAMP, 10, 1, now); lamp(x - 21, 246, now + n, 1, 1.6); lamp(x + 21, 246, now + n * 2, 1 - 0.85 * k, 1.6); haze(x + 24, 236, 34, 28, 0.9 * k, FOE); }
    },
    seven({ now, s }) {
      day(0.25); land(172); jordan(188, 174, now, 24); hill(322, 140, 150, 176); town(318, 172, 0.72, now, 0.6); for (const [x, y] of [[250, 196], [282, 206], [324, 212], [366, 206], [398, 196]]) tent(x, y, 0.85, 0.5, FOE); for (let n = 0; n < 16; n++) foe(248 + n * 10.4, 222 + RND[n] * 16, 3.2); nahash(272, 246, 7, now);
      for (let n = 0; n < 7; n++) { const k = ramp(s, 0.3 + n * 0.28, 0.9 + n * 0.28), x = 92 + n * 36; haze(x, 54, 26, 26, 0.7 * k); ell(x, 54, 9 * k, 9 * k); fill('#ffe29e'); shape([[x - 13, 66], [x, 60, x + 13, 66]]); ink(PALE, 0.8 * k, 1.2); } // 七个日出
      for (const [x, y] of [[20, 190], [68, 182], [-30, 206], [30, 236]]) village(x, y, 0.22, 0.6, now, x * 0.01); const t = ramp(s, 1.8, 7); [[300, 168, 200, 196, 82, 184], [304, 172, 200, 216, 40, 194], [308, 176, 200, 238, 52, 234]].forEach(([a, b, c, d, e, f], n) => { const P = curve([a, b], [c + 50, d - 22], [c, d], [e, f]), k = cl(t * 1.12 - n * 0.06), [x, y] = P(k); prints(P, k, LAMP, 1.1, 0.045); one(x, y - 5, LAMP, 6, 1, now); });
    },
    weep({ now, s }) {
      day(0.22); land(180); hill(110, 150, 180, 184); town(104, 178, 1, now, 0.7); const t = ramp(s, 0, 2.6), c = ramp(s, 2.6, 4); prints((q) => [lerp(460, 262, q), lerp(206, 226, q)], t, LAMP, 1.2, 0.06); for (const [d, y] of [[0, 222], [20, 234]]) one(lerp(430, 246, t) + d, y, LAMP, 7.5, 1, now); say(246, 222, Math.PI, now, LAMP, t * (1 - c * 0.7), 34, 13); const C = [[36, 226], [70, 242], [102, 222], [136, 246], [168, 228], [60, 210], [134, 208], [12, 246], [196, 246]]; C.forEach(([x, y], n) => { one(x, y + Math.sin(now * 9 + n) * 0.9 * c, LAMP, 6.8, 1 - 0.25 * c, now); weep(x, y, now + n * 0.7, c); }); rise(104, 200, now, c, { n: 11, dx: 18, fan: 0.07, reach: 120 }); // 哭声一缕缕往上
    },
    field({ now, s }) {
      day(0.4); land(168); for (let n = 0; n < 11; n++) { g.beginPath(); g.moveTo(L, 178 + n * 9); g.quadraticCurveTo(0, 172 + n * 10, 230 - n * 6, 184 + n * 9); ink('206,160,116', 0.5, 1.6); } hill(350, 138, 120, 172); town(340, 170, 0.6, now, 0.7); for (let n = 0; n < 12; n++) { const x = 288 + RND[n] * 92, y = 190 + RND[n + 20] * 22; folk(x, y, 4, 0.8); if (n % 2) weep(x, y, now + n, 0.8); } const t = ramp(s, 0, 5), o = lerp(-150, 0, t), st = s < 5 ? now * 4 : 0.7; ox(214 + o, 238, 0.82, st); ox(150 + o, 244, 0.86, st + 1); saul(64 + o, 224, 12, now); prints((q) => [lerp(-120, 50 + o, q), 246], 1, SAUL, 1.2, 0.08); seg(76 + o, 236, 96 + o, 204, WOOD, 1, 2.2); say(64 + o, 224, -0.35, now, SAUL, ramp(s, 5, 5.8), 60, 18, 0.35); // 赶牛的棍子
    },
    anger({ now, s }) {
      const a = ramp(s, 0.2, 1.6), b = ramp(s, 2.2, 4.4); sky(0.8 - b * 0.3); { const q = g.createLinearGradient(0, 40, 0, 250); q.addColorStop(0, 'rgba(120,40,24,0)'); q.addColorStop(1, `rgba(170,66,34,${0.55 * b})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } land(212); const j = Math.sin(now * 30) * b * 0.9; ox(70 - b * 18, 236, 0.66, 0.9); ox(40 - b * 18, 248, 0.7, 0.7); gust(206, 176, now, a, 1.15); at(206 + j, 224, 0, () => { fade(b, () => { fire(-44, 2, 1.7, now, 0.85); fire(46, 2, 1.8, now + 2, 0.85); fire(0, 4, 2, now + 1, 0.9); }); }); saul(206 + j, lerp(196, 170, b), lerp(13, 22, b), now); for (let n = 0; n < 4; n++) { const q = (now * 0.5 + n / 4) % 1; ell(206, 236, 40 + q * 170, 7 + q * 26); ink('240,150,90', 0.8 * b * (1 - q), 1.5); }
    },
    pieces({ now, s }) {
      day(0.2); K.hills(128, L - 200, R + 200, 1); S.ground(128, '#172241'); const V = [[24, 146], [104, 136], [200, 134], [300, 137], [380, 148], [6, 196], [396, 200], [30, 246], [368, 250], [-150, 150], [-220, 210], [560, 150], [640, 214], [490, 240]]; const O = [200, 206]; V.forEach(([x, y], n) => { const t = ramp(s, 1.8 + (n % 5) * 0.22, 6 + (n % 3) * 0.4); village(x, y, 0.24, lerp(0.2, 1, ramp(t, 0.85, 1)), now, n * 0.13); const e = 0.9, P = (q) => [lerp(O[0], x, q * e), lerp(O[1] + 6, y + 6, q * e)]; prints(P, t, LAMP, 1, 0.07, 0.16); const [a, b] = P(lerp(0.16, 1, t)); one(a, b, LAMP, 5, ramp(s, 0.8, 1.6), now); parcel(a + (x < 200 ? 9 : -9), b + 2, 0.72); });
      haze(200, 204, 90, 50, 0.8, '240,150,90'); yoke(200, 208, 1.05, 0.08); saul(200, 178, 11, now); { ell(200, 244, 58, 6); fill('rgba(90,58,44,0.6)'); }
    },
    asone({ now, s }) {
      day(0.18); land(150); const t = ramp(s, 0, 5.6); haze(200, 200, lerp(80, 190, t), lerp(50, 110, t), 0.8 * t, LAMP); for (let n = 0; n < 230; n++) { const q = Math.floor(RND[n] * 9), a = (q / 9) * TAU + 0.3 + (RND[n + 300] - 0.5) * 0.12, far = 150 + RND[n + 600] * 240, th = RND[n + 900] * TAU, d = Math.sqrt(RND[n + 200]) * 38, k = ramp(s, RND[n + 600] * 1.8, 3.2 + RND[n + 600] * 2.4); const x = lerp(200 + Math.cos(a) * far * 1.5, 186 + Math.cos(th) * d, k), y = lerp(204 + Math.sin(a) * far * 0.42, 202 + Math.sin(th) * d, k); if (y > 154) light(x, y, 3.4, LAMP, 1); } const o = ramp(s, 5, 6.6); light(186, 202, 40 * o, LAMP, 0.55 * o); ring(186, 202, 48, LAMP, 0.7 * o, 1.4); saul(296, 196, 12, now); prints((q) => [lerp(470, 306, q), 212], o, SAUL, 1.1, 0.1);
    },
    bezek({ now, s }) {
      // 一点光 = 一千人：以色列三百点，犹大三十点
      day(0.3); land(130, 0.9); jordan(368, 132, now, 22); town(430, 138, 0.4, now, 0.6); const B = (x, y, k, c) => { if (k <= 0) return; fade(k, () => { haze(x, y, 44, 26, 0.35, c); for (let r = 0; r < 5; r++) for (let n = 0; n < 6; n++) light(x + (n - 2.5) * 8.2 + (RND[r * 6 + n + Math.round(x)] - 0.5) * 6, y + (r - 2) * 7.6 + (RND[r * 6 + n + 40 + Math.round(x)] - 0.5) * 5 - (1 - k) * 12, 2.5, c, 1); for (const e of [-22, 0, 22]) spear(x + e, y - 12, 17, 0.8, 0, PALE); }); }; for (let n = 0; n < 10; n++) B(42 + (n % 5) * 62, 158 + Math.floor(n / 5) * 44, ramp(s, 0.6 + n * 0.36, 1.2 + n * 0.36), LAMP); B(70, 252, ramp(s, 4.8, 5.6), JUDAH); const T = ramp(s, 0.4, 6), x = lerp(8, 330, T); prints((q) => [lerp(8, x, q), 232], 1, SAUL, 1, 0.05); saul(x, 226, 10, now); sam(lerp(-24, 298, T), 236, 7.5, now);
    },
    glad({ now, s }) {
      const t = ramp(s, 0, 4), h = ramp(s, 4.2, 5.8); sky(0.9); land(172); jordan(120, 174, now, 24); hill(296, 138, 190, 176); town(290, 174, 1.02, now, lerp(0.25, 1, h)); haze(290, 130, 170, 90, h); const P = curve([-60, 206], [60, 214], [170, 246], [286, 196]), [x, y] = P(t); prints(P, t, LAMP, 1.2, 0.05); for (const d of [0, 1]) one(x + d * 12, y - 4 + d * 9, LAMP, 7, 1, now); for (let n = 0; n < 5; n++) foe(364 + n * 15, 230 + (n % 2) * 11, 3.4, 0.7); for (const x of [366, 402, 440]) tent(x, 216, 0.85, 0.4, FOE);
      const u = ramp(s, 1, 2.4); { const A = curve([440, 160], [400, 40], [280, 10], [150, 44]), v = ramp(s, 1.2, 4.6); dots(A, v, '255,214,130', 26, 1.7); const [a, b] = A(v); noon(a, b, now, u); } // 他们说的「明天」：太阳从东边一路升到高处
      for (let n = 0; n < 26; n++) { const a = 214 + RND[n] * 150, b = 128 + RND[n + 40] * 34; folk(a, b - Math.abs(Math.sin(now * 5 + n)) * 9 * h, 4, h); } rise(290, 118, now, h, { n: 11, dx: 14, fan: 0.12, reach: 66, c: GOLD });
    },
    trick({ now, s }) {
      sky(1); moon(60, 40, 0.9, 0); land(176); hill(56, 126, 170, 180, '#141d3c'); const k = ramp(s, 3.6, 6); for (let n = 0; n < 60; n++) { const x = -110 + RND[n] * 200; folk(x, lerp(160, 116, k) + Math.abs(x - 50) * 0.12 + RND[n + 90] * 10, 3, 0.9 * k); } hill(56, 134, 180, 182, '#1c2a50'); // 山后面的援兵
      town(200, 184, 0.7, now, 0.5); for (let n = 0; n < 10; n++) tent([292, 326, 360, 394, 300, 342, 384, 428, 466, 420][n], [190, 186, 189, 187, 208, 210, 207, 192, 204, 214][n], 0.95, lerp(0.7, 0.12, k), FOE); const t = ramp(s, 0, 2.6); for (const [d, q] of [[0, 0], [-15, 9]]) one(lerp(200, 254, t) + d, lerp(186, 230, t) + q, LAMP, 7, 1, now); prints((q) => [lerp(200, 244, q), lerp(194, 240, q)], t, LAMP, 1, 0.12); nahash(312, 234, 10, now, lerp(1, 0.6, k)); say(256, 232, 0, now, LAMP, t * (1 - k), 30, 13); for (let n = 0; n < 26; n++) { const a = 330 + RND[n + 200] * 170, b = 222 + RND[n + 230] * 36; foe(a, b, 3.6, lerp(1, 0.38, k)); if (n % 3 === 0) spear(a + 6, b + 5, 24, 0.8, lerp(0, 1.45, k)); }
    },
    three({ now, s }) {
      const t = ramp(s, 0.4, 6); sky(0.9); { const q = g.createRadialGradient(470, 180, 10, 470, 180, 300); q.addColorStop(0, `rgba(226,150,96,${0.5 + 0.2 * t})`); q.addColorStop(1, 'rgba(226,150,96,0)'); g.fillStyle = q; g.fillRect(L, -300, R - L, 700); } land(150); const TN = [[266, 172], [306, 166], [348, 170], [388, 166], [252, 202], [294, 208], [336, 204], [380, 210], [272, 240], [318, 246], [364, 240], [430, 180], [430, 226]]; TN.forEach(([x, y], n) => { const f = ramp(s, 3 + (x - 250) / 60, 4 + (x - 250) / 60); at(x, y, f * 0.5, () => tent(0, 0, 1.05, 0.5 * (1 - f), FOE)); }); for (let n = 0; n < 54; n++) { const x = 250 + RND[n] * 190, y = 164 + RND[n + 60] * 86, f = ramp(s, 3 + (x - 250) / 60, 4.4 + (x - 250) / 60); foe(x + f * 44, y + Math.sin(now * 12 + n) * f * 2, 3.5, 1); }
      [[[-170, 176], [40, 128], [180, 148], [330, 172]], [[-190, 214], [0, 214], [150, 212], [322, 208]], [[-170, 246], [40, 290], [180, 266], [330, 240]]].forEach((c, m) => { const P = curve(...c); for (let n = 29; n >= 0; n--) { const q = lerp(0.36, 1, t) - Math.floor(n / 3) * 0.052; if (q < 0) continue; const [x, y] = P(q); const v = y + ((n % 3) - 1) * 8.5; folk(x + (n % 3) * 3, v, 3.9); if (n % 3 === 0) spear(x + 6, v + 6, 28, 0.95, 0.55, PALE); } if (m === 1) { const [x, y] = P(lerp(0.36, 1, t)); saul(x + 18, y, 9.5, now); } });
    },
    scatter({ now, s }) {
      const t = ramp(s, 0, 6.2); day(0.7); noon(lerp(300, 214, t), lerp(96, 38, t), now); land(150); for (const [x, y, r] of [[96, 184, 1.1], [146, 206, 1.4], [58, 222, -1.2], [196, 178, 1.3]]) at(x, y, r, () => tent(0, 0, 1, 0.05, FOE)); for (const [x, y, r] of [[120, 244, 1.3], [178, 236, -1], [84, 250, 0.4]]) shield(x, y, 0.8, r); for (let n = 0; n < 15; n++) out(70 + RND[n + 60] * 150, 172 + RND[n + 80] * 84, 4, FOE, 0.75); for (let n = 0; n < 44; n++) folk(lerp(-190, -120, t) + RND[n] * 210, 168 + RND[n + 40] * 88, 3.9); saul(lerp(24, 96, t), 212, 10, now);
      [[250, 172], [304, 162], [358, 178], [412, 164], [276, 204], [338, 214], [396, 206], [246, 244], [308, 250], [370, 246], [470, 190], [520, 236], [580, 180], [450, 246]].forEach(([x, y], n) => { const u = ramp(s, 0.2 + RND[n + 120], 5.6), x0 = 180 + (RND[n + 130] - 0.5) * 60, y0 = 208 + (RND[n + 140] - 0.5) * 34; const a = lerp(x0, x, u), b = lerp(y0, y, u); prints((q) => [lerp(x0, a - 7, q), lerp(y0 + 6, b + 6, q)], 1, FOE, 0.85, 0.12, 0.3); foe(a, b, 4.8); }); // 每一个都是单独跑的
    },
    judge({ now, s, p, B }) {
      day(0.55); land(164); const f = p.free, near = B.p.free ? 1 : ramp(s, 0, 4.2), RX = lerp(150, 84, near), RY = lerp(56, 32, near); above(214, 0.95 * f, now, -80); for (let n = 0; n < 56; n++) folk(-120 + RND[n] * 640, 176 + RND[n + 60] * 16, 3.4, 0.8); sam(332, 196, 10, now); saul(286, 200, 13, now); say(286, 200, 2.7, now, SAUL, f, 70, 22);
      const cx = 140, cy = 222; [[-13, -6], [12, -8], [-4, 9], [17, 8]].forEach(([a, b], n) => { const x = lerp(cx + a, [52, 104, 158, 212][n], f), y = lerp(cy + b, [232, 226, 232, 226][n], f); one(x + Math.sin(now * 13 + n) * (1 - f), y, f > 0.5 ? LAMP : DULL, lerp(7, 9.5, f), 1, now); if (f > 0.05) ring(x, y, 15, GOLD, 0.8 * f, 1.2); }); for (let n = 0; n < 13; n++) { const a = (n / 13) * TAU + 0.2, x0 = cx + Math.cos(a) * RX, y0 = cy + Math.sin(a) * RY, x = lerp(x0, 12 + n * 19, f), y = lerp(y0, 198 + (n % 2) * 9, f); one(x, y, LAMP, 6.6, 1, now); const w = f; at(lerp(x0, 22 + (n % 7) * 38, w), lerp(y0, 252 + (n > 6 ? 9 : 0), w), 0, () => { const tx = lerp(-Math.cos(a) * lerp(20, 44, near), 19, w), ty = lerp(-Math.sin(a) * 17, 3 * (n % 3 - 1), w), bx = lerp(Math.cos(a) * 9, -19, w), by = lerp(Math.sin(a) * 5 + 2, 2, w), d = Math.atan2(ty - by, tx - bx); seg(bx, by, tx, ty, '206,150,96', 1, 1.9); at(tx, ty, d, () => { path([[0, -3], [10, 0], [0, 3]]); g.closePath(); fill('rgb(176,188,210)'); }); }); }
    },
    march({ now, s }) {
      day(0.4); land(156); hill(372, 118, 120, 160); town(376, 134, 0.42, now, 0.7); jordan(206, 158, now, 26); twelve(70, 214, 66, 20, 0.9); const P = curve([356, 142], [330, 214], [220, 236], [66, 226]), t = lerp(0.1, 0.92, ramp(s, 0, 7)); road(curve([356, 142], [330, 216], [180, 240], [-60, 228]), 5, 38); tufts(210, 60, now, 40); for (const [x, y, k] of [[20, 180, 0.6], [128, 178, 0.55]]) olive(x, y, k, now); for (let n = 64; n >= 0; n--) { const q = t - 0.07 - n * 0.0115; const [x, y] = P(Math.max(0, q)); if (q < 0) continue; folk(x + (RND[n] - 0.5) * 10, y + (RND[n + 70] - 0.5) * 24 * lerp(0.3, 1, q) - 3, lerp(2.4, 4.3, q)); } const [a, b] = P(t), [c, d] = P(Math.max(0, t - 0.05)); prints(P, t, SAMUEL, 1, 0.05); saul(c, d + 2, 9, now); sam(a - 4, b - 8, 9, now); // 从雅比下来，过约旦河到河西
    },
    renew({ now, s }) {
      day(0.35); land(166); jordan(364, 168, now, 24); twelve(196, 212, 142, 34, 1.5); const c = ramp(s, 1.2, 3.6), a = ramp(s, 3.4, 5); above(200, 0.35 + 0.65 * a, now, -80); shape([[150, 236], [166, 218, 200, 216], [236, 218, 250, 236]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.4); one(204, 199, SAUL, 15, 1, now); sam(150, 206, 11, now); { const x = lerp(150, 204, c), y = lerp(188, 181, c) - Math.sin(Math.PI * c) * 34; haze(x, y - 8, 50, 40, 0.9); c < 0.97 ? circlet(x, y, 1.8) : crown(x, y, 1.8); } for (let n = 0; n < 74; n++) { const q = Math.PI * (0.03 + RND[n + 30] * 0.94), d = 1 + RND[n + 160] * 1.2, x = 200 + Math.cos(q) * 104 * d, y = 226 + Math.sin(q) * 20 * d; folk(x, y + 4 * a, 4, 1); } for (let n = 0; n < 3; n++) { const q = (now * 0.25 + n / 3) % 1; ring(204, 199, 20 + q * 60, GOLD, 0.8 * a * (1 - q), 1.4); }
    },
    feast({ now, s }) {
      day(0.12); land(160); twelve(200, 178, 170, 14, 0.8); stoneAltar(200, 206, 0.92, now, { smoke: 1 }); const k = ramp(s, 0.4, 3), sp = ramp(s, 0, 2); for (const [x, y] of [[84, 262], [200, 268], [316, 262]]) { mat(x, y, 48); for (const e of [-22, 2, 24]) bowl(x + e, y - 4, 0.72, 1, k); } for (let n = 0; n < 30; n++) { const a = (n / 30) * TAU + now * 0.22 * (1), x = 200 + Math.cos(a) * 150, y = 218 + Math.sin(a) * 26; if (Math.abs(x - 200) < 42 && y < 214) continue; one(x, y - Math.abs(Math.sin(now * 4 + n * 1.1)) * 11 * sp, LAMP, 5.6, 1, now); } tool('drum', 40, 214, 0.86, now); tool('lyre', 366, 214, 0.86, now); saul(150, 232, 12, now); sam(252, 234, 10, now); const h = ramp(s, 3, 5); for (let n = 0; n < 34; n++) { const q = (now * 0.12 + RND[n + 300]) % 1, x = 200 + (n % 2 ? 1 : -1) * (46 + RND[n + 340] * 130); ell(x + Math.sin(now + n) * 3, lerp(196, 84, q), 1.8, 1.8); fill(`rgba(${n % 3 ? GOLD : LAMP},${h * Math.sin(Math.PI * q)})`); } // 欢乐：光点往上升
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
