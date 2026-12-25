// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 47 章故事版的画面：五个兄弟和雅各见法老、住进歌珊、百姓拿银子 / 牲畜 / 田地换粮、五分之一、雅各叫约瑟起誓。
// 光的颜色和共用的零件从第 45 章拿（joseph45）：约瑟 金，雅各 大一点的橙金，众兄弟 蓝白，法老 紫，埃及人 青。归了法老的东西，边线变成紫的；祭司 白。
// 换粮一步一步看得见：银子上天平（一筐粮换一捧银子）→ 牲畜往左、粮往右 → 田界一块块变紫。
// 雅各的床 jacobBed(K) 写在 genesis-45.js（用法见那里的开头），这里照原名转出口。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { BEN, EGYPT, GREEN, JACOB, JUDAH, PHARAOH, Q, SANDC, WHEAT, WOOD, jacobBed, joseph45 } from './genesis-45.js';

export { jacobBed };

const AEG = '112,212,216', PRIEST = '250,250,244', DRY = '186,146,100', ISAAC = '176,206,255';
const B = (at, set, dur = 7) => ({ at, set, dur, p: { on: 1 } });
export const BEATS = [
  B('约瑟去告诉法老', 'tell', 7), B('让他们站在法老面前', 'five', 7), B('你们是做什么的', 'shepherd', 7.5), B('羊群没有草吃', 'nograss', 7), B('埃及地就在你面前', 'best', 7.5), B('派他们作头领', 'chiefs', 7.5),
  B('雅各为法老祝福', 'bless', 7.5), B('一百三十年', 'years', 8), B('比不上我祖先们寄居的时候', 'fathers', 8),
  B('就是兰塞一带', 'rameses', 7.5), B('按各家孩子的人数', 'bread', 7.5),
  B('埃及地和迦南地都衰弱不堪', 'famine', 7.5), B('人们拿银子来买粮', 'silver', 8), B('送进法老的宫里', 'treasury', 7.5),
  B('银子用完了。所有的埃及人', 'empty', 7), B('把你们的牲畜交来', 'trade', 8),
  B('什么也不剩了', 'nothing', 8), B('求你给我们种子', 'plea', 7.5), B('约瑟替法老买下了', 'fields', 8), B('迁到各城里', 'cities', 7.5), B('只有祭司（', 'priests', 7.5),
  B('这里有种子给你们', 'seed', 7.5), B('五分之一交给法老', 'fifth', 8), B('你救了我们的命', 'saved', 7), B('只有祭司的田地不归法老', 'law', 8),
  B('人数大大增加', 'grow', 7.5), B('雅各在埃及地活了十七年', 'age', 8), B('请你不要把我葬在埃及', 'notegypt', 7.5), B('葬在他们的坟地里', 'cave', 8), B('约瑟就向他起了誓', 'swear', 7), B('在床头上俯伏下拜', 'bow', 7.5),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, hills, horse, ink, light, palm, path, ring, seg, sky } = K, H = joseph45(K);
  const { along, arcs, balance, basket, ben, bend, box, day, donkey, earth, egypt, goshen, grain, hall, haze, jacob, joseph, judah, longTent, nile, ox, pharaoh, plant, pylon, pyramid, quad, river, road, room, see, shape, sheep, silver, storeCity, sun, tent, throne, trail, village } = H;
  const kin = (x, y, r = 3.4, a = 1, c = LAMP) => light(x, y, r, c, a);
  /** 埃及的百姓：亮一点的青，和官里的人同一类 */
  const folk = (x, y, r = 4, a = 1) => { egypt(x, y, r, a); ring(x, y, r + 2.4, AEG, 0.55 * a, 0.8); };
  const crowd = (x, y, n, w, now, { a = 1, r = 4, rows = 3, gap = 13 } = {}) => { for (let i = 0; i < n; i++) { const c = Math.floor(i / rows), q = i % rows; folk(x + c * (w / Math.ceil(n / rows)) + (Q[i] - 0.5) * 7 + q * 4, y + q * gap + (Q[i + 50] - 0.5) * 6, r, a); } };
  const wheat = (x, y, h, now, c = GREEN, a = 1) => { const w = Math.sin(now * 1.1 + x) * 0.05; K.at(x, y, w, () => { seg(0, 0, 0, -h, c, a, 1.4); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) seg(0, -h * (0.55 + m * 0.13), e * h * 0.17, -h * (0.73 + m * 0.13), WHEAT, a, 1.4); }); };
  /** 一捆割下的麦子，底边中间在 (x, y) */
  const sheaf = (x, y, k, a = 1) => see(a, () => K.at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-3, -12, -11, -27], [0, -34, 11, -27], [3, -12, 9, 0]]); g.closePath(); fill('#8a6a2c'); ink(WHEAT, 1, 1.2); for (let n = -3; n <= 3; n++) { seg(n * 2.2, 0, n * 3, -28, WHEAT, 0.6, 0.8); ell(n * 3.2, -30 + Math.abs(n), 1.7, 3.4, n * 0.12); fill(`rgb(${WHEAT})`); } seg(-5, -13, 5, -13, WOOD, 1, 2.6); }));
  /** 法老的大殿：宝座在左，右边一个门，门外看得见地 */
  const court = (now, { out = 0, lit = 0.9 } = {}) => { hall(now, { base: 204, top: 38, w: 24, lit }); if (out) { box(322, 122, 58, 82, '#33466e', GOLD, 1, 1.5); see(out, () => { box(323, 164, 56, 39, '#2c5a42'); seg(323, 164, 379, 164, GREEN, 1, 1); for (const [x, y] of [[336, 180], [358, 176], [366, 194], [342, 198]]) tent(x, y, 0.62, 0.95); for (const [x, y] of [[350, 188], [331, 192]]) kin(x, y, 2); }); box(322, 122, 58, 82, null, GOLD, 1, 1.5); box(315, 113, 72, 10, '#33385c', GOLD, 1, 1.2); } throne(86, 212, 1.1); haze(86, 168, 74, 60, 0.7, PHARAOH); pharaoh(86, 167, 1.35); };
  /** 从高处看的田：一格一格，近大远小。cell(i, r, c, 四角, 中点) */
  const FY = [140, 162, 190, 224, 266], FX = (c, y) => 200 + (c - 3) * lerp(54, 96, (y - 140) / 126);
  const plots = (cell) => { for (let r = 0; r < 4; r++) for (let c = -6; c < 12; c++) { const y0 = FY[r] + 2, y1 = FY[r + 1] - 2, P = [[FX(c, y0) + 3, y0], [FX(c + 1, y0) - 3, y0], [FX(c + 1, y1) - 3, y1], [FX(c, y1) + 3, y1]]; cell(r * 18 + c + 6, r, c, P, [(P[0][0] + P[2][0]) / 2, (y0 + y1) / 2]); } };
  const furrows = (P, c, a, n = 4) => { for (let m = 1; m <= n; m++) { const u = m / (n + 1); seg(lerp(P[0][0], P[3][0], u) + 3, lerp(P[0][1], P[3][1], u), lerp(P[1][0], P[2][0], u) - 3, lerp(P[1][1], P[2][1], u), c, a, 1); } };
  const { chamber: bed } = jacobBed(K);

  return {
    tell({ s, now }) {
      // 约瑟对着宝座说话；门外的绿地上，帐篷一顶顶亮起来：父亲一家到了
      const k = ramp(s, 0.4, 5); court(now, { out: 0.25 + 0.75 * k }); const x = lerp(306, 176, ramp(s, 0.1, 3)); trail((q) => [lerp(340, x, q), 238], 1, GOLD, 0.7, 16, 1.5); joseph(x, 222, now, 8); arcs(x - 8, 218, now, GOLD, ramp(s, 2, 3.4), 60, Math.PI + 0.35, 0.45); haze(350, 176, 50 * k, 40 * k, 0.8 * k, GREEN); for (let n = 0; n < 4; n++) egypt(22 + n * 15, 244 + (n % 2) * 7, 4.4);
    },
    five({ s, now }) {
      // 十一个兄弟在右边，其中五个走出来，在宝座前站成一排，更亮；别的留在原处
      const k = ramp(s, 0.4, 5); court(now); joseph(150, 206, now, 7.4); for (let n = 0; n < 11; n++) { const sx = 262 + (n % 6) * 21, sy = 216 + Math.floor(n / 6) * 20 + (n % 2) * 5, go = [0, 2, 4, 7, 9].indexOf(n), u = go < 0 ? 0 : ease(cl(k * 1.5 - go * 0.12)), x = lerp(sx, 138 + go * 25, u), y = lerp(sy, 242, u); if (go >= 0 && u > 0.05) { trail((q) => [lerp(sx, x, q), lerp(sy, y, q) + 7], 1, LAMP, 0.5, 10, 1.2); haze(x, y, 24, 20, 0.6 * u, LAMP); } (n === 4 ? judah : n === 10 ? ben : H.bro)(x, y, now, go < 0 ? 3.8 : lerp(4.4, 6.4, u), go < 0 ? 1 - 0.45 * k : 1); }
    },
    shepherd({ s, now }) {
      // 法老问，紫弧线过来；五个兄弟答，身后一只只羊的样子浮出来，站满了大殿
      const k = ramp(s, 1.8, 6.6); court(now); arcs(98, 172, now, PHARAOH, 1 - 0.7 * k, 100, 0.5, 0.42); [[262, 202], [314, 206], [366, 202], [272, 250], [324, 254], [376, 250], [440, 206], [-20, 250], [432, 252], [-70, 210]].forEach(([x, y], n) => { const a = ramp(k, n * 0.08, n * 0.08 + 0.3); if (a > 0) see(a * 0.95, () => { haze(x, y - 12, 30, 22, 0.35, LAMP); sheep(x, y, 0.82, 0, 0.6 + 0.4 * Math.sin(now * 0.7 + n)); }); }); for (let n = 0; n < 5; n++) { const x = 134 + n * 23, y = 226 + (n % 2) * 9; (n === 2 ? judah : H.bro)(x, y, now, 5.8); arcs(x, y, now + n * 0.2, LAMP, 0.8 * k, 26, Math.PI + 0.4, 0.4); } joseph(166, 194, now, 6.4);
    },
    nograss({ s, now }) {
      // 迦南的山坡：草一丛丛枯掉、不见了，地裂开；羊低着头找不到吃的
      const k = ramp(s, 0.3, 5.8); sky(0.4); dawn(0.75); sun(300, 58, 15, now); for (const [x, w, h] of [[70, 280, 50], [330, 300, 62], [-170, 260, 48], [580, 300, 54]]) { shape([[x - w / 2, 166], [x - w * 0.2, 166 - h * 0.95, x, 166 - h], [x + w * 0.22, 166 - h * 0.9, x + w / 2, 166]]); g.closePath(); fill(`rgb(${Math.round(lerp(44, 82, k))},${Math.round(lerp(78, 62, k))},${Math.round(lerp(66, 52, k))})`); ink(SANDC, 0.7, 1.1); } earth(166, `rgb(${Math.round(lerp(50, 82, k))},${Math.round(lerp(80, 60, k))},${Math.round(lerp(62, 48, k))})`, SANDC, 0.6);
      for (let n = 0; n < 70; n++) { const x = L + n * 18 + Q[n] * 10, y = 182 + Q[n + 80] * 76, a = 1 - ramp(k, Q[n + 160] * 0.6, Q[n + 160] * 0.6 + 0.3); if (a > 0.05) see(a, () => plant('grass', x, y, 0.75, now, n)); else for (const e of [-2, 1, 4]) seg(x + e, y, x + e * 1.4, y - 4, DRY, 0.9, 1.1); } for (let r = 0; r < 4; r++) for (let n = -8; n < 18; n++) { const y = 186 + r * 20, x = 200 + (n - 4) * 52 + (r % 2) * 26; path([[x, y], [x + 16, y + 6], [x + 30, y + 2], [x + 50, y + 5]]); ink('28,16,12', 0.8 * ramp(k, 0.4, 1), 1.5); } for (const [x, y, e] of [[96, 214, 1], [160, 236, 1], [226, 210, 0.9], [286, 240, 1], [336, 216, 1], [44, 244, 0.9]]) sheep(x + 4 * Math.sin(now * 0.3 + x), y, 0.9, 0, e);
    },
    best({ s, now }) {
      // 法老站在宫殿的平台上，面前的地从左到右像布一样展开：河、麦田、棕榈、草地上的羊
      const k = ramp(s, 0.3, 6), X = lerp(150, 560, k); day(0.55); hills(142, L, R, 0.7); earth(146, '#2a2734', SANDC, 0.4); g.save(); g.beginPath(); g.rect(L - 300, 0, X - L + 300, 600); g.clip(); earth(146, '#2f5a42', GREEN, 0.9); river(bend([[210, 146, 5], [246, 170, 10], [206, 208, 17], [240, 300, 30]], 12), now); for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const x = 268 + n * 13 + r * 5; wheat(x, 172 + r * 13, 14 + r * 2, now); } for (const [x, h] of [[176, 40], [262, 36], [350, 40], [430, 38]]) palm(x, 164, h, 1); for (const [x, y] of [[290, 246], [330, 254], [370, 244], [420, 254]]) sheep(x, y, 0.66, 0, 1); g.restore(); if (k < 0.98) seg(X, 146, X + 10, 290, GOLD, 0.9, 1.6);
      quad([[L - 60, 206], [146, 206], [170, 300], [L - 60, 300]], '#33385c', GOLD, 1, 1.5); for (let n = 0; n < 14; n++) seg(150 - n * 22, 208, 158 - n * 22, 236, GOLD, 0.3, 0.8); for (const x of [18, -80]) H.column(x, 206, 150, 24, 1); haze(80, 188, 60, 50, 0.7, PHARAOH); pharaoh(80, 192, 1.4); arcs(92, 188, now, PHARAOH, 1, 80, -0.05, 0.5); joseph(130, 194, now, 7.4);
    },
    chiefs({ s, now }) {
      // 法老的三大群牲口：羊、牛、驴，额前都有一点紫；三个兄弟的光各走到一群前头，牲口跟着他走
      const k = ramp(s, 0.3, 4.4), m = ramp(s, 3, 7.4), go = s > 3 && s < 7.4 ? now * 5 : 0; goshen(now, { lit: 0.55, y: 146 }); pylon(-40, 176, 0.5, 2); [[190, 0], [224, 1], [262, 2]].forEach(([y, n]) => { const w = m * 30, z = 0.46 + n * 0.05; for (let i = 0; i < 4; i++) { const x = 26 + i * 58 + n * 8 + w; if (n === 0) sheep(x, y, z * 1.1, go && go + i); else if (n === 1) ox(x, y, z, go && go + i); else donkey(x, y, z * 1.05, go && go + i, 0); ell(x, y - (n ? 25 : 18), 3, 3); fill(`rgb(${PHARAOH})`); } const hx = lerp(420, 270 + n * 12, k) + w, hy = y - 10; haze(hx, hy, 34, 24, 0.7, n === 1 ? JUDAH : LAMP); (n === 1 ? judah : H.bro)(hx, hy, now, 6.4); ring(hx, hy, 15, PHARAOH, 0.9 * k, 1.4); K.at(hx + 11, hy + 8, 0.05, () => seg(0, 6, 0, -28, WOOD, 1, 2.2)); });
    },
    bless({ s, now }) {
      // 金光领着橙金的光慢慢走到宝座前；一道道暖光从橙金流到紫光上，紫光周围暖起来
      const k = ramp(s, 0.2, 3.8), b = ramp(s, 3.4, 6.6); court(now); const x = lerp(340, 190, k); trail((q) => [lerp(400, x, q), 242], 1, JACOB, 0.8, 20, 1.6); haze(x, 224, 80, 54, 0.8, JACOB); jacob(x, 226, now, 10); joseph(x + 38, 214, now, 7); if (b > 0) { for (let n = 0; n < 15; n++) { const u = (now * 0.3 + n / 15) % 1, px = lerp(x - 14, 96, u), py = lerp(220, 172, u) - Math.sin(Math.PI * u) * 34 + Math.sin(n * 2.4) * 7; light(px, py, 2.6, JACOB, b * Math.sin(Math.PI * u)); } haze(86, 168, 90 * b, 70 * b, 0.5 * b, JACOB); }
    },
    years({ s, now }) {
      // 一条长路从远处绕过来，沿路十三个歇过脚的地方，每一处一顶帐篷、十颗小石子，一处一处亮了又暗；橙金的光走到最近的一处
      const k = ramp(s, 0.2, 7); sky(1); hills(110, L, R, 0.9); earth(114, '#38333a', SANDC, 0.5); const F = along([[370, 122], [250, 126], [110, 134], [60, 152], [150, 166], [300, 172], [356, 192], [270, 212], [130, 216], [76, 234], [180, 252]]), z = (y) => lerp(0.36, 1, cl((y - 120) / 130)); trail(F, 1, SANDC, 0.4, 90, 1.1); trail(F, k, JACOB, 0.95, 90, 1.7); for (let n = 0; n < 13; n++) { const u = 0.03 + n * 0.078, [x, y] = F(u), q = z(y), a = cl((k - u) * 14), past = cl((k - u - 0.09) * 12); if (a <= 0) continue; tent(x + 20 * q, y - 5 * q, 1.05 * q, 0.95 * (1 - 0.8 * past), a); for (let m = 0; m < 10; m++) { ell(x - 8 * q + (m % 5) * 5.4 * q, y + 7 * q + Math.floor(m / 5) * 4.4 * q, 2 * q, 1.5 * q); fill(`rgba(236,226,206,${a})`); } } const [x, y] = F(k); haze(x, y, 56 * z(y), 34 * z(y), 0.9, JACOB); jacob(x, y - 3, now, 9 * z(y) + 0.6);
    },
    fathers({ s, now }) {
      // 三行小石子，十年一堆：亚伯拉罕（金）一百七十五，以撒（蓝白）一百八十，雅各（橙金）一百三十，最短
      const k = ramp(s, 0.3, 6.6); sky(1); hills(74, L, R, 0.7); earth(80, '#2e2b36', SANDC, 0.4); [[118, 175, GOLD, 0], [170, 180, ISAAC, 0.22], [226, 130, JACOB, 0.46]].forEach(([y, n, c, d], r) => { const a = ramp(k, d, d + 0.5), N = Math.round(n * a); seg(58, y + 13, 388, y + 13, c, 0.3, 1); haze(34, y, 36, 28, 0.8, c); light(34, y, r === 2 ? 9 : 7.4, c, 1); ring(34, y, r === 2 ? 17 : 14, c, 0.7, 1.1); for (let i = 0; i < N; i++) { const t = Math.floor(i / 10), m = i % 10; ell(63 + t * 18 + (m % 3) * 4.7, y + 9 - Math.floor(m / 3) * 5.4, 2.1, 1.9); fill(`rgba(${r === 2 ? '250,206,150' : r ? '208,224,255' : '250,226,170'},1)`); } }); 
    },
    rameses({ s, now }) {
      // 草地上一块块划好的地，界石立起来，帐篷落进去；金光走在前面，指着最中间的那块给父亲
      const k = ramp(s, 0.3, 6.2); goshen(now, { lit: 0.6, y: 150 }); pylon(360, 176, 0.46, 2); const P = [[96, 196], [204, 192], [312, 196], [66, 240], [200, 240], [334, 240]]; P.forEach(([x, y], n) => { const a = ramp(k, n * 0.1, n * 0.1 + 0.35); if (a <= 0) return; quad([[x - 42, y - 14], [x + 42, y - 14], [x + 52, y + 16], [x - 52, y + 16]], `rgba(120,190,120,${0.24 * a})`, WHEAT, 0.9 * a, 1.4); for (const [dx, dy] of [[-42, -14], [42, -14], [52, 16], [-52, 16]]) see(a, () => { shape([[x + dx - 4, y + dy + 2], [x + dx - 3, y + dy - 9, x + dx, y + dy - 10], [x + dx + 3, y + dy - 9, x + dx + 4, y + dy + 2]]); g.closePath(); fill('#8a8094'); ink('240,234,224', 1, 1); }); const b = ramp(k, n * 0.1 + 0.2, n * 0.1 + 0.5); if (b > 0) see(b, () => { longTent(x, y + 3 - (1 - b) * 16, 0.62, 0.95); if (n !== 4) for (let m = 0; m < 4; m++) kin(x - 18 + m * 12, y + 10, 3, 1, n === 1 && !m ? JUDAH : n === 5 && !m ? BEN : LAMP); }); }); const x = lerp(20, 158, k); joseph(x, 214, now, 8); jacob(lerp(-10, 200, k), lerp(226, 252, k), now, 8);
    },
    bread({ s, now }) {
      // 左边粮仓；五家的帐篷，孩子多的多、少的少，一个孩子面前落下一张饼，一个不缺
      const k = ramp(s, 0.4, 6.8); sky(1); hills(142, L, R, 0.7); earth(146, '#2c463c', GREEN, 0.6); storeCity(10, 206, 0.74, 1, 1); joseph(52, 220, now, 8); arcs(58, 218, now, GOLD, 0.8, 40, 0, 0.5); let i = 0; [[134, 184, 2], [226, 176, 5], [326, 184, 3], [180, 234, 6], [306, 236, 4]].forEach(([x, y, n]) => { longTent(x, y, 0.8, 0.9); for (let m = 0; m < n; m++, i++) { const a = ramp(k, i * 0.04, i * 0.04 + 0.2), tx = x + (m - (n - 1) / 2) * 15, ty = y + 11; kin(tx, ty, 2.6 + 1 * a); if (a > 0) { const px = lerp(56, tx, a), py = lerp(206, ty + 11, a) - Math.sin(Math.PI * a) * 34; ell(px, py, 5.6, 2.7); fill('#d09a56'); ink('255,226,170', 1, 1); } } });
    },
    famine({ s, now }) {
      // 从高处看两块地：左边埃及的河越来越细，两岸由绿变黄；右边迦南的山也枯了；一处处灯火矮下去
      const k = ramp(s, 0.3, 6.4); sky(0.4); dawn(0.75); sun(200, 40, 14, now); hills(108, L, R, 0.7); const c = (a, b) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], k))).join()})`; earth(112, c([44, 84, 62], [92, 66, 48]), SANDC, 0.6); river(bend([[110, 112, lerp(5, 1.4, k)], [136, 146, lerp(12, 3, k)], [88, 200, lerp(20, 5, k)], [118, 300, lerp(34, 9, k)]], 12), now); quad([[222, 112], [232, 160], [214, 214], [228, 300], [236, 300], [222, 214], [240, 160], [230, 112]], c([90, 80, 70], [130, 96, 66])); for (const [x, y, w, h] of [[290, 160, 90, 26], [360, 184, 110, 34], [284, 222, 80, 24], [460, 170, 120, 34], [560, 210, 130, 40]]) { shape([[x - w / 2, y], [x - w * 0.2, y - h, x, y - h], [x + w * 0.24, y - h, x + w / 2, y]]); g.closePath(); fill(c([50, 96, 74], [104, 76, 54])); ink(SANDC, 0.8, 1.1); }
      for (const [x, y, n] of [[40, 146, 3], [178, 152, 3], [32, 200, 4], [172, 206, 4], [44, 250, 4], [176, 254, 4], [-70, 180, 4], [-150, 230, 4]]) { village(x, y, 0.94, n, x + 200, 1 - 0.55 * k); for (let m = 0; m < 3; m++) folk(x - 14 + m * 14, y + 9, lerp(3.4, 2, k), 1 - 0.55 * k); } for (const [x, y] of [[292, 184], [346, 212], [284, 246], [362, 254], [450, 200], [540, 236]]) { longTent(x, y, 0.62, 0.95 * (1 - k)); for (let m = 0; m < 3; m++) kin(x - 12 + m * 12, y + 8, lerp(3, 1.8, k), 1 - 0.55 * k); } for (let n = 0; n < 34; n++) { const x = L + n * 37 + Q[n] * 16, y = 128 + Q[n + 60] * 140; path([[x, y], [x + 9, y + 5], [x + 20, y + 1], [x + 28, y + 6]]); ink('30,16,12', 0.85 * ramp(k, 0.4, 1), 1.5); }
    },
    silver({ s, now }) {
      // 一架天平：右盘一筐粮，左盘一块块放上碎银子，慢慢压平；后面排着长队的百姓，旁边是约瑟
      const k = ramp(s, 0.5, 5.6); sky(0.7); dawn(0.4); hills(158, L, R, 0.6); earth(162, '#463a38', SANDC, 0.7); storeCity(404, 204, 0.94, 1, 1); const n = Math.round(16 * k); balance(200, 246, 1.42, lerp(0.62, 0, k), () => { if (n) silver(0, 2, 1, n); }, () => grain(0, 3, 1.5)); if (k < 0.98) { const u = (now * 0.8) % 1; silver(lerp(70, 118, u), lerp(214, 170, u) - Math.sin(Math.PI * u) * 22, 1.4, 1, 1, Math.floor(now) % 9); } crowd(-10, 208, 15, 92, now, { r: 4.6, gap: 16 }); for (const [x, y] of [[96, 252], [40, 258]]) silver(x, y, 0.9, 5); joseph(294, 218, now, 8.4); for (const x of [300, 326]) grain(x, 256, 1.05);
    },
    treasury({ s, now }) {
      // 法老的宫里：青光一趟趟从右边门口抬着银子进来，宝座前的银子越堆越高，约瑟在旁边看着
      const k = ramp(s, 0.2, 6.6); court(now); box(330, 126, 52, 78, '#33466e', GOLD, 1, 1.5); box(323, 117, 66, 10, '#33385c', GOLD, 1, 1.2); silver(208, 256, 1.05, Math.round(lerp(14, 240, k))); for (let n = 0; n < 4; n++) { const u = s < 6.6 ? (now * 0.22 + n / 4) % 1 : (n + 0.5) / 4, x = lerp(356, 262, u), y = lerp(206, 250, u); egypt(x, y, 5, Math.min(1, u * 6)); silver(x - 2, y - 9, 0.7, 5, Math.min(1, u * 6)); } joseph(146, 214, now, 8);
    },
    empty({ s, now }) {
      // 天平空了，左盘翘着；倒扣的空筐撒在地上。百姓从左边一层层挤到约瑟面前，喊声一道道过来
      const k = ramp(s, 0.2, 4.6); sky(0.7); dawn(0.4); hills(158, L, R, 0.6); earth(162, '#463a38', SANDC, 0.7); storeCity(404, 204, 0.94, 1, 1); balance(276, 212, 0.86, 0.9, null, null); for (const [x, y, a] of [[210, 254, 1.9], [160, 262, -1.8], [262, 256, 2.4], [60, 262, 1.7]]) K.at(x, y - 6, a, () => basket(0, 6, 1.1, '#1a1420')); joseph(338, 224, now, 9); const x = lerp(-150, 12, k); crowd(x, 186, 34, 220, now, { r: 4.6, rows: 4, gap: 17 }); for (let n = 0; n < 6; n++) arcs(x + 150 + (n % 2) * 26, 190 + n * 9, now + n * 0.19, AEG, k, 60, 0.05, 0.35);
    },
    trade({ s, now }) {
      // 上面一行：马、羊、牛、驴往左，走向法老的牲口圈；下面一行：一筐筐粮往右，走向百姓
      const k = ramp(s, 0.1, 7.6), go = s < 7.6 ? now * 5 : 0; day(0.5); hills(142, L, R, 0.6); earth(146, '#463b38', SANDC, 0.7); pylon(8, 178, 0.66, 2); haze(8, 160, 50, 40, 0.6, PHARAOH); road([[L, 194], [200, 194, R, 194]], 13); road([[L, 250], [200, 250, R, 250]], 11); const X = (i) => 96 + i * 56 + (1 - k) * 190; for (let i = 0; i < 12; i++) { const x = X(i), t = i % 4; if (x < 60) continue; if (t === 0) K.at(x, 200, 0, () => { g.scale(-1, 1); horse(0, 0, 0.62, go || 0.4, 1, ['#5b4634', '240,214,170', '96,196,206']); }); else if (t === 1) { for (const e of [0, 20]) K.at(x + e - 8, 202 - e * 0.2, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.56, go); }); } else if (t === 2) K.at(x, 202, 0, () => { g.scale(-1, 1); ox(0, 0, 0.6, go); }); else donkey(x, 202, 0.58, go, 0, -1); } for (let i = 0; i < 11; i++) { const x = 330 - i * 42 - (1 - k) * 190; if (x < 70) continue; folk(x, 238, 4.6); grain(x + 11, 256, 0.95); } joseph(66, 222, now, 9); crowd(352, 226, 9, 60, now, { r: 4.4, gap: 14 });
    },
    nothing({ s, now }) {
      // 又过一年。原来有的一样样只剩空影子：银子没了，羊没了，牛没了；最后只有一群光，站在一块干裂的田上
      const k = ramp(s, 0.4, 6.6), f = (d) => 1 - ramp(k, d, d + 0.24); sky(0.4); dawn(0.7); hills(140, L, R, 0.6); earth(144, '#4a382e', SANDC, 0.6); const T = (x, a, draw) => { if (a > 0.02) see(a, draw); ell(x, 190, 44, 9); ink(SANDC, 0.55 * (1 - a), 1.2); }; T(78, f(0.05), () => silver(78, 192, 1.3, 22)); T(200, f(0.3), () => { sheep(182, 192, 0.8, 0); sheep(216, 194, 0.8, 0); }); T(322, f(0.55), () => ox(322, 194, 0.92, 0)); quad([[70, 214], [330, 214], [372, 266], [28, 266]], '#5e4432', DRY, 1, 1.8); for (let r = 0; r < 3; r++) for (let n = 0; n < 8; n++) { const x = 52 + n * 40 + (r % 2) * 16, y = 222 + r * 15; path([[x, y], [x + 12, y + 5], [x + 24, y], [x + 38, y + 4]]); ink('28,14,10', 0.9, 1.5); } for (let n = 0; n < 13; n++) folk(104 + (n % 7) * 32 + (n > 6 ? 16 : 0), 232 + Math.floor(n / 7) * 18, lerp(5, 4, k), lerp(1, 0.75, k));
    },
    plea({ s, now }) {
      // 百姓低低地伏在干田边，喊声往上；约瑟抱着一筐种子走过来，田里还没有一根苗
      const k = ramp(s, 0.4, 6); sky(0.5); dawn(0.6); hills(150, L, R, 0.6); earth(154, '#4a382e', SANDC, 0.6); quad([[L, 176], [R, 176], [R + 60, 226], [L - 60, 226]], '#5e4432', DRY, 0.9, 1.4); for (let r = 0; r < 4; r++) seg(L, 184 + r * 11, R, 184 + r * 11, '30,16,12', 0.7, 1.6); for (let n = 0; n < 30; n++) { const x = L + n * 42; path([[x, 180], [x + 6, 196], [x - 2, 210], [x + 5, 224]]); ink('30,16,12', 0.7, 1.4); } for (let n = 0; n < 15; n++) { const x = 40 + (n % 8) * 26 + (n > 7 ? 13 : 0), y = lerp(230, 242, k) + Math.floor(n / 8) * 12; folk(x, y, 4.4); ell(x, y + 6, 10 * k, 2.4 * k); ink(AEG, 0.6 * k, 0.9); if (n % 3 === 0) arcs(x, y - 6, now + n * 0.2, AEG, 1, 34, -0.7, 0.45); } const x = lerp(392, 292, k); trail((q) => [lerp(430, x + 20, q), 252], 1, GOLD, 0.7, 12, 1.5); haze(x, 222, 80, 56, 0.8); joseph(x + 24, 216, now, 9); grain(x, 246, 1.7);
    },
    fields({ s, now }) {
      // 从高处看，田一格一格。每一格放下一筐粮，田界就从土黄变成紫色，一块接一块，直到全部
      const k = ramp(s, 0.3, 7.2); sky(0.6); dawn(0.5); hills(130, L, R, 0.6); earth(134, '#2e2a30', SANDC, 0.4); plots((i, r, c, P, [x, y]) => { const d = (Math.abs(c + r * 0.5 - 0) * 0.075 + Q[i] * 0.12), a = ramp(k, Math.min(0.78, d), Math.min(0.78, d) + 0.16), z = 0.55 + r * 0.17; quad(P, a > 0.5 ? '#43344e' : '#523e30', a > 0.5 ? PHARAOH : DRY, 1, lerp(1.2, 2, a)); furrows(P, a > 0.5 ? PHARAOH : DRY, 0.4, 3); if (a > 0.05) see(a, () => grain(x - 5 * z, y + 9 * z - (1 - a) * 18, 0.8 * z)); folk(x + 14 * z, y + 2, 3.6 * z); }); pylon(-70, 150, 0.4, 2); haze(200, 130, 260, 24, 0.4 * k, PHARAOH); joseph(lerp(80, 330, k), 128, now, 6.4);
    },
    cities({ s, now }) {
      // 一条大河从这头到那头。田里的青光成串地离开，沿着小路走进河边一座座城，城里的灯多起来
      const k = ramp(s, 0.3, 6.6); sky(1); hills(110, L, R, 0.7); earth(114, '#37343a', SANDC, 0.5); nile(188, 206, now); const C = [[-240, 168], [-70, 252], [66, 162], [150, 254], [236, 164], [338, 252], [470, 166], [600, 252]]; C.forEach(([x, y], m) => { const d = y < 200 ? 1 : -1; for (let e = -2; e <= 2; e++) quad([[x + e * 34 - 12, y < 200 ? 122 : 268], [x + e * 34 + 12, y < 200 ? 122 : 268], [x + e * 34 + 13, y < 200 ? 131 : 279], [x + e * 34 - 13, y < 200 ? 131 : 279]], '#43344e', PHARAOH, 0.8, 1); village(x, y, 1.45, 5, m * 9, 0.4 + 0.6 * k); haze(x, y - 8, 56, 26, 0.75 * k, GOLD); for (let n = 0; n < 12; n++) { const u = ease(cl(k * 1.7 - n * 0.055)), sx = x + ((n * 5) % 12 - 5.5) * 13, sy = y < 200 ? 134 : 270, tx = x + (n - 5.5) * 5, ty = y + 9 + (n % 2) * 5; folk(lerp(sx, tx, u), lerp(sy, ty, u), 2.8); } });
    },
    priests({ s, now }) {
      // 一座神庙，门前两根旗杆；它的田还是金边。四周的田都变成紫边；一筐筐口粮从宫里送到庙门口
      const k = ramp(s, 0.3, 6); sky(0.8); dawn(0.35); hills(140, L, R, 0.6); earth(144, '#38323a', SANDC, 0.5); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 200 + e * (150 + c * 82 + r * 10), y = 176 + r * 34, a = ramp(k, c * 0.08 + r * 0.06, c * 0.08 + r * 0.06 + 0.2); quad([[x - 34, y - 12], [x + 34, y - 12], [x + 39, y + 14], [x - 39, y + 14]], a > 0.5 ? '#43344e' : '#523e30', a > 0.5 ? PHARAOH : DRY, 1, 1.6); for (const v of [-3, 5]) seg(x - 33, y + v, x + 33, y + v, a > 0.5 ? PHARAOH : DRY, 0.4, 1); } pylon(200, 200, 0.98, 2); for (const e of [-1, 1]) { seg(200 + e * 36, 200, 200 + e * 36, 34, WOOD, 1, 2.6); for (const d of [0, 1]) { const X = 200 + e * 36, w = Math.sin(now * 1.6 + d + e) * 3; shape([[X, 36 + d * 5], [X + e * (12 + d * 4), 52 + d * 5, X + e * (13 + d * 5) + w, 84 + d * 12]]); ink(d ? '226,120,104' : '236,240,250', 1, 3.2); } } quad([[112, 214], [288, 214], [306, 262], [94, 262]], '#3d5a3c', GOLD, 1, 2.2); haze(200, 236, 110, 34, 0.4); for (let n = 0; n < 22; n++) wheat(112 + (n % 11) * 17.5, 238 + Math.floor(n / 11) * 18, 15, now); for (let n = 0; n < 5; n++) kin(168 + n * 16, 208, 5, 1, PRIEST); for (let n = 0; n < 4; n++) { const u = ease(cl(k * 1.4 - n * 0.14)); if (u > 0) grain(lerp(-10, 96 + n * 13, u), lerp(228, 210, u) , 0.95); }
    },
    seed({ s, now }) {
      // 约瑟把种子分出去；百姓一排排走过田垄，撒下的金点落进土里，身后冒出绿芽
      const k = ramp(s, 0.4, 7); sky(0.5); dawn(0.6); hills(146, L, R, 0.6); earth(150, '#4a3a30', SANDC, 0.7); storeCity(6, 182, 0.62, 1, 1); joseph(52, 182, now, 8); grain(76, 196, 1.2); for (let r = 0; r < 4; r++) { const y = 200 + r * 18, z = 0.8 + r * 0.12, x = lerp(124 - r * 16, 384 - r * 14, k); seg(L, y + 4, R, y + 4, '30,18,14', 0.8, 2.6); seg(L, y + 7, R, y + 7, DRY, 0.5, 1); for (let n = 0; n < 34; n++) { const px = 108 - r * 16 + n * 11; if (px > x - 8) break; const a = cl((x - px) / 70); if (a < 0.35) { ell(px, y + 3, 1.7, 1.3); fill(`rgb(${WHEAT})`); } else for (const e of [-1, 1]) { g.beginPath(); g.moveTo(px, y + 3); g.quadraticCurveTo(px + e * 1, y - 4 * a * z, px + e * 4 * z, y - 9 * a * z); ink('140,220,130', 1, 1.6); } } folk(x, y - 6, 5 * z); for (let n = 0; n < 6; n++) { const u = (now * 0.9 + n / 6) % 1; ell(x + 4 + u * 14 * z, y - 8 + u * u * 12, 1.4, 1.2); fill(`rgba(${WHEAT},${s < 7 ? 1 : 0.6})`); } }
    },
    fifth({ s, now }) {
      // 收成分成五堆。一堆往左走到法老的宫门前，围上紫圈；四堆留在百姓的屋前
      const k = ramp(s, 1.4, 6.2); sky(0.5); dawn(0.55); hills(146, L, R, 0.6); earth(150, '#4a3e34', SANDC, 0.7); pylon(24, 190, 0.7, 2); haze(24, 176, 50, 50, 0.7, PHARAOH); pharaoh(24, 186, 0.86); village(290, 182, 1.7, 6, 14); for (let i = 0; i < 5; i++) { const x = i ? 160 + i * 48 : lerp(160, 70, k), y = 240; ell(x, y + 2, 23, 6); fill('rgba(10,8,14,0.5)'); for (const [dx, dy] of [[-11, -2], [11, -2], [0, 3], [-5, -16], [6, -16]]) sheaf(x + dx, y + dy, 0.86); if (i) { ell(x, y, 25, 8); ink(GOLD, 0.8 * k, 1.3); folk(x - 6, y + 13, 4.4); kin(x + 7, y + 14, 3, 1, AEG); } else { ell(x, y, 26, 9); ink(PHARAOH, k, 2); } } trail((q) => [lerp(160, 70, q), 252], k, PHARAOH, 0.9, 9, 1.7); joseph(118, 200, now, 7.6);
    },
    saved({ s, now }) {
      // 田里长满了高高的麦子。原来又小又暗的百姓一个个亮起来，围着约瑟，话音都朝着他
      const k = ramp(s, 0.3, 5); sky(0.4); dawn(0.8); sun(200, 70, 14 + 3 * k, now); hills(140, L, R, 0.7); earth(144, '#3a5238', GREEN, 0.7); for (let r = 0; r < 3; r++) for (let n = 0; n < 60; n++) wheat(L + n * 21 + r * 7, 172 + r * 12, lerp(5, 25 + r * 3, k), now); haze(200, 226, 160 * k, 60 * k, 0.8 * k); joseph(200, 224, now, 9.4); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, x = 200 + Math.cos(t) * (n % 2 ? 122 : 86), y = 228 + Math.sin(t) * (n % 2 ? 28 : 18); folk(x, y, lerp(3, 5.4, k), lerp(0.55, 1, k)); if (n % 4 === 1) arcs(x, y, now + n * 0.17, AEG, k, 30, Math.atan2(224 - y, 200 - x), 0.5); }
    },
    law({ s, now }) {
      // 整片埃及的田都熟了，每一块分成五条，一条紫、四条金，一块块照样排开；正中祭司的那一块，五条全是金的
      const k = ramp(s, 0.3, 6.4); sky(0.5); dawn(0.6); hills(130, L, R, 0.6); earth(134, '#2c2a2e', SANDC, 0.4); plots((i, r, c, P) => { const mine = r === 2 && c === 2, a = ramp(k, Math.min(0.75, Math.hypot(c - 2.5, (r - 2) * 1.4) * 0.11), Math.min(0.75, Math.hypot(c - 2.5, (r - 2) * 1.4) * 0.11) + 0.2); for (let m = 0; m < 5; m++) { const u = m / 5 + 0.012, v = (m + 1) / 5 - 0.012, p = m === 0 && !mine, S = [[lerp(P[0][0], P[1][0], u), P[0][1]], [lerp(P[0][0], P[1][0], v), P[0][1]], [lerp(P[3][0], P[2][0], v), P[2][1]], [lerp(P[3][0], P[2][0], u), P[2][1]]]; quad(S, a > 0.4 ? (p ? '#6a4694' : '#8a6c2e') : '#4a3e30', a > 0.4 ? (p ? PHARAOH : WHEAT) : DRY, 0.8, 1); if (a > 0.4) for (let q = 1; q < 4; q++) { const x = lerp(S[0][0], S[3][0], q / 4), x1 = lerp(S[1][0], S[2][0], q / 4), y = lerp(S[0][1], S[3][1], q / 4); seg(x + 2, y, x1 - 2, y, p ? '216,186,250' : '255,232,170', 0.6 * a, 1.2); } } if (mine) { quad(P, null, PRIEST, 0.4 + 0.6 * k, 2.4); for (let n = 0; n < 3; n++) kin(lerp(P[3][0], P[2][0], 0.3 + n * 0.2), (P[0][1] + P[2][1]) / 2, 4.4, k, PRIEST); } });
    },
    grow({ s, now }) {
      // 歌珊：开头只有几顶帐篷，越添越多，孩子的小光满地都是，羊群也多了
      const k = ramp(s, 0.2, 6.8); goshen(now, { lit: 0.4, y: 142 }); const N = 34; for (let n = 0; n < N; n++) { const r = Math.floor(n / 2) % 5, y = 178 + r * 19 + (Q[n] - 0.5) * 5, x = 200 + ((n * 0.618) % 1 - 0.5) * 400 * (n > 26 ? 2.6 : 1), d = n < 4 ? 0 : (n - 4) / N, a = n < 4 ? 1 : ramp(k, d * 0.85, d * 0.85 + 0.12); if (a <= 0) continue; const z = 0.42 + r * 0.075; if (n % 6 === 5) sheep(x, y + 6, z * 0.95 * a, 0, 1); else longTent(x, y, z * a, 0.95); for (let m = 0; m < 4; m++) kin(x + (m - 1.5) * 12 * z * 1.4, y + 8 + (m % 2) * 4, 2.7 * a, a, m === 1 && n % 7 === 3 ? BEN : LAMP); } jacob(200, 214, now, 7.6);
    },
    age({ s, now }) {
      // 雅各坐在歌珊的帐篷前，十七年十七捆麦子，一年一捆排开；他的光还亮，光圈却一圈圈往里收
      const k = ramp(s, 0.4, 6.8); goshen(now, { lit: 0.5, y: 138 }); longTent(200, 196, 1.3, 0.9); haze(200, 194, lerp(90, 54, k), lerp(56, 32, k), 1, JACOB); jacob(200, 200, now, lerp(11, 7.6, k)); for (let n = 0; n < 17; n++) { const a = ramp(k, n * 0.05, n * 0.05 + 0.1), top = n < 9, x = top ? 40 + n * 40 : 60 + (n - 9) * 40, y = top ? 232 : 260; if (a > 0) sheaf(x, y - (1 - a) * 12, 0.74, a); } joseph(258, 194, now, 6.6);
    },
    notegypt({ s, now }) {
      // 夜里屋中，雅各在床上，光弱了；约瑟走到床边。左边门外看得见埃及的大金字塔；他的话朝另一边去
      const k = ramp(s, 0.3, 5); bed(now, { x: 225 }); g.save(); g.beginPath(); g.rect(39, 93, 42, 114); g.clip(); pyramid(64, 190, 0.42, 1); seg(38, 190, 82, 190, SANDC, 0.8, 1); for (const [x, y] of [[48, 104], [70, 112], [60, 124]]) { ell(x, y, 1, 1); fill(`rgb(${LAMP})`); } g.restore(); haze(250, 184, lerp(80, 58, k), 48, 0.9, JACOB); jacob(252, 186, now, lerp(10, 7.6, k), 1, 0); joseph(lerp(110, 196, k), lerp(214, 184, k), now, 8); trail((q) => [lerp(92, lerp(110, 196, k), q), 246], 1, GOLD, 0.7, 11, 1.5); arcs(246, 176, now, JACOB, ramp(s, 2.4, 4), 54, -Math.PI / 2 + 0.75, 0.45);
    },
    cave({ s, now }) {
      // 左边埃及的塔门，右边迦南的山坡，坡脚一个山洞，洞里几点安静的光是他的祖先；一串橙金的小点从埃及走出来，一直走进洞里
      const k = ramp(s, 0.4, 7); sky(1); K.moon(150, 44, 0.8); hills(166, L, 260, 0.7); earth(170, '#34313a', SANDC, 0.6); pylon(14, 196, 0.56, 2); shape([[196, 222], [230, 178, 262, 172], [286, 132, 330, 122], [372, 132, 396, 112], [470, 84, 560, 122], [R - 100, 96, R + 40, 130], [R + 40, 320], [196, 320]]); g.closePath(); fill('#3b4346'); ink('150,190,170', 0.9, 1.4); for (const P of [[[250, 196], [272, 188], [286, 194]], [[372, 160], [392, 154], [410, 162]], [[300, 146], [322, 140], [340, 148]]]) { path(P); ink('150,190,170', 0.45, 1.1); } H.oak(236, 190, 0.5, now); H.oak(424, 124, 0.5, now); shape([[288, 232], [286, 204, 300, 186], [318, 170, 340, 178], [372, 190, 374, 232]]); g.closePath(); fill('#0a0c16'); ink('206,196,190', 1, 1.8); haze(330, 218, 46, 24, 0.5 + 0.3 * k); for (let n = 0; n < 4; n++) { const x = 302 + n * 16; seg(x - 6, 226, x + 6, 226, '206,196,190', 0.8, 2); light(x, 221, 2.8, n % 2 ? '248,182,206' : n ? ISAAC : GOLD, 0.8); } const F = along([[36, 212], [110, 244], [210, 250], [270, 246], [326, 236]]); trail(F, 1, SANDC, 0.4, 40, 1.1); trail(F, k, JACOB, 1, 34, 1.9); const [x, y] = F(k); jacob(x, y, now, 6.4, 0.9, 0); if (k < 0.97) joseph(F(Math.max(0, k - 0.07))[0], F(Math.max(0, k - 0.07))[1] + 2, now, 5);
    },
    swear({ s, now }) {
      // 近看：金光低下去，贴到橙金光的下面停住；一片暖光从两点中间漫开
      const k = ramp(s, 0.3, 3.6), c = ramp(s, 3.2, 6.2); bed(now, { x: 225 }); haze(226, 176, 130, 80, 0.7, JACOB); light(230, 164, 15, JACOB, 1); ring(230, 164, 24, JACOB, 0.7, 1.3); const x = lerp(104, 214, k), y = lerp(140, 192, k); light(x, y, 11, GOLD, 1); ring(x, y, 18, GOLD, 0.6, 1.2); trail((q) => [lerp(104, x, q), lerp(140, y, q)], 1, GOLD, 0.6, 12, 1.3); haze(224, 178, 110 * c, 84 * c, 1.3 * c, '255,236,186');
    },
    bow({ s, now }) {
      // 橙金的光移到床头，低低地伏下去，光圈压扁贴着床；上面落下很淡的一片金光
      const k = ramp(s, 0.4, 5); bed(now, { x: 225 }); haze(270, 40, 150, 120, 0.8 * k); for (let n = 0; n < 16; n++) { const u = (now * 0.12 + n / 16) % 1; ell(220 + Q[n] * 100, 50 + u * 130, 1.4, 1.4); fill(`rgba(255,232,176,${0.8 * k * Math.sin(Math.PI * u)})`); } const x = lerp(216, 278, k), y = lerp(170, 194, k); haze(x, y, 70, 40, 0.9, JACOB); light(x, y, lerp(10, 8.4, k), JACOB, 1); for (const r of [16, 25, 34]) { ell(x, y + 3 * k, r * lerp(1, 1.25, k), r * lerp(1, 0.3, k)); ink(JACOB, 0.9 - r * 0.018, 1.3); } joseph(126, 212, now, 7.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
