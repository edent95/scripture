// 《以斯帖记》第 5 章故事版的画面：金杖伸出来，第一次筵席，哈曼的得意和怒气，五十肘高的木头。
// 光照第 1 章：以斯帖 = 金加王后的小冠，王 = 紫加直筒冠，哈曼 = 暗红，末底改 = 青绿，细利斯和哈曼的朋友 = 赭红，报信的 = 橙。
// 木头只是一根立起来的高木杆，不画十字，也不画人在上面。哈曼的家在 hamanHouse(K)，后面几章接着用。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, ESTHER, FOLK, HAMAN, HOUSE, LORD, MORD, RND } from './esther-1.js';
import { innerCourt } from './esther-4.js';

/** 哈曼的家：富人的厅，木柱（没有公牛柱头），矮桌，挂毯；细利斯是最靠近他的那一点 */
export function hamanHouse(K) {
  const { ell, fill, g, seg } = K;
  const S = innerCourt(K), { box, cloth, haman, lampstand, one, table } = S;
  const home = (now, { day = 0, table: tb = 1 } = {}) => { S.night(120, day); g.fillStyle = '#2a2036'; g.fillRect(L, 34, R - L, 500); box(L, 20, R - L, 14, '#4b3628', GOLD, 0.9, 1.2); for (let x = L; x < R; x += 26) { ell(x, 27, 3, 3); fill('#8a6040'); } g.fillStyle = '#33283e'; g.fillRect(L, 212, R - L, 300); seg(L, 212, R, 212, GOLD, 0.9, 1.4); for (const x of [-330, -170, 24, 376, 560, 720]) { box(x - 5, 34, 10, 172, '#6a4a2e', '236,190,130', 0.9, 1.1); box(x - 10, 34, 20, 7, '#8a6040', '236,190,130', 0.9, 1); box(x - 9, 204, 18, 9, '#4b578a', PALE, 0.8, 1); } cloth(L, 6, 46, 96, 'red', now); cloth(394, R, 46, 96, 'red', now); if (tb) { table(200, 262, 150, 22); S.cup(2, 160, 240, 0.7); S.cup(2, 240, 240, 0.7); S.dish(200, 236, 0.8, 1); } };
  /** 围坐的朋友；n 几个 */
  const friends = (a = 1, n = 6) => { for (let m = 0; m < n; m++) { const e = m % 2 ? 1 : -1, q = m >> 1; one(200 + e * (108 + q * 26), 236 + q * 16, HOUSE, 6.4, a); } };
  const zeresh = (x, y, a = 1) => { one(x, y, HOUSE, 9, a); S.fade(a, () => { for (let n = 0; n < 7; n++) { const u = Math.PI * (0.12 + n * 0.127); ell(x + Math.cos(u) * 14, y + Math.sin(u) * 12, 1.7, 1.7); fill('#ffe29e'); } }); };
  return { ...S, friends, haman, home, lampstand, zeresh };
}

