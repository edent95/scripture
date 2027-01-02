// 《中庸》第 28 章的画面：自以为是、独断专行、硬要回到古代的人招来灾祸；只有天子定礼、定度量、考文字；车同轨、书同文、行同伦；夏、殷、周三代的礼。
// 自以为是的人 = 红光；天子 = 紫光加小冠；有德行的人、孔子 = 金光；别人 = 蓝白光。竹简上只画笔画，不写真字。
// law 是第 28、29 章共用的布景：礼器、度量的器物、写了笔画的竹简、上古的半地穴草棚。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, ORA, RED, RND, THATCH, WATER, mod } from './doctrine-of-the-mean-2.js';
import { WOOD } from './doctrine-of-the-mean-26.js';
import { rite } from './doctrine-of-the-mean-27.js';

export function law(K) {
  const { at, ell, fill, g, ink, path, seg } = K, B = rite(K), { dim, ding, dou, glow } = B;
  /** 一片宽竹简，上面几道笔画。中点 (x, y)，lit 亮不亮 */
  const note = (x, y, k, lit = 1, a = 1, rot = 0) => at(x, y, rot, () => dim(a, () => { g.scale(k, k); if (lit > 0.02) glow(0, 0, 34, 44, GOLD, 0.6 * lit); for (const q of [-7, 0, 7]) { g.beginPath(); g.rect(q - 3.2, -24, 6.4, 48); fill(lit > 0.5 ? '#c9a45c' : '#5a5138'); ink(GOLD, 0.6 + 0.4 * lit, 0.9); } for (const q of [-15, 15]) seg(-10.5, q, 10.5, q, '196,120,90', 1, 1.2); for (const [a1, b1, c1, d1] of [[-7.4, -11, -6.8, -7], [-6.8, -3, -7.2, 7], [0.3, -11, -0.3, -1], [0.2, 3, 0.6, 5], [-0.4, 9, 0, 11], [6.8, -10, 7.3, -8], [7.2, -4, 6.7, 2], [7, 6, 7.3, 11]]) seg(a1, b1, c1, d1, '28,20,14', 0.95, 1.6); }));
  /** 量东西的器物：带柄的方铜量、一把尺、一个有鼻的秤砣。中点 (x, y) 是桌面 */
  const measure = (x, y, k, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); path([[-24, -13], [2, -13], [-1, 0], [-21, 0]]); g.closePath(); fill('#2d4a4a'); ink(GOLD, 1, 1.2); path([[-24, -13], [-19, -17], [7, -17], [2, -13]]); g.closePath(); fill('#0d1a1e'); ink(GOLD, 1, 1.2); path([[4, -14], [15, -16], [15, -13], [3, -10]]); g.closePath(); fill('#36595a'); ink(GOLD, 1, 1); g.beginPath(); g.moveTo(19, 0); g.quadraticCurveTo(17, -9, 25, -11); g.quadraticCurveTo(33, -9, 31, 0); g.closePath(); fill('#36595a'); ink(GOLD, 1, 1.1); ell(25, -12.5, 2.2, 2.2); ink(GOLD, 1, 1.3); g.beginPath(); g.rect(-26, 3, 58, 4); fill('#8a6a40'); ink(WOOD, 1, 0.9); for (let n = 1; n < 10; n++) seg(-26 + n * 5.8, 3, -26 + n * 5.8, 5, '30,20,14', 0.9, 0.8); }));
  /** 礼器：一鼎两豆，(x, y) 是桌面 */
  const vessels = (x, y, k, a = 1) => { ding(x, y, 30 * k, a); dou(x - 24 * k, y, 22 * k, 0.8, a); dou(x + 24 * k, y, 22 * k, 0.8, a); };
  /** 长案，桌面中点 (x, y) */
  const table = (x, y, w, h = 18) => { g.beginPath(); g.rect(x - w, y, w * 2, 5.5); fill('#4a2c26'); ink(ORA, 0.95, 1.2); for (const e of [-1, 1]) seg(x + e * (w - 8), y + 5, x + e * (w - 8), y + h, ORA, 0.95, 3); };
  /** 上古的草棚：一半挖在地下，草顶直接搭到地上。底边中点 (x, y)；fall 塌了多少 */
  const pit = (x, y, k, fall = 0, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); const h = lerp(46, 15, fall), t = 7 * fall; ell(0, 1, 44, 6); fill('#080b16'); ink(PALE, 0.5, 0.9); path([[-42, 0], [-20 - t, -h * 0.62], [t, -h], [20 + t * 2, -h * (0.62 - 0.2 * fall)], [42, 0]]); g.closePath(); fill('#3a3428'); ink(THATCH, 0.85, 1.2); for (let n = 0; n <= 20; n++) seg(t + (n - 10) * 0.5, -h * 0.97, -41 + n * 4.1, -1 + (n % 3), THATCH, 0.32, 0.7); if (fall < 0.6) { path([[-8, 0], [-5, -17 * (1 - fall * 0.7)], [5, -17 * (1 - fall * 0.7)], [8, 0]]); g.closePath(); fill('#05070f'); ink(THATCH, 0.8, 1); } ell(t, -h + 1, 5, 3); fill('#4a4234'); ink(THATCH, 0.9, 1.1); }));
  /** 碎陶片 */
  const shard = (x, y, k, r, a = 1) => at(x, y, r, () => dim(a, () => { g.scale(k, k); path([[-8, 2], [-6, -5], [1, -7], [8, -3], [6, 4], [-2, 5]]); g.closePath(); fill('#5a4436'); ink(ORA, 0.95, 1.1); seg(-6, -2, 6, -1, ORA, 0.6, 0.8); }));
  return { ...B, note, measure, vessels, table, pit, shard };
}

