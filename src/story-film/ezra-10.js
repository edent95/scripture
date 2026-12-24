// 《以斯拉记》第 10 章故事版的画面：大雨里的广场、分开的路、关上的门。只照经文转述，不评断，也不替谁说话。
// 光：以斯拉 = 金；示迦尼 = 薄荷绿；祭司 = 暖白；利未人 = 浅青白；众人 = 蓝白；孩子 = 小一点的光；反对的两位 = 橙。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { EZRA, PRIEST, STONE, WARM, WOOD, rnd } from './ezra-1.js';
import { court6 } from './ezra-6.js';

const SHECA = '150,232,196', LEVI = '196,240,236', AGAINST = '250,176,110';
export const BEATS = [
  { at: '一大群以色列人', set: 'weep', dur: 8, p: {} },
  { at: '示迦尼对以斯拉说', set: 'hope', dur: 7.5, p: {} },
  { at: '他们就起了誓', set: 'oath', dur: 7.5, p: {} },
  { at: '进了约哈难的房间', set: 'room', dur: 8, p: {} },
  { at: '他们向各处传话', set: 'call', dur: 8, p: {} },
  { at: '众人坐在殿前的广场上', set: 'rain', dur: 8, p: {} },
  { at: '以斯拉站起来，对他们说', set: 'speak', dur: 7.5, p: {} },
  { at: '全会众大声回答', set: 'answer', dur: 7, p: {} },
  { at: '他们请首领出面', set: 'turns', dur: 8, p: {} },
  { at: '起来反对这件事', set: 'against', dur: 7.5, p: {} },
  { at: '十月初一坐下来查办', set: 'inquire', dur: 8, p: {} },
  { at: '接着记下娶了外族女子的人', set: 'list', dur: 8, p: {} },
  { at: '名单记到最后', set: 'end', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = court6(K), { box, curve, fade, folk, haze, house, jeru, one, pen, plain, quad, rain, road, scroll, sheep, splash, steps, yard } = S;
  const spread = (n, x, y, rx, ry, seed = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + seed, r = Math.sqrt((i + 0.5) / n) * (0.9 + 0.16 * Math.sin((a % TAU) * 3 + seed)); return [x + Math.cos(a) * r * rx, y + Math.sin(a) * r * ry]; });
  /** 雨云压低的天，湿地 */
  const wet = (now, y = 150) => { sky(1); g.fillStyle = '#1a2036'; g.fillRect(L, -400, R - L, 400 + y); for (let n = 0; n < 12; n++) haze(-150 + n * 64, 6 + Math.sin(now * 0.3 + n) * 5 + (n % 3) * 14, 90, 40, 0.5, '96,108,140'); K.hills(y, L - 80, R + 80, 0.4); S.ground(y, '#161e38'); };
  /** 大雨：密的一层，加几道粗的 */
  const pour = (now, a = 1) => { rain(now, a, 460); g.beginPath(); for (let m = 0; m < 90 * a; m++) { const x = L + rnd(m * 7 + 3) * (R - L), y = -120 + ((now * (1.5 + rnd(m) * 0.5) + rnd(m * 7 + 5)) % 1) * 440; g.moveTo(x, y); g.lineTo(x - 5, y + 32); } ink('196,216,250', 0.6, 1.5); };
  /** 地上的水光 */
  const pools = (pts, a = 1) => { for (const [x, y, w] of pts) { ell(x, y, w, w * 0.15); fill(`rgba(90,120,180,${0.32 * a})`); ink('176,200,240', 0.4 * a, 0.8); } };
  /** 泥砖屋：木板门，open 1 开 → 0 关 */
  const home = (x, y, k, open, lit = 1) => at(x, y, 0, () => { g.scale(k, k); box(-42, -62, 84, 62, '#2a3358', STONE, 1, 1.4); box(-48, -69, 96, 8, '#7a5638', WOOD, 1, 1.2); box(18, -46, 13, 13, `rgba(255,206,130,${0.85 * lit})`, '236,206,166', 1, 1); box(-22, -42, 26, 42, open > 0.02 ? '#f0c074' : '#4a3426', '236,206,166', 1, 1.2); if (open > 0.02) haze(-9, -14, 30, 34, 0.7 * open, WARM); const w = 26 * (1 - open); if (w > 0.4) { box(-22, -42, w, 42, '#6a4a30', WOOD, 1, 1); for (let n = 1; n < 4; n++) if (n * 6.5 < w) seg(-22 + n * 6.5, -41, -22 + n * 6.5, -1, '40,26,16', 0.8, 1); if (w > 20) for (const v of [-34, -10]) seg(-21, v, -22 + w, v, WOOD, 0.9, 1.8); } });
  return {
    weep({ now, s }) {
      plain(150, 0.1); yard(now, { x: 200, gy: 196, k: 1.16, ak: 0, lit: 0.6 }); const t = ramp(s, 0, 4.6); one(200, 222, EZRA, 9.4, 0.8); spread(78, 200, 252, 200, 28, 1).forEach(([x, y], n) => { const q = cl(t * 1.5 - rnd(n) * 0.5); if (q <= 0) return; const X = lerp(x + (x < 200 ? -240 : 240), x, q), c = n % 4 === 0; one(X, y, c ? '255,240,220' : LAMP, c ? 2.5 : 4, 0.9); if (q > 0.95 && n % 3 === 0) { const u = (now * 0.5 + rnd(n)) % 1; ell(X + 4, lerp(y + 3, y + 20, u * u), 1.4, 2.2); fill(`rgba(170,206,255,${Math.sin(Math.PI * u)})`); } }); // 大人和孩子
    },
    hope({ now, s }) {
      plain(150, 0.1); yard(now, { x: 316, gy: 190, k: 0.84, ak: 0, lit: 0.6 }); const t = ramp(s, 0.4, 3); one(130, 246, EZRA, 9.4, 0.7 + 0.3 * t); one(lerp(300, 186, t), lerp(262, 244, t), SHECA, 8.4); spread(50, 200, 268, 210, 12, 2).forEach(([x, y], n) => { if (y > 256) one(x, y, LAMP, 3.6, 0.6); void n; }); const u = ramp(s, 2.8, 6); haze(160, 232, 80 * u, 50, 0.8 * u, '180,240,210'); for (let n = 0; n < 16; n++) { const q = (now * 0.4 + n / 16) % 1; ell(lerp(178, 140, q), 243 - Math.sin(Math.PI * q) * 14 + (rnd(n) - 0.5) * 12, 1.7, 1.7); fill(`rgba(190,246,216,${u * Math.sin(Math.PI * q)})`); } if (u > 0) scroll(130, 116, 150, 76, { t: 1, rows: 4, a: u });
    },
    oath({ now, s }) {
      plain(150, 0.15); yard(now, { x: 200, gy: 190, k: 1.06, ak: 0, lit: 0.7 }); const u = ramp(s, 1.2, 5); one(200, lerp(248, 218, ramp(s, 0, 1.4)), EZRA, 10.5); spread(64, 200, 256, 190, 24, 3).forEach(([x, y], n) => { if (Math.hypot(x - 200, (y - 222) * 2) < 40) return; const a = ramp(s, 1.2 + Math.abs(x - 200) / 80, 2 + Math.abs(x - 200) / 80); one(x, y - 7 * Math.sin(Math.PI * a), n % 5 === 0 ? PRIEST : n % 5 === 1 ? LEVI : LAMP, 3.6 + a * 0.8, 0.5 + 0.5 * a); }); haze(200, 244, 190, 40, 0.7 * u, WARM); // 从中间往外，一个个应声
    },
    room({ now, s }) {
      S.room(224); const q = cl(s / 7); box(270, 64, 74, 72, '#0d1228', STONE, 1, 1.3); box(262, 54, 90, 10, '#7a5638', WOOD, 1, 1.2); { g.save(); g.beginPath(); g.rect(270, 64, 74, 72); g.clip(); const x = lerp(280, 336, q), y = 100 - Math.sin(Math.PI * q) * 20; ell(x, y, 7, 7); fill('#f1e2b8'); for (let n = 0; n < 7; n++) { ell(274 + rnd(n) * 66, 68 + rnd(n + 9) * 60, 0.9, 0.9); fill('#dfe6ff'); } g.restore(); } S.table(150, 236, 120, 32); S.platter(126, 203, 30); S.flat(120, 200, 0.8); S.flat(133, 201, 0.8); K.jar(178, 204, 30, 1); one(280, 238, EZRA, 9.6, lerp(0.95, 0.62, q)); S.lamp(46, 222, 1.2, now, 1 - ramp(s, 4.4, 6.4)); g.fillStyle = `rgba(8,10,26,${0.34 * ramp(s, 3.6, 6.8)})`; g.fillRect(L, -400, R - L, 1100); one(280, 238, EZRA, 9.6, 0.5); // 饼和水放着，没有动
    },
    call({ now, s }) {
      plain(110, 0.2); jeru(200, 156, 0.62, now, { homes: 1, wall: 1, temple: 1 }); const V = [[40, 176], [18, 250], [116, 272], [286, 272], [384, 248], [356, 174], [-90, 200], [-120, 262], [490, 198], [520, 262]]; const t = cl(s / 3), u = ramp(s, 3.2, 7); V.forEach(([x, y], n) => { const f = curve([200, 164], [200 + (x - 200) * 0.3, 206], [200 + (x - 200) * 0.7, y - 20], [x, y]); road(f, 7, 9, 0.6); }); V.forEach(([x, y], n) => { const f = curve([200, 164], [200 + (x - 200) * 0.3, 206], [200 + (x - 200) * 0.7, y - 20], [x, y]); house(x, y, 32, 23, 1); house(x + 25, y + 3, 24, 18, 1); if (t < 1) { const [a, b] = f(t); one(a, b, '255,214,150', 5.4); } for (let m = 0; m < 6; m++) { const q = cl(u * 1.4 - m * 0.07); if (q > 0) { const [a, b] = f(1 - q * 0.88), w = cl(q * 3 - 2); one(a + w * (rnd(n * 6 + m) - 0.5) * 130, b + w * (4 + rnd(n * 6 + m + 90) * 22), LAMP, 3.6); } } }); // 话传出去，人往回来
    },
    rain({ now, s }) {
      wet(now); yard(now, { x: 200, gy: 190, k: 1.1, ak: 0, lit: 0.45 }); pools([[70, 230, 50], [300, 238, 60], [170, 270, 70], [360, 274, 44], [-80, 250, 70], [500, 252, 80]], ramp(s, 1, 6)); const c = 1 - 0.14 * ramp(s, 1, 6); spread(96, 200, 246, 215, 34, 5).forEach(([x, y], n) => one(200 + (x - 200) * c + Math.sin(now * 13 + n) * 0.9, y, LAMP, 3.8, lerp(0.95, 0.6, ramp(s, 1, 6)))); pour(now, ramp(s, 0, 4)); splash(now, 206, 286, 1); // 灯都在抖
    },
    speak({ now, s }) {
      wet(now); yard(now, { x: 200, gy: 186, k: 1.02, ak: 0, lit: 0.45 }); pools([[70, 236, 50], [310, 240, 60], [170, 274, 70], [-80, 250, 70], [500, 252, 80]]); const t = ramp(s, 0.2, 2.2), u = ramp(s, 2.6, 6.4); one(200, lerp(230, 206, t), EZRA, 11); haze(200, 206, 80, 44, 0.6 * t, WARM); spread(80, 200, 252, 200, 26, 5).forEach(([x, y], n) => { const e = n % 2 ? 1 : -1; one(lerp(x, 200 + e * (34 + Math.abs(x - 200) * 0.86), u) + Math.sin(now * 13 + n) * 0.6, y, LAMP, 3.6, 0.75); }); pour(now, 1); splash(now, 206, 286, 1); // 话说出来，众人中间让出一条空的
    },
    answer({ now, s }) {
      wet(now); yard(now, { x: 200, gy: 186, k: 1.02, ak: 0, lit: 0.5 }); pools([[70, 236, 50], [310, 240, 60], [170, 274, 70], [-80, 250, 70], [500, 252, 80]]); one(200, 206, EZRA, 10); const t = ramp(s, 0.6, 3); spread(84, 200, 252, 205, 27, 5).forEach(([x, y], n) => one(x, y - t * 3, LAMP, 3.6 + t * 1, 0.6 + 0.4 * t)); for (let n = 0; n < 56; n++) { const q = (now * 0.5 + rnd(n)) % 1, x = 20 + rnd(n + 60) * 360; ell(lerp(x, 200 + (x - 200) * 0.5, q), lerp(236, 196 - rnd(n + 20) * 50, q), 1.7, 2.2); fill(`rgba(214,226,255,${t * Math.sin(Math.PI * q)})`); } pour(now, 1); splash(now, 206, 286, 1);
    },
    turns({ now, s }) {
      wet(now, 130); jeru(200, 156, 0.62, now, { homes: 1, wall: 1, temple: 1 }); const F = [[-20, 210], [30, 292], [370, 292], [420, 210]].map(([x, y]) => curve([x, y], [lerp(x, 200, 0.4), y - 12], [200 + (x - 200) * 0.3, 206], [200 + (x - 200) * 0.06, 172])); F.forEach((f) => road(f, 18, 8)); F.forEach((f, i) => { const t = cl((s - 0.2 - i * 1.5) / 2.6), on = t > 0 ? 1 : 0.4; for (let n = 0; n < 9; n++) { const q = cl(t * 1.25 - n * 0.045) * 0.95, [x, y] = f(Math.max(0.12 - n * 0.012, q)); { const w = cl(q * 4 - 2.8); one(x + (n % 2) * 6 + w * ((i - 1.5) * 34 + (rnd(n + i * 9) - 0.5) * 34), y + w * (6 + rnd(n + i * 9 + 50) * 22), n < 2 ? '255,214,150' : LAMP, n < 2 ? 5.6 : 4, on); } } const [hx, hy] = f(0.02); house(hx, hy - 8, 34, 24, 1); }); rain(now, 0.6, 260, 0.16); // 一座城一座城，按时候来
    },
    against({ now, s }) {
      wet(now); yard(now, { x: 200, gy: 184, k: 0.96, ak: 0, lit: 0.45 }); const t = ramp(s, 0.6, 4); spread(80, 128, 246, 170, 32, 6).forEach(([x, y]) => { if (x < 236) one(x, y, LAMP, 3.8, 0.8); }); for (const [n, x0, y0, x1, y1, c, r] of [[0, 210, 240, 306, 234, AGAINST, 8], [1, 216, 256, 330, 248, AGAINST, 8], [2, 190, 262, 292, 262, LAMP, 5.6], [3, 176, 238, 352, 264, LEVI, 5.6]]) { const q = cl(t * 1.3 - n * 0.1); one(lerp(x0, x1, q), lerp(y0, y1, q), c, r); } haze(318, 246, 60, 34, 0.6 * t, AGAINST); one(150, 212, EZRA, 9.4); pour(now, 0.8); splash(now, 206, 286, 0.8); // 两个人站到另一边，又有两个人跟过去
    },
    inquire({ now, s }) {
      S.room(222); const t = cl(s / 7); box(256, 38, 104, 84, '#0d1228', STONE, 1, 1.3); box(248, 28, 120, 10, '#7a5638', WOOD, 1, 1.2); { const m = Math.min(2.5, t * 2.5), i = m % 1, ph = 1 - Math.abs(i - 0.5) * 2; g.save(); g.beginPath(); g.rect(256, 38, 104, 84); g.clip(); const X = lerp(262, 354, i), Y = 96 - Math.sin(Math.PI * i) * 36; g.save(); g.beginPath(); g.arc(X, Y, 11, 0, TAU); g.clip(); ell(X, Y, 11, 11); fill('#f1e2b8'); ell(X + (i < 0.5 ? -1 : 1) * 23 * ph, Y, 11.4, 11.4); fill('#0d1228'); g.restore(); g.restore(); } S.table(170, 246, 230, 36); one(170, 196, EZRA, 10); for (let n = 0; n < 6; n++) one(74 + n * 38 + (n > 2 ? 4 : 0), 200 - (n % 2) * 5, '255,226,180', 5.6, n === 2 || n === 3 ? 0.9 : 1); const N = Math.floor(t * 11); for (let n = 0; n < N; n++) S.letter(92 + (n % 5) * 38 + (n > 4 ? 14 : 0) + (n > 8 ? 26 : 0), 203 - Math.floor(n / 5) * 9, 0.9, (rnd(n) - 0.5) * 0.1); for (let n = 0; n < 5; n++) { const q = ((now * 0.12 + n / 5) % 1); one(lerp(430, 80, q), 266 + (n % 2) * 6, LAMP, 5, Math.min(1, 5 * q, 5 * (1 - q))); } S.lamp(30, 214, 1.2, now, 1); // 月亮圆缺三回，案卷越堆越高
    },
    list({ now, s }) {
      S.room(230); haze(200, 110, 230, 120, 0.5); const t = cl((s - 0.2) / 6.2); scroll(196, 104, 300, 164, { t: 0, rows: 6 }); const T = 22; for (let n = 0; n < T; n++) { const c = Math.floor(n / 6), r = n % 6, a = cl(t * T - n); for (let m = 0; m < 4; m++) if (a * 4 > m) S.glyph(326 - c * 72 - m * 13, 42 + r * 25, 0.66, Math.floor(rnd(n * 7 + m) * 7)); } { const n = Math.min(T - 0.01, t * T), i = Math.floor(n), c = Math.floor(i / 6), r = i % 6; if (t < 1) pen(330 - c * 72 - (n - i) * 46, 48 + r * 25, 1); } S.lamp(46, 226, 1.3, now, 1); one(120, 252, EZRA, 9); const u = ramp(s, 4.4, 6.6); fade(u, () => sheep(262, 268, 1.05, now, 0)); for (let n = 0; n < 4; n++) one(182 + n * 15, 256 + (n % 2) * 7, PRIEST, 5.4);
    },
    end({ now, s }) {
      wet(now, 150); const t = ramp(s, 0.8, 4.6); const A = curve([148, 214], [170, 240], [110, 262], [-40, 330]), B = curve([148, 214], [190, 236], [270, 220], [470, 176]); road(A, 16, 60); road(B, 16, 12); pools([[230, 262, 60], [330, 250, 46], [40, 246, 40], [-90, 250, 60], [470, 250, 70]]); home(140, 212, 1.4, 1 - t, 1 - 0.55 * t); home(340, 172, 0.5, 0, 0.7); home(10, 178, 0.5, 0, 0.5); home(-90, 190, 0.7, 0, 0.5); home(470, 190, 0.6, 0, 0.6); pour(now, 1); splash(now, 216, 290, 1); void path; void at; void quad; void steps; void folk; void WARM; // 门关上了，路分成两条，雨还在下
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
