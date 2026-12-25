// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 25 章故事版的画面：新总督非斯都、审判席前上诉凯撒、亚基帕王来做客、排场很大的大厅。
// 光照第 1、22–24 章；非斯都 蓝紫 FEST，亚基帕王 深一点的玫紫 AGRI（金额环放在垫子上，不压在光上），百尼基 浅粉紫 BERN（第 26 章同色）；凯撒不画人，只画远处的罗马城。
// 第 26–28 章公用：empire(K) 的 sea 往罗马去的那片海、rome 罗马城、cushion 金额环。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, KING, PAUL, PHAR, RND, STONE, WOOD } from './acts-1.js';
import { romeProps } from './acts-22.js';
import { FEST } from './acts-24.js';

export { FEST };
export const AGRI = '214,126,226', BERN = '250,196,232';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('上耶路撒冷去。', 'go', 6.5),
  b('打算埋伏在路上', 'pass', 7.5),
  b('他坐上审判席，吩咐', 'seat', 7),
  b('却都不能证实', 'charges', 7),
  b('对圣殿，还是对凯撒', 'clear', 7.5),
  b('在那里由我审理这些事吗', 'fork', 7),
  b('我向凯撒上诉', 'appeal', 9),
  b('和他的顾问们商量', 'counsel', 7),
  b('来到该撒利亚，问候非斯都', 'visit', 7.5),
  b('把保罗的案子讲给王听', 'table', 7),
  b('还没有和原告当面对质', 'face', 7.5),
  b('保罗却说他活着', 'alive', 7.5),
  b('等皇帝裁决', 'kept', 7),
  b('明天你就可以听', 'dawn', 7),
  b('排场很大地来了', 'pomp', 8),
  b('喊着说不该让他再活下去', 'cry', 7),
  b('我没有什么确实的事可以写', 'nothing', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

export const empire = (K, A) => {
  const { at, ell, fill, g, hills, ink, light, moon, sky, water } = K, { W, box, haze, shape, one } = A;
  /** 罗马：几座小山，一层层瓦顶房，神庙，一道引水的拱桥。底边中间在 (x, y) */
  const rome = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -50, 230, 100, 0.9 * lit); for (const [q, w, h] of [[-120, 90, 40], [0, 110, 66], [118, 92, 46]]) { shape([[q - w, 0], [q - w * 0.5, -h * 1.1, q, -h], [q + w * 0.6, -h * 1.1, q + w, 0]]); g.closePath(); fill('#1a2546'); ink(PALE, 0.6, 1.4); } W.temple(0, -62, 84, 58, 1); W.temple(118, -44, 56, 40, 0.9); for (const [a, c, w] of [[-150, -14, 34], [-112, -36, 34], [-74, -20, 36], [-46, -44, 32], [54, -40, 34], [-38, -8, 38], [4, -14, 40], [44, -8, 38], [84, -20, 36], [150, -12, 36], [-112, -4, 38], [-76, 2, 38], [86, 4, 38], [122, 2, 38]]) W.tileHouse(a, c, w, w * 0.72, lit); for (let n = 0; n < 7; n++) W.arch(-300 + n * 25, 4, 24, 40); box(-316, -46, 180, 7, '#3a4870', LAMP, 0.9, 1.1); });
  /** 往西的海：近处是该撒利亚的码头，海里几座岛，尽头是罗马。SEA(t) 是船走的路 */
  const SEA = (t) => [lerp(70, 318, t) + Math.sin(t * 9) * 34 * (1 - t * 0.6), lerp(238, 122, t)];
  const sea = (now, lit = 1) => { sky(1); hills(114, L, R, 0.7); rome(326, 120, 0.4, lit); water(0, 11, 0.05, 124); for (const [x, y, z] of [[196, 208, 1], [238, 176, 0.7], [150, 152, 0.6], [298, 152, 0.5], [420, 176, 0.8], [-40, 168, 0.7], [560, 190, 1]]) { shape([[x - 40 * z, y], [x - 20 * z, y - 18 * z, x, y - 17 * z], [x + 26 * z, y - 14 * z, x + 40 * z, y]]); g.closePath(); fill('#26315a'); ink(PALE, 0.8, 1.1); W.tileHouse(x - 6 * z, y - 7 * z, 18 * z, 12 * z, 0.7); } };
  /** 垫子上的金额环 */
  const cushion = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.roundRect(-22, -11, 44, 12, 6); fill('#6a2a5a'); ink('236,176,226', 1, 1.3); A.circlet(0, -9, 1.35); });
  return { SEA, cushion, rome, sea };
};

