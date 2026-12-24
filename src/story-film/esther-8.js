// 《以斯帖记》第 8 章故事版的画面：戒指换了手，旧信收不回来，再写一封新信；快马出去，书珊城欢呼。
// 光照第 1 章：以斯帖 = 金加王后的小冠，末底改 = 青绿，王 = 紫加直筒冠，犹大人 = 蓝白，送信的 = 橙，书记 = 淡蓝紫；哈曼留下的命令 = 暗红。
// 写信、盖印、贴告示这几刻和第 3 章同一个构图，只是吩咐的人从暗红换成青绿；戒指和马也是同一套。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, FOLK, HAMAN, JEW, LORD, MORD, RND } from './esther-1.js';
import { hung, royalHorse } from './esther-6.js';

export const BEATS = [
  { at: '赐给了王后以斯帖', set: 'house', dur: 7.5, p: {} },
  { at: '说明了他是她的什么人', set: 'kin', dur: 7.5, p: {} },
  { at: '王摘下他从哈曼那里收回来的戒指', set: 'ring', dur: 7.5, p: {} },
  { at: '俯伏在王的脚前', set: 'weep', dur: 7.5, p: { up: 0 } },
  { at: '王向以斯帖伸出金杖', set: 'weep', dur: 7, p: { up: 1 } },
  { at: '废除哈曼所定的那些信', set: 'revoke', dur: 7.5, p: {} },
  { at: '我怎么能看着灾祸落在我本族身上', set: 'evil', dur: 8, p: {} },
  { at: '奉王的名给犹大人写信', set: 'may', dur: 7, p: {} },
  { at: '是不能废除的', set: 'fixed', dur: 8, p: {} },
  { at: '照着末底改所吩咐的写信', set: 'scribes', dur: 8, p: {} },
  { at: '末底改奉王的名写', set: 'seal', dur: 7, p: {} },
  { at: '为自己的性命站起来', set: 'stand', dur: 8.5, p: {} },
  { at: '这事只在一天之内', set: 'oneday', dur: 7.5, p: {} },
  { at: '向所有的民族公开', set: 'posted', dur: 7.5, p: {} },
  { at: '骑王家快马的送信人', set: 'riders', dur: 8, p: {} },
  { at: '戴着一顶大金冠', set: 'robes', dur: 9, p: {} },
  { at: '犹大人有了光亮', set: 'lightup', dur: 8.5, p: {} },
  { at: '有筵席，有节日', set: 'feast', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.weep = { up: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const S = royalHorse(K), { box, bulla, calendar, cloth, courier, crowd, crown, cup, dish, dust, esther, fade, flame, gate, hall, haze, house, king, lampstand, land, letter, mord, mount, night, one, palaceFar, post, rings, robe, scepter, scroll, seatY, shape, signet, steps, stones, table, tablet, tears, throne, town, wave } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 卷起来、盖了印的信；c 印泥旁边的光 */
  const rolled = (x, y, k, c, a = 1) => fade(a, () => { haze(x, y, 90 * k, 44 * k, 0.9, c); at(x, y, 0, () => { g.scale(k, k); box(-70, -19, 140, 38, '#c9ac7c', '255,236,196', 1, 1.6); for (const e of [-70, 70]) { ell(e, 0, 9, 20); fill('#a0804e'); ink('255,236,196', 1, 1.4); ell(e, 0, 4.6, 10); ink('110,78,44', 0.8, 1); } }); bulla(x, y, 1.7 * k); });
  return {
    house({ now, s }) {
      night(196, 0.45); town(198, L, 40, 0.9, 0.6, 40); town(198, 360, R, 0.9, 0.6, 90); g.fillStyle = '#1c2650'; g.fillRect(L, 198, R - L, 400); const t = ramp(s, 1, 5.4); haze(230, 150, 150, 100, 1.1 * t); haze(230, 150, 130, 90, 0.8 * (1 - t), HAMAN); box(134, 98, 192, 112, '#4a3444', '236,190,130', 1, 1.7); box(122, 86, 216, 13, '#6a4a2e', GOLD, 1, 1.3); for (let n = 0; n < 5; n++) box(150 + n * 34, 116, 16, 15, t * 5 > n ? '#ffdc8c' : '#1a1428', GOLD, 1, 1); box(214, 152, 32, 58, t > 0.7 ? '#d8944c' : '#120f20', GOLD, 1, 1.4); post(84, 206, 170, 1, 0.9); stones(84, 208, 0.9); king(60, 254, 10.6); wave(76, 250, -0.2, now, AHAS, 1 - ramp(s, 4, 5.4), 4, 90, 0.4); const x = lerp(330, 230, t), y = lerp(258, 236, t); steps((q) => [lerp(360, 230, q), lerp(272, 252, q)], t, GOLD, 1, 0.12); esther(x, y, 11);
    },
    kin({ now, s }) {
      hall({ cols: COLS }); throne(200, 200, 0.94); king(200, seatY(200, 0.94), 10); esther(120, 220, 11); const t = ramp(s, 0.4, 3.2), k = ramp(s, 3.2, 6), x = lerp(430, 280, t), y = lerp(250, 220, t); steps((q) => [lerp(440, 280, q), lerp(266, 236, q)], t, MORD, 1, 0.09); haze(x, y, 56, 46, 1, MORD); mord(x, y, 11.6); wave(134, 212, -0.5, now, GOLD, ramp(s, 2.6, 3.4), 3, 70, 0.4); // 两个人的光之间牵出同一族的蓝白
      if (k > 0) { const P = []; for (let q = 0; q <= 1.001; q += 0.05) { const u = q < 0.5 ? Math.min(q, k * 0.5) : Math.max(q, 1 - k * 0.5); P.push([lerp(138, 262, u), 240 + Math.sin(u * Math.PI) * 18]); } for (let n = 0; n <= 14; n++) { const q = n / 14; if (Math.min(q, 1 - q) <= k * 0.51) one(lerp(134, 266, q), 236 + Math.sin(q * Math.PI) * 24, JEW, 4); } }
    },
    ring({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 1, 4.2); king(84, 190, 14); haze(84, 190, 60, 50, 0.8, AHAS); haze(318, 190, 70, 60, 1, MORD); mord(318, 190, 15); const x = lerp(122, 252, t), y = 180 - Math.sin(t * Math.PI) * 50; haze(x, y, 60, 50, 1); signet(x, y, 1.15, lerp(0, -0.3, Math.sin(t * Math.PI))); const k = ramp(s, 4.6, 6.8); fade(k, () => { box(272, 236, 76, 34, '#4a3444', '236,190,130', 1, 1.3); box(266, 230, 88, 7, '#6a4a2e', GOLD, 1, 1); for (let n = 0; n < 3; n++) box(280 + n * 22, 246, 9, 9, '#ffdc8c', GOLD, 1, 0.8); esther(214, 252, 9.6); wave(228, 250, 0, now, GOLD, 1, 3, 40, 0.4); });
    },
    weep({ now, s, p, B }) {
      hall({ cols: COLS }); throne(268, 210, 1.1); king(268, seatY(210, 1.1), 11.6); const up = p.up, x = lerp(158, 164, up), y = lerp(250, 206, up); if (up > 0.02) { scepter(252, 146, lerp(12, 56, up), -Math.PI * 0.62, 1); rings(188, 178, B.p.up ? ramp(s, 3.4, 5) : 0, now, GOLD, 3, 14); } haze(x, y, lerp(44, 80, up), lerp(36, 66, up), 0.9); esther(x, y, lerp(12, 13, up), lerp(0.85, 1, up)); fade(1 - up, () => { tears(x - 5, y + 10, 292, now, ramp(s, 0.4, 1.6)); tears(x + 6, y + 10, 292, now + 0.5, ramp(s, 0.8, 2)); for (let n = 0; n < 4; n++) { const a = ramp(s, 1 + n, 2 + n) * (1 - up); ell(x - 18 + n * 12, 276 + (n % 2) * 7, 9 * a, 2.6 * a); ink('190,214,255', 0.9 * a, 1.2); } shape([[x - 16, y + 14], [x, y + 19, x + 16, y + 14]]); ink(GOLD, 0.9, 1.5); }); if (!B.p.up) { const t = ramp(s, 2.6, 5.6); fade(t * (1 - up), () => { rolled(106, 104, 0.92, HAMAN); }); }
    },
    revoke({ now, s }) {
      sky(1); g.fillStyle = '#141d40'; g.fillRect(L, 128, R - L, 500); land(now, { shade: 1, lit: 0.8 }); palaceFar(200, 128, 0.6, now, 1); haze(200, 112, 40, 34, 1); esther(200, 114, 8); const t = ramp(s, 1.4, 6), L0 = [[60, 176], [128, 214], [196, 176], [270, 212], [340, 178], [92, 258], [236, 258], [326, 262], [-60, 200], [460, 200], [-140, 250], [540, 250], [-250, 200], [640, 210]]; L0.forEach(([x, y], n) => { const q = cl(t * 1.5 - n * 0.05) * 0.55, X = lerp(x, 200, q), Y = lerp(y, 128, q) - Math.sin(q * Math.PI) * 10; haze(X, Y, 26, 20, 0.8, HAMAN); letter(X, Y, 1, -0.1); }); wave(200, 118, Math.PI / 2, now, GOLD, 1, 4, 130, 1.2); // 她求的是把发出去的信都收回来
    },
    evil({ now, s }) {
      sky(1); const t = ramp(s, 0.6, 6); g.fillStyle = '#141d40'; g.fillRect(L, 130, R - L, 500); K.hills(130, L, R, 0.8); for (let n = 0; n < 54; n++) { const x = -180 + (n % 18) * 42 + RND[n] * 14, y = 158 + Math.floor(n / 18) * 26 + RND[n + 40] * 8; if (n % 4 === 1) house(x - 15, y + 5, 20, 16, 1 - 0.8 * t); one(x, y, JEW, 5.4, 1 - 0.5 * cl(t * 1.5 - Math.floor(n / 18) * 0.25)); } const y0 = lerp(30, 226, t), q = g.createLinearGradient(0, y0 - 190, 0, y0); q.addColorStop(0, 'rgba(120,14,30,0)'); q.addColorStop(1, 'rgba(190,30,44,0.55)'); const P = [[R, -200], [L, -200]]; for (let x = L; x <= R; x += 12) P.push([x, y0 + Math.sin(x * 0.04 + now) * 6 + Math.sin(x * 0.013 - now) * 8]); path(P); g.closePath(); fill(q); haze(200, 262, 70, 50, 1.1); esther(200, 262, 13); tears(192, 276, 300, now, 0.9); tears(208, 276, 300, now + 0.6, 0.9); // 灾祸从上面压下来，她在底下看着
    },
    may({ now, s }) {
      hall({ cols: COLS }); throne(200, 196, 0.92); king(200, seatY(196, 0.92), 10); wave(200, 142, Math.PI / 2, now, AHAS, 1 - ramp(s, 2.6, 4), 4, 90, 0.9); esther(84, 206, 11); mord(316, 206, 11); haze(316, 206, 50, 42, 0.8, MORD); const t = ramp(s, 1.6, 5.4); table(200, 280, 230, 22); scroll(170, 238, 150, 40, { t: 0.02, open: lerp(0.08, 1, t), rows: 3 }); at(284, lerp(190, 246, ramp(s, 3, 5)), 0, () => signet(0, 0, 0.8, 0)); S.reed(lerp(290, 216, ramp(s, 3.6, 5.6)), 226, 0.7);
    },
    fixed({ now, s }) {
      hall({ FY: 216, cols: COLS }); const w = s < 4 ? Math.sin(s * 9) * 3 * ramp(s, 0.6, 1.4) * (1 - ramp(s, 3, 4)) : 0; rolled(200 + w, 104, 1.05, HAMAN); // 两个人一左一右来拆，印拆不开；于是在底下再放一封新的
      const u = ramp(s, 0, 1) * (1 - ramp(s, 3, 4.4)); const t = ramp(s, 3.8, 6.4); rolled(200, lerp(330, 196, t), 1.05, MORD, t); mord(lerp(70, 88 + w, u), lerp(250, 106, u), 10); esther(lerp(330, 312 + w, u), lerp(250, 108, u), 10);
    },
    scribes({ now, s }) {
      hall({ FY: 186, cols: COLS }); haze(200, 74, 60, 50, 1, MORD); mord(200, 74, 12); for (let n = 0; n < 6; n++) { const X = 122 + (n % 3) * 134, Y = n < 3 ? 176 : 242; for (let m = 0; m < 15; m++) { const q = (now * 0.06 + m / 15) % 1, u = lerp(200, X, q ** 0.8), v = lerp(88, Y - 9, q); ell(u, v, 1.7, 1.7); fill(`rgba(${MORD},${0.95 * Math.min(1, q * 8) * ramp(s, 0.2, 1.6)})`); } } const t = ramp(s, 0.6, 7.2); calendar(66, 72, 0.44, { upto: 82, mark: [3, 23], c: MORD, now }); for (let n = 0; n < 6; n++) { const x = 66 + (n % 3) * 134, y = n < 3 ? 170 : 236; box(x - 46, y + 20, 92, 6, '#6a4a2e', GOLD, 1, 1.1); if (n % 3 === 1) tablet(x, y - 2, 0.62, { frac: t, rows: 5, seed: n + 3 }); else scroll(x, y, 72, 36, { t, rows: 3, kind: n % 3 === 0 ? 0 : 2 }); one(x + 56, y + 6, n === 3 ? JEW : LORD, 6.4); S.reed(x + lerp(24, -14, (t * 3) % 1), y - 4 + Math.floor(t * 2.99) * 8, 0.36); }
    },
    seal({ now, s }) {
      hall({ FY: 210, cols: COLS }); const t = ramp(s, 1.4, 2.4) - ramp(s, 3.2, 4.8), done = s > 2.3; haze(200, 170, 180, 100, 0.8, MORD); at(200, 192, 0, () => { box(-120, -26, 240, 52, '#c9ac7c', '255,236,196', 1, 1.8); for (const e of [-120, 120]) { ell(e, 0, 13, 27); fill('#a0804e'); ink('255,236,196', 1, 1.6); ell(e, 0, 7, 15); ink('110,78,44', 0.8, 1.1); } for (const e of [-3, 3]) seg(e, -26, e, 26, '96,150,232', 1, 3); }); shape([[170, 184], [178, 162, 204, 165], [234, 166, 231, 194], [230, 220, 202, 219], [166, 222, 170, 184]]); g.closePath(); fill('#8a7356'); ink('255,206,150', 1, 2); if (done) { ell(200, 192, 21, 18); fill('#5e4c38'); ink('255,226,158', 1, 1.6); S.star8(200, 192, 13); } signet(200, lerp(76, 146, t), 1.7, Math.PI); haze(286, lerp(64, 118, t), 50, 44, 0.9, MORD); mord(286, lerp(64, 118, t), 12); king(92, 76, 9);
    },
    stand({ now, s }) {
      night(150, 0.2); town(152, 60, 340, 1, 0.9, 40); g.fillStyle = '#1c2650'; g.fillRect(L, 152, R - L, 400); const t = ramp(s, 0.4, 4), k = ramp(s, 4, 7.4); for (let n = 0; n < 44; n++) { const a = n * 2.4, r = Math.sqrt((n + 0.5) / 44), X = 200 + Math.cos(a) * r * 96, Y = 222 + Math.sin(a) * r * 36; one(lerp(200 + (X - 200) * 3.4, X, t), lerp(Y + 20, Y, t), JEW, 5.2, 0.45 + 0.55 * t); } // 散着的聚成一处；攻过来的停在外面
      haze(200, 222, 150 * t, 80 * t, 0.9, JEW); for (let n = 0; n < 26; n++) { const a = (n / 26) * Math.PI * 2; one(200 + Math.cos(a) * 116, 224 + Math.sin(a) * 50, JEW, 6.4, ramp(t, 0.6, 1)); } for (const e of [-1, 1]) for (let n = 0; n < 12; n++) { const x = 200 + e * (lerp(280, 146, k) + (n % 3) * 24 + Math.floor(n / 3) * 5), y = 186 + Math.floor(n / 3) * 28 + (n % 3) * 6; one(x, y, '226,112,92', 5.4); at(x - e * 8, y + 6, -e * 0.5, () => S.spear(0, 0, 24, 0.9)); } mord(200, 128, 10); wave(200, 134, Math.PI / 2, now, MORD, 1, 3, 50, 0.9);
    },
    oneday({ now, s }) {
      hall({ FY: 236, cols: COLS }); const t = ramp(s, 0.4, 4.6); calendar(200, 110, 1.4, { upto: lerp(82, 342, t), mark: t >= 0.99 ? [12, 13] : null, c: HAMAN, now }); const k = ramp(s, 4.8, 6.6), u = 200 + (-85 + 12 * 6.5) * 1.4, v = 110 + (-49.5 + 99) * 1.4; if (k > 0) ring(u, v, lerp(26, 12, k), MORD, k, 3.4); mord(92, 268, 9); for (let n = 0; n < 9; n++) one(130 + n * 24, 268 + (n % 2) * 7, JEW, 5, 0.6 + 0.4 * k);
    },
    posted({ now, s }) {
      night(176, 0.4); town(178, L, 40, 0.9, 0.6, 24); town(178, 366, R, 0.9, 0.6, 62); box(50, 86, 300, 124, '#584448', '236,206,166', 1, 1.4); S.crenels(51, 350, 86, GOLD, 14); for (let v = 98; v < 210; v += 9) seg(50, v, 350, v, '236,206,166', 0.2, 0.6); const t = ramp(s, 0.4, 3); fade(0.62, () => { haze(128, 146, 80, 60, 0.6, HAMAN); scroll(128, 146, 116, 76, { rows: 6 }); bulla(128, 188, 0.9); }); haze(268, 146, 90, 66, 1 * t, MORD); at(0, lerp(-70, 0, t), 0, () => { scroll(268, 146, 128, 80, { rows: 6 }); bulla(268, 190, 1.1); }); for (let n = 0; n < 36; n++) { const e = n % 2 ? 1 : -1, j = n % 3 === 0, u = ramp(s, 1 + RND[n] * 1.5, 3.6 + RND[n] * 2), x = 250 + (RND[n + 30] - 0.5) * 230; one(lerp(x + e * 240, x, u), 226 + RND[n + 60] * 52, j ? JEW : FOLK, j ? 5.4 : 4.4); } // 旧告示还贴着，新告示贴在旁边
    },
    riders({ now, s }) {
      night(150, 0.6); gate(200, 176, 0.86); g.fillStyle = '#3a3a58'; g.fillRect(L, 176, R - L, 400); for (const e of [-1, 0, 1]) { shape([[200, 176], [200 + e * 60, 214, 200 + e * 330, e ? 262 : 330]]); ink('206,180,140', 0.35, 22); } const t = ramp(s, 0, 7.4); [[1, 214, 0.74, 0, 152], [-1, 230, 0.86, 0.06, 140], [1, 262, 1, 0.16, 84], [-1, 288, 1.12, 0.24, 96]].forEach(([d, y, k, o, far]) => { const u = cl(t * 1.24 - o), x = 200 + d * lerp(30, far, u); if (u <= 0) return; dust(x, y, k, now, d); haze(x, y - 40 * k, 40, 34, 0.7, MORD); courier(x, y, k * lerp(0.6, 1, u), now, d, AIDE, 1, ['#6f7cab', '244,246,255', '96,224,184'], 12); }); mord(200, 168, 7);
    },
    robes({ now, s }) {
      night(180, 0.75); town(182, L, 40, 0.9, 0.9, 44); town(182, 360, R, 0.9, 0.9, 81); gate(200, 206, 1.16); const t = ramp(s, 0.3, 3.6), y = lerp(196, 240, t), k = ramp(s, 3, 6); haze(200, y, 60 + 60 * k, 50 + 40 * k, 1.1, MORD); fade(ramp(s, 1.4, 3.4), () => { const H = hung(K, S); H(48, 258, 0.86, 'blue'); H(118, 262, 0.72, 'white'); H(296, 260, 1, 'purple'); }); mord(200, y, lerp(8, 15, t)); at(200, y - lerp(8, 15, t) - 9, 0, () => fade(k, () => { ell(0, 0, 21, 6); ink('110,74,30', 1, 6); ell(0, 0, 21, 6); ink('255,220,140', 1, 3.6); })); for (let n = 0; n < 30; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (52 + (n >> 1) * 17), j = Math.abs(Math.sin(now * 4 + n * 1.3)) * 9 * k; one(x, 282 - (n % 3) * 5 - j, FOLK, 5); if (n % 4 === 0) wave(x, 270 - j, -Math.PI / 2, now + n, FOLK, 0.8 * k, 2, 34, 0.5); }
    },
    lightup({ now, s }) {
      sky(1); const t = ramp(s, 0.4, 7); g.fillStyle = '#141d40'; g.fillRect(L, 110, R - L, 500); K.hills(110, L, R, 0.8); [[56, 160], [150, 150], [250, 156], [344, 150], [100, 208], [206, 204], [306, 210], [44, 262], [150, 266], [262, 264], [360, 262], [-60, 180], [460, 190], [-150, 240], [560, 250], [-260, 180], [670, 190]].forEach(([x, y], n) => { const a = ramp(s, 0.4 + n * 0.34, 1.6 + n * 0.34), k = 0.8 + (y - 150) / 260; haze(x, y - 6, 60 * k, 44 * k, 1.1 * a, '255,226,160'); house(x, y, 40 * k, 30 * k, 0.12 + 0.88 * a); for (let m = 0; m < 3; m++) one(x + (26 + m * 10) * k, y + 5 * k - Math.abs(Math.sin(now * 3 + m + n)) * 5 * a, JEW, (5 - m * 0.9) * k, 0.35 + 0.65 * a); if (a > 0) { ell(x - 26 * k, y + 5 * k, 6 * k, 2.4 * k); fill('#8a5f3a'); ink('250,214,160', a, 1); flame(x - 26 * k, y + 3 * k, 13 * k * a, now + n); } });
    },
    feast({ now, s }) {
      night(140, 0.4); town(142, L, R, 0.95, 1, 40); g.fillStyle = '#1c2650'; g.fillRect(L, 142, R - L, 400); table(200, 234, 300, 26); for (let n = 0; n < 7; n++) { const x = 68 + n * 44; if (n % 2) dish(x, 204, 0.9, n); else cup([1, 2, 4, 3][n >> 1], x, 208, 0.85, 'gold', n < 6 ? 1 : 0); } for (let n = 0; n < 22; n++) { const x = 64 + (n % 11) * 27, y = n < 11 ? 172 : 254; one(x, y - Math.abs(Math.sin(now * 3 + n)) * 5, JEW, 5.6); } haze(200, 214, 200, 70, 0.7, JEW); const t = ramp(s, 1.4, 7.6); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, u = cl(t * 1.7 - n * 0.05), x = lerp(200 + e * (230 + n * 9), 200 + e * (20 + (n >> 1) * 21), u), y = lerp(250, 280, u) + (n % 3) * 3; one(x, y, FOLK, 5, 1 - u); if (u > 0) one(x, y, JEW, 5, u); } // 外族的人走过来，走到一起时光变成蓝白
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
