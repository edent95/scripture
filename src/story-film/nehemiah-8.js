// 《尼希米记》第 8 章故事版的画面：水门前读律法，听的人哭了又被劝去吃喝；上山取树枝，满城搭起住棚节的棚。人物颜色与布景见 nehemiah-1.js。
// 以斯拉 青绿，站在木台上；利未人 天蓝，散在百姓中间。棚是四根木杆撑起的树枝顶，枝叶带绿。
import { GOLD, LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { EZRA, LEVI, RND, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '像一个人一样，聚集到水门', set: 'gather', dur: 7.5, p: {} },
  { at: '从天亮读到正午', set: 'reading', dur: 8, p: {} },
  { at: '他一打开书卷', set: 'open', dur: 7.5, p: {} },
  { at: '阿们，阿们', set: 'amen', dur: 8, p: {} },
  { at: '使百姓明白律法', set: 'explain', dur: 8, p: {} },
  { at: '一听见律法上的话都哭了', set: 'weep', dur: 7, p: {} },
  { at: '不要哀哭，不要流泪', set: 'hush', dur: 7.5, p: {} },
  { at: '给没有预备的人送去一份', set: 'joy', dur: 8, p: {} },
  { at: '百姓就去吃，去喝', set: 'feast', dur: 7.5, p: {} },
  { at: '以色列人要住在棚里', set: 'found', dur: 7, p: {} },
  { at: '上山去，把橄榄树枝', set: 'hills', dur: 8, p: {} },
  { at: '搭起一座座棚', set: 'build', dur: 8, p: {} },
  { at: '于是大家非常欢乐', set: 'dwell', dur: 8, p: {} },
  { at: '他们守节七天', set: 'seven', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, curve, day, ezra, fade, haze, land, neh, one, portal, run, say } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], GREEN = '176,220,140';
  /** 一条带叶的枝子，从 (x, y) 往 rot 方向长 len。kind 0 橄榄 1 棕树叶 2 桃金娘 */
  const branch = (x, y, len, rot, kind = 0, a = 1) => at(x, y, rot, () => { fade(a, () => { seg(0, 0, len, 0, '168,120,76', 1, 1.8); if (kind === 1) for (let n = 1; n < 10; n++) for (const e of [-1, 1]) seg((n / 10) * len, 0, (n / 10) * len + 7, e * (3 + 9 * Math.sin((n / 10) * Math.PI)), GREEN, 0.95, 1.4); else for (let n = 1; n < len / 4.5; n++) for (const e of [-1, 1]) at(n * 4.5, 0, e * 0.8, () => { ell(kind ? 3 : 4, 0, kind ? 3 : 4.4, kind ? 1.9 : 1.5); fill(kind ? '#3c6a48' : '#5a7a52'); ink(GREEN, 0.9, 0.7); }); }); });
  /** 住棚节的棚：四根木杆，顶上铺满树枝，边上垂下来。(x, y) 底边中点；t 0–1 搭起来；lit 里面的灯 */
  const sukkah = (x, y, k, now, t = 1, lit = 1, seed = 0) => { if (t <= 0) return; at(x, y, 0, () => { g.scale(k, k); if (lit > 0) haze(0, -18, 40, 30, 0.8 * lit * t); const p = cl(t * 2.2); for (const [u, v] of [[-26, -8], [24, -8], [-30, 0], [30, 0]]) seg(u, v, u + 1, v - 42 * p, '196,146,96', 1, 2.4); const q = cl(t * 1.9 - 0.8); if (q > 0) { seg(-34, -42, 34, -42, '196,146,96', q, 2.2); for (let n = 0; n < 17; n++) { const a = cl(q * 2 - n * 0.06); if (a > 0) branch(-36 + n * 4.3, lerp(-64, -44 - (n % 3) * 2.6, a), 17 + 7 * rnd(n + seed), (n % 2 ? 0.25 : Math.PI - 0.25) + 0.5 * (rnd(n + seed + 20) - 0.5) + 0.03 * Math.sin(now * 1.2 + n), (n + seed) % 3, a); } for (let n = 0; n < 7; n++) branch(-33 + n * 11, -41, 11 + 5 * rnd(n + seed + 40), Math.PI / 2 + 0.06 * Math.sin(now * 1.4 + n), (n + seed) % 3 ? 2 : 0, q); } }); };
  /** 木台：粗木搭的，(x, y) 底边中点 */
  const stage = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const u of [-46, -16, 16, 46]) box(u - 3.5, -32, 7, 32, '#6a452c', '236,190,130', 1, 1.1); for (let n = 0; n < 2; n++) box(-58, -40 + n * 5, 116, 5, '#8a6440', '236,190,130', 1, 1); for (let n = 0; n < 4; n++) box(58 + n * 7, -32 + n * 8, 9, 32 - n * 8, '#7a5232', '236,190,130', 0.9, 0.9); });
  const roll = (x, y, w, h, t) => { haze(x, y, w * 0.9, h, 0.9); U.scroll(x, y, w, h, { t }); };
  const crowd = (n0, y0, y1, now, f) => { for (let n = 0; n < n0; n++) { const v = n / n0, y = lerp(y0, y1, v), x = 200 + (rnd(n) - 0.5) * lerp(620, 900, v); f(x, y + 6 * rnd(n + 99), n, lerp(4, 6, v), n % 3 === 1 ? '250,216,226' : n % 7 === 3 ? '255,236,196' : LAMP); } };
  const square = (now, lit = 0.8) => { land(116); run(-420, 820, 162, 78, 1, { seed: 5 }); portal(320, 164, 1, { built: 1, doors: 1, open: 1, lit }); };
  return {
    gather({ now, s }) {
      const t = ramp(s, 0.2, 6.6); day(0.25); square(now); stage(130, 200, 1); crowd(64, 206, 268, now, (x, y, n, r, c) => { const a = rnd(n + 7) * 6.28, d = lerp(320, 0, ramp(t, rnd(n + 3) * 0.3, rnd(n + 3) * 0.3 + 0.7)); one(x + Math.cos(a) * d, y + Math.abs(Math.sin(a)) * d * 0.3, c, r, 1, now); }); ezra(lerp(320, 260, t), lerp(166, 190, t), 9, now); roll(lerp(320, 282, t), lerp(170, 194, t), 16, 13, 0);
    },
    reading({ now, s }) {
      const q = cl(s / 7.2), th = Math.PI * (1 - lerp(0.03, 0.5, q)), x = 200 + Math.cos(th) * 190, y = 116 - Math.sin(th) * 92; day(lerp(0.3, 1, q)); haze(x, y, 80, 70, 1.2); ell(x, y, 11, 11); fill('#f8dc94'); square(now); stage(150, 206, 1.2); ezra(132, 146, 11, now); roll(174, 136, 58, 38, 1); crowd(66, 214, 268, now, (X, Y, n, r, c) => { const k = ramp(s, 0.5 + rnd(n) * 4, 2.5 + rnd(n) * 4); one(X + (150 - X) * 0.08 * k, Y, c, r, lerp(0.5, 1, k), now); });
    },
    open({ now, s }) {
      // 近看木台上的书卷慢慢打开；底下的光一片片往上起
      const t = ramp(s, 0.4, 3.4); day(0.55); above(200, 0.5 * t, now); land(150); stage(200, 238, 2.1); ezra(96, 138, 15, now); roll(214, 96, lerp(34, 190, t), 96, t); crowd(54, 236, 262, now, (x, y, n, r, c) => { const k = ramp(s, 2.4 + rnd(n) * 1.6, 4 + rnd(n) * 1.8); one(x, y + 26 - 30 * k, c, r + 0.6, lerp(0.6, 1, k), now); });
    },
    amen({ now, s }) {
      // 先举手：每点光往上抬出一缕；再俯伏：都低到地上去
      const up = ramp(s, 0.6, 2.4) - ramp(s, 3.8, 5), dn = ramp(s, 4.2, 6.6); day(0.6); above(200, lerp(0.5, 1, dn), now); square(now); stage(150, 206, 1.2); ezra(132, lerp(146, 151, dn), 11, now); roll(174, 136, 58, 38, 1); crowd(60, 214, 262, now, (x, y, n, r, c) => { const Y = y - 7 * up + 9 * dn; if (up > 0.02) for (const e of [-1, 1]) seg(x + e * 4, Y - r, x + e * 6.5, Y - r - 15 * up, c, 0.8 * up, 1.5); if (dn > 0.02) { haze(x, Y + 3, 16, 6, 0.6 * dn, c); ell(x, Y + 3, lerp(r, r * 1.7, dn), lerp(r, r * 0.55, dn)); fill(`rgba(${c},0.95)`); } else one(x, Y, c, r, 1, now); });
    },
    explain({ now, s }) {
      // 一位利未人一圈听的人，讲明白了的那一圈就亮起来
      const t = cl(s / 7); day(0.7); square(now); stage(60, 196, 0.8); ezra(48, 156, 9, now); roll(74, 150, 40, 26, 1); [[60, 240], [148, 214], [222, 250], [296, 212], [366, 246], [-50, 220], [460, 214], [-130, 250], [540, 246]].forEach(([x, y], i) => { const a = ramp(t, i * 0.09, i * 0.09 + 0.22); haze(x, y, 52, 26, 0.9 * a, '255,232,176'); one(x, y, LEVI, 7, 1, now); say(x, y, now * 0.6 + i * 2, now, LEVI, 0.7, 26, 9, 0.5); for (let n = 0; n < 9; n++) { const b = (n / 9) * 6.28 + rnd(n + i * 9) * 0.5, d = 1 + 0.35 * rnd(n + i * 7); one(x + Math.cos(b) * 32 * d, y + Math.sin(b) * 14 * d, n % 3 === 1 ? '250,216,226' : LAMP, 4.8, lerp(0.35, 1, a), now); } });
    },
    weep({ now, s }) {
      const t = ramp(s, 0.4, 5.4); day(0.7 - 0.5 * t); square(now, 0.5); stage(150, 206, 1.2); ezra(132, 146, 11, now, 0.8); roll(174, 136, 58, 38, 1); crowd(56, 214, 254, now, (x, y, n, r, c) => { one(x, y + 5 * t, c, r, lerp(1, 0.5, t), now); if (n % 2) W.tears(x, y + 6 + 5 * t, y + 34, now + rnd(n) * 5, t); });
    },
    hush({ now, s }) {
      // 三处的光往外铺开，泪停了，一片片重新亮
      const t = ramp(s, 0.6, 6); day(0.25 + 0.6 * t); above(200, 0.8 * t, now); square(now, 0.5 + 0.5 * t); stage(150, 206, 1.2); ezra(116, 146, 11, now); neh(158, 144, 13, now); for (const e of [0, 1]) one(188 + e * 16, 150, LEVI, 7, 1, now); say(158, 144, 1.1, now, GOLD, ramp(s, 0.4, 1.6), 66, 24, 0.7); crowd(56, 214, 258, now, (x, y, n, r, c) => { const k = ramp(t, Math.min(0.7, Math.hypot(x - 158, y - 200) / 460), Math.min(0.7, Math.hypot(x - 158, y - 200) / 460) + 0.3); one(x, y + 5 * (1 - k), c, r, lerp(0.42, 1, k), now); if (n % 2) W.tears(x, y + 6, y + 30, now + rnd(n) * 5, 1 - k); });
    },
    joy({ now, s }) {
      // 一份一份的饼和酒，从有灯的门口送到没有灯的门口
      const t = ramp(s, 0.6, 7); sky(0.8); above(200, 0.5 * t, now); land(130); [[40, 176, 1], [118, 176, 1], [196, 176, 0], [286, 176, 1], [364, 176, 0], [-44, 176, 1], [452, 176, 0]].forEach(([x, y, h], n) => { const a = h ? 1 : ramp(t, 0.55, 0.9); U.house(x, y, 60, 44, a * 0.95 + 0.05); one(x - 12, y + 14, h ? LAMP : '176,192,222', 6, lerp(0.4, 1, a), now); one(x + 6, y + 18, '255,236,196', 4.4, lerp(0.4, 1, a), now); if (!h) return; const to = [196, 196, 0, 364, 0, 40, 0][n], q = ramp(t, n * 0.04, n * 0.04 + 0.62), P = curve([x, 212], [x + 20, 250], [to - 20, 250], [to + 24 - n * 7, 206]), [X, Y] = P(q); one(X - 11, Y - 6, LAMP, 5, 1, now); U.dish(X + 10, Y + 6, 0.8, n + 3); W.jar(X + 32, Y + 6, 27); }); neh(330, 246, 12, now); 
    },
    feast({ now, s }) {
      const t = ramp(s, 0.2, 5); day(0.5); land(120); for (const [x, w, h] of [[-120, 70, 46], [-30, 64, 44], [54, 66, 48], [330, 64, 46], [416, 70, 48], [510, 66, 44]]) U.house(x, 160, w, h, 0.9); W.fire(196, 176, 0.8, now); [[70, 208], [204, 226], [330, 206], [-70, 226], [462, 230]].forEach(([x, y], i) => { haze(x, y, 80, 34, 0.8); W.mat(x, y + 5, 96); for (let n = 0; n < 3; n++) U.dish(x - 30 + n * 30, y + 1, 0.5, n + i * 3); W.jar(x + 44, y - 2, 20); for (let n = 0; n < 11; n++) { const a = (n / 11) * 6.28 + rnd(n + i * 11) * 0.3, k = ramp(t, rnd(n + i) * 0.4, rnd(n + i) * 0.4 + 0.6); one(x + Math.cos(a) * lerp(130, 58, k), y + 2 + Math.sin(a) * lerp(50, 24, k) - 3 * Math.abs(Math.sin(now * 2.6 + n)) * k, n % 3 === 1 ? '250,216,226' : LAMP, 5.4, 1, now); } }); W.shofar(262, 172, 0.7, 0, 1, now);
    },
    found({ now, s }) {
      // 灯下围着书卷，读到那一段，卷上方浮出棚的样子
      const t = ramp(s, 1.4, 5.4); sky(0.8); land(170); W.bench(200, 246, 230, 34); roll(200, 158, 190, 80, 1); W.lamp(318, 210, now, 1, 1); ezra(70, 178, 13, now); for (let n = 0; n < 9; n++) one([346, 362, 338, 352, 380, 40, 24, 306, 366][n], [186, 206, 222, 236, 222, 214, 192, 246, 246][n], n % 2 ? LEVI : LAMP, 6.4, 1, now); haze(lerp(130, 236, ramp(s, 0, 1.6)), 158, 34, 20, 1.3); fade(0.9 * t, () => sukkah(200, 108, 1.15, now, t, 0.8, 3));
    },
    hills({ now, s }) {
      const t = cl(s / 7.4); day(0.8); land(110); W.mount(60, 62, 260, 150); W.mount(330, 50, 300, 150); for (const [x, y, k, f] of [[20, 132, 0.8, 'olive'], [90, 116, 0.7, 'oak'], [150, 140, 0.8, 'olive'], [262, 128, 0.8, 'oak'], [330, 108, 0.75, 'olive'], [392, 134, 0.85, 'oak'], [-70, 138, 0.9, 'oak'], [470, 128, 0.9, 'olive']]) W[f](x, y, k, now); for (const x of [208, 226, -20, 430]) W.palm(x, 156, 46); for (let n = 0; n < 16; n++) { const q = (t * 1.5 + n * 0.13) % 1.6, up = q < 0.8, k = up ? q / 0.8 : 1 - (q - 0.8) / 0.8, tx = 10 + (n % 8) * 54, x = lerp(200 + (n - 8) * 18, tx, k), y = lerp(272, 150 + (n % 3) * 8, k); if (!up) { branch(x - 3, y - 4, 26, -0.7, n % 3); branch(x - 3, y - 4, 24, -1.5, (n + 1) % 3); branch(x - 3, y - 4, 24, -2.3, (n + 2) % 3); } one(x, y, n % 3 === 1 ? '250,216,226' : LAMP, 5.6, 1, now); }
    },
    build({ now, s }) {
      // 房顶上、院子里、广场上，一座座棚立起来
      const t = ramp(s, 0.2, 7); day(0.55); land(96); run(-420, 820, 118, 34, 1, { seed: 7 }); for (const [x, w, h] of [[52, 104, 58], [330, 110, 62], [-90, 104, 56], [480, 104, 60]]) U.house(x, 196, w, h, 0.9); W.shrine(196, 164, 0.72, now, { fire: 0.8 }); [[52, 137, 0.95], [330, 133, 1], [-90, 139, 0.95], [480, 135, 0.95], [128, 200, 0.7], [262, 202, 0.7], [60, 258, 1.15], [172, 266, 1.25], [292, 260, 1.15], [396, 264, 1.2], [-50, 264, 1.2], [510, 262, 1.2]].forEach(([x, y, k], n) => { const a = ramp(t, n * 0.05, n * 0.05 + 0.42); sukkah(x, y, k, now, a, a, n * 3); for (const e of [-1, 1]) one(x + e * lerp(48, 12, a) * k, y - 3, e < 0 ? '250,216,226' : LAMP, 4.8 * k, 1, now); });
    },
    dwell({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(1); above(200, 0.7 * t, now); moon(200, 34, 0.9, 0); land(110); [[-110, 176, 0.9], [-20, 170, 0.9], [66, 176, 0.9], [150, 170, 0.85], [240, 172, 0.85], [328, 176, 0.9], [414, 170, 0.9], [506, 176, 0.9], [-60, 244, 1.35], [68, 250, 1.4], [336, 250, 1.4], [462, 244, 1.35]].forEach(([x, y, k], n) => { sukkah(x, y, k, now, 1, ramp(t, n * 0.05, n * 0.05 + 0.4), n * 5); for (const [u, r] of [[-14, 5], [2, 5], [15, 3.8]]) one(x + u * k, y - 5, r < 4 ? '255,236,196' : u < 0 ? '250,216,226' : LAMP, r * k, lerp(0.35, 1, t), now); }); for (let n = 0; n < 15; n++) { const a = (n / 15) * 6.28 + now * 0.5, d = 1 + 0.12 * Math.sin(n * 3); one(202 + Math.cos(a) * 56 * d, 232 + Math.sin(a) * 20 * d - 5 * Math.abs(Math.sin(now * 3 + n)) * t, n % 2 ? '250,216,226' : LAMP, 5.2, 1, now); }
    },
    seven({ now, s }) {
      // 太阳一天天过去，每天都是同一卷书打开；第八天，大家都聚拢来
      const d = Math.min(7.4, (s / 7.2) * 7.6), a = d % 1, last = ramp(s, 6.2, 7.8), th = Math.PI * (1 - a), up = Math.sin(th); day(last > 0 ? lerp(up, 0.8, last) : 0.15 + 0.75 * up); { const x = 200 + Math.cos(th) * 190, y = 112 - up * 90; haze(x, y, 70, 60, 1.1); ell(x, y, 10, 10); fill('#f8dc94'); } above(200, last, now); land(116); for (const [x, y, k] of [[-60, 176, 1], [30, 172, 1], [370, 172, 1], [460, 176, 1]]) sukkah(x, y, k, now, 1, 0.7, x + 70); stage(200, 196, 1); ezra(178, 146, 10, now); roll(214, 132, 66, 40, 0.3 + 0.7 * Math.min(1, up * 1.6)); crowd(52, 206, 264, now, (x, y, n, r, c) => one(200 + (x - 200) * lerp(1.1, 0.62, last) + 5 * Math.sin(d * 6 + n), y, c, r, 1, now));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
