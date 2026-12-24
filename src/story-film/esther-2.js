// 《以斯帖记》第 2 章故事版的画面：女孩们被聚集到书珊，以斯帖戴上冠冕，末底改在王的门口听见一件密谋。
// 光照第 1 章：以斯帖 = 金，末底改 = 青绿，王 = 紫加直筒冠，瓦实提 = 玫粉，太监 = 橙，女孩与宫女 = 淡粉，犹大人 = 蓝白。她的民族没有说出来：金光里藏着一点蓝白。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, ENEMY, ESTHER, FOLK, JEW, LORD, MAID, MORD, RND, VASHTI, susa } from './esther-1.js';

export const BEATS = [
  { at: '他想起瓦实提', set: 'recall', dur: 7, p: {} },
  { at: '在所有的省里派官员', set: 'gather', dur: 8, p: {} },
  { at: '那个让王看了满意的女子', set: 'which', dur: 7, p: {} },
  { at: '名叫末底改', set: 'home', dur: 6.5, p: {} },
  { at: '他是从耶路撒冷被掳走的', set: 'exile', dur: 8, p: {} },
  { at: '末底改收她作自己的女儿', set: 'adopt', dur: 8, p: {} },
  { at: '以斯帖也被带进王宫', set: 'taken', dur: 8, p: {} },
  { at: '女院里最好的地方', set: 'best', dur: 8, p: {} },
  { at: '末底改吩咐过她不要说', set: 'secret', dur: 7, p: {} },
  { at: '天天在女院的院子前走来走去', set: 'pace', dur: 8.5, p: {} },
  { at: '六个月用没药油', set: 'year', dur: 8, p: {} },
  { at: '凡她说要的都给她', set: 'carry', dur: 7, p: {} },
  { at: '她晚上进去，早晨回来', set: 'nightin', dur: 8.5, p: {} },
  { at: '她什么也没有要', set: 'nothing', dur: 7, p: {} },
  { at: '亚哈随鲁作王第七年的十月', set: 'before', dur: 7, p: { come: 1 } },
  { at: '他把王后的冠冕戴在她头上', set: 'before', dur: 7, p: { come: 1, crown: 1, z: 1 } },
  { at: '就是以斯帖的筵席', set: 'feast', dur: 7.5, p: {} },
  { at: '末底改坐在王的门口', set: 'gateway', dur: 7, p: { sit: 1 } },
  { at: '像从前被他抚养的时候一样', set: 'gateway', dur: 7, p: { sit: 1, say: 1 } },
  { at: '辟探和提列', set: 'plot', dur: 7.5, p: {} },
  { at: '就告诉王后以斯帖', set: 'relay', dur: 8, p: {} },
  { at: '两个太监就被挂在木头上', set: 'posts', dur: 6.5, p: {} },
  { at: '写在王面前的《日志》里', set: 'journal', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.before = { come: 0, crown: 0, z: 0 }; START.gateway = { sit: 0, say: 0 };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, ink, moon, palm, path, ring, seg } = K;
  const S = susa(K), { box, cloth, couch, crowd, crown, cypress, dish, esther, fade, gate, hall, haze, house, king, lampstand, letter, mord, night, one, palaceFar, post, rings, robe, scroll, seatY, shape, steps, table, throne, town, wave, yard } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 女院的墙和小门：平顶，墙后露出柏树，花带是红的。(x) 门的中间 */
  const womens = (now, gy, x, w, open = 1) => { for (const e of [-0.36, 0.34]) cypress(x + w * e, gy - 40, 70, now); box(x - w / 2, gy - 62, w, 62, '#584448', '236,206,166', 1, 1.3); S.crenels(x - w / 2 + 1, x + w / 2, gy - 62, GOLD, 11); g.fillStyle = '#7a3a5a'; g.fillRect(x - w / 2, gy - 54, w, 11); S.rosettes(x - w / 2, x + w / 2, gy - 48.5, 14, 4.6); box(x - 15, gy - 38, 30, 38, open ? '#e0a48a' : '#0a0f20', GOLD, 1, 1.5); if (open) { cloth(x - 14, x - 5, gy - 37, 30, 'red', now, 1, 1); cloth(x + 5, x + 14, gy - 37, 30, 'red', now, 1, 1); } };
  const necklace = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 17; n++) { const q = Math.PI * (n / 16); ell(Math.cos(q) * 19, Math.sin(q) * 23, 3, 3); fill(n === 8 ? '#c04a6a' : '#d8a748'); ink('255,246,214', 1, 0.7); } });
  return {
    recall({ now, s }) {
      hall({ cols: COLS }); throne(116, 218, 1.05); const y = seatY(218, 1.05), t = ramp(s, 0.6, 3.6); king(116, y, 10.5); const f = 1 - ramp(s, 0.6, 3.4); if (f > 0.03) for (let n = -1; n <= 1; n++) fade(f, () => S.flame(116 + n * 9, y + 13, 24 * f + 2, now + n)); // 火小下去，才想起空了的那张榻
      couch(288, 226, 1.12, 'gold', 'blue', -1); haze(290, 176, 74, 60, 0.8 * t, VASHTI); g.setLineDash([4, 4]); ring(290, 176, 12, VASHTI, t, 1.8); g.setLineDash([]); for (let n = 0; n < 9; n++) { const q = (n + 0.5) / 9, a = ramp(s, 1 + n * 0.22, 1.6 + n * 0.22); ell(lerp(136, 268, q), y - 6 - Math.sin(q * Math.PI) * 26, 1.8, 1.8); fill(`rgba(${VASHTI},${0.85 * a})`); }
    },
    gather({ now, s }) {
      night(108); palaceFar(200, 150, 0.52, now); g.fillStyle = '#1c2650'; g.fillRect(L, 150, R - L, 400); const P = [[-60, 196], [36, 178], [18, 262], [104, 276], [296, 278], [384, 258], [366, 180], [470, 206], [200, 288], [-20, 292], [430, 290]]; P.forEach(([x, y], n) => { const f = (q) => [lerp(200, x, q) + Math.sin(q * Math.PI) * (n % 2 ? 12 : -12), lerp(170, y, q)]; const p = []; for (let q = 0; q <= 1.001; q += 0.1) p.push(f(q)); path(p); ink('196,170,130', 0.35, 5); house(x - 9, y + 6, 22, 17, 1, '#33406e'); house(x + 11, y + 6, 17, 12, 1, '#28325c'); const o = ramp(s, 0.2 + (n % 4) * 0.2, 2.6 + (n % 4) * 0.2), b = ramp(s, 3.2 + (n % 4) * 0.25, 7 + (n % 4) * 0.2) * 0.72; if (b <= 0) one(...f(o), AIDE, 5); else { one(...f(1 - b), AIDE, 5); for (let m = 1; m < 4; m++) one(...f(Math.min(1, 1 - b + m * 0.1)), MAID, 4.6); } }); womens(now, 184, 200, 96);
    },
    which({ now, s }) {
      hall({ cols: COLS }); throne(128, 216, 0.96); king(128, seatY(216, 0.96), 9.6); throne(272, 216, 0.96, 'blue'); const t = ramp(s, 0.4, 3); haze(272, 140, 50, 50, 0.7 * t); crown(272, lerp(70, 151, t), 1.7, 1, 6); // 旁边那把椅子空着，只有冠冕
      for (let n = 0; n < 26; n++) { const x = 20 + (n % 13) * 30 + (RND[n] - 0.5) * 12, y = 246 + (n > 12 ? 22 : 0) + RND[n + 40] * 8, hot = Math.max(0, Math.sin(now * 1.1 - n * 0.9)) ** 4; one(x, y, MAID, 3.6 + hot * 3, 0.65 + 0.35 * hot); if (hot > 0.5) S.haze(x, y, 20, 18, hot, MAID); } wave(134, 146, Math.PI * 0.4, now, AHAS, t, 4, 110, 0.7);
    },
    home({ now, s }) {
      night(150, 0.2); palaceFar(330, 152, 0.5, now); town(170, L, 60, 0.95, 0.7, 5); town(170, 350, R, 0.95, 0.7, 33); g.fillStyle = '#1c2650'; g.fillRect(L, 170, R - L, 400); // 他的家：平顶的泥砖房，门开着，点着灯
      box(110, 126, 130, 104, '#584a4c', GOLD, 1, 1.5); box(105, 118, 140, 9, '#4b3628', GOLD, 1, 1.2); for (let x = 112; x < 240; x += 15) box(x, 126, 5, 5, '#6a4a2e', GOLD, 0.8, 0.7); for (let v = 138; v < 230; v += 10) seg(110, v, 240, v, PALE, 0.16, 0.6); box(154, 160, 42, 70, '#e0aa62', GOLD, 1, 1.6); box(212, 150, 14, 12, 'rgba(255,214,140,0.9)', GOLD, 1, 1); box(124, 150, 14, 12, 'rgba(255,214,140,0.9)', GOLD, 1, 1); K.jar(258, 232, 32, 1); K.jar(276, 234, 24, 1); palm(58, 236, 74, 0.95); const t = ramp(s, 0.4, 4), x = lerp(175, 196, t), y = lerp(204, 256, t); haze(x, y, 60, 50, 0.9 * t, MORD); mord(x, y, lerp(7, 12, t)); steps((q) => [lerp(175, 196, q), lerp(222, 270, q)], t, MORD, 1.1, 0.14);
    },
    exile({ now, s }) {
      night(140, 0.45); const H = (x) => 196 + Math.sin(x * 0.016) * 12; shape([[-420, 190], [-60, 150, 60, 128], [130, 120, 170, 186], [180, 230, 60, 260], [-420, 260]]); g.closePath(); fill('#3a3a58'); ink('222,204,170', 0.9, 1.3); // 山上的耶路撒冷留在后面
      for (const [x, w, h] of [[16, 20, 26], [38, 18, 34], [84, 20, 24], [104, 18, 30]]) house(x, 128, w, h, 0.5, '#28325c'); box(52, 90, 24, 38, '#4b578a', GOLD, 1, 1.4); box(60, 104, 8, 24, '#e0aa62', GOLD, 1, 1); box(2, 122, 118, 22, '#39425f', '222,204,170', 1, 1.3); S.crenels(3, 119, 122, '222,204,170', 11); box(54, 128, 16, 16, '#0a0f20', GOLD, 1, 1.2);
      const P = Array.from({ length: 41 }, (_, n) => [L + n * 31, H(L + n * 31)]); path(P); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#2c3050'); path(P); ink('222,204,170', 0.8, 1.3); const f = (q) => [lerp(62, 470, q), lerp(150, 262, Math.min(1, q * 1.7)) + Math.sin(q * 9) * 5]; for (let n = 23; n >= 0; n--) { const q = cl(ramp(s, 0, 7.6) * 0.95 - n * 0.033 + 0.12); if (q <= 0) continue; const [x, y] = f(q); if (n % 6 === 0) { seg(x, y + 6, x, y - 34, '214,190,150', 1, 1.5); path([[x - 2.6, y - 32], [x, y - 41], [x + 2.6, y - 32]]); g.closePath(); fill('rgb(214,224,244)'); one(x + 5, y - 14, ENEMY, 5); } if (n === 7) { haze(x, y, 34, 28, 0.9, MORD); mord(x, y - 2, 7.5); } else one(x, y + (n % 3) * 7 - 7, JEW, 4.6); }
    },
    adopt({ now, s }) {
      S.room(222); const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6.4), mx = lerp(350, 256, ramp(s, 1.6, 4.4)); box(236, 84, 34, 28, '#1c2c50', GOLD, 1, 1.4); S.lamp(330, 150, 1.6, now); box(312, 158, 40, 6, '#6a4a2e', GOLD, 1, 1.1); K.jar(370, 222, 44, 1); box(40, 200, 96, 10, '#6a4a2e', GOLD, 1, 1.2); for (const x of [48, 128]) seg(x, 210, x, 222, GOLD, 1, 2.6); box(42, 191, 92, 9, '#4a4468', PALE, 0.8, 1);
      for (const x of [66, 106]) { const r = x < 80 ? 10 : 6.5, y = 190 - r; one(x, y, JEW, r, 1 - t); ring(x, y, r, PALE, 0.8 * t, 1.3); } // 父亲母亲的光灭了，只剩一圈；小小的金光被接过去
      const ex = lerp(142, 224, k), ey = lerp(214, 206, k); haze(ex, ey, 60, 50, 0.6 + 0.5 * k); one(ex, ey, ESTHER, 6.5); steps((q) => [lerp(350, 256, q), 218], ramp(s, 1.6, 4.4), MORD, 1.1, 0.1); haze(mx, 200, 60, 54, 0.9, MORD); mord(mx, 200, 13); S.tears(142, 206, 222, now, 1 - k);
    },
    taken({ now, s }) {
      night(176, 0.25); town(178, L, 90, 0.9, 0.5, 70); town(178, 318, R, 0.9, 0.5, 20); gate(206, 200, 1.05); for (let n = 0; n < 30; n++) { const t = cl(ramp(s, 0, 8) * 1.1 - RND[n + 11] * 0.45), e = n % 2 ? 1 : -1; one(lerp(200 + e * (70 + RND[n] * 260), 206 + (RND[n + 3] - 0.5) * 22, t), lerp(236 + RND[n + 50] * 46, 196, t), MAID, 4.4, 1 - ramp(t, 0.94, 1)); }
      const t = ramp(s, 1, 6.4), f = (q) => [lerp(64, 200, q), lerp(262, 206, q)]; steps((q) => [f(q)[0], f(q)[1] + 12], t, ESTHER, 1.1, 0.07); haze(...f(t), 50, 44, 0.9); one(...f(t), ESTHER, 8.5); mord(48, 270, 8.5); one(f(t)[0] + 16, f(t)[1] - 8, AIDE, 6);
    },
    best({ now, s }) {
      // 女院的剖面：几间屋子，最里面、最高的那一间最大
      night(230, 0.15); box(L, 60, R - L, 176, '#232d56', GOLD, 1, 1.4); S.crenels(L, R, 60, GOLD, 15); for (const [x, y] of [[20, 164], [112, 164], [20, 88], [-72, 164], [-72, 88], [400, 164], [400, 88], [492, 164], [492, 88]]) { box(x, y, 84, 66, '#2e2a4a', GOLD, 0.8, 1.2); S.lamp(x + 18, y + 30, 0.7, now, 0.7); if (x !== 112) for (let n = 0; n < 3; n++) one(x + 34 + n * 14, y + 57, MAID, 3.8, 0.8); }
      box(112, 88, 84, 66, '#2e2a4a', GOLD, 0.8, 1.2); box(206, 76, 184, 154, '#5a3a50', '255,226,158', 1, 2); haze(298, 150, 100, 80, 0.8); cloth(212, 250, 90, 118, 'purple', now, 1); cloth(346, 384, 90, 118, 'purple', now, 1); couch(300, 226, 0.95, 'gold', 'blue'); lampstand(262, 226, 66, now); const t = ramp(s, 1.4, 5.6), f = (q) => (q < 0.5 ? [lerp(140, 200, q * 2), 214] : [lerp(200, 300, q * 2 - 1), lerp(214, 180, q * 2 - 1)]), [x, y] = f(t); one(x, y, ESTHER, 9); for (let n = 0; n < 7; n++) { const q = ramp(s, 2.2 + n * 0.2, 5.4 + n * 0.25), [u, v] = f(q); one(lerp(u - 14, 236 + n * 21, ramp(q, 0.5, 1)), lerp(v, 214 + (n % 2) * 6, q), MAID, 5, ramp(s, 0.4 + n * 0.14, 1 + n * 0.14)); } one(lerp(120, 370, t), 214, AIDE, 7);
      table(154, 150, 74, 22); [1, 0].forEach((n, m) => dish(132 + m * 22, 128, 0.46, n)); S.cup(3, 178, 128, 0.6);
    },
    secret({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 1.4, 5); // 金光里藏着一点蓝白；别人来问，布幔放下来挡住，她不说
      const G = g.createRadialGradient(200, 150, 4, 200, 150, 40); G.addColorStop(0, 'rgba(206,222,255,0.98)'); G.addColorStop(0.32, 'rgba(255,226,158,0.92)'); G.addColorStop(1, 'rgba(231,191,106,0.95)'); haze(200, 150, 120, 90, 0.9); ell(200, 150, 40, 40); fill(G); ink('255,240,200', 1, 1.8); one(200, 150, JEW, 8); cloth(146, 254, 42, 162, 'blue', now, lerp(0.12, 1, t)); haze(200, 150, 70, 60, 0.7 * t);
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 200 + e * (92 + n * 26), y = 222 + n * 13; one(x, y, n ? MAID : AIDE, 6.4); wave(x, y, Math.atan2(150 - y, 200 - x), now + n * 0.2, n ? MAID : AIDE, 0.9, 3, 40, 0.35); } haze(200, 262, 50, 36, 0.8, MORD); mord(200, 262, 9); wave(200, 258, -Math.PI / 2, now, MORD, 1, 3, 40, 0.5);
    },
    pace({ now, s }) {
      const u = cl(s / 8.5) * 2, m = u % 1; night(168, 0.1 + 0.55 * Math.abs(Math.sin(u * Math.PI))); if (s < 8.4) { const sx = lerp(20, 380, m), sy = 78 - Math.sin(m * Math.PI) * 56; haze(sx, sy, 60, 60, 0.9); ell(sx, sy, 11, 11); fill('#ffe29e'); } else moon(330, 44, 1); // 太阳升了又落，他一直在走
      g.fillStyle = '#2a3158'; g.fillRect(L, 206, R - L, 400); womens(now, 206, 200, 330); one(200, 192, ESTHER, 6.5); const w = Math.abs(((s * 0.42) % 2) - 1), x = lerp(76, 324, w); for (let n = 0; n < 5; n++) steps((q) => [lerp(66, 334, q), 234 + n * 10], ramp(s, n * 1.4, 1.6 + n * 1.4), MORD, 1, 0.05); haze(x, 240, 50, 40, 0.9, MORD); mord(x, 236, 10); wave(x, 232, Math.atan2(192 - 232, 200 - x), now, MORD, 0.8, 3, 60, 0.3);
    },
    year({ now, s }) {
      hall({ FY: 246, cols: COLS }); const N = 12 * ramp(s, 0.2, 7.4); haze(200, 150, 220, 100, 0.6, MAID); for (const y of [130, 206]) box(L, y, R - L, 7, '#6a4a2e', '255,226,158', 1, 1.2); for (let n = 0; n < 12; n++) { const a = cl(N - n), x = 62 + (n % 6) * 55, y = n < 6 ? 130 : 206; if (a > 0) haze(x, y - 20, 34, 36, 0.9 * a, n < 6 ? '244,168,104' : '244,150,200'); fade(0.28 + 0.72 * a, () => { if (n < 6) S.cup(3, x, y, 1.05, 'silver', 0); else { shape([[x - 20, y - 16], [x - 16, y, x, y], [x + 16, y, x + 20, y - 16]]); g.closePath(); fill('#a87c34'); ink('255,232,170', 1, 1.3); for (let m = 0; m < 11; m++) { ell(x - 14 + (m % 6) * 5.6 + (m > 5 ? 3 : 0), y - 18 - (m > 5 ? 5 : 0), 3.6, 3.2); fill(['#b8568a', '#d8a765', '#8a4470', '#6f9a5c'][(m + n) % 4]); ink('255,236,214', 0.8, 0.6); } } }); if (a > 0.5) for (let m = 0; m < 2; m++) { const t = (now * 0.3 + m / 2 + n * 0.1) % 1, X = x + m * 9 - 4, Y = y - (n < 6 ? 48 : 28) - t * 12; shape([[X, Y], [X + 5, Y - 5, X, Y - 10]]); ink('255,226,200', 0.7 * Math.sin(Math.PI * t), 1.1); } } for (let n = 0; n < 10; n++) one(30 + n * 38, 262 + (n % 2) * 9, MAID, 4.6 + 1.6 * ramp(s, 0, 7));
    },
    carry({ now, s }) {
      yard(now, { gy: 170, day: 0.15, trees: [-300, -190, 130, 480, 590] }); womens(now, 176, 40, 130); box(286, 60, 200, 116, '#232d56', GOLD, 1, 1.5); haze(366, 130, 60, 60, 0.7, AHAS); for (const x of [300, 344, 388, 432]) S.column(x, 66, 176, 0.72); const t = ramp(s, 0.6, 6.4), f = (q) => [lerp(48, 268, q), 222 + Math.sin(q * Math.PI) * 14]; steps((q) => [f(q)[0], f(q)[1] + 18], t, MAID, 1, 0.05); const [x, y] = f(t); for (let k = 0; k < 4; k++) { const a = ramp(s, 1.2 + k * 0.7, 1.8 + k * 0.7), [u, v] = f(Math.max(0, t - 0.17 - k * 0.2)); fade(a, () => { if (k === 0) S.cup(3, u, v + 12, 1); else if (k === 1) necklace(u, v - 10, 0.8); else if (k === 2) robe(u, v + 16, 0.6, 'blue'); else S.jug(u, v + 12, 0.62); }); one(u, v + 24, FOLK, 3.6, a); } haze(x, y, 50, 44, 0.8, MAID); one(x, y, MAID, 9);
    },
    nightin({ now, s }) {
      const d = ramp(s, 4, 7); night(168, 0.75 * d); fade(1 - d, () => moon(200, 34, 1)); g.fillStyle = d > 0.5 ? '#3a3a58' : '#1c2650'; g.fillRect(L, 206, R - L, 400); womens(now, 210, 58, 104, 1); womens(now, 210, 342, 104, 1); box(140, 96, 120, 114, '#28325c', GOLD, 1, 1.6); S.crenels(141, 260, 96, GOLD, 13); for (const x of [156, 244]) S.column(x, 104, 210, 0.62); box(182, 142, 36, 68, d < 0.5 ? '#e0aa62' : '#6a4a4a', GOLD, 1, 1.5); king(200, 170, 6.5);
      const a = ramp(s, 0.4, 3), b = ramp(s, 4.8, 7.8), f = (q) => [lerp(58, 192, q), 236 - Math.max(0, q - 0.75) * 90], h = (q) => [lerp(208, 342, q), 236 - Math.max(0, 0.25 - q) * 90 + Math.max(0, q - 0.8) * -70]; steps((q) => [f(q)[0], f(q)[1] + 12], a, MAID, 1.1, 0.08); if (b > 0) steps((q) => [h(q)[0], h(q)[1] + 12], b, MAID, 1.1, 0.08); const [x, y] = b > 0 ? h(b) : f(a); haze(x, y, 40, 36, 0.8, MAID); one(x, y, MAID, 8); one(380, 236, AIDE, 7.5); one(20, 236, AIDE, 7.5);
    },
    nothing({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.8, 5.4); box(40, 196, 214, 8, '#6a4a2e', '255,226,158', 1, 1.3); for (const x of [50, 146, 244]) seg(x, 204, x, 222, '255,226,158', 1, 3); S.cup(3, 66, 196, 1.05); necklace(112, 166, 1); S.signet(160, 180, 0.7); S.jug(206, 196, 0.72); S.cup(4, 236, 196, 1); robe(330, 208, 0.9, 'blue'); // 桌上的东西一样没动，她空着手走过去
      const f = (q) => [lerp(26, 292, q), 246]; steps((q) => [f(q)[0], 266], t, ESTHER, 1.2, 0.05); haze(...f(t), 66, 54, 1); one(...f(t), ESTHER, 11); one(f(t)[0] + 30, 238, AIDE, 7.5); for (let n = 0; n < 12; n++) { const x = 6 + n * 35, a = ramp(t, (x - 26) / 300, (x + 40) / 300); one(x, 282, MAID, 3.4 + a * 1.4, 0.6 + 0.4 * a); }
    },
    before({ now, s, p, B }) {
      push(p.z, 200, 196, 1.6); hall({ cols: COLS }); cloth(70, 128, 42, 100, 'purple', now); cloth(272, 330, 42, 100, 'purple', now); throne(200, 214, 1.05); king(200, seatY(214, 1.05), 10); for (const x of [92, 308]) lampstand(x, 222, 76, now); const y = lerp(300, 248, p.come); haze(200, y, 90, 60, 1); one(200, y, ESTHER, 12); if (B.p.crown) { const t = p.crown; crown(lerp(136, 200, t), lerp(196, y - 15, t), 1.35, 1, 6); rings(200, y, ramp(s, 3, 5), now, GOLD, 4, 22); } else { steps((q) => [200, lerp(330, 258, q)], p.come, ESTHER, 1.2, 0.2); box(118, 197, 36, 7, '#7c2f3a', GOLD, 1, 1.1); crown(136, 196, 1.35, 1, 6); }
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, m = n >> 1; one(200 + e * (70 + m * 24), 252 + (m % 2) * 14, m % 3 ? MAID : AIDE, 5); }
    },
    feast({ now, s }) {
      hall({ FY: 186, cols: COLS }); haze(200, 120, 200, 100, 0.9); throne(158, 192, 0.8); king(158, seatY(192, 0.8), 8.6); throne(242, 192, 0.8, 'blue'); esther(242, seatY(192, 0.8), 9); for (let x = -390; x < 800; x += 28) one(x, 210, LORD, 4.4); box(L, 230, R - L, 8, '#6a4a2e', '255,226,158', 1, 1.4); for (let x = -396, n = 0; x < 800; x += 56, n++) { dish(x, 226, 0.8, n); S.cup([4, 2, 1][n % 3], x + 28, 230, 0.8); } // 礼物从王那里一件件发出去
      for (let n = 0; n < 12; n++) { const t = (now * 0.14 + n / 12) % 1, e = n % 2 ? 1 : -1, x = 200 + e * lerp(20, 250, t), y = lerp(250, 280, t); fade(Math.sin(Math.PI * Math.min(1, t * 1.1)) * ramp(s, 1, 3), () => { if (n % 3 === 0) { box(x - 9, y - 9, 18, 12, '#6a4a2e', '255,226,158', 1, 1.1); seg(x - 9, y - 4, x + 9, y - 4, '255,226,158', 1, 1); } else if (n % 3 === 1) S.cup(4, x, y + 4, 0.75); else letter(x, y, 0.8); one(x - e * 15, y, AIDE, 3.8); }); }
    },
    gateway({ now, s, p, B }) {
      night(180, 0.3); town(182, L, 50, 0.9, 0.6, 44); town(182, 350, R, 0.9, 0.6, 81); gate(200, 214, 1.18); box(262, 218, 66, 18, '#4b578a', GOLD, 1, 1.2); seg(262, 223, 328, 223, GOLD, 0.6, 0.8); const x = lerp(400, 294, p.sit), k = p.say; haze(x, 206, 54, 46, 0.9, MORD); mord(x, 206, 11); for (let n = 0; n < 5; n++) one(64 + n * 17, 236 + (n % 2) * 8, AIDE, 5); // 从门里望进去：她在宫里，还是照他的话不说
      esther(200, 172, lerp(7, 11, k)); if (B.p.say) { haze(200, 172, 60, 50, 0.9 * k); one(200, 172, JEW, 4, 0.9 * k); wave(284, 202, Math.PI * 1.1, now, MORD, k, 4, 78, 0.35); } else for (let n = 0; n < 9; n++) { const t = ramp(s, 0.4 + n * 0.3, 4 + n * 0.35) * (0.34 + n * 0.08); one(lerp(-20, 196, t), lerp(272, 222, t), MAID, 4.6); }
    },
    plot({ now, s }) {
      hall({ cols: [-360, -250, -140, -30, 430, 540, 650, 760] }); const t = ramp(s, 0.6, 4); box(240, 78, 92, 128, '#12182f', GOLD, 1, 2); box(230, 66, 112, 13, '#6a4a2e', GOLD, 1, 1.4); g.save(); g.beginPath(); g.rect(241, 79, 90, 126); g.clip(); haze(286, 150, 60, 70, 1, AHAS); g.restore(); couch(286, 204, 0.62, 'gold', 'purple'); king(278, 172, 8.5); for (const x of [226, 346]) { seg(x, 226, x, 118, '214,190,150', 1, 2.6); path([[x - 5, 120], [x, 100], [x + 5, 120]]); g.closePath(); fill('rgb(214,224,244)'); } // 门口的两个：光从橙变红，中间藏着一把短剑
      const c = [0, 1, 2].map((n) => Math.round(lerp([244, 168, 104][n], [226, 76, 66][n], t))).join(','); haze(130, 214, 90, 60, 1.1 * t, '200,50,50'); one(lerp(210, 154, t), 228, c, 8.6); one(lerp(46, 104, t), 206, c, 11); wave(154, 228, Math.PI, now, c, t, 3, 26, 0.5); wave(104, 206, 0, now, c, t, 3, 26, 0.5); at(130, 254, 1.57, () => fade(ramp(s, 3, 4.6), () => { path([[-4, -10], [-4, -38], [0, -50], [4, -38], [4, -10]]); g.closePath(); fill('#a3afd4'); ink('240,246,255', 1, 1.3); seg(0, -44, 0, -12, '90,104,150', 1, 1); shape([[-6, -8], [-6, -15, 0, -11], [6, -15, 6, -8], [0, -5, -6, -8]]); g.closePath(); fill('#a87c34'); ink('255,232,170', 1, 1.1); box(-3.4, -6, 6.8, 15, '#6a4a2e', GOLD, 1, 1.1); ell(0, 11, 5.5, 3.6); fill('#a87c34'); ink('255,232,170', 1, 1); }));
    },
    relay({ now, s }) {
      night(150, 0.2); g.fillStyle = '#1c2650'; g.fillRect(L, 206, R - L, 400); gate(70, 214, 0.72); box(146, 100, 112, 114, '#4a3450', GOLD, 1, 1.6); S.crenels(147, 258, 100, GOLD, 12); cloth(152, 176, 112, 82, 'blue', now); cloth(228, 252, 112, 82, 'blue', now); box(276, 86, 122, 128, '#2e2a4a', GOLD, 1, 1.6); S.crenels(277, 398, 86, GOLD, 12); throne(337, 212, 0.86); king(337, seatY(212, 0.86), 9); const a = ramp(s, 0.4, 2.8), b = ramp(s, 3.6, 6.4); mord(70, 238, 11); esther(202, 184, 10); // 一句话：先到王后那里，再到王那里；带着的始终是青绿
      wave(82, 236, -0.2, now, MORD, 1 - b, 4, 84, 0.35); wave(212, 182, -0.2, now, GOLD, b, 4, 92, 0.35); const f = (q) => [lerp(82, 188, q), lerp(234, 200, q) - Math.sin(q * Math.PI) * 14], h = (q) => [lerp(214, 318, q), lerp(192, 164, q) - Math.sin(q * Math.PI) * 20]; for (let q = 0.05; q < a; q += 0.09) { ell(...f(q), 2, 2); fill(`rgba(${MORD},0.9)`); } for (let q = 0.05; q < b; q += 0.09) { ell(...h(q), 2, 2); fill(`rgba(${MORD},0.9)`); } one(...(b > 0 ? h(b) : f(a)), MORD, 5); rings(337, seatY(212, 0.86), ramp(s, 6.2, 7.4), now, MORD, 3, 20);
    },
    posts({ now, s }) {
      night(206, 0.12); town(206, L, 40, 0.8, 0.4, 14); town(206, 350, R, 0.8, 0.4, 55); const t = ramp(s, 1.6, 4.6); for (const x of [150, 250]) { post(x, 232, 156, 1, 1.05); S.stones(x, 234, 1.2); one(x, 256, ENEMY, 8 * (1 - 0.3 * t), 1 - t); ring(x, 256, 8, PALE, 0.75 * t, 1.3); for (let n = 0; n < 4; n++) { const u = (now * 0.2 + n / 4) % 1; ell(x + Math.sin(u * 6 + n) * 5, 250 - u * 40, 1.6 + u * 3, 1.2 + u * 2); fill(`rgba(180,190,220,${0.35 * t * (1 - u)})`); } } crowd(18, -60, 460, 276, 288, FOLK, 0.7, 3, 22, now);
    },
    journal({ now, s }) {
      hall({ FY: 200, cols: COLS }); king(200, 58, 9.5); haze(200, 142, 200, 90, 0.8); const t = ramp(s, 0.3, 5.6); scroll(200, 140, 270, 108, { t, rows: 8 }); if (t < 1) { const n = t * 8, r = Math.min(7, Math.floor(n)); S.reed(316 - (n - r) * 226, 98 + r * 11.4, 0.62); } // 有一行带着青绿的光：末底改的事写在里头
      const k = ramp(s, 4.6, 6.6); g.fillStyle = `rgba(20,130,100,${0.32 * k})`; g.fillRect(84, 129, 232, 11); one(56, 134, MORD, 6, k); for (let n = 0; n < 7; n++) one(74 + n * 42, 244 + Math.abs(n - 3) * -4, n === 3 ? AIDE : LORD, 6.4);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
