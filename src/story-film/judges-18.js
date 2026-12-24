// 《士师记》第 18 章故事版的画面：但支派拿走米迦的像，占了拉亿。
// 光：但支派的人 = 偏蓝的光（五个探子大一点），米迦 = 琥珀，少年利未人 = 天青，拉亿的百姓 = 米白，别的以色列人 = 蓝白。
// 像只露石座和银光；拿走以后画成一筐漏出来的银光。拉亿 = 雪山（黑门山）脚下、有泉水的城。上帝没有回话的地方，天上就没有金光。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MUD, STONE, WOOD } from './judges-1.js';
import { SILVER } from './judges-16.js';
import { LEVI, MICAH, micah } from './judges-17.js';

export const DAN = '132,170,255', LAISH = '240,226,192';
const RND = (() => { const r = seeded(1823); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '还没有分到自己的地', set: 'lots', dur: 7, p: {} },
  { at: '他们从琐拉和以实陶派出五个勇士', set: 'five', dur: 7, p: {} },
  { at: '他们听出了那个少年利未人的口音', set: 'voice', dur: 7, p: {} },
  { at: '平平安安地去吧', set: 'peace', dur: 7, p: {} },
  { at: '来到最北边的拉亿城', set: 'laish', dur: 7.5, p: { war: 0 } },
  { at: '起来，我们上去攻打他们', set: 'report', dur: 7, p: {} },
  { at: '他们在犹大的基列耶琳安营', set: 'camp', dur: 7, p: {} },
  { at: '又来到了米迦的家', set: 'again', dur: 7, p: {} },
  { at: '六百个带着兵器的人站在门口', set: 'gate', dur: 7, p: {} },
  { at: '把像和以弗得都拿了出来', set: 'take', dur: 7, p: {} },
  { at: '还是做一个支派的祭司好', set: 'which', dur: 7.5, p: {} },
  { at: '走进他们中间', set: 'join', dur: 6.5, p: {} },
  { at: '放在前头', set: 'away', dur: 7, p: {} },
  { at: '朝他们呼喊', set: 'chase', dur: 7, p: { back: 0 } },
  { at: '我还剩下什么', set: 'left', dur: 7, p: {} },
  { at: '就转身回家去了', set: 'chase', dur: 7, p: { back: 1 } },
  { at: '又放火烧了那城', set: 'laish', dur: 7.5, p: { war: 1 } },
  { at: '因为那城离西顿很远', set: 'sidon', dur: 7, p: {} },
  { at: '但支派的人重新建造那城', set: 'build', dur: 7, p: {} },
  { at: '他们立起了那个雕像', set: 'heirs', dur: 7.5, p: {} },
  { at: '上帝的殿在示罗的整段日子', set: 'shiloh', dur: 7.5, p: {} },
];
const START = { laish: { war: 0 }, chase: { back: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, ell, fill, ink, moon, seg, sky, at } = K;
  const S = micah(K), { above, box, chapel, chest, clay, curve, day, donkey, ephod, fade, fire, folk, haze, highland, home, house, knoll, land, levi, mic, olive, one, out, prints, quad, road, say, shape, sheep, smoke, spear, spring, tell } = S;
  const dan = (x, y, r = 3.8, a = 1) => one(x, y, DAN, r, a, 0), scout = (x, y, now = 0, a = 1) => one(x, y, DAN, 6, a, now);
  /** 一群带兵器的但人 */
  const men = (cx, cy, w, d, n, { seed = 0, a = 1, now = 0, go = 0, r = 3.8, arms = 3, h = 24 } = {}) => { for (let m = 0; m < n; m++) { const x = cx + (RND[(m * 2 + seed) % 900] - 0.5) * 2 * w, y = cy + (RND[(m * 2 + 1 + seed) % 900] - 0.5) * 2 * d - Math.abs(Math.sin(now * 6 + m)) * 2 * go; if (m % arms === 0) spear(x + 5, y + 7, h, 0.95 * a, 0, PALE); dan(x, y, r, a); } };
  /** 一筐漏出来的银光：拿走的像装在里面 */
  const load = (x, y, k, now) => { haze(x, y - 26 * k, 48 * k, 34 * k, 1.3, SILVER); chest(x, y, k); ell(x, y - 26 * k, 22 * k, 4.4 * k); fill(`rgba(${SILVER},0.95)`); };
  /** 拉亿一带：北边的雪山、城 */
  const north = (now, x = 224, o = {}) => { const RG = [[L, 176], [-60, 160], [10, 128], [60, 104], [104, 78], [138, 70], [170, 50], [200, 56], [232, 40], [270, 46], [300, 62], [342, 70], [380, 96], [430, 120], [500, 150], [R, 176]]; quad(RG, '#24304e', PALE, 0.8, 1.3); for (let n = 3; n < 13; n++) { const [a, b] = [RG[n], RG[n + 1]]; for (let m = 0; m < 5; m++) { const u = m / 5, x0 = lerp(a[0], b[0], u), y0 = lerp(a[1], b[1], u) + 2, h = Math.max(4, (112 - y0) * (0.35 + RND[n * 7 + m] * 0.55)), w = 3 + RND[n * 5 + m + 90] * 3; quad([[x0 - w, y0 + 1], [x0 + w + 2, y0 + 1], [x0 + w * 0.4 + (x0 - 235) * 0.12, y0 + h], [x0 - w * 0.2 + (x0 - 235) * 0.12, y0 + h * 0.9]], 'rgba(205,217,240,0.9)'); } } S.ground(176, '#24403c'); tell(x, 206, 0.98, now, o); };
  return {
    lots({ now, s }) {
      day(0.35); S.far(140, 0.5); S.ground(156, '#24353c'); const P = [[[-70, 206], [-50, 168], [40, 168], [36, 206]], [[48, 200], [52, 166], [140, 166], [146, 200]], [[260, 200], [264, 166], [350, 166], [360, 200]], [[370, 206], [360, 168], [450, 168], [472, 206]], [[-34, 270], [-14, 216], [84, 216], [78, 270]], [[326, 270], [318, 214], [420, 214], [438, 270]]]; P.forEach((q, n) => { quad(q, ['#33422f', '#2c4350', '#3d3a2e', '#2f4238'][n % 4]); for (let e = 0; e < 4; e++) { const [a, b] = [q[e], q[(e + 1) % 4]]; for (let m = 0; m < 12; m++) { ell(lerp(a[0], b[0], m / 12), lerp(a[1], b[1], m / 12), 4.6, 3.3, m); fill(m % 2 ? '#4a5170' : '#3b4562'); ink(STONE, 0.95, 0.9); } } const cx = (q[0][0] + q[2][0]) / 2, y = q[0][1]; house(cx, y - 8, 0.42, now, { lit: 1, stair: 0 }); for (let m = 0; m < 4; m++) folk(cx - 24 + m * 16, y - 5 + (m % 2) * 3, 3.4); });
      const t = Math.min(s, 6.6), W = (v) => [202 + Math.sin(v * 0.95 - 0.4) * 30, 226 + Math.cos(v * 1.3) * 12]; prints((q) => { const [x, y] = W(q * 6.6); return [x, y + 14]; }, cl(t / 6.6), DAN, 1, 0.035); const [wx, wy] = W(t); for (let n = 0; n < 34; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 40]); dan(wx + Math.cos(a) * d * 46, wy + Math.sin(a) * d * 18, 3.8); } // 别人都有一块地，只有他们没有
    },
    five({ now, s }) {
      sky(1); moon(54, 40, 1, 0); land(146); knoll(250, 104, 260, 206, { terr: 5 }); S.ground(204, '#24353c'); tell(-20, 214, 0.42, now, { lit: 0.8 }); tell(52, 206, 0.34, now, { lit: 0.8 }); home(270, 214, 0.86, now, { god: 0.7 }); const Q = curve([20, 222], [80, 262], [170, 262], [246, 226]), t = ramp(s, 0.2, 6); road(Q, 12, 20, 0.8); prints(Q, Math.min(0.94, t), DAN, 1.1, 0.045); for (let n = 0; n < 5; n++) { const [x, y] = Q(cl(t * 1.28 - n * 0.07, 0, 0.98)); scout(x, y - 6, now + n, cl(t * 12 - n * 0.8)); }
    },
    voice({ now, s }) {
      chapel(now); const t = ramp(s, 1.6, 4.6); levi(284, 216, 9.5, now); say(278, 216, Math.PI, now, LEVI, 1 - ramp(s, 4.6, 5.4), 140, 16, 0.4); for (let n = 0; n < 5; n++) scout(lerp(50 - n * 14, 226 - n * 25, t), lerp(222, 228 + (n % 2) * 12, t), now + n); say(236, 226, 0, now, DAN, ramp(s, 5, 5.8), 30, 10);
    },
    peace({ now, s }) {
      day(0.5); highland(now, 184, { tops: [92, 108, 84], near: 0 }); home(96, 222, 1.05, now, { god: 1 }); const Q = curve([190, 236], [250, 262], [300, 230], [440, 212]), t = ramp(s, 1.6, 6.6); road(Q, 26, 14, 0.95); olive(336, 204, 0.8, now); levi(214, 218, 9.5, now); say(220, 218, 0.15, now, LEVI, 1 - ramp(s, 3, 4), 60, 14); prints(Q, t * 0.8, DAN, 1.1, 0.05); for (let n = 0; n < 5; n++) { const [x, y] = Q(cl(0.06 + t * 0.74 - n * 0.06)); scout(x, y - 6 - n * 0.6, now + n); }
    },
    laish({ now, s, B }) {
      if (!B.p.war) { day(0.55); north(now, 224, { lit: 0.9, open: 1 }); spring(82, 236, 0.86, now); for (const [x, y, k] of [[-40, 212, 1], [366, 218, 1], [470, 226, 1.1], [30, 206, 0.8]]) olive(x, y, k, now); S.tufts(224, 60, now, 60); for (const [x, y, k] of [[150, 244, 0.7], [186, 256, 0.75], [330, 250, 0.7]]) sheep(x, y, k, now); for (let n = 0; n < 15; n++) one(168 + RND[n] * 130 + Math.sin(now * 0.4 + n) * 5, 222 + RND[n + 30] * 24, LAISH, 4, 1, now); const t = ramp(s, 1, 4); for (let n = 0; n < 5; n++) scout(lerp(-60, 22, t) - n * 11 + (n % 2) * 4, 190 + n * 6, now + n); }
      else { const t = ramp(s, 1.4, 5), w = ramp(s, 0, 3); sky(0.7 - t * 0.3); north(now, 224, { lit: 0.8 * (1 - t), open: 1, burn: t }); spring(82, 236, 0.86, now); for (let n = 0; n < 15; n++) { const x = 168 + RND[n] * 130, y = 222 + RND[n + 30] * 24, d = ramp(s, 1.6 + RND[n + 60] * 3, 2.2 + RND[n + 60] * 3); one(x, y, LAISH, 4, 1 - d, now); out(x, y, 4, LAISH, d); } men(lerp(-140, 70, w), 238, 60, 18, 30, { seed: 40, now, go: 1 - w }); men(lerp(560, 366, w), 238, 60, 18, 30, { seed: 140, now, go: 1 - w }); }
    },
    report({ now, s }) {
      sky(1); land(160); knoll(-60, 104, 230, 200, { terr: 4 }); knoll(470, 108, 230, 200, { terr: 4 }); S.ground(196, '#24353c'); tell(200, 196, 0.6, now, { lit: 0.9 }); const t = ramp(s, 0.2, 2), up = ramp(s, 3.6, 5.4); fire(200, 236, 0.9, now); for (let n = 0; n < 5; n++) scout(lerp(420 + n * 14, 172 + n * 14, t), 212 - (n % 2) * 6, now + n); say(200, 212, 0.5 * Math.PI, now, DAN, ramp(s, 1.8, 2.4), 60, 12, 1.1); for (let n = 0; n < 54; n++) { const a = (n / 54) * TAU, d = 0.8 + RND[n] * 0.5, x = 200 + Math.cos(a) * 128 * d, y = 236 + Math.sin(a) * 30 * d, u = cl(up * 1.6 - RND[n + 60] * 0.6); if (y < 222 && Math.abs(x - 200) < 60) continue; if (n % 2) spear(x + 6, y + 6 - u * 6, 26 * u + 0.1, u, 0, PALE); dan(x, y - u * 9, 4); }
    },
    camp({ now, s }) {
      sky(1); moon(340, 40, 1, 0); land(150); knoll(60, 112, 250, 204, { terr: 4 }); S.ground(200, '#24353c'); tell(60, 150, 0.4, now, { lit: 0.8 }); const t = ramp(s, 0, 3.4); [[120, 218, 1.3], [178, 210, 1.2], [238, 216, 1.3], [298, 210, 1.2], [92, 246, 1.6], [156, 242, 1.5], [222, 248, 1.6], [290, 244, 1.5], [352, 236, 1.4], [30, 230, 1.4], [410, 224, 1.3]].forEach(([x, y, k], n) => { const u = ramp(s, 2.6 + n * 0.22, 3.6 + n * 0.22); if (u > 0.02) at(x, y, 0, () => { g.scale(1, u); S.booth(0, 0, k * 0.95, 0.8); }); }); for (let n = 0; n < 46; n++) { const y = 226 + RND[n + 60] * 36, u = cl(t * 1.4 - RND[n + 120] * 0.4), x = lerp(-160 - RND[n] * 200, 40 + RND[n] * 330, u); if (n % 3 === 0) spear(x + 5, y + 7, 22, 0.9, 0, PALE); dan(x, y, 3.6); } fire(190, 262, 0.6 * ramp(s, 4.6, 5.6) + 0.01, now); fire(320, 258, 0.6 * ramp(s, 5, 6) + 0.01, now + 2);
    },
    again({ now, s }) {
      day(0.55); land(140); knoll(120, 82, 330, 236, { terr: 7 }); knoll(470, 110, 220, 226, { terr: 5 }); S.ground(232, '#24353c'); home(300, 238, 0.9, now, { god: 0.8 }); const Q = curve([-120, 176], [30, 90], [170, 160], [262, 252]), t = ramp(s, 0.2, 6.4); road(Q, 10, 22, 0.95); for (let n = 34; n >= 0; n--) { const q = lerp(0.12, 0.96, t) - n * 0.021; if (q < 0) continue; const [x, y] = Q(q), k = lerp(0.7, 1.05, q); if (n % 2 === 0) spear(x + 4, y + 2, 22 * k, 0.95, 0, PALE); one(x, y - 6 + (n % 3) * 4 * k, DAN, (n < 5 ? 5.4 : 3.8) * k, 1, now); }
    },
    gate({ now, s }) {
      sky(0.9); S.far(150, 0.6); S.ground(196, '#24353c'); home(140, 212, 1.4, now, { god: 1 }); const t = ramp(s, 0.2, 3), k = ramp(s, 3.6, 6.2); for (let m = 0; m < 3; m++) for (let n = 0; n < 24; n++) { const x = -90 + n * 25 + (m % 2) * 12 + (RND[n + m * 24] - 0.5) * 8, y = lerp(330, 236 + m * 14, t) + (RND[n + m * 24 + 100] - 0.5) * 6; if (Math.abs(x - 297) < 22) continue; if ((n + m) % 2 === 0) spear(x + 6, y + 8, 34, 0.95, 0, PALE); dan(x, y, 4.2); } haze(297, 200, 60, 50, 0.8 * k, DAN); for (let n = 0; n < 5; n++) scout(lerp(270 + n * 14, 281 + n * 8, k), lerp(lerp(320, 250, t), 218 + (n % 2) * 7, k), now + n);
    },
    take({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.8, 6), tb = (n) => cl(k * 1.4 - n * 0.1); chapel(now, { god: t > 0.97 ? -0.01 : 1 - t }); seg(290, 106, 334, 106, WOOD, 1, 3); ephod(lerp(311, 470, tb(2)), lerp(153, 200, tb(2)), 0.6); for (let n = 0; n < 2; n++) clay(lerp(30 + n * 32, 470 + n * 34, tb(1)), lerp(178, 226, tb(1)), 0.9, now, 1 - k); const lx = lerp(214, 336, tb(0)), ly = lerp(206, 240, tb(0)); fade(ramp(s, 1.4, 2.4), () => load(lx, ly, 1.1, now)); [[-44, 6], [48, 2], [-34, 18]].forEach(([a, b], n) => scout(lerp(140 + n * 60, lx + a, t), lerp(236, ly + b, t), now + n)); scout(lerp(70, lerp(50, 440, tb(1)), t), 234, now); scout(lerp(330, lerp(326, 430, tb(2)), t), 220, now); levi(96, 244, 9.5, now); say(102, 244, 0, now, LEVI, ramp(s, 3.2, 4), 60, 15);
    },
    which({ now, s }) {
      sky(1); S.far(164, 0.5); S.ground(188, '#24353c'); house(52, 214, 0.8, now, { lit: 1, stair: -1 }); mic(60, 230, 8, now); for (const [x, y, k] of [[250, 200, 0.42], [300, 198, 0.42], [350, 200, 0.44], [270, 214, 0.5], [330, 214, 0.5], [390, 212, 0.5], [450, 206, 0.5], [510, 214, 0.55], [570, 204, 0.5]]) S.booth(x, y, k * 1.9, 0.8); men(350, 242, 118, 22, 58, { seed: 60 }); for (let n = 0; n < 5; n++) scout(246 + (n % 2) * 10, 222 + n * 9, now + n); const q = Math.min(s, 5.6), x = 150 + Math.sin(q * 1.7) * 30 * (1 - ramp(s, 4.4, 5.6)) + 44 * ramp(s, 4.6, 6.6); say(236, 236, Math.PI, now, DAN, 1 - ramp(s, 5, 6), 40, 10); levi(x, 236, 10, now); // 一户人家在左，一整个支派在右
    },
    join({ now, s }) {
      day(0.2); highland(now, 180, { tops: [100, 110, 96], near: 0 }); home(40, 206, 0.8, now, { god: 0 }); const t = ramp(s, 0.4, 4.6); men(290, 234, 112, 24, 70, { seed: 200 }); const x = lerp(96, 286, t), y = lerp(226, 236, t); prints((q) => [lerp(90, x - 14, q), lerp(240, y + 12, q)], t, LEVI, 1.1, 0.07); haze(x, y, 60, 44, 0.9, LEVI); ephod(x + 36, y + 20, 0.5, 1); load(x - 32, y + 16, 0.6, now); levi(x, y, 10, now);
    },
    away({ now, s }) {
      day(0.5); S.far(140, 0.7); knoll(100, 96, 300, 196, { terr: 5 }); S.ground(192, '#24353c'); road((q) => [lerp(L, R, q), 236], 46, 46, 0.9); const t = ramp(s, 0, 6.8) * 130 - 90, w = s < 6.8 ? 1 : 0; for (const [x, k] of [[-110, 0.8], [470, 0.9]]) olive(x, 210, k, now); for (let n = 0; n < 7; n++) dan(t + 300 + (n % 4) * 14, 226 + (n > 3 ? 16 : 0) - Math.abs(Math.sin(now * 5 + n)) * 4 * w, 2.7); sheep(t + 236, 240, 0.85, now * 5 * w); sheep(t + 262, 252, 0.85, now * 5 * w + 1); S.goat(t + 206, 252, 0.9, 1, now, w); donkey(t + 150, 246, 1, 1, now, w); S.sack(t + 138, 208, 0.9); S.sack(t + 157, 209, 0.8); load(t + 84, 250, 0.75, now); levi(t + 48, 238, 8, now); men(t - 40, 238, 66, 18, 40, { seed: 320, now, go: w, h: 28 });
    },
    chase({ now, s, p }) {
      const b = p.back, B = b > 0.001; day(lerp(0.4, 0.15, b)); highland(now, 184, { tops: [96, 104, 92], near: 0 }); home(0, 206, 0.62, now, { god: 0 }); road((q) => [lerp(L, R, q), 238], 34, 34, 0.9); const t = B ? 1 : ramp(s, 0.4, 3.4), k = B ? ramp(s, 2, 6.4) : 0, th = B ? ramp(s, 0, 1.6) * (1 - ramp(s, 3, 4.4)) : 0; men(322 - th * 40 + k * 60, 236, 74, 22, 52, { seed: 90, now, go: k > 0 && k < 1 ? 1 : 0, h: 30 }); for (let n = 0; n < 9; n++) folk(lerp(lerp(-120, 92, t) - RND[n] * 70, -30 - RND[n] * 60, k), 226 + RND[n + 30] * 32, 4); const mx = lerp(lerp(-40, 142, t), 46, k); if (k > 0) prints((q) => [lerp(140, mx + 10, q), 250], k, MICAH, 1.2, 0.09); mic(mx, 236, lerp(10, 7, b), now, 1 - 0.35 * b); if (!B) { say(150, 236, 0, now, MICAH, ramp(s, 2.6, 3.4), 90, 14, 0.5); say(240, 236, Math.PI, now, DAN, ramp(s, 4.6, 5.4), 36, 8); } else say(240 - th * 36, 236, Math.PI, now * 1.6, DAN, th, 60, 10, 0.7);
    },
    left({ now, s }) {
      const t = ramp(s, 0.6, 4.4); chapel(now, { god: -0.01, lit: 1 - t * 0.75 }); // 座上空了
      seg(290, 106, 334, 106, WOOD, 1, 3); mic(lerp(330, 206, t), lerp(236, 218, t), lerp(10, 7.5, t), now, 1 - t * 0.3); prints((q) => [lerp(326, 216, q), lerp(250, 232, q)], t, MICAH, 1, 0.12);
    },
    sidon({ now, s }) {
      sky(0.9); g.fillStyle = '#1c3562'; g.fillRect(L, 150, 500, 300); for (let n = 0; n < 9; n++) seg(L, 156 + n * 12, 60 - n * 7, 156 + n * 12, LAMP, 0.5, 0.9); shape([[76, 150], [56, 200, 20, 240], [0, 270, -30, 320], [R, 320], [R, 150]]); g.closePath(); fill('#24353c'); ink('255,232,190', 0.8, 1.4); knoll(250, 104, 190, 214, { terr: 0, c: '#1e2c44' }); knoll(180, 72, 130, 226, { terr: 0 }); tell(58, 214, 0.42, now, { lit: 1, open: 1 }); tell(338, 236, 0.62, now, { lit: 0, burn: 0.5 }); smoke(338, 180, 150, now, 1, 2); const t = ramp(s, 0.6, 3.6); for (let n = 0; n < 7; n++) out(290 + n * 16, 250 + (n % 2) * 8, 3.8, LAISH, 1); say(296, 234, Math.PI, now, LAISH, 1 - ramp(s, 3.4, 5.4), 70, 14, 0.4); for (let n = 0; n < 4; n++) one(40 + n * 12, 224 + (n % 2) * 6, LAISH, 3.4, t, now); // 隔着山，海边那座城的灯照旧亮着，没有人来
    },
    build({ now, s }) {
      day(0.55); const t = ramp(s, 0.3, 6), go = s < 6.4; north(now, 210, { lit: 0.9 * ramp(t, 0.7, 1), ruin: 1 - t, open: 1, windows: [DAN] }); spring(60, 240, 0.86, now); olive(376, 222, 1, now); for (let n = 0; n < 26; n++) { const u = (s * 0.32 + RND[n]) % 1, k = go ? Math.abs(1 - 2 * u) : RND[n], e = n % 2 ? 1 : -1, x = lerp(210 + e * 120, 210 + e * RND[n + 30] * 90, k), y = lerp(240, 214, k) + RND[n + 60] * 12; if (go && n % 2) box(x - 4, y - 13, 9, 6, '#5a4550', MUD, 1, 0.9); dan(x, y, 3.9); }
    },
    heirs({ now, s }) {
      const t = ramp(s, 0.2, 2); chapel(now, { god: t, lit: 1 - ramp(s, 6, 7.2) * 0.8 }); for (let n = 0; n < 8; n++) { const u = ramp(s, 1 + n * 0.62, 1.7 + n * 0.62), d = 0.55 * ramp(s, 1.9 + n * 0.62, 3 + n * 0.62), x = 60 + n * 40, y = 226 + (n % 2) * 8, e = n === 7 ? ramp(s, 6.2, 7.2) : d; one(x, y, LEVI, n ? 6 : 9, u * (1 - e), now); if (n === 7) out(x, y, 6, LEVI, e); if (n) prints((q) => [lerp(x - 32, x - 8, q), y + 10], u, LEVI, 0.9, 0.3); } // 一代接一代，直到最后那一盏灭掉
    },
    shiloh({ now, s }) {
      sky(1); S.far(150, 0.6); knoll(226, 128, 200, 196, { terr: 3 }); S.ground(196, '#24353c'); const t = ramp(s, 0.6, 4); above(96, 0.9, now); haze(96, 160, 110, 80, 0.7); S.tabernacle(150, 226, 0.72, now, { open: 0.8, glow: 1, fence: 0 });  fade(0.2 + 0.8 * t, () => { box(272, 124, 112, 112, '#33293a', MUD, 1, 1.6); for (let v = 134, r = 0; v < 236; v += 10, r++) { seg(272, v, 384, v, MUD, 0.22, 0.8); for (let e = 280 + (r % 2) * 10; e < 384; e += 20) seg(e, v, e, Math.min(236, v + 10), MUD, 0.18, 0.8); } seg(266, 124, 390, 124, MUD, 1, 4); box(290, 142, 76, 94, '#0c0f1c', WOOD, 1, 1.6); S.shrine(328, 234, 0.8, now, { glow: t }); }); for (let n = 0; n < 14; n++) { const u = cl(t * 1.5 - RND[n] * 0.5); dan(lerp(328 + (RND[n + 20] - 0.5) * 340, 328 + (RND[n + 20] - 0.5) * 120, u), 250 + RND[n + 50] * 18, 4); } for (let n = 0; n < 5; n++) folk(110 + n * 18, 244 + (n % 2) * 8, 4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
