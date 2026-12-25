// 《希伯来书》第 11 章的画面：从亚伯数到众先知，一个一个凭着信的人。
// 底下一排小油灯是全章的线索：每说到一个人就点亮一盏（row），一直亮到最后一刻，等后来的人一起。
// 旧约那些人的场面直接用各书自己的画面（borrow）：谁是哪种光、方舟和坛长什么样，都和《创世记》《出埃及记》《但以理书》一模一样。
// 受苦被杀的几节：只画灭了的圈和还亮着的路，刑具一样都不画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CORE, SAND } from './legacy/exodus-1.js';
import { BLOOD, RND, WARM, borrow, hebKit, scatter, zion } from './hebrews-8.js';
import { abraham } from './legacy/genesis-17.js';
import { judgesLand } from './legacy/judges-1.js';
import { createFilm as gen4, BEATS as b4 } from './legacy/genesis-4.js';
import { createFilm as gen5, BEATS as b5 } from './genesis-5.js';
import { createFilm as gen6, BEATS as b6 } from './legacy/genesis-6.js';
import { createFilm as gen7, BEATS as b7 } from './legacy/genesis-7.js';
import { createFilm as gen12, BEATS as b12 } from './legacy/genesis-12.js';
import { createFilm as gen22, BEATS as b22 } from './legacy/genesis-22.js';
import { createFilm as gen27, BEATS as b27 } from './legacy/genesis-27.js';
import { createFilm as gen48, BEATS as b48 } from './legacy/genesis-48.js';
import { createFilm as gen50, BEATS as b50 } from './legacy/genesis-50.js';
import { createFilm as exo2, BEATS as e2 } from './legacy/exodus-2.js';
import { createFilm as exo12, BEATS as e12 } from './legacy/exodus-12.js';
import { createFilm as exo14, BEATS as e14 } from './legacy/exodus-14.js';
import { createFilm as dan3, BEATS as d3 } from './legacy/daniel-3.js';
import { createFilm as dan6, BEATS as d6 } from './legacy/daniel-6.js';