export const BEATS = [
  { at: '以斯帖穿上王后的朝服', set: 'dress', dur: 7, p: {} },
  { at: '王正坐在殿里他的王位上', set: 'yard', dur: 6.5, p: { near: 0, rod: 0 } },
  { at: '把手里的金杖向她伸出来', set: 'yard', dur: 8, p: { near: 1, rod: 1, z: 1 } },
  { at: '就是王国的一半，也要给你', set: 'half', dur: 7.5, p: {} },
  { at: '今天来赴我为王预备的筵席', set: 'invite', dur: 7, p: {} },
  { at: '叫哈曼快来', set: 'hurry', dur: 7.5, p: {} },
  { at: '王又问以斯帖要什么', set: 'wine', dur: 7.5, p: {} },
  { at: '再来赴一次筵席', set: 'again', dur: 8, p: {} },
  { at: '心里欢喜快乐', set: 'glad', dur: 7, p: {} },
  { at: '不站起来，也不动一动', set: 'still', dur: 8, p: {} },
  { at: '把他的朋友和他的妻子细利斯请来', set: 'home', dur: 7, p: {} },
  { at: '把他抬高在首领和王的臣仆之上', set: 'boast', dur: 8.5, p: {} },
  { at: '没有叫别人和王一起去', set: 'onlyme', dur: 7, p: {} },
  { at: '这一切对我都不值什么', set: 'nothing', dur: 8, p: {} },
  { at: '高五十肘', set: 'tall', dur: 7.5, p: {} },
  { at: '他们叫他明天早晨去对王说', set: 'morning', dur: 8, p: {} },
  { at: '就叫人做了那根木头', set: 'made', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.yard = { near: 0, rod: 0, z: 0 };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, dawn, ell, fill, hills, ink, moon, path, ring, seg, sky } = K;
  const S = hamanHouse(K), { box, cloth, couch, court, crowd, crown, cup, dish, esther, fade, friends, gate, hall, haman, haze, home, king, lampstand, land, mord, night, one, post, rings, robe, scepter, seatY, shape, steps, stones, table, throne, town, wave, zeresh } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 王后宫里的筵席：三张榻，王在中间，以斯帖在左，哈曼在右 */
  const feast = (now, { x = 200, k = 1, full = 1, a = 1, hx = 0 } = {}) => at(x, 0, 0, () => { g.translate(0, 214 * (1 - k)); g.scale(k, k); couch(-120, 226, 0.86, 'gold', 'blue'); couch(120, 226, 0.86, 'gold', 'red', -1); couch(0, 208, 0.98, 'gold', 'purple'); table(0, 268, 190, 26); cup(0, -70, 242, 0.8, 'gold', full); dish(-34, 238, 0.9, 1); cup(4, 6, 242, 0.95, 'gold', full); dish(46, 238, 0.9, 0); cup(2, 78, 242, 0.8, 'gold', full); if (a > 0) { king(0, 164, 10, a); esther(-122, 188, 9, a); haman(122 + hx, 188, 9, a); } });
  /** 脸上的高兴：小光点一颗颗往上冒 */
  const joy = (x, y, now, a, w = 60) => { for (let n = 0; n < 14; n++) { const u = (now * (0.25 + RND[n] * 0.15) + RND[n + 30]) % 1; ell(x + (RND[n + 70] - 0.5) * w, y - 14 - u * 46, 2 * (1 - u) + 0.6, 2 * (1 - u) + 0.6); fill(`rgba(255,196,150,${0.95 * a * Math.sin(Math.PI * u)})`); } };
  return {
    dress({ now, s }) {
      hall({ cols: COLS }); cloth(66, 118, 36, 150, 'blue', now); cloth(282, 334, 36, 150, 'blue', now); lampstand(110, 206, 84, now, 1); const t = ramp(s, 1, 4.6); // 朝服从箱子里提起来，挂在她旁边；紫光也围到她身上
      box(236, 196, 74, 30, '#6a4a2e', GOLD, 1, 1.4); g.save(); g.beginPath(); g.rect(L, -100, R - L, 297); g.clip(); robe(273, lerp(300, 196, t), 1.3, 'purple'); g.restore(); seg(236, 196, 310, 196, GOLD, 1, 2); haze(164, 206, 90 * t, 70 * t, 0.9, AHAS); ring(164, 206, 24, '190,150,232', ramp(s, 4, 6), 2.6); haze(164, 206, 50, 50, 1); esther(164, 206, lerp(9, 14, t)); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) one(200 + e * (70 + n * 30), 252 + n * 6, '255,214,224', 5.4);
    },
    yard({ now, s, p, B }) {
      push(p.z, 203, 190, 1.75); const rod = p.rod; court(now, { open: B.p.rod ? 1 : ramp(s, 0.2, 2.4), day: 0.7 }); const y = lerp(lerp(292, 262, ramp(s, 1, 3.6)), 236, B.p.rod ? ramp(s, 3, 5.4) : 0), Y = B.p.rod ? lerp(262, 236, ramp(s, 3, 5.4)) : y; steps((q) => [200, lerp(300, Y + 16, q)], 1, ESTHER, 1.1, 0.16); if (rod > 0.02) { scepter(208, 126, lerp(16, 58, rod), Math.PI * 0.98, 1); } haze(200, Y, lerp(50, 80, rod), lerp(44, 60, rod), 1); esther(200, Y, 12); const k = B.p.rod ? ramp(s, 5.2, 7) : 0; if (k > 0) rings(204, 194, k, now, GOLD, 3, 16); if (!B.p.rod) for (const e of [-1, 1]) { const u = ramp(s, 3, 5); haze(200 + e * 100, 214, 40, 30, 0.7 * u, HAMAN); }
    },
    half({ now, s }) {
      sky(1); const t = ramp(s, 1, 4.6); land(now, { lit: 1 }); haze(350, 215, 180, 120, 1.3 * t); haze(420, 215, 180, 120, t); seg(200, 128, 200, 300, GOLD, 0.95 * t, 2); throne(120, 126, 0.7); king(120, seatY(126, 0.7), 8); wave(134, 74, 0, now, AHAS, 1, 4, 110, 0.4); haze(290, 86, 60, 50, 1); esther(290, 88, 12); // 地的右边一半亮成她的颜色
      for (let n = 0; n < 9; n++) { const u = (now * 0.2 + n / 9) % 1; ell(lerp(230 + n * 24, 290, u), lerp(210, 104, u), 2, 2); fill(`rgba(${GOLD},${0.85 * t * Math.sin(Math.PI * u)})`); }
    },
    invite({ now, s }) {
      hall({ cols: COLS }); throne(112, 214, 0.96); king(112, seatY(214, 0.96), 9.6); esther(292, 200, 12); wave(276, 194, Math.PI, now, GOLD, 1, 4, 110, 0.4); const t = ramp(s, 0.8, 5.4); table(204, 284, 280, 28); [[84, 0], [122, 1], [160, 2], [204, 0], [246, 1], [284, 0], [322, 2]].forEach(([x, n], m) => { const a = cl(t * 7 - m); fade(a, () => at(x, 256 - 20 * (1 - a), 0, () => (m % 2 ? dish(0, -4, 0.95, n) : cup([0, 1, 4, 2][m >> 1], 0, 0, 0.95)))); });
    },
    hurry({ now, s }) {
      hall({ cols: COLS }); feast(now, { k: 0.86, x: 150, a: 0 }); king(150, 172, 9); esther(46, 192, 8); const t = ramp(s, 0.6, 5), x = lerp(430, 254, t), y = lerp(236, 192, ramp(s, 3.4, 5)); one(lerp(400, 300, t), 262, AIDE, 7, 1 - ramp(s, 5, 6)); steps((q) => [lerp(430, 270, q), 250], t, HAMAN, 1.1, 0.08); S.dust(x + 14, 246, 0.6 * (1 - ramp(s, 4, 5)) + 0.01, now, -1); haze(x, y, 40, 36, 0.8, HAMAN); haman(x, y, 10); wave(166, 168, 0.2, now, AHAS, 1 - ramp(s, 2.4, 4), 3, 80, 0.4);
    },
    wine({ now, s }) {
      hall({ cols: COLS }); cloth(44, 88, 30, 84, 'purple', now); cloth(312, 356, 30, 84, 'purple', now); feast(now, {}); wave(186, 160, Math.PI - 0.25, now, AHAS, 1, 3, 66, 0.4); // 酒壶一轮轮倒；她的光里有一句话，还没有说
      const t = ramp(s, 0.4, 5.4), n = Math.min(2, Math.floor(t * 3)), X = [130, 206, 278][n], q = (t * 3) % 1; if (t < 1) { S.jug(X - 48, 214, 0.7, 1.15 * Math.sin(Math.PI * Math.min(1, q * 1.2)), 'gold'); one(X - 66, 214, AIDE, 5.4); } const k = ramp(s, 4, 6.6); haze(78, 188, 60, 50, 1.2 * k); for (let n = 0; n < 16; n++) { const q = (now * 0.22 + RND[n]) % 1, a = RND[n + 40] * 6.28, d = 16 + q * 34; ell(78 + Math.cos(a) * d, 188 + Math.sin(a) * d * 0.8, 1.9 * (1 - q) + 0.5, 1.9 * (1 - q) + 0.5); fill(`rgba(255,240,200,${0.95 * k * Math.sin(Math.PI * q)})`); }
    },
    again({ now, s }) {
      // 今天的席散了，杯子空了；月亮走过去，天亮，席又摆上，三个人又坐下
      const t = ramp(s, 0.6, 5.4), d = ramp(s, 4.8, 7); sky(1 - 0.5 * d); dawn(0.9 * d); hills(136, L, R, 0.8); g.fillStyle = '#28305a'; g.fillRect(L, 136, R - L, 500); moon(lerp(40, 380, t), 84 - Math.sin(t * Math.PI) * 50, 1 - d); if (d > 0) { haze(60, 134, 110, 60, 1.3 * d, '255,190,130'); g.save(); g.beginPath(); g.rect(L, -100, R - L, 236); g.clip(); ell(60, lerp(154, 122, d), 14, 14); fill('#ffe29e'); g.restore(); }
      const out = ramp(s, 0.2, 1.4), inn = ramp(s, 5, 7), a = Math.max(1 - out, inn), q = 1 - a; fade(0.45 + 0.55 * a, () => feast(now, { full: a, a: 0 })); fade(a, () => { king(200 + 60 * q, 164 - 20 * q, 10); esther(78 - 90 * q, 188, 9); haman(322 + 90 * q, 188, 9); });
    },
    glad({ now, s }) {
      night(180, 0.55); town(182, L, 60, 0.9, 0.7, 44); town(182, 350, R, 0.9, 0.7, 81); gate(230, 206, 1.12); const t = ramp(s, 0.2, 5), x = lerp(230, 120, t), y = lerp(196, 246, t) - Math.abs(Math.sin(now * 4)) * 5; steps((q) => [lerp(230, 120, q), lerp(212, 262, q)], t, HAMAN, 1.1, 0.1); haze(x, y, lerp(40, 90, t), lerp(40, 70, t), 1, HAMAN); haman(x, y, lerp(9, 14, t)); joy(x, y, now, t, 80); for (let n = 0; n < 5; n++) one(300 + n * 24, 262 + (n % 2) * 9, AIDE, 5.4);
    },
    still({ now, s }) {
      night(180, 0.5); town(182, L, 30, 0.9, 0.7, 44); town(182, 370, R, 0.9, 0.7, 81); gate(250, 206, 1); box(288, 226, 66, 18, '#4b578a', GOLD, 1, 1.2); mord(320, 210, 13); haze(320, 210, 70, 56, 0.9, MORD); for (let n = 0; n < 5; n++) { const y = lerp(238, 262, ramp(s, 0.6 + n * 0.2, 1.8 + n * 0.2)); one(180 + n * 24, y, AIDE, 5.8); shape([[172 + n * 24, y + 9], [180 + n * 24, y + 12, 188 + n * 24, y + 9]]); ink(AIDE, 0.7, 1.2); } const t = ramp(s, 2.4, 6.6), x = 96; haze(x, 226, 60 + 90 * t, 50 + 70 * t, 1, HAMAN); joy(x, 226, now, 1 - ramp(s, 1.6, 3), 80); if (t > 0) { for (let n = 0; n < 7; n++) S.flame(x - 24 + n * 8, 222 + Math.abs(n - 3) * 4, (22 + 20 * Math.sin(n * 1.9 + 1) ** 2) * t, now + n); } haman(x, 226, 14); if (t > 0) wave(116, 222, 0, now, HAMAN, t, 4, 160, 0.28);
    },
    home({ now, s }) {
      home(now); const t = ramp(s, 0.3, 2.6), k = 1 - ramp(s, 1.4, 4); haze(200, 176, 70, 60, 1, HAMAN); for (let n = 0; n < 5; n++) if (k > 0.05) S.flame(184 + n * 8, 172, 24 * k, now + n); haman(200, lerp(120, 178, t), 13); ring(200, 178, 20, '236,190,130', ramp(s, 2, 3.6), 2.4); // 怒气收进一个圈里
      const u = ramp(s, 2.4, 6); for (let m = 0; m < 6; m++) { const e = m % 2 ? 1 : -1, q = m >> 1, X = 200 + e * (108 + q * 26), Y = 236 + q * 16; one(lerp(200 + e * 300, X, u), Y, HOUSE, 6.4, u); steps((v) => [lerp(200 + e * 300, X, v), Y + 11], u, HOUSE, 0.8, 0.09); } zeresh(lerp(420, 262, u), 196, u); lampstand(56, 212, 90, now, 1); lampstand(344, 212, 90, now, 1);
    },
    boast({ now, s }) {
      home(now, { table: 0 }); const t = ramp(s, 0.4, 6.6); haze(200, 100, 170, 110, 0.9, HAMAN); // 他越升越高，脚下是一级级：财宝、儿子、官员
      const h = lerp(0, 92, t); for (let n = 0; n < 5; n++) { const a = cl(t * 5 - n); box(200 - (72 - n * 11), 226 - (n + 1) * 18.4 * a, 2 * (72 - n * 11), 18.4 * a + 0.1, ['#252f56', '#2d3762', '#36406e', '#404a7c', '#4a558a'][n], GOLD, a, 1.1); } haman(200, 212 - h, 14); wave(200, 212 - h, Math.PI / 2 + 1.1, now, HAMAN, 1, 3, 70, 0.5); wave(200, 212 - h, Math.PI / 2 - 1.1, now, HAMAN, 1, 3, 70, 0.5); const G = ramp(s, 0.6, 2.4); fade(G, () => { box(66, 184, 44, 28, '#6a4a2e', GOLD, 1, 1.3); for (let n = 0; n < 9; n++) { ell(72 + (n % 5) * 8, 183 - (n > 4 ? 4 : 0), 5, 3); fill('#d8a748'); ink('255,244,210', 0.9, 0.7); } cup(3, 48, 212, 0.9, 'gold', 0); for (let n = 0; n < 3; n++) S.ingot(30 + n * 17, 226, 0.8); }); for (let n = 0; n < 10; n++) one(278 + (n % 5) * 19, 186 + Math.floor(n / 5) * 18, HAMAN, 5.2, cl(ramp(s, 2, 4) * 10 - n)); for (let n = 0; n < 9; n++) one(60 + n * 35, 262 + (n % 2) * 8, LORD, 4.6, ramp(s, 4, 6)); zeresh(300, 236); one(104, 238, HOUSE, 6.4);
    },
    onlyme({ now, s }) {
      home(now, { table: 0 }); haman(200, 250, 13); zeresh(262, 254); friends(0.9, 2); const t = ramp(s, 0.4, 2.4); for (const [x, y, r] of [[199, 231, 3], [197, 221, 4], [195, 210, 5]]) { ell(x, y, r, r); fill(`rgba(${HAMAN},0.8)`); } g.save(); g.beginPath(); g.rect(30, 44, 340, 158); g.clip(); fade(t, () => { hall({ FY: 122, cols: [40, 360], top: 52, k: 0.5 }); at(0, -78, 0, () => feast(now, {})); }); g.restore(); box(30, 44, 340, 158, 'rgba(0,0,0,0)', GOLD, t, 1.8); const k = ramp(s, 3, 5.6); ring(322, 110, lerp(34, 16, k), HAMAN, k, 2.2); for (let n = 0; n < 5; n++) { const u = ramp(s, 2.6, 5); one(lerp(300, 330, u) + n * 13, lerp(180, 224, u) + (n % 2) * 8, LORD, 4.6, 0.9); } // 别的首领都在框外
    },
    nothing({ now, s }) {
      night(150, 0.2); gate(300, 212, 0.94); box(258, 228, 62, 17, '#4b578a', GOLD, 1, 1.2); mord(290, 212, 13); haze(290, 212, 80, 60, 1, MORD); const t = ramp(s, 1.6, 6); haman(86, 236, 13); haze(86, 236, 80, 60, 1, HAMAN); wave(272, 210, Math.PI, now, MORD, 0.5, 3, 130, 0.25); // 金银、杯、冠、筵席，都褪成灰往下沉
      const c = lerp(1, 0.16, t); at(0, 44 * t, 0, () => fade(c, () => { box(36, 104, 46, 28, '#6a4a2e', GOLD, 1, 1.3); for (let n = 0; n < 9; n++) { ell(43 + (n % 5) * 8, 103 - (n > 4 ? 4 : 0), 5, 3); fill('#d8a748'); } cup(3, 110, 132, 1); cup(4, 146, 132, 1); robe(178, 134, 0.7, 'red'); for (let n = 0; n < 10; n++) one(38 + n * 13, 156, HAMAN, 4.6); }));
    },
    tall({ now, s }) {
      night(230, 0.1); g.fillStyle = '#1c2650'; g.fillRect(L, 230, R - L, 300); town(232, L, 170, 0.78, 0.8, 40); town(232, 236, R, 0.78, 0.8, 90); gate(306, 236, 0.78); const t = ramp(s, 0.6, 5.6), h = 224 * t; if (h > 6) fade(0.8, () => post(190, 230, h, 1, 1.25));  haman(150, 262, 12); zeresh(214, 260); for (let n = 0; n < 5; n++) one(252 + n * 24, 266 + (n % 2) * 8, HOUSE, 6); wave(226, 254, -1.6, now, HOUSE, 1, 4, 80, 0.4); // 说出来的高度，房子、棕树、连王宫的门都只到它的半腰
    },
    morning({ now, s }) {
      sky(1); const t = ramp(s, 0.4, 3.4); dawn(0.8 * t); hills(150, L, R, 0.8); g.fillStyle = '#28305a'; g.fillRect(L, 150, R - L, 500); haze(60, 150, 120, 70, 1.4 * t, '255,190,130'); g.save(); g.beginPath(); g.rect(L, -100, 900, 237); g.clip(); ell(60, lerp(172, 124, t), 14, 14); fill('#ffe29e'); g.restore(); g.fillStyle = '#28305a'; g.fillRect(L, 150, R - L, 60); hills(150, L, R, 0.8); g.save(); g.beginPath(); g.rect(112, -400, R, 1200); g.clip(); hall({ FY: 206, cols: [124, 384, 540, 650, 760] }); g.restore(); seg(112, 24, 112, 300, GOLD, 0.9, 1.6); throne(222, 226, 0.92); king(222, seatY(226, 0.92), 9); const x = lerp(90, 158, ramp(s, 1.8, 4)), X = lerp(x, 296, ramp(s, 5, 7)); haman(X, lerp(224, 206, ramp(s, 5, 7)), 11); steps((q) => [lerp(80, 158, q), 244], ramp(s, 1.8, 4), HAMAN, 1, 0.12); wave(162, 218, -0.5, now, HAMAN, ramp(s, 3.6, 4.4) * (1 - ramp(s, 5, 5.6)), 3, 40, 0.5); table(330, 262, 110, 24); cup(4, 300, 238, 0.85); dish(330, 234, 0.85, 1); cup(0, 362, 238, 0.8); // 先对王说，再去坐席；杆子在远处
      post(30, 232, 190, 1, 1); stones(30, 234, 0.9); fade(1 - ramp(s, 5, 6), () => { mord(62, 256, 8); ring(62, 256, 15, HAMAN, 1, 1.8); });
    },
    made({ now, s }) {
      night(230, 0.05); moon(330, 70, 0.9); g.fillStyle = '#1c2650'; g.fillRect(L, 230, R - L, 300); town(232, L, 80, 0.78, 0.5, 40); town(232, 300, R, 0.78, 0.5, 90); const t = ramp(s, 1.2, 6); post(200, 240, 230, t, 1.25); if (t > 0.9) stones(200, 242, 1.4); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (26 + (n >> 1) * 18), 254 + (n >> 1) * 5, FOLK, 5.6); } const w = Math.sin(now * 5); if (t < 0.12) for (const x of [262, 330, 400]) at(x, 224, -0.5 + 0.6 * Math.max(0, w), () => { seg(0, 0, 0, -22, '196,150,100', 1, 2.4); path([[-8, -24], [2, -26], [2, -18], [-9, -17]]); g.closePath(); fill('#9fb0d8'); ink(PALE, 1, 0.8); }); haze(90, 262, 60, 44, 1, HAMAN); haman(90, 262, 12); joy(90, 262, now, t, 60); zeresh(54, 270);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