const sets = (K) => {
  const A = romeProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K;
  const { W, barrack, bench, box, chained, crowd, cuff, curve, day, fade, far, ground, guard, hall, haze, hollow, house, jerusalem, lamp, loaf, mat, olive, one, paul, pike, prints, quad, road, scroll, seatStage, shape, stand, sword, temple, torch, tribune, village, wall } = A;
  const { SEA, cushion, sea } = empire(K, A);
  const fest = (x, y, now, r = 9) => { haze(x, y, 56, 40, 0.8, FEST); one(x, y, FEST, r, 1, now); };
  const agri = (x, y, now, r = 9) => { haze(x, y, 56, 40, 0.8, AGRI); one(x, y, AGRI, r, 1, now); };
  const bern = (x, y, now, r = 8) => { haze(x, y, 46, 34, 0.7, BERN); one(x, y, BERN, r, 1, now); };
  const horse = (x, y, k, t) => { g.save(); g.beginPath(); g.rect(x - 90 * k, y - 76 * k, 190 * k, 100 * k); g.clip(); K.horse(x, y, k, t, 1); g.restore(); };
  /** 露天的审判台 */
  const forum = (now, d = 0.55) => { day(d); far(150, 0.7); g.save(); g.beginPath(); g.rect(L * 2, 140, 2500, 40); g.clip(); water(0, 3, 0.03, 148); g.restore(); A.colonnade(L, 60, 188, 78, 30, 1); A.colonnade(340, R, 188, 78, 30, 1); g.fillStyle = '#2b3050'; g.fillRect(L * 2, 186, 2500, 500); seg(L, 186, R, 186, STONE, 1, 1.4); for (let n = -10; n < 22; n++) seg(200 + n * 40, 186, 200 + n * 80, 300, STONE, 0.16, 0.9); for (let n = 1; n < 4; n++) seg(L, 186 + n * n * 9, R, 186 + n * n * 9, STONE, 0.16, 0.9); };
  return {
    go({ s, now }) {
      // 从海边往山上去：新总督骑着马，后面跟着兵
      const t = 0.22 + 0.72 * ramp(s, 0, 6.2); day(0.6); hills(120, L, R, 0.9); shape([[L, 236], [80, 232, 170, 190], [240, 150, 300, 128], [400, 108, R, 118], [R, 500], [L, 500]]); g.closePath(); fill('#25304f'); ink(PALE, 0.7, 1.2); jerusalem(330, 130, 0.42, now, { lit: 0.7 }); g.save(); g.beginPath(); shape([[L * 2, 206], [-20, 206], [40, 240, 20, 400], [L * 2, 400]]); g.closePath(); g.clip(); water(0, 9, 0.04, 210); g.restore(); W.tileHouse(66, 238, 44, 30, 0.7); W.tileHouse(20, 226, 40, 28, 0.7); const P = curve([40, 262], [170, 270], [230, 200], [326, 134]); road(P, 28, 9, 1); for (const [x, y, k] of [[150, 214, 0.7], [250, 250, 1], [340, 220, 0.9], [380, 176, 0.6]]) olive(x, y, k, now);
      for (let n = 5; n > 0; n--) { const [x, y] = P(cl(t - n * 0.055)), z = lerp(0.8, 0.4, t); pike(x, y + 12 * z, now, z, -1); } const [x, y] = P(t), z = lerp(0.62, 0.3, t); horse(x, y + 8 * z, z, now * 6); fest(x, y - 48 * z, now, lerp(8, 5, t));
    },
    pass({ s, now }) {
      // 路从两块大石头中间过；石头后面，红光和刀一个个等着
      const k = ramp(s, 0.4, 4.6); sky(1); moon(60, 40, 0.9); far(130, 0.9); ground(136, '#1a2240'); jerusalem(196, 146, 0.26, now); const P = curve([200, 146], [170, 186], [270, 210], [180, 300]); { const Q = []; for (let n = 0; n <= 20; n++) { const [x, y] = P(n / 20), w = lerp(4, 40, (n / 20) ** 1.4); Q.push([x, y, w]); } path([...Q.map(([x, y, w]) => [x - w, y]), ...Q.slice().reverse().map(([x, y, w]) => [x + w, y])]); g.closePath(); fill('#4a4658'); ink(GOLD, 0.5, 1.1); }
      for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, r = n >> 1, q = ramp(k, r / 16, r / 16 + 0.2), x = 200 + e * (104 + (r % 5) * 21), y = 176 + (r % 4) * 9 - Math.floor(r / 5) * 15; if (q > 0) { haze(x, y, 20, 16, 0.8 * q, FOE); one(x, y - 8 * q, FOE, 5.2, q, now); if (r % 2) sword(x - e * 9, y - 2, e > 0 ? Math.PI + 0.9 : -0.9, 0.5, q); } }
      for (const e of [-1, 1]) { quad([[200 + e * 74, 262], [200 + e * 66, 214], [200 + e * 92, 184], [200 + e * 124, 196], [200 + e * 150, 176], [200 + e * 196, 190], [200 + e * 240, 214], [200 + e * 250, 280]], '#414a6a', STONE, 1, 1.7); path([[200 + e * 92, 184], [200 + e * 108, 222], [200 + e * 98, 256]]); ink(STONE, 0.4, 1.1); path([[200 + e * 150, 176], [200 + e * 158, 214], [200 + e * 186, 244]]); ink(STONE, 0.4, 1.1); }
    },
    seat({ s, now }) {
      const k = ramp(s, 0.3, 3), p = ramp(s, 2.8, 6.2); forum(now); seatStage(200, 214, 1.4); fest(lerp(60, 150, k), lerp(230, 132, k) + Math.sin(Math.PI * k) * 10, now, 10); for (const x of [82, 318]) pike(x, 236, now, 1, x < 200 ? -1 : 1); const x = lerp(20, 200, p); chained(x, lerp(254, 240, p), now, x - 74, 258, { r: 8.8, sag: 6, dy: 12 });
    },
    charges({ s, now }) {
      // 一卷卷状子朝他丢过来，落在地上摊开，里面都是空白的
      const k = ramp(s, 0.2, 2); forum(now); seatStage(200, 180, 0.9); fest(166, 128, now, 8.4); [[52, 216], [84, 246], [134, 262], [266, 262], [316, 246], [348, 216], [24, 240], [376, 240]].forEach(([x, y]) => one(200 + (x - 200) * lerp(1.12, 0.94, k), y, PHAR, 7, 1, now)); [[92, 212, -1], [122, 240, -1], [284, 240, 1], [310, 212, 1], [168, 254, -1], [238, 254, 1]].forEach(([x, y, e], n) => { const q = ramp(s, 0.8 + n * 0.6, 1.8 + n * 0.6), o = ramp(s, 1.7 + n * 0.6, 2.8 + n * 0.6); if (q <= 0) return; const X = lerp(x + e * 40, x, q), Y = y - Math.sin(Math.PI * q) * 34; o < 0.05 ? W.letter(X, Y, 26, (1 - q) * 5, 0.9) : at(X, Y, e * 0.12, () => { const w = lerp(8, 42, o); quad([[-w / 2, -8], [w / 2, -8], [w / 2, 8], [-w / 2, 8]], '#d9cba4', '255,244,214', 1, 1.2); for (const d of [-1, 1]) { g.beginPath(); g.roundRect((d * w) / 2 - 3, -9.5, 6, 19, 3); fill('#a8946a'); ink('255,240,204', 1, 1); } }); }); haze(200, 224, 60, 40, 0.9, PAUL); paul(200, 224, now, 9.4);
    },
    clear({ s, now }) {
      // 律法的书卷、圣殿、刻着桂冠的罗马银币：三样都照亮，没有一点损伤
      const q = (n) => ramp(s, 0.4 + n * 1.7, 1.9 + n * 1.7); g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); sky(0.8); ground(212, '#20284a'); for (const [x, n] of [[72, 0], [200, 1], [328, 2]]) { haze(x, 150, 100, 90, q(n)); box(x - 48, 178, 96, 36, '#434d6e', STONE, 1, 1.5); box(x - 54, 170, 108, 9, '#59607c', STONE, 1, 1.3); } scroll(72, 134, 92, 56, 1, 1, 3); temple(200, 170, 0.6, now, { door: 0.5 * q(1), smoke: 0.7 }); 
      ell(328, 130, 35, 35); fill('#7f8cae'); ink('240,245,255', 1, 2); ell(328, 130, 29, 29); ink('240,245,255', 0.6, 1); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; ell(328 + Math.cos(t) * 32, 130 + Math.sin(t) * 32, 0.9, 0.9); fill('rgb(240,245,255)'); } for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const t = Math.PI / 2 + e * (0.35 + n * 0.36); ell(328 + Math.cos(t) * 19, 130 + Math.sin(t) * 19, 6, 2.6, t + Math.PI / 2 + e * 0.5); fill('#c9d3ea'); ink('60,72,108', 0.9, 0.9); } const x = lerp(72, 328, ramp(s, 0.6, 5.4)); haze(x, 240, 50, 30, 0.8, PAUL); paul(x, 240, now, 9);
    },
    fork({ s, now }) {
      // 总督指着上山的路；路那头就是耶路撒冷，半路的石头后面有红光
      const k = ramp(s, 0.6, 5); day(0.5); hills(128, L, R, 0.9); shape([[150, 226], [230, 190, 276, 142], [330, 116, R, 126], [R, 500], [150, 500]]); g.closePath(); fill('#26304f'); ink(PALE, 0.7, 1.2); g.fillStyle = '#26304f'; g.fillRect(L * 2, 224, 2500, 400); jerusalem(322, 140, 0.4, now, { lit: 0.8 }); seatStage(74, 226, 1); fest(116, 164, now, 9); const P = curve([176, 246], [270, 260], [340, 210], [324, 146]); for (let q = 0; q < k; q += 0.034) { const [x, y] = P(q), w = lerp(7, 2, q); ell(x, y, w, w * 0.42); fill(`rgba(${FEST},0.95)`); } for (const [x, y, d] of [[298, 226, 0.4], [366, 216, 0.55], [276, 190, 0.7], [360, 176, 0.85]]) { const q = ramp(k, d - 0.1, d + 0.1); haze(x, y - 14, 34, 24, q, FOE); one(x - 6, y - 14 - 4 * q, FOE, 5, q, now); one(x + 7, y - 13 - 4 * q, FOE, 4.6, q, now); quad([[x - 20, y], [x - 17, y - 11], [x - 6, y - 17], [x + 3, y - 12], [x + 13, y - 15], [x + 21, y]], '#4a5272', STONE, 1, 1.3); } haze(158, 240, 50, 34, 0.9, PAUL); paul(158, 240, now, 9);
    },
    appeal({ s, now }) {
      // 一句话出口，一道光从海边出发，绕过一座座岛，直到海尽头的罗马
      const k = ramp(s, 0.6, 8), c = cl(k); sea(now, 0.25 + 0.75 * ramp(k, 0.8, 1)); quad([[L * 2, 236], [66, 236], [104, 256], [112, 340], [L * 2, 340]], '#39425f', STONE, 1, 1.4); seatStage(6, 238, 0.7); fest(44, 226, now, 6.6); const pts = []; for (let q = 0; q <= c + 0.001; q += 0.01) pts.push(SEA(q)); if (pts.length > 1) { path(pts); ink(GOLD, 0.35, 8); path(pts); ink('255,232,176', 1, 2.4); } for (let n = 0; n < 9; n++) { const t = (now * 0.12 + n / 9) % 1; if (t < c) { const [x, y] = SEA(t); ell(x, y, 2.2, 1.8); fill('rgb(255,250,232)'); } } const [x, y] = SEA(c); haze(x, y, 44, 32, 1); light(x, y, 5.4, GOLD, 1); haze(80, 244, 54, 34, 1, PAUL); paul(76, 246, now, 9);
    },
    counsel({ s, now }) {
      // 顾问围着桌子低声说；最后在蜡板上写下来，合上
      const k = ramp(s, 0.4, 3.6), c = ramp(s, 4.2, 6); hall(now); ell(200, 220, 120, 30); fill('#5a4030'); ink(WOOD, 1, 1.8); ell(200, 217, 112, 26); ink(WOOD, 0.5, 1); stand(78, 206, 96, now); const P = [[104, 200], [150, 184], [250, 184], [296, 200], [308, 244], [92, 244]]; P.forEach(([x, y], n) => { one(x, y, '196,200,232', 6.6, 1, now); for (let m = 0; m < 4; m++) { const t = (now * 0.3 + m / 4 + n * 0.2) % 1; ell(lerp(x, 200, t * 0.8), lerp(y, 178, t * 0.8) - Math.sin(Math.PI * t) * 9, 1.7, 1.7); fill(`rgba(200,206,240,${(1 - c) * Math.sin(Math.PI * t)})`); } }); fest(200, 178, now, 10); at(200, 236, 0, () => { if (c < 0.98) { g.save(); g.globalAlpha *= 1 - c; A.wax(0, 0, 0.95, 1, k); g.restore(); } fade(c, () => { box(-19, -32, 38, 32, '#7a5636', '236,196,150', 1, 1.6); for (const e of [-7, 7]) seg(e, -32, e, 0, '206,110,84', 1, 1.8); ell(0, -16, 5, 5); fill('#a8382e'); ink('255,190,160', 1, 1); }); });
    },
    visit({ s, now }) {
      // 王和妹妹到了：骑马的、抬箱子的，前面垫子上放着金额环
      const k = ramp(s, 0, 6); day(0.6); far(140, 0.7); g.save(); g.beginPath(); g.rect(L * 2, 130, 2500, 24); g.clip(); water(0, 2, 0.03, 138); g.restore(); ground(150, '#28304f'); wall(290, 70, 540, 130, '#313b60', 14); for (let e = 290; e < R; e += 16) box(e, 61, 9, 10, '#313b60', STONE, 0.95, 1); A.cityGate(330, 206, 1.05, now); road((q) => [lerp(L, 332, q), 232 - 18 * cl((q - 0.6) * 2.5)], 34, 22, 1); fest(292, 224, now, 7.6);
      const X = (d) => lerp(-60, 226, k) - d; [[0, 0], [150, 1], [186, 1]].forEach(([d, t]) => pike(X(d + 40) + 72, 240, now, 0.8, 1)); horse(X(40), 244, 0.66, now * 6); agri(X(40), 192, now, 8.4); horse(X(112), 246, 0.6, now * 6 + 2); bern(X(112), 198, now, 7.4); one(X(-14), 236, LAMP, 5.6, 1, now); cushion(X(-14) + 17, 240, 0.66); for (const d of [176, 224]) { box(X(d) - 16, 226, 32, 20, '#6a4630', GOLD, 1, 1.4); seg(X(d) - 30, 228, X(d) + 30, 228, WOOD, 1, 2.4); for (const e of [-30, 30]) one(X(d) + e, 220, LAMP, 5, 1, now); }
    },
    table({ s, now }) {
      // 晚饭的桌子旁边，非斯都从头讲给王听；窗外的月亮一夜夜移过去
      const k = ramp(s, 0.2, 6.4); hall(now, { cloth: 1 }); box(154, 52, 92, 78, '#070d20', STONE, 1, 2.6); g.save(); g.beginPath(); g.rect(155, 53, 90, 76); g.clip(); sky(1); water(0, 3, 0.03, 108); moon(lerp(140, 226, k), 84 - Math.sin(k * Math.PI) * 12, 1); g.restore(); box(148, 129, 104, 8, '#59607c', STONE, 1, 1.2); ell(210, 218, 108, 24); fill('#6a4a34'); ink(WOOD, 1, 1.8); jar(196, 218, 28, 1); for (const [x, y] of [[164, 216], [236, 212], [260, 222]]) { ell(x, y, 16, 5); fill('#8a5a34'); ink('255,214,150', 1, 1.1); } loaf(164, 213, 9); for (const [x, y] of [[230, 209], [236, 207], [242, 209]]) { ell(x, y, 3.4, 3.2); fill('#7a3a6a'); ink('230,180,220', 1, 0.8); } fest(88, 214, now, 9.4); agri(314, 194, now, 9.4); bern(330, 232, now); cushion(366, 212, 0.8); for (let n = 0; n < 14; n++) { const t = (now * 0.2 + n / 14) % 1; if (t < k * 1.6) { ell(lerp(98, 302, t), lerp(206, 188, t) - Math.sin(Math.PI * t) * 36, 2, 2); fill(`rgba(${FEST},${Math.sin(Math.PI * t)})`); } }
    },
    face({ s, now }) {
      // 罗马人的规矩：两条长凳面对面，原告坐一边，被告坐另一边，都到齐了才审
      const a = ramp(s, 0.6, 2.8), c = ramp(s, 2.6, 5); hall(now); seatStage(200, 176, 1); fest(162, 120, now, 9); quad([[34, 246], [70, 214], [148, 214], [128, 246]], '#5a4030', WOOD, 1, 1.5); quad([[272, 246], [252, 214], [330, 214], [366, 246]], '#5a4030', WOOD, 1, 1.5); for (const [x, y] of [[36, 246], [124, 246], [276, 246], [360, 246]]) box(x - 2, y, 6, 12, '#4a3428', WOOD, 1, 1); [[72, 224], [102, 220], [64, 238], [98, 238], [128, 226]].forEach(([x, y], n) => { const q = ramp(a, n * 0.1, 0.6 + n * 0.1); if (q > 0) one(lerp(-20, x, q), y - 6, PHAR, 6.6, q, now); }); if (c > 0) { const x = lerp(420, 304, c); haze(x, 222, 50, 34, 0.9, PAUL); paul(x, 222, now, 9); } const v = ramp(s, 4.8, 6.4); for (let n = 0; n < 10; n++) { const t = (now * 0.3 + n / 10) % 1; ell(lerp(150, 286, t), 214 + (n % 2 ? 5 : -5), 1.9, 1.9); fill(`rgba(${n % 2 ? PAUL : PHAR},${v * Math.sin(Math.PI * t)})`); }
    },
    alive({ s, now }) {
      // 案卷里只剩一件事：一边说灭了，一边说还亮着。空圈里，金光又亮起来
      const k = ramp(s, 2.6, 6); hall(now); for (const [x, y, r] of [[96, 236, 0.2], [142, 250, -0.3], [262, 250, 0.1], [308, 236, -0.2]]) W.letter(x, y, 34, r, 1); haze(200, 130, 150 * k + 1, 110 * k + 1, 1.2 * k); box(146, 164, 108, 9, '#59607c', STONE, 1, 1.3); box(158, 173, 84, 18, '#434d6e', STONE, 1, 1.2); W.lamp(206, 164, 2.3, now, k); if (k < 0.7) for (let n = 0; n < 6; n++) { const q = (now * 0.15 + n / 6) % 1; ell(151 + Math.sin(q * 6 + n) * 5, 134 - q * 60, 2 + q * 4, 2 + q * 3); fill(`rgba(170,180,208,${0.4 * (1 - q) * (1 - k / 0.7)})`); } haze(151, 104, 70 * k + 1, 60 * k + 1, k); for (const [x, y] of [[40, 214], [66, 226], [30, 236]]) one(x, y, PHAR, 6.6, 1, now); fest(120, 214, now, 9); haze(330, 220, 50, 34, 0.9, PAUL); paul(330, 220, now, 9); for (let n = 0; n < 9; n++) { const t = (now * 0.25 + n / 9) % 1; ell(lerp(322, 224, t), lerp(212, 140, t), 1.9, 1.9); fill(`rgba(255,220,150,${ramp(s, 1.6, 3) * Math.sin(Math.PI * t)})`); }
    },
    kept({ s, now }) {
      // 牢窗外就是港口：船都收着帆，等风，也等文书；他在链子旁边等
      const k = ramp(s, 0.4, 6); W.cell(214, { slit: null }); box(132, 44, 214, 104, '#070d20', STONE, 1, 2.8); g.save(); g.beginPath(); g.rect(133, 45, 212, 102); g.clip(); sky(1); K.dawn(0.5 * k); water(0, 8, 0.05, 106); W.voyage(196, 124, 0.62, now, 0.02); W.voyage(288, 118, 0.5, now, 0.02); quad([[120, 150], [120, 136], [350, 138], [350, 150]], '#39425f', STONE, 1, 1.2); g.restore(); box(124, 148, 230, 9, '#59607c', STONE, 1, 1.3); for (const e of [176, 220, 264, 308]) seg(e, 44, e, 148, '150,160,190', 0.9, 2.4); W.wallRing(34, 130); mat(136, 246, 74); chained(134, 224, now, 34, 142, { r: 9, sag: 22 }); const x = lerp(400, 300, ramp(s, 0.6, 3)); guard(x, 246, now, 1.05);
    },
    dawn({ s, now }) {
      // 露台上说定了；月亮落下去，天亮
      const k = ramp(s, 1, 6.4); sky(1 - k); K.dawn(k); moon(lerp(250, 330, k), lerp(50, 150, k), 1 - ramp(k, 0.3, 0.8)); if (k > 0.3) { haze(70, 158, 170 * k, 90 * k, k); light(70, lerp(176, 140, ramp(k, 0.3, 1)), 13, GOLD, ramp(k, 0.3, 0.6)); } water(0, 7, 0.04, 152); quad([[L * 2, 206], [R * 2, 206], [R * 2, 500], [L * 2, 500]], '#39425f', STONE, 1, 1.5); for (let n = -16; n < 40; n++) { box(n * 26 - 4, 180, 8, 27, '#4a5272', STONE, 1, 1.1); } box(L * 2, 173, 2500, 8, '#6a718c', STONE, 1, 1.3); fest(140, 234, now, 9.4); agri(232, 232, now, 9.4); bern(268, 240, now); cushion(312, 252, 0.95);
    },
    pomp({ s, now }) {
      // 紫色的长帷一幅幅放下来，灯一盏盏点亮，仪仗、千夫长、贵客依次进来；最后带进来的是戴着锁链的一个人
      const k = ramp(s, 0.2, 2.6), p = ramp(s, 1.4, 5), c = ramp(s, 5, 7.6); hall(now, { cloth: k }); box(120, 172, 160, 18, '#59607c', STONE, 1, 1.4); quad([[150, 190], [250, 190], [286, 290], [114, 290]], '#5a2456', '236,176,226', 1, 1.6); for (const e of [156, 244]) seg(e, 191, e + (e - 200) * 0.7, 290, GOLD, 0.8, 1.4); for (const [x, q] of [[-60, 0], [64, 0.3], [336, 0.3], [460, 0]]) stand(x, 224, 104, now, ramp(s, 0.6 + q * 3, 1.6 + q * 3)); A.seat(172, 172, 0.95, '#6a2a5a'); A.seat(228, 172, 0.95, '#6a3a56'); agri(lerp(196, 144, p), lerp(262, 154, p), now, 9.4); bern(lerp(208, 258, p), lerp(272, 156, p), now, 8.4); cushion(200, 172, 0.86); fest(96, 210, now, 8.6); [[36, 0], [14, 1], [-20, 2], [-70, 3], [364, 0], [386, 1], [420, 2], [480, 3]].forEach(([x, n]) => fade(ramp(s, 1 + n * 0.4, 2.2 + n * 0.4), () => pike(x, 238, now, 1, x < 200 ? -1 : 1))); [[318, 214], [342, 230], [300, 232], [74, 236], [54, 220]].forEach(([u, v], n) => one(u, v, n < 2 ? FOE : '196,200,232', 6, ramp(s, 2 + n * 0.3, 3.4 + n * 0.3), now)); if (c > 0) { const v = lerp(290, 244, c); W.chain(150, v + 22, 180, v + 13, 6); cuff(186, v + 13); paul(200, v, now, 8.6); }
    },
    cry({ s, now }) {
      // 两座城都朝着他喊；中间的案桌上，罪状那块板子是空的
      const k = ramp(s, 0.4, 4.4); sky(1); far(124, 0.8); ground(132, '#1b2240'); jerusalem(74, 172, 0.42, now); W.colony(330, 172, 0.5, 0.8); haze(74, 146, 110, 60, 1.1 * k, FOE); haze(330, 146, 110, 60, 1.1 * k, FOE); for (const e of [0, 1]) for (let n = 0; n < 20; n++) { const [a, c] = RND[n + e * 20 + 12], t = (now * 0.24 + a) % 1, x0 = (e ? 330 : 74) + (c - 0.5) * 110; if (t < k) { const x = lerp(x0, 200, t * 0.84), y = lerp(174, 224, t * 0.84); seg(x, y, x + (e ? 8 : -8), y - 4, FOE, 0.9 * Math.sin(Math.PI * t), 2); } } for (let n = 0; n < 14; n++) { const e = n % 2 ? 330 : 74, [a, c] = RND[n + 60]; one(e + (a - 0.5) * 130, 184 + c * 16, PHAR, 4.8, 1, now); } haze(200, 234, 70, 44, 1, PAUL); paul(200, 232, now, 10); fest(262, 252, now, 8); at(300, 262, 0, () => A.wax(0, 0, 0.6, 1, 0));
    },
    nothing({ s, now }) {
      // 摊开的纸上只写了开头一行，芦苇笔提着，墨一滴也落不下去
      const k = ramp(s, 0.4, 2.2); hall(now); A.tableTop(150); W.lamp(58, 146, 1.3, now, 1); haze(210, 200, 210, 80, 0.7); quad([[96, 166], [324, 166], [338, 256], [82, 256]], '#cbb98f', '255,240,204', 1, 1.6); for (let n = 1; n < 8; n++) seg(96 - n * 1.7, 166 + n * 11, 324 + n * 1.7, 166 + n * 11, '120,96,60', 0.16, 0.8); A.glyphs(112, 186, 150 * k, 1, 14, '70,48,30', 1, 2, 1, 31); const w = Math.sin(now * 1.6) * 5 * ramp(s, 2.4, 3.4), x = lerp(114, 266, k) - 130 * ramp(s, 2.4, 4) + w, y = lerp(180, 216, ramp(s, 2.4, 4)) - Math.abs(w) * 0.7; seg(x, y, x + 26, y - 48, '240,196,140', 1, 4); path([[x, y], [x + 1, y - 9], [x + 6, y - 7]]); g.closePath(); fill('#241a18'); ink('255,240,212', 1, 1); W.inkpot(362, 206, 1.4); fest(lerp(230, 150, ramp(s, 2.4, 4)), 126, now, 9.6); agri(300, 124, now, 9); cushion(344, 146, 0.9);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