export const BEATS = [
  { at: '对看不见的事有确据', set: 'hope', dur: 7.5, p: {} },
  { at: '诸世界是借上帝的话造成的', set: 'made', dur: 8, p: {} },
  { at: '比他哥哥该隐的更好', set: 'abel', dur: 7.5, p: {} },
  { at: '仍旧在说话', set: 'speaks', dur: 6.5, p: {} },
  { at: '因为上帝把他接走了', set: 'enoch', dur: 7.5, p: {} },
  { at: '赏赐那些寻求他的人', set: 'seek', dur: 7, p: {} },
  { at: '造了一只方舟', set: 'ark', dur: 7.5, p: {} },
  { at: '救了他全家', set: 'afloat', dur: 7, p: {} },
  { at: '还不知道要往哪里去', set: 'leave', dur: 7.5, p: {} },
  { at: '那座有根基的城', set: 'tents', dur: 8, p: {} },
  { at: '得了生育后代的能力', set: 'cradle', dur: 7, p: {} },
  { at: '像海边的沙', set: 'stars', dur: 7.5, p: {} },
  { at: '从远处望见，向它致意', set: 'greet', dur: 8, p: {} },
  { at: '一个更好的家乡', set: 'better', dur: 8, p: {} },
  { at: '把以撒献上', set: 'offer', dur: 7.5, p: {} },
  { at: '从死里得回了以撒', set: 'back', dur: 7.5, p: {} },
  { at: '指着将来的事', set: 'isaac', dur: 7, p: {} },
  { at: '一个一个祝福', set: 'jacob', dur: 7, p: {} },
  { at: '为自己的骸骨留下吩咐', set: 'joseph', dur: 7, p: {} },
  { at: '被父母藏了三个月', set: 'hidden', dur: 7, p: {} },
  { at: '和上帝的百姓一同受苦', set: 'refuse', dur: 7.5, p: {} },
  { at: '好像看见了那看不见的一位', set: 'left', dur: 7, p: {} },
  { at: '行了洒血的礼', set: 'passover', dur: 7.5, p: {} },
  { at: '像走在干地上', set: 'redsea', dur: 7.5, p: {} },
  { at: '被人绕了七天', set: 'jericho', dur: 8, p: {} },
  { at: '平平安安地接待了', set: 'rahab', dur: 7.5, p: {} },
  { at: '时间就不够了', set: 'more', dur: 8, p: {} },
  { at: '堵住了狮子的口', set: 'lions', dur: 7.5, p: {} },
  { at: '灭了烈火的威力', set: 'furnace', dur: 8, p: {} },
  { at: '他们复活了', set: 'revived', dur: 7.5, p: {} },
  { at: '不肯接受释放', set: 'cell', dur: 8, p: {} },
  { at: '被刀杀死', set: 'path', dur: 8, p: {} },
  { at: '这些人是世界配不上的', set: 'caves', dur: 8, p: {} },
  { at: '没有我们就不能得以完全', set: 'together', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
// 底下那排灯：哪一刻点亮第几盏（到这一刻为止一共几盏）
const LIT = { abel: 1, speaks: 1, enoch: 2, seek: 2, ark: 3, afloat: 3, leave: 4, tents: 4, cradle: 5, stars: 5, greet: 5, better: 5, offer: 5, back: 5, isaac: 6, jacob: 7, joseph: 8, hidden: 9, refuse: 10, left: 10, passover: 10, redsea: 11, jericho: 12, rahab: 13, more: 20, lions: 21, furnace: 22, revived: 23, cell: 24, path: 24, caves: 25 }, ALL = 25;
const NEW = new Set(['abel', 'enoch', 'ark', 'leave', 'cradle', 'isaac', 'jacob', 'joseph', 'hidden', 'refuse', 'redsea', 'jericho', 'rahab', 'lions', 'furnace', 'revived', 'cell', 'caves']);
const US = scatter(26, -380, 780, 238, 268, 77, 24);

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, light } = K, H = hebKit(K), A = abraham(K), J = judgesLand(K), { T, C, L1, P, jesus, folk, dusk } = H, { fade, glow, near, prints, quad, sheep } = T;
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0), city = (x, y, k, now, lit) => zion(K, H, x, y, k, now, lit);
  /** 一排小油灯：n 盏亮着，最后一盏按 q 点起来 */
  const row = (n, q, now) => { for (let m = 0; m < ALL; m++) { const x = 200 + (m - (ALL - 1) / 2) * 15.4, on = m < n - 1 ? 1 : m === n - 1 ? q : 0, y = 283; g.beginPath(); g.moveTo(x - 4.6, y - 2.4); g.quadraticCurveTo(x, y + 3.6, x + 4.6, y - 2.4); g.closePath(); fill('#6a4a34'); ink('240,196,140', 0.55 + 0.4 * on, 0.8); if (on > 0) { const big = m === n - 1 ? 1 + 1.6 * Math.sin(Math.PI * cl(q)) : 1; light(x, y - 5.6, 2 * big, '255,214,130', on); } } };
  const own = (id, f) => (o) => { f(o); const n = LIT[id]; if (n) row(n, NEW.has(id) ? ramp(o.s, 1.2, 3) : 1, o.now); };
  const B = (id, make, beats, i) => { const dur = BEATS.find((b) => b.set === id).dur; return own(id, borrow(K, make, i, beats[i].dur, dur)); };
  const cave = (x, y, k, lit) => at(x, y, 0, () => { g.scale(k, k); const e = Math.round(x) % 4 ? 1 : -1; path([[-29, 3], [-33, -6], [-27, -17], [-15, -22], [-6, -31], [8, -32], [15, -24], [18, -13], [29, -8], [37, 2]].map(([u, v]) => [u * e, v])); g.closePath(); fill('#0b0c18'); ink(SAND, 0.9, 1.4); if (lit) glow(0, -10, 40, 0.8 * lit, '244,176,96'); });
  return {
    hope({ s, now }) {
      const k = ramp(s, 1.6, 6.6); sky(1); glow(270, 130, 330, 0.7 * k, GOLD); fade(k, () => city(276, 176, 0.62, now, 1));
      // 前面一道黑的山脊挡着，山后面的城是看不见的；山一点一点变得透明，城其实早就在那里
      fade(1 - 0.78 * k, () => { T.shape([[L, 330], [L, 180], [-60, 130, 60, 122], [180, 40, 280, 38], [380, 40, 470, 130], [600, 160, R, 150], [R, 330]]); g.closePath(); fill('#10162c'); }); T.shape([[L, 180], [-60, 130, 60, 122], [180, 40, 280, 38], [380, 40, 470, 130], [600, 160, R, 150]]); ink(PALE, 0.8, 1.4); T.earth(196, '#262036', SAND, 0.55); folk([[60, 232, 1], [88, 244, 2], [114, 230, 3], [140, 246, 4], [36, 248, 5]], now, 1, 6); if (k > 0) for (const [x, y] of [[60, 232], [88, 244], [114, 230], [140, 246], [36, 248]]) glow(x, y, 34, 0.7 * k, WARM);
    },
    made({ s, now }) {
      const k = (a, b) => ramp(s, a, b); g.fillStyle = '#04060e'; g.fillRect(L, -400, R - L, 1100); fade(k(1.2, 3), () => { sky(1); K.dawn(0.3 * k(3, 7)); }); K.voice(200, 150, 1 - k(5, 7), WARM); const w = k(2, 4); if (w > 0) { fade(w, () => K.water(0, 6, 0.03, lerp(270, 190, w))); } const h = k(3, 5); if (h > 0) fade(h, () => { T.shape([[L, 330], [L, 196], [-200, 150 + 60 * (1 - h), -60, 170 + 60 * (1 - h)], [60, 120 + 90 * (1 - h), 150, 196 + 40 * (1 - h)], [200, 226, 260, 236], [100, 250, L, 262]]); g.closePath(); fill('#26352f'); ink(SAND, 0.8, 1.3); T.shape([[R, 330], [R, 190], [600, 120 + 80 * (1 - h), 480, 176 + 40 * (1 - h)], [400, 150 + 80 * (1 - h), 320, 210], [360, 240, R, 256]]); g.closePath(); fill('#2a3a34'); ink(SAND, 0.8, 1.3); }); const t = k(4.4, 6.4); if (t > 0) { P.tree(62, 200, 74 * t + 1, 1, t, now); P.tree(372, 206, 60 * t + 1, 1, 0, now); K.palm(106, 214, 40 * t, 0.9); } const m = k(5, 6.6); if (m > 0) { K.moon(276, 56, m, 0); sheep(20, 224, 0.8 * m + 0.01, 0); }
    },
    abel: B('abel', gen4, b4, 5),
    speaks: B('speaks', gen4, b4, 12),
    enoch: B('enoch', gen5, b5, 18),
    seek({ s, now }) {
      const k = ramp(s, 0.4, 6); sky(1); T.earth(150, '#221d30', SAND, 0.5); const x = lerp(70, 262, k), y = lerp(248, 200, k); glow(320, 120, 90 + 230 * k, 0.45 + 0.5 * k, GOLD); glow(320, 120, 40 + 110 * k, 0.4 + 0.6 * k, CORE); prints((t) => [lerp(70, 262, t), lerp(258, 210, t)], k, LAMP, 1.3, 0.07); for (let n = 0; n < 22; n++) { const t = (now * 0.2 + RND[n]) % 1; if (k > 0.3) { ell(lerp(320, x, t) + (RND[n + 40] - 0.5) * 50 * (1 - t), lerp(120, y, t) + (RND[n + 80] - 0.5) * 50 * (1 - t), 1.8, 1.8); fill(`rgba(255,244,206,${Math.sin(Math.PI * t) * k})`); } } light(x, y - step(now, k < 1), 8, LAMP, 1 - k * 0.6); light(x, y - step(now, k < 1), 8, WARM, k); row(2, 1, now);
    },
    ark: B('ark', gen6, b6, 16),
    afloat: B('afloat', gen7, b7, 25),
    leave: B('leave', gen12, b12, 5),
    tents({ s, now }) {
      const k = ramp(s, 2.2, 7); sky(1); T.far(166, 0.7); T.earth(170, '#2b2734', SAND, 0.55); fade(0.14 + 0.86 * k, () => city(292, 118, 0.42, now, 1)); T.far(166, 0.7); A.longTent(96, 246, 176, { door: 0.1, lit: 1 }); A.tent(248, 224, 1.3, 1, 1); A.tent(340, 238, 1.3, 1, 1); A.abe(112, 254, now, 1, 7); A.isaac(262, 238, now, 1, 5.4); light(352, 252, 6, GOLD, 1); for (let n = 0; n < 9; n++) { const t = (n + 0.5) / 9; if (t < k) { ell(lerp(122, 272, t), lerp(236, 126, t) - Math.sin(t * Math.PI) * 26, 2, 2); fill('rgba(255,232,176,0.9)'); } } row(4, 1, now);
    },
    cradle({ s, now }) {
      const k = ramp(s, 1.4, 5); g.fillStyle = '#17121c'; g.fillRect(L, -400, R - L, 1100); for (let n = -9; n < 17; n++) { g.beginPath(); g.moveTo(n * 52, -80); g.quadraticCurveTo(n * 52 + 8, 90, n * 52, 196); ink('206,168,124', 0.2, 1); } for (const y of [40, 100]) { g.beginPath(); for (let x = L; x <= R; x += 120) g.quadraticCurveTo(x - 60, y + 22, x, y); ink('206,168,124', 0.7, 1.6); } T.earth(196, '#2c2228', SAND, 0.7); P.lamp(338, 194, 0.9, now, 1); A.cradle(200, 236, 1.6, k); if (k > 0) { glow(200, 200, 120, 0.8 * k, '176,206,255'); light(200, 208, 5.4 * k + 0.1, '176,206,255', k); } A.abe(104, 226, now, 0.55 + 0.45 * k, 8); A.sarah(292, 226, now, 0.55 + 0.45 * k, 7.4); row(5, ramp(s, 1.4, 3.4), now);
    },
    stars: B('stars', gen22, b22, 22),
    greet({ s, now }) {
      const k = ramp(s, 0.4, 3); sky(1); glow(330, 90, 200, 0.7, GOLD); city(330, 128, 0.34, now, 1); T.far(160, 0.8); T.shape([[L, 330], [L, 206], [-60, 178, 60, 178], [170, 178, 216, 236], [280, 262, R, 266], [R, 330]]); g.closePath(); fill('#231e30'); ink(SAND, 0.8, 1.4); // 站在山头上望着，一个接一个在这里停下，灯灭成空圈，圈还朝着那边
      [[24, 178], [62, 176], [100, 178], [136, 184], [168, 198]].forEach(([x, y], n) => { const d = ramp(s, 2.6 + n * 0.7, 3.6 + n * 0.7), Y = y - 10 - Math.sin(k * Math.PI) * 5, c = [GOLD, '250,206,218', '176,206,255', GOLD, GOLD][n]; light(x, Y, 6.4, c, 1 - d); ring(x, Y, 6.4, c, 0.9 * d, 1.6); for (let m = 1; m < 6; m++) { const t = m / 6; if (t < ramp(s, 0.6 + n * 0.3, 2.4 + n * 0.3)) { ell(lerp(x + 10, 290, t), lerp(Y, 108, t), 1.5, 1.5); fill(`rgba(${c},0.75)`); } } }); row(5, 1, now);
    },
    better({ s, now }) {
      const k = ramp(s, 0.4, 7); sky(1); glow(320, 60, 260, 0.6 + 0.3 * k, GOLD); fade(0.4 + 0.6 * k, () => city(306, 142, 0.58, now, 1)); T.far(172, 0.5); T.earth(178, '#28232f', SAND, 0.55); L1.house(28, 226, 1, now, { lit: 1 }); quad([[-4, 236], [60, 236], [60, 244], [-4, 244]], '#3a3140', SAND, 0.6, 1); prints((t) => [lerp(60, 120, t), 250], 1, GOLD, 1.1, 0.12); const F = (t) => [lerp(92, 306, t), lerp(252, 150, t) + Math.sin(t * Math.PI) * 26]; g.beginPath(); for (let m = 0; m <= 30; m++) g.lineTo(...F(m / 30)); ink(WARM, 0.5 + 0.4 * k, 3); [GOLD, '250,206,218', '176,206,255', GOLD].forEach((c, n) => { const t = 0.72 * k + 0.12 - n * 0.05, [x, y] = F(Math.max(0, t)); light(x, y - 8 - step(now, k < 1, n), 6, c, 1); }); row(5, 1, now);
    },
    offer: B('offer', gen22, b22, 13),
    back: B('back', gen22, b22, 17),
    isaac: B('isaac', gen27, b27, 16),
    jacob: B('jacob', gen48, b48, 17),
    joseph: B('joseph', gen50, b50, 22),
    hidden: B('hidden', exo2, e2, 0),
    refuse: B('refuse', exo2, e2, 9),
    left: B('left', exo2, e2, 13),
    passover: B('passover', exo12, e12, 10),
    redsea: B('redsea', exo14, e14, 17),
    jericho({ s, now }) {
      const f = ramp(s, 4.8, 6.8); sky(1); K.dawn(0.14 + 0.4 * f); J.plain(168); const N = Math.min(7, 1 + Math.floor(s / 0.66)); J.tell(200, 226, 1.02, now, { ruin: f, lit: 0.6 }); if (f > 0 && f < 1) for (let n = 0; n < 30; n++) glow(90 + RND[n] * 220, 216 - RND[n + 30] * 50 * Math.sin(f * Math.PI), 24, 0.6 * Math.sin(f * Math.PI), '150,124,112'); const a0 = Math.min(s, 4.7) / 0.66; for (let n = 0; n < 34; n++) { const a = a0 * TAU * 0.5 - n * 0.075 - 1, x = 200 + Math.cos(a) * 208, y = 224 + Math.sin(a) * 38; if (Math.sin(a) > -0.2) light(x, y - step(now, s < 4.7, n), 4.2, n < 4 ? '246,152,84' : LAMP, 1); } for (let n = 0; n < N; n++) { light(134 + n * 22, 60, 5, GOLD, 1); } if (s > 4.4 && f < 1) for (const x of [60, 340]) J.ramhorn(x, 150, 0.7, x > 200 ? Math.PI : 0, now, 1); row(12, ramp(s, 5, 6.4), now);
    },
    rahab({ s, now }) {
      const k = ramp(s, 0.6, 4); sky(1); K.dawn(0.2); J.plain(176, '#2b2a36'); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = 214 - RND[n + 200] * 26 * (Math.abs(x - 250) < 70 ? 0.4 : 1); ell(x, y, 9 + RND[n + 90] * 9, 6 + RND[n + 120] * 5, RND[n + 300]); fill(n % 2 ? '#4b3d4a' : '#3a3246'); ink('214,166,124', 0.6, 0.9); }
      // 四围都塌了，只有这一段城墙和上面的一间屋子还立着；窗口垂着一条朱红色的线绳
      quad([[196, 218], [308, 218], [300, 138], [204, 138]], '#43364a', '214,166,124', 1, 1.6); for (let r = 1; r < 8; r++) seg(204 - r * 0.9, 138 + r * 10, 300 + r * 0.9, 138 + r * 10, '214,166,124', 0.28, 0.9); quad([[206, 138], [298, 138], [298, 78], [206, 78]], '#4c3c4c', '214,166,124', 1, 1.6); seg(200, 78, 304, 78, '214,166,124', 1, 4); quad([[236, 122], [268, 122], [268, 92], [236, 92]], '#d8a058', WARM, 1, 1.8); quad([[230, 92], [274, 92], [274, 85], [230, 85]], '#5a4634', WARM, 1, 1.4); quad([[230, 128], [274, 128], [274, 122], [230, 122]], '#5a4634', WARM, 1, 1.4); glow(252, 108, 90, 0.9, '255,206,132'); light(246, 110, 5, '255,184,206', 1); for (const x of [258, 264]) light(x, 114, 3.4, LAMP, 1); g.beginPath(); g.moveTo(252, 122); g.bezierCurveTo(258, 150, 246, 172, 252, lerp(124, 206, k)); ink('90,16,22', 1, 3.6); g.beginPath(); g.moveTo(252, 122); g.bezierCurveTo(258, 150, 246, 172, 252, lerp(124, 206, k)); ink('236,72,66', 1, 2); const t = ramp(s, 2.4, 6.4); for (const [n, d] of [[0, 0], [1, 22]]) light(lerp(20, 176, t) - d, 240 - step(now, t < 1, n), 6.4, '150,240,200', 1); glow(252, 110, 60, 0.6 * t, GOLD); row(13, ramp(s, 1.4, 3), now);
    },
    more({ s, now }) {
      dusk(166, 0.16); // 夜里一卷摊开的名册，越展越长；上面一样样东西飞快地过去，灯油快要点完了
      const k = cl(s / 7), Q = [(x, y) => { K.jar(x, y + 24, 38, 1); glow(x, y - 16, 24, 0.9, '255,176,80'); T.tongue?.(x, y - 14, 20, 8, now * 3, 1); }, (x, y) => J.chariot(x, y + 20, 0.62, now, { run: 0, horses: 0 }), (x, y) => { for (const e of [-1, 1]) { quad([[x + e * 14 - 6, y + 24], [x + e * 14 + 6, y + 24], [x + e * 14 + 5, y - 26], [x + e * 14 - 5, y - 26]], '#5a4a3e', SAND, 1, 1.4); seg(x + e * 14 - 9, y - 27, x + e * 14 + 9, y - 27, SAND, 1, 3); } }, (x, y) => J.ramhorn(x - 22, y + 14, 0.72, 0, now, 0), (x, y) => { T.shape([[x - 18, y + 20], [x - 24, y - 4, x - 18, y - 26], [x - 14, y - 26], [x - 12, y + 2, x - 6, y + 12], [x + 6, y + 12], [x + 12, y + 2, x + 14, y - 26], [x + 18, y - 26], [x + 24, y - 4, x + 18, y + 20]]); g.closePath(); fill('#7a5230'); ink(WARM, 1, 1.4); seg(x - 20, y - 24, x + 20, y - 24, WARM, 1, 3); for (let n = -2; n <= 2; n++) seg(x + n * 5, y - 23, x + n * 4, y + 12, '255,246,214', 0.9, 0.9); }, (x, y) => T.oilHorn(x, y + 8, 0.9, 0), (x, y) => L1.rolled(x, y, 1)];
      Q.forEach((f, n) => { const q = ramp(s, 0.2 + n * 0.8, 0.8 + n * 0.8), x = 44 + (n % 4) * 104 + (n > 3 ? 52 : 0), y = n > 3 ? 158 : 82; if (q <= 0) return; fade(q, () => { glow(x, y, 46, 0.5, GOLD); f(x, y); light(x + 30, y + 22, 5, WARM, 1); }); }); P.lamp(200, 236, 1.5, now, 1 - 0.75 * ramp(s, 3, 7.4)); row(13 + Math.min(7, Math.floor(k * 8)), 1, now);
    },
    // 借《但以理书》第 6 章的狮子坑；那边从天上打下来的硬边光带在这里不要，只留坑上方一团柔光和落下的光点
    lions: (() => { const f = B('lions', dan6, d6, 23); return (o) => { const real = g.createLinearGradient; g.createLinearGradient = (x0, y0, x1, y1) => { const q = real.call(g, x0, y0, x1, y1); if (y0 === -120 && y1 === 230) { q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop = () => {}; } return q; }; try { f(o); } finally { g.createLinearGradient = real; } }; })(),
    furnace: B('furnace', dan3, d3, 16),
    revived({ s, now }) {
      const k = ramp(s, 2, 4.4), m = ramp(s, 4, 6.4); L1.room(now, { FY: 206, win: 1 }); L1.mat(200, 240, 130); glow(200, 180, 60 + 170 * k, 0.8 * k, GOLD); const x = lerp(200, 236, m); ring(x, 226, 6, LAMP, 0.95 * (1 - k), 1.8); light(x, 226, 6.4, LAMP, k); light(lerp(104, 256, ramp(s, 3.6, 5.6)), 222 - step(now, s > 3.6 && s < 5.6), 7.4, '255,196,214', 0.5 + 0.5 * k); light(340, 222, 7, GOLD, 1); row(23, ramp(s, 1.6, 3.6), now);
    },
    cell({ s, now }) {
      // 牢门是开着的，外面有路；里面的灯没有出去。链子还在，窗外一颗星越来越亮
      const o = ramp(s, 0.6, 2.4), k = ramp(s, 3.4, 7); g.fillStyle = '#121426'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 13; r++) for (let n = -8; n < 14; n++) quad([[n * 64 + (r % 2) * 32, 206 - r * 24], [n * 64 + (r % 2) * 32 + 62, 206 - r * 24], [n * 64 + (r % 2) * 32 + 62, 184 - r * 24], [n * 64 + (r % 2) * 32, 184 - r * 24]], n % 2 ? '#1f2338' : '#1b1f32', PALE, 0.22, 0.8); T.earth(208, '#1f1b2a', SAND, 0.6); quad([[292, 208], [356, 208], [356, 102], [292, 102]], '#7f8fae', PALE, 1, 1.8); glow(324, 160, 90, 0.7 * o, '206,222,255'); quad([[292, 208], [lerp(356, 304, o), 208 + 14 * o], [lerp(356, 304, o), 102 - 6 * o], [292, 102]], '#4a3a30', '214,166,124', 1, 1.6); quad([[96, 74], [150, 74], [150, 40], [96, 40]], '#0a1024', PALE, 1, 1.6); quad([[90, 82], [156, 82], [156, 74], [90, 74]], '#3a4260', PALE, 1, 1.4); quad([[90, 40], [156, 40], [156, 30], [90, 30]], '#5a4634', '214,166,124', 1, 1.4); light(124, 57, 2.4 + 3 * k, GOLD, 0.6 + 0.4 * k); glow(124, 57, 40 + 110 * k, 0.9 * k, GOLD); quad([[96, 74], [150, 74], [206, 208], [96, 208]], `rgba(255,226,158,${0.12 * k})`); P.chain(46, 176, 126, 226, 11, { w: 1 }); [[134, 232], [166, 240], [104, 244]].forEach(([x, y], n) => light(x, y, 6.6, LAMP, 0.75 + 0.25 * k)); for (const [x, y] of [[134, 232], [166, 240], [104, 244]]) glow(x, y, 40, 0.8 * k, WARM); row(24, ramp(s, 1.4, 3.2), now);
    },
    path({ s, now }) {
      // 只画灯灭：路上一盏一盏灭成圈；路一直亮着，通到那座城
      sky(0.9); glow(310, 40, 200, 0.75, GOLD); city(312, 92, 0.3, now, 1); T.far(128, 0.7); T.earth(132, '#1d1928', SAND, 0.5); const F = (t) => [lerp(-10, 312, t) + Math.sin(t * 6) * 30 * (1 - t), lerp(268, 98, t ** 0.9)], k = ramp(s, 1, 7); g.beginPath(); for (let m = 0; m <= 50; m++) g.lineTo(...F(m / 50)); ink(WARM, 0.25 + 0.2 * k, 16); g.beginPath(); for (let m = 0; m <= 50; m++) g.lineTo(...F(m / 50)); ink(WARM, 0.8 + 0.2 * k, 2.4); for (let n = 0; n < 13; n++) { const t = 0.05 + n * 0.062, [x, y] = F(t), z = lerp(1.1, 0.5, t), d = ramp(s, 0.8 + n * 0.42, 1.5 + n * 0.42), Y = y - 12 * z + (n % 2 ? 8 : -4) * z; light(x, Y, 6.6 * z, LAMP, 1 - d); if (d > 0) { ring(x, Y, 6.6 * z, LAMP, 0.95 * d, 1.6); } } row(24, 1, now);
    },
    caves({ s, now }) {
      const k = ramp(s, 0.4, 6.4); sky(1); K.moon(330, 36, 0.9, 0); T.shape([[L, 330], [L, 120], [-250, 70, -120, 110], [-40, 60, 30, 78], [100, 40, 150, 120], [190, 150, 220, 210], [240, 260, 260, 330]]); g.closePath(); fill('#2a2334'); ink(SAND, 0.85, 1.5); T.shape([[R, 330], [R, 110], [640, 70, 520, 120], [430, 80, 380, 130], [330, 160, 300, 220], [280, 260, 270, 330]]); g.closePath(); fill('#241f30'); ink(SAND, 0.85, 1.5); K.wind(0.5); [[70, 176, 1], [136, 232, 0.9], [-80, 190, 1.1], [372, 206, 1], [520, 210, 1.1], [16, 250, 0.9]].forEach(([x, y, z], n) => { const l = ramp(s, 0.6 + n * 0.7, 2 + n * 0.7); cave(x, y, z, l); if (l > 0) { light(x + (n % 2 ? 7 : -5), y - 9 - (n % 3) * 4, 5, LAMP, l); } }); const F = (t) => [lerp(430, 196, t), lerp(270, 236, t) + Math.sin(t * 8) * 5]; prints(F, k, LAMP, 1.2, 0.06); [0, 0.1, 0.18].forEach((d, n) => { const t = k - d; if (t > 0) { const [x, y] = F(t); light(x, y - 12 - step(now, k < 1, n), 5.6, LAMP, 1); } }); row(25, ramp(s, 1.4, 3), now);
    },
    together({ s, now }) {
      // 从前的灯都在门外等着；后来的人一批批走上来，两边合在一起，门里的光才漫出来
      const k = ramp(s, 0.6, 5), d = ramp(s, 4.8, 8); sky(1); K.dawn(0.2 * d); glow(200, 100, 330, 0.5 + 0.5 * d, GOLD); city(200, 176, 0.78, now, 0.55 + 0.45 * d); T.earth(178, '#2a2532', SAND, 0.6); glow(200, 190, 60 + 260 * d, 0.8 * d, WARM); for (let n = 0; n < ALL; n++) { const a = (n / (ALL - 1)) * Math.PI, x = 200 - Math.cos(a) * 150, y = 196 + Math.sin(a) * 26; light(x, y, 5, GOLD, 1); } US.forEach(([x, y], n) => { const X = lerp(x, 200 + (x - 200) * 0.36, k), Y = lerp(y + 50, y - 8, k) - step(now, k < 1, n); light(X, Y, 5, LAMP, 1 - d); light(X, Y, 5.2, WARM, d); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