export const BEATS = [
  { at: '愚笨却喜欢自以为是', set: 'marsh', dur: 8, p: {} },
  { at: '地位低却喜欢独断专行', set: 'usurp', dur: 8, p: {} },
  { at: '却要回到古代的做法去', set: 'back', dur: 8, p: {} },
  { at: '灾祸一定会落到他身上', set: 'fall', dur: 7.5, p: {} },
  { at: '就不议定礼制', set: 'three', dur: 8.5, p: {} },
  { at: '车子的轮距一样', set: 'ruts', dur: 8, p: {} },
  { at: '写的字一样', set: 'script', dur: 8, p: {} },
  { at: '做人的规矩一样', set: 'manners', dur: 8, p: {} },
  { at: '如果没有相称的德行', set: 'hollow', dur: 8, p: {} },
  { at: '如果没有天子的地位', set: 'lowly', dur: 8, p: {} },
  { at: '我能讲夏朝的礼', set: 'xia', dur: 8, p: {} },
  { at: '宋国还保存着一些', set: 'yin', dur: 8, p: {} },
  { at: '我学过周朝的礼', set: 'zhou', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, seg, sky } = K;
  const { along, basket, bells, bez, cart, crag, dim, ding, dou, glow, ground, home, hut, king, lake, land, line, mat, measure, millet, note, one, petty, pit, pot, sage, say, shard, stone, table, terrace, torch, tree, tuft, vessels, village } = law(K);
  const dust = (x, y, n0, s, t0, w = 70) => { for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + n0], t = cl((s - t0 - a * 0.6) / 2.4); if (t <= 0 || t >= 1) continue; ell(x + (b - 0.5) * w * (0.6 + t), y - t * 46 * (0.4 + c), 5 + 9 * t, 3 + 6 * t); fill(`rgba(150,140,130,${0.42 * (1 - t)})`); } };
  return {
    /** 大路明明绕着泥沼走，几个人喊他，他不听，直直走进泥里，越陷越深 */
    marsh({ s, now }) {
      const F = 156, k = ramp(s, 0.6, 5), sink = ramp(s, 5, 7.6), x = lerp(96, 236, k), y = lerp(206, 226, k); land(F); village(F, now, 215, 0.6); hut(360, F + 2, 1.1, 0.9); tree(40, F + 2, 1.2, now); tree(300, F + 2, 1.1, now); g.beginPath(); g.moveTo(140, 222); g.bezierCurveTo(150, 190, 330, 184, 372, 214); g.bezierCurveTo(420, 250, 330, 284, 230, 276); g.bezierCurveTo(160, 272, 126, 250, 140, 222); g.closePath(); fill('#3a3028'); ink('176,156,122', 0.9, 1.4); for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 4]; ell(170 + a * 190, 206 + b * 58, 6 + b * 12, 2 + a * 2); ink('150,140,120', 0.4, 0.9); } for (const [a, b] of [[158, 212], [206, 196], [300, 196], [360, 214], [180, 266], [262, 272], [342, 254]]) tuft(a, b, 1.5, now);
      const P = [...bez(-40, 210, 60, 214, 128, 190, 10), ...bez(128, 190, 230, 160, 330, 172, 12).slice(1), ...bez(330, 172, 470, 190, 830, 200, 10).slice(1)]; path(P); ink(GOLD, 0.22, 11); path(P); ink(GOLD, 0.95, 2.4); for (const [a, b] of [[72, 194], [110, 178], [152, 168]]) { one(a, b, 6.5, 0.7); say(a + 5, b + 3, 0.6, now + a, 0.85 * (1 - sink * 0.4), LAMP, 30); }
      for (let n = 0; n < Math.floor(k * 13); n++) { ell(98 + n * 10.6, 214 + n * 1.5 + (n % 2 ? 3 : -3), 3, 1.8); fill(`rgba(${RED},0.75)`); } g.save(); g.beginPath(); g.rect(L, -300, R - L, 300 + lerp(260, 231, k)); g.clip(); petty(x, y + 9 * sink, 9, now); g.restore(); if (k > 0.95) for (let n = 0; n < 3; n++) { ell(x, 231, 14 + n * 9 * sink, 3.4 + n * 2 * sink); ink('190,176,150', 0.9 - n * 0.25, 1.3); }
    },
    /** 王坐在台上，他硬挤上去站到正中，指东指西；底下的人不知该听谁的，乱成一团 */
    usurp({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3.6), m = ramp(s, 3.8, 7); land(F); village(F, now, 215, 0.5); tree(38, F + 2, 1.2, now); tree(364, F + 2, 1.2, now); terrace(200, F + 3, 124, 17, 3, 1, 44); king(lerp(200, 234, ramp(s, 2.6, 3.8)), F - 60, 8.5, now); const y = k < 0.5 ? lerp(F + 44, F + 8, k * 2) : lerp(F + 8, F - 60, k * 2 - 1), x = lerp(200, 186, ramp(k, 0.8, 1)); petty(x, y, 9.5, now); for (const e of [Math.PI + 0.3, -0.3]) say(x, y, e, now, m, RED, 60);
      for (let n = 0; n < 10; n++) { const [a, b] = RND[n + 31], x0 = 88 + n * 25, X = lerp(x0, 40 + a * 320, m) + (m > 0 && m < 1 ? Math.sin(s * 6 + n) * 3 : 0), Y = lerp(F + 34 + (n % 2) * 13, F + 26 + b * 40, m); one(X, Y, 6, lerp(0.7, 0.1, m)); }
    },
    /** 大家往右边今天的村子走，他一个人掉头往左，走回荒废的老草棚去 */
    back({ s, now }) {
      const F = 200, x = lerp(286, 74, ramp(s, 0.6, 7)); land(F); village(F, now, 260, 0.4); for (const [a, q] of [[28, 1], [98, 1.2], [-70, 1.1], [-170, 1], [-300, 1.2]]) pit(a, F + 3, q, 0.12); for (const [a, b] of [[62, 1.3], [140, 1.1], [6, 1.1], [120, 0.9]]) tuft(a, F + 6, b, now); shard(150, F + 14, 0.8, 0.4); shard(54, F + 16, 0.9, 2); for (const a of [168, -20]) { seg(a, F + 2, a, F - 40, PALE, 0.8, 2.4); for (const [b, c] of [[-13, -52], [12, -50], [3, -60]]) seg(a, F - 24, a + b, F + c, PALE, 0.7, 1.3); }
      for (const [a, q] of [[258, 1], [322, 1.15], [386, 1]]) hut(a, F + 2, q, 1); tree(290, F + 2, 1, now); tree(354, F + 2, 1, now); for (let n = 0; n < 7; n++) millet(238 + n * 9, F + 17, 0.8, now); glow(320, F - 20, 130, 70, GOLD, 0.35); line(() => F + 52, 0, R, 0.9);
      for (let n = 0; n < 5; n++) { const q = 200 + mod(n * 52 + now * 13, 260); one(q, F + 41, 6, 0.7, cl((q - 200) / 20) * cl((460 - q) / 20)); } petty(x, F + 28, 9, now); for (let q = 290; q > x + 14; q -= 12) { ell(q, F + 37 + (q % 24 ? 1 : 0), 2.6, 1.5); fill(`rgba(${RED},0.75)`); }
    },
    /** 他钻进朽了的老草棚，柱子一歪，棚顶整个塌下来，压在他身上 */
    fall({ s, now }) {
      const F = 226, k = ramp(s, 3.2, 4.4), x = lerp(60, 200, ramp(s, 0.2, 2.4)); land(F, 0.7); hills(F, L, R, 0.4); pit(-110, F + 3, 1.6, 0.8); pit(500, F + 3, 1.6, 0.7); pit(700, F + 3, 1.3, 0.5); tuft(300, F + 5, 2, now); tuft(96, F + 6, 1.8, now); const shake = s > 2.4 && s < 3.4 ? Math.sin(s * 40) * 2 : 0; if (k < 0.5) petty(x, F - 11, 9.5, now); at(shake, 0, 0, () => pit(200, F + 4, 3, k * 0.95, s < 2.2 ? 0.9 : 1)); if (s < 3.4) glow(x, F - 11, 40, 40, RED, 0.5); 
      if (k > 0.3) { for (const [a, b, c, d] of [[140, F - 6, 206, F - 62], [262, F - 4, 214, F - 58], [176, F - 40, 250, F - 34], [110, F + 4, 168, F - 20]]) { const f = ramp(k, 0.3, 1); seg(a, lerp(b - 60, b, f), c, lerp(d - 90, d, f), '120,96,62', f, 6); seg(a, lerp(b - 60, b, f), c, lerp(d - 90, d, f), WOOD, 0.7 * f, 1.4); } dust(200, F - 4, 80, s, 3.6, 230); glow(236, F - 4, 56, 26, RED, 0.8 * k); light(236, F + 3, 5, RED, 0.8 * k); }
    },
    /** 案上三样：礼器、量具、写字的竹简。别人伸过来又缩回去；天子走过来，一样一样定下来 */
    three({ s, now }) {
      const F = 212, X = [104, 200, 296], x = lerp(-10, 296, ramp(s, 2.8, 7.6)), on = (n) => ramp(x, X[n] - 30, X[n] + 2); land(F, 0.85); village(F, now, 245, 0.4); home(200, F, 170, 142); table(200, F - 40, 150, 40); for (let n = 0; n < 3; n++) glow(X[n], F - 58, 64, 52, GOLD, 0.75 * on(n)); vessels(X[0], F - 41, 1.1); measure(X[1] - 4, F - 49, 1.25); note(X[2], F - 65, 0.95, on(2));
      X.forEach((q, n) => { const t = s - n * 0.45, r = ramp(t, 0.2, 1.2) * (1 - ramp(t, 1.5, 2.5)); one(q + (n - 1) * 8, lerp(F + 54, F + 14, r), 7, 0.4); }); king(x, F + 16, 11, now);
    },
    /** 从四面来的车，走的是同一条车辙，轮子都合得上 */
    ruts({ s, now }) {
      const F = 150, k = ramp(s, 0.3, 7), Y = (u) => F + 6 + 130 * u ** 1.25; land(F); village(F, now, 90, 0.7); for (const [x, q] of [[60, 1], [330, 1.05]]) hut(x, F + 2, q, 0.9); tree(110, F + 2, 1, now); tree(286, F + 2, 1.1, now); const y = 236; path([[L, y - 13], [R, y - 13], [R, y + 34], [L, y + 34]]); g.closePath(); fill('#3a3026'); for (const d of [0, 17]) { const P = [], a = lerp(L, R, ramp(s, -1, 4)); for (let x = L; x <= R; x += 9) P.push([x, y + d + Math.sin(x * 0.11 + d) * 0.9 + Math.sin(x * 0.037) * 1.1]); path(P); ink('14,12,16', 1, 6.5); path(P.filter(([x]) => x < a)); ink('224,180,110', 0.85, 1.5); } for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 30]; ell(L + a * (R - L), y - 10 + b * 42, 1 + c * 2, 0.8 + c); fill('rgba(190,160,124,0.4)'); }
      for (const [x0, q] of [[-300, 1], [-40, 1.12], [215, 0.95], [470, 1.06], [720, 1]]) { const x = x0 + 150 * k; cart(x, y + 13, q, s < 8 ? s * 7 : now * 0, (x * 0.07)); const c = [LAMP, ORA, '112,214,206', LAMP, ORA][Math.round((x0 + 300) / 260)] ?? LAMP; light(x - 2, y - 24, 5.4, c, 1); } for (const x of [90, 180, 262, 360, -60, 500]) tuft(x, 212 - (x % 3) * 5, 1.1, now);
    },
    /** 同一片写了笔画的竹简，送到东南西北四个地方，那里的人拿起来，都是一样的字，都认得 */
    script({ s, now }) {
      const F = 142, C = [200, 176], S = [[62, 150, 'm'], [338, 150, 't'], [70, 238, 'w'], [330, 238, 'f']]; land(F); crag(50, F + 1, 58, 62); crag(-120, F + 1, 80, 70); crag(560, F + 1, 80, 70); tree(372, F + 4, 1.3, now); tree(300, F + 3, 1.1, now); lake(252, now, L, 24); for (let n = 0; n < 9; n++) millet(352 + n * 11, 262 + (n % 2) * 6, 1, now); for (const [x, y] of S) { hut(x, y + 14, 0.95, 0.9); }
      S.forEach(([x, y], n) => { const t = ramp(s, 1 + n * 0.5, 4.2 + n * 0.5), P = bez(C[0], C[1] + 4, (C[0] + x) / 2, (C[1] + y) / 2 + (n < 2 ? -20 : 20), x + (x < 200 ? 42 : -42), y + 6, 20), [a, b] = along(P, t), got = ramp(t, 0.9, 1); P.forEach(([u, v], m) => { if (m % 2 || m > t * 20) return; ell(u, v + 9, 2.2, 1.4); fill(`rgba(${LAMP},0.7)`); }); if (t > 0) { note(a, b - 8 * got, lerp(0.5, 0.78, got), lerp(0.3, 1, got), 1); if (t < 1) one(a - 12, b + 4, 5, 0.6); else one(a + (x < 200 ? 18 : -18), b + 6, 6, 0.4 + 0.6 * got); } }); note(C[0], C[1], 1.5, 1); king(C[0], C[1] + 56, 9, now);
    },
    /** 山里、田里、水边，三处地方的人见了面，都一样低低地弯下去 */
    manners({ s, now }) {
      const F = 176, a = ramp(s, 0.3, 3), bow = ramp(s, 3.4, 4.8); sky(1); hills(F, L, R, 0.8); ground(F); crag(66, F + 1, 74, 92); crag(-120, F + 1, 90, 90); lake(F + 1, now, 268, R); g.fillStyle = '#111a33'; g.beginPath(); g.moveTo(250, 330); g.lineTo(250, F + 1); g.lineTo(272, F + 1); g.quadraticCurveTo(278, 212, 420, 222); g.lineTo(R, 226); g.lineTo(R, 400); g.closePath(); g.fill(); hut(200, F + 2, 1.05, 0.9); tree(154, F + 2, 1, now); tree(244, F + 2, 0.95, now); for (const x of [18, 108]) tree(x, F + 2, 0.8, now); for (let n = 0; n < 7; n++) millet(168 + n * 11, F + 18, 0.9, now); at(340, F + 14, 0, () => { g.beginPath(); g.moveTo(-26, -7); g.quadraticCurveTo(0, 8, 28, -8); g.quadraticCurveTo(0, 0, -26, -7); g.closePath(); fill('#4a3b2c'); ink(WOOD, 1, 1.3); });
      for (const [x, c] of [[66, LAMP], [200, LAMP], [334, LAMP], [-90, LAMP], [500, LAMP], [640, LAMP]]) { glow(x, F + 66, 60 * bow, 34 * bow, GOLD, 0.75 * bow); for (const e of [-1, 1]) { const X = x + e * lerp(54, 17 + 3 * bow, a), Y = F + 58; one(X - e * 4 * bow, Y + (e > 0 ? 18 : 5) * bow, 7, 0.3 + 0.7 * bow); } }
    },
    /** 有地位、没有德行：他戴着冠，心里却是灰的；拿起槌走到钟前，手停住了，又放下，钟一声不响 */
    hollow({ s, now }) {
      const F = 214, go = ramp(s, 0.4, 2.8), off = ramp(s, 4.6, 7), x = lerp(286, 214, go) + 66 * off, y = F + 22; land(F, 0.75); village(F, now, 245, 0.3); home(200, F, 168, 142); bells(170, F - 1, 100, 98, 6); const X = lerp(x - 12, 120, 0); dim(0.55, () => king(x, y, 11, now)); light(x, y, 11, '112,106,128', 0.9); const lift = go * (1 - ramp(s, 3.8, 5)); at(lerp(X, 236, off), lerp(y + 4, F + 34, off), lerp(-0.5, -1.4, lift) + 0.5 * off, () => { g.scale(1.5, 1.5); seg(-16, 0, 12, 0, THATCH, 1, 2.6); g.beginPath(); g.rect(10, -4.5, 10, 9); fill('#6b5232'); ink(THATCH, 1, 1.1); }); for (let n = 0; n < 6; n++) one(58 + n * 26, F + 54, 5.6, 0.15);
    },
    /** 有德行、没有地位：台上的席空着，钟架也空着没动；他走到台阶底下就停住，退回来坐下 */
    lowly({ s, now }) {
      const F = 200, a = ramp(s, 0.4, 3), b = ramp(s, 4, 7), x = lerp(lerp(20, 226, a), 176, b), y = lerp(F + 26, F + 46, Math.max(b, 1 - a)); land(F); village(F, now, 250, 0.4); tree(30, F + 2, 1.3, now); terrace(236, F + 3, 140, 17, 3, 1, 62); bells(236, F - 48, 62, 50, 5); mat(236, F - 45, 22, KING, 0.9); dim(b, () => mat(176, F + 57, 28)); glow(x, y, 80, 60, GOLD, 0.6); sage(x, y, 11, now); for (let n = 0; n < 13; n++) { const q = n / 13; if (q < a) { ell(lerp(24, 216, q), lerp(F + 58, F + 38, q) + (n % 2) * 3, 2.6, 1.6); fill(`rgba(${GOLD},0.6)`); } } for (const [q, r] of [[250, 40], [284, 52], [318, 42], [350, 54]]) one(q, F + r, 6, 0.4);
    },
    /** 夏：杞国只剩荒草里几个塌了的草棚。他提着灯找，翻出来几片碎陶，拼不成一个完整的 */
    xia({ s, now }) {
      const F = 196, x = lerp(30, 262, ramp(s, 0.3, 5)), k = ramp(s, 4.8, 7.4); land(F, 0.8); for (const [a, q, f] of [[70, 1.4, 0.7], [330, 1.5, 0.85], [-90, 1.3, 0.6], [-260, 1.4, 0.9], [500, 1.3, 0.8], [690, 1.4, 0.6]]) pit(a, F + 3, q, f); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 200]; tuft(L + a * (R - L), F + 8 + b * 78, 0.8 + b, now, 0.5, '150,150,140'); }
      const S = [[120, 34], [168, 52], [208, 36], [248, 56], [154, 30]]; S.forEach(([a, b], n) => { const near = ramp(x, a - 26, a + 6), tx = 188 + [0, 13, 25, 7, 20][n], ty = F + [46, 48, 45, 36, 36][n]; shard(lerp(a, tx, k), lerp(F + b, ty, k), 1.1, n * 1.3 * (1 - k * 0.5), 0.35 + 0.65 * near); }); if (k > 0.2) dim(k * 0.8, () => { ell(200, F + 34, 30, 25, 0); g.setLineDash?.([4, 5]); ink(ORA, 0.8, 1.2); g.setLineDash?.([]); }); const X = lerp(x, 254, k); glow(X, F + 30, 90, 60, ORA, 0.5); sage(X, F + 30, 9.5, now); torch(X + 15, F + 30, now, 0.9);
    },
    /** 殷：宋国的庙里还留着一些。一排器物，有的在、有的只剩一个空印子 */
    yin({ s, now }) {
      const F = 206, x = lerp(20, 350, ramp(s, 0.3, 6.6)); land(F, 0.85); village(F, now, 245, 0.35); home(200, F, 168, 138); table(200, F - 30, 150, 30); const V = [[72, 'd', 1], [116, 'o', 0], [152, 'd', 0], [196, 'g', 1], [242, 'o', 1], [284, 'd', 0], [326, 'g', 0]]; V.forEach(([a, w, keep]) => { const on = ramp(x, a - 24, a + 10), y = F - 31; if (keep) { glow(a, y - 16, 44, 40, GOLD, 0.8 * on); if (w === 'd') dou(a, y, 30, 0.7, 0.55 + 0.45 * on); if (w === 'g') ding(a, y, 42, 0.55 + 0.45 * on); if (w === 'o') pot(a, y, 34, 0, 0.55 + 0.45 * on); } else { ell(a, y + 0.5, 14, 2.6); fill('#1a1014'); ink(PALE, 0.5 + 0.4 * on, 1); } }); shard(118, F + 6, 0.9, 1); shard(288, F + 8, 0.8, 2.2); shard(270, F + 6, 0.7, 0.3); torch(352, F - 10, now, 1.2); sage(x, F + 34, 10.5, now);
    },
    /** 周：钟在响，灯在亮，礼器都满着，人都站在自己的位置上；他走进去，站到里面 */
    zhou({ s, now }) {
      const F = 204, x = lerp(-10, 200, ramp(s, 0.3, 4.6)), k = ramp(s, 3.6, 7); land(F, 0.95); village(F, now, 245, 0.9); home(200, F, 176, 146); glow(200, F - 50, 210, 110, GOLD, 0.45 + 0.35 * k); bells(200, F - 1, 92, 94, 6, (n) => 0.15 * Math.sin(now * 5 + n * 1.4)); for (const e of [-1, 1]) { say(200 + e * 76, F - 66, e > 0 ? -0.4 : Math.PI + 0.4, now, 1, GOLD, 54); torch(200 + e * 156, F - 10, now, 1.25); } for (const [a, w] of [[118, 1], [150, 0], [250, 0], [282, 1]]) (w ? dou : ding)(a, F + 18, w ? 24 : 30, 0.9);
      for (let n = 0; n < 10; n++) one(200 + (n < 5 ? -1 : 1) * (30 + (n % 5) * 28), F + 46 + (n % 5) * 2, 6, 0.8); sage(x, F + 46, 10.5, now);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
