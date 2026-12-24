// 《以斯拉记》第 5 章故事版的画面：长了草的根基又亮起来；省长来问话，工程没有停；长老的回答写进一封信，送去请王查。
// 光：哈该 = 桃红；撒迦利亚 = 嫩黄绿；所罗巴伯 = 橙；耶书亚 = 薄荷绿；众人 = 蓝白；长老 = 暖白；省长达乃 = 淡紫灰；古列 = 青加金额带，大利乌 = 蓝紫加金额带。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { CYRUS, DARIUS, HAGGAI, JESHUA, OFF, PRIEST, SHESH, STONE, TATT, WARM, WOOD, ZECHA, ZERUB, rnd } from './ezra-1.js';
import { yard4 } from './ezra-4.js';

export const BEATS = [
  { at: '先知哈该和撒迦利亚', set: 'speak', dur: 7.5, p: {} },
  { at: '又开始建造耶路撒冷上帝的殿', set: 'rise', dur: 8, p: {} },
  { at: '河西的省长达乃', set: 'tatt', dur: 7.5, p: {} },
  { at: '带头的人叫什么名字', set: 'names', dur: 7, p: {} },
  { at: '没有人叫他们停工', set: 'watch', dur: 7.5, p: {} },
  { at: '说他们到了犹大省', set: 'visit', dur: 7.5, p: {} },
  { at: '做得很快', set: 'beam', dur: 8, p: {} },
  { at: '好写下领头的人', set: 'write', dur: 7, p: {} },
  { at: '是以色列的一位大王修完的', set: 'solomon', dur: 7.5, p: {} },
  { at: '祖先惹天上的上帝发怒', set: 'burn', dur: 7.5, p: {} },
  { at: '古列王元年', set: 'vessels', dur: 8, p: {} },
  { at: '设巴萨来了，立起殿的根基', set: 'shesh', dur: 7.5, p: {} },
  { at: '信的末尾说', set: 'send', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = yard4(K), { archive, babylon, box, courier, curve, deed, dust, fade, first, folk, footing, grace, haze, house, jeru, kingOf, one, pen, plain, quad, road, ruin, shape, smoke, spray, steps, vessel, works } = S;
  const men = [[ZERUB, 8], [JESHUA, 8]];
  /** 做工的人：来回搬石头，沿着一条线 */
  const busy = (now, n, y, x0, x1, k = 1, sp = 0.05) => { for (let i = 0; i < n; i++) { const q = (now * sp + i / n) % 1, x = lerp(x0, x1, q), up = i % 2; if (up) box(x - 7 * k, y - 15 * k, 14 * k, 8 * k, '#59648a', '255,236,196', 1, 1); one(x, y, LAMP, 4 * k); } };
  return {
    speak({ now, s }) {
      const t = ramp(s, 1.6, 6); plain(150, 0.15 + 0.25 * t); works(200, 206, 1.02, now, 0.3, { weed: 1.2 - 0.4 * t }); one(168, 232, HAGGAI, 8.4); one(232, 232, ZECHA, 8.4); haze(200, 240, 170, 40, 0.7 * t, WARM); for (const e of [-1, 1]) spray(200 + e * 34, 228, now, { dir: e < 0 ? Math.PI * 0.86 : 0.44, wide: 1.1, far: 100, n: 22, c: e < 0 ? '255,190,206' : '224,244,170', a: ramp(s, 0.6, 2) }); // 两位先知开口，暗着的灯一盏盏亮起来
      for (let n = 0; n < 34; n++) { const x = 30 + rnd(n) * 340, y = 254 + rnd(n + 40) * 26, d = Math.abs(x - 200) / 170, a = ramp(s, 1.6 + d * 3, 2.6 + d * 3); one(x, y, LAMP, 3 + a, 0.22 + 0.78 * a); }
    },
    rise({ now, s }) {
      plain(150, 0.45); works(200, 206, 1.02, now, 0.3 + 0.22 * cl(s / 7), { weed: 1 - ramp(s, 0.4, 3) }); busy(now, 11, 242, 20, 380, 1.05, 0.06); busy(now + 3, 9, 262, 380, 20, 1.05, 0.05); one(176, 196, ZERUB, 8); one(224, 196, JESHUA, 8); one(70, 226, HAGGAI, 8); one(330, 226, ZECHA, 8); const q = (now * 0.5) % 1; void q; for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const u = (now * 0.16 + n / 3) % 1; const y = lerp(200, 122, u); one(200 + e * 104, y, LAMP, 3.6, Math.sin(Math.PI * u)); }
    },
    tatt({ now, s }) {
      plain(150, 0.35); works(200, 206, 1.02, now, 0.54); const t = ramp(s, 0.2, 4.2); busy(now, 5, 230, 40, 170, 0.9, 0.05); for (let n = 0; n < 5; n++) { const x = lerp(560 + n * 40, 250 + n * 36, t); S.steed(x, 264, 0.62, -1); one(x, 236, n ? OFF : TATT, n ? 5.4 : 8.4); } one(150, 250, ZERUB, 8); one(126, 258, JESHUA, 8); spray(236, 238, now, { dir: Math.PI, wide: 0.5, far: 70, n: 14, c: '216,206,240', a: ramp(s, 4, 5.2) });
    },
    names({ now, s }) {
      plain(170, 0.25); for (let n = 0; n < 9; n++) { const x = 40 + n * 28, u = ramp(s, 0.6 + n * 0.55, 1.4 + n * 0.55); one(x, 242 - (n % 2) * 8, n < 2 ? men[n][0] : PRIEST, n < 2 ? 8 : 5.6); for (let m = 0; m < 6; m++) { const q = cl(u * 1.7 - m * 0.12); if (q > 0 && q < 1) { ell(lerp(x, 300, q), lerp(232, 122 + n * 3, q) - Math.sin(Math.PI * q) * 26, 1.8, 1.8); fill('rgba(255,236,196,1)'); } } } one(338, 236, TATT, 9); one(366, 250, OFF, 6); // 一个个名字，落到皮卷上还是空的
      S.scroll(200, 100, 230, 96, { t: 0, rows: 5 }); for (let n = 0; n < 9; n++) { const u = ramp(s, 1.4 + n * 0.55, 2 + n * 0.55), r = Math.floor(n / 3), c = n % 3; for (let m = 0; m < 4; m++) if (u * 4 > m) S.glyph(294 - c * 72 - m * 13, 74 + r * 27, 0.72, Math.floor(rnd(n * 9 + m) * 7)); }
    },
    watch({ now, s }) {
      const t = ramp(s, 0.4, 5); plain(150, 0.2); works(200, 206, 1.02, now, 0.54 + 0.05 * t); for (let n = 0; n < 6; n++) haze(200, 40 + n * 38, 190 - n * 6, 90, 0.34 * t, '255,226,160'); grace(110, 210, 0.7 * t, now + 3, 70); grace(290, 210, 0.7 * t, now + 6, 70); grace(200, 226, t, now, 130); haze(200, 236, 170, 36, 0.9 * t, WARM); // 一片光静静落在长老们和工地上，外面的人站着没有动
      for (let n = 0; n < 11; n++) one(116 + n * 17, 240 + (n % 2) * 8, n === 5 ? ZERUB : n === 6 ? JESHUA : PRIEST, n === 5 || n === 6 ? 7.4 : 5); busy(now, 8, 268, 70, 330, 0.9, 0.05); for (let n = 0; n < 5; n++) one(376 + n * 22, 246 + (n % 2) * 10, n ? OFF : TATT, n ? 5 : 8, 0.85);
    },
    visit({ now, s }) {
      plain(140, 0.35); jeru(286, 196, 0.98, now, { homes: 0.6, wall: 0, temple: 0.54 }); const f = curve([-190, 300], [-20, 236], [80, 290], [214, 222]), t = cl(s / 6.4); road(f, 26, 10); for (let n = 0; n < 5; n++) { const q = cl(t * 1.12 - n * 0.075), [x, y] = f(q), k = lerp(0.8, 0.44, q); S.steed(x, y, k, 1); one(x, y - 27 * k, n ? OFF : TATT, (n ? 6 : 9) * k); } haze(286, 110, 70, 46, 0.8 * t); // 骑马去看
    },
    beam({ now, s }) {
      plain(196, 0.35); const X = 60, W = 280, H = 34, y0 = 262; const row = (r, t, wood) => { if (t <= 0) return; if (wood) { const u = lerp(-240, 0, t); fade(t, () => { box(X - 12 + u, y0 - r * H - 20, W + 24, 20, '#8a5e38', '250,206,150', 1, 1.5); for (const v of [6, 13]) seg(X - 4 + u, y0 - r * H - 20 + v, X + W + 4 + u, y0 - r * H - 20 + v, '70,42,24', 0.8, 1); }); return; } const C = [[0, 62, 118, 184, 232, 280], [0, 40, 106, 160, 226, 280], [0, 70, 124, 190, 244, 280], [0], [0, 52, 112, 172, 236, 280]][r]; for (let n = 0; n < 5; n++) { const q = cl(t * 5 - n), w = C[n + 1] - C[n]; if (q <= 0) continue; const x = X + C[n], y = y0 - r * H - (1 - q) * 70; fade(q, () => { box(x + 0.6, y - H + 1, w - 1.2, H - 1.5, ['#59648a', '#4d5778', '#626d92'][(n + r) % 3], '255,236,196', 1, 1.5); for (let m = 0; m < 9; m++) { const u = x + 7 + rnd(n * 9 + m + r * 50) * (w - 16), v = y - H + 6 + rnd(n * 13 + m + r * 70) * (H - 14); seg(u, v, u + 4, v + 4, '255,236,196', 0.4, 1); } }); } };
      row(0, 1, 0); row(1, ramp(s, 0, 2), 0); row(2, ramp(s, 1.8, 3.6), 0); row(3, ramp(s, 3.6, 5), 1); { g.save(); g.translate(0, 14); row(4, ramp(s, 5, 7), 0); g.restore(); } for (let n = 0; n < 10; n++) one(30 + n * 38, 274 + (n % 2) * 6, LAMP, 5); one(366, 214, TATT, 9); one(386, 228, OFF, 6); // 三层大石头，一层木头
    },
    write({ now, s }) {
      S.room(226); haze(200, 110, 230, 120, 0.6); const N = 12, u = cl((s - 0.4) / 5.8) * N; S.scroll(204, 112, 300, 148, { t: 0, rows: 4 }); const i = Math.floor(Math.min(N - 0.001, u)), P = (n) => [320 - Math.floor(n / 4) * 92, 66 + (n % 4) * 32]; for (let n = 0; n < N; n++) { const [x, y] = P(n), c = n < 2 ? men[n][0] : PRIEST, w = cl(u - n); if (w > 0) { one(x + 6, y, c, 4.4); for (let m = 0; m < 4; m++) if (w * 4 > m) S.glyph(x - 12 - m * 15, y, 0.76, Math.floor(rnd(n * 5 + m + 3) * 7)); } } if (u < N) { const [x, y] = P(i); pen(x - 8 - (u - i) * 50, y + 8, 1.2); } else pen(318, 236, 1.1); S.lamp(50, 226, 1.4, now, 1); one(354, 248, TATT, 8); // 名字一个个记下来
    },
    solomon({ now, s }) {
      const t = ramp(s, 0.6, 5); plain(158, 0.4 * t); footing(200, 212, 1.02, 1, 0.5); fade(1, () => first(200, 196, 1.24, 0.12 + 0.88 * t)); haze(200, 130, 190, 120, 0.8 * t); kingOf(200, 244, '236,200,120', 9.6, t); for (const e of [-1, 1]) folk(20, 200 + e * 30, 200 + e * 400, 238, 276, now, { r: 3.6, a: 0.3 + 0.7 * t, s: e > 0 ? 0 : 50 }); for (let n = 0; n < 7; n++) one(44 + n * 11, 270 + (n % 2) * 6, PRIEST, 4.6);
    },
    burn({ now, s }) {
      plain(150); const t = ramp(s, 0.6, 3.4), u = ramp(s, 2.4, 6.4); fade(1 - t, () => first(200, 190, 1.1, 1)); haze(200, 150, 180, 100, 0.9 * Math.sin(Math.PI * cl(s / 9)) + 0.2, '240,110,60'); fade(t, () => ruin(200, 194, 1.2, now, { ember: 1, weed: 0 })); for (let n = 0; n < 5; n++) S.flame(116 + n * 42, 192 - (n % 2) * 16, 34 * Math.sin(Math.PI * cl(s / 11)) * (0.7 + rnd(n) * 0.5), now + n); for (let n = 0; n < 3; n++) smoke(140 + n * 60, 160, 150, now + n * 3, 1.6 * t); const f = curve([200, 236], [280, 250], [360, 262], [600, 236]); road(f, 14, 16); for (let n = 0; n < 40; n++) { const q = cl(u * 1.2) * (1 - n * 0.021), [x, y] = f(q); one(x + (rnd(n) - 0.5) * lerp(230, 24, cl(u * 3)), y + (rnd(n + 9) - 0.5) * 18, LAMP, 3.2, 0.65); } kingOf(60, 252, '226,120,96', 9);
    },
    vessels({ now, s }) {
      plain(140, 0.3); babylon(-20, 150, 0.7, now, { open: 1, lit: 1 }); S.table(130, 232, 190, 34); kingOf(40, 206, CYRUS, 10); one(366, 220, SHESH, 9); deed(286, 78, 150, 74, { t: 1, rows: 4, seals: 1 }); const t = cl((s - 0.4) / 6) * 7; for (let n = 0; n < 7; n++) { const q = cl(t - n), x0 = 56 + n * 25, x = lerp(x0, 222 + n * 26, q), y = lerp(197, 262 + (n % 2) * 9, q) - Math.sin(Math.PI * q) * 56; vessel(n % 4, x, y, 0.94, 0, n % 2 ? undefined : '214,224,246'); } haze(300, 244, 70, 34, 0.3 + 0.6 * cl(t / 7)); // 一件件器皿交出来
    },
    shesh({ now, s }) {
      plain(150, 0.3); const t = ramp(s, 0.2, 2.6), u = ramp(s, 2.6, 6.8); footing(200, 206, 1.02, t, 0.3); fade(cl(u * 3), () => works(200, 206, 1.02, now, 0.54 * u, { stuff: 0 })); one(200, 236, SHESH, 9.4); for (let n = 0; n < 26; n++) one(40 + n * 12.8, 254 + (n % 3) * 9, n % 5 === 0 ? PRIEST : LAMP, 4); void WOOD;
    },
    send({ now, s }) {
      const t = ramp(s, 0, 4.6); S.route(now, { t: 0, lit: 1 }); const q = 1 - t, [x, y] = S.way(q); for (let n = 0; n < 24; n++) { const p = 1 - (n / 24) * t, [u, v] = S.way(p); ell(u, v, 2, 2); fill('rgba(255,226,170,0.9)'); } dust(x, y + 4, 0.5, now, t < 1 ? 1 : 0); fade(1 - ramp(s, 4, 4.8), () => courier(x, y + 5, 0.74, t < 1 ? now : 0, 1, TATT)); const u = ramp(s, 4, 6.6); fade(u, () => { archive(152, 176, 132, 74, 2, 1, 7); haze(219, 210, 80, 50, 0.6); for (let n = 0; n < 6; n++) { ell(lerp(286, 366, n / 5), lerp(214, 236, n / 5), 1.8, 1.8); fill('rgba(255,226,170,0.9)'); } }); kingOf(382, 262, DARIUS, 7); void grace; void house; void quad; void shape; void path; void ink; void at; void steps; void L; void R; // 信送到，请王查库房
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
