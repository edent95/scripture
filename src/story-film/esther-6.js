// 《以斯帖记》第 6 章故事版的画面：王睡不着，念《日志》；哈曼替「王想要尊荣的人」想好了一切，得到的却是末底改。
// 光照第 1 章：王 = 紫加直筒冠，哈曼 = 暗红，末底改 = 青绿，太监和侍从 = 橙，首领和智者 = 淡蓝紫，城里的人 = 米白，细利斯和朋友 = 赭红。
// 王冠戴在马头上（经文这样说）；朝服搭在马背上，不画人和身体。王家的马在 royalHorse(K)。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, FOLK, HAMAN, HOUSE, LORD, MORD, RND } from './esther-1.js';
import { hamanHouse } from './esther-5.js';

/** 王家的马：浅色，头上戴着王冠，背上搭着紫色的朝服。x, y 是蹄子；骑的人的光在 (x + dir * 2k, y − 52k) */
export function royalHorse(K) {
  const { ell, fill, g, horse, ink } = K;
  const S = hamanHouse(K), { crown, fade, shape } = S;
  const COAT = ['#6f7cab', '244,246,255', '236,190,110'];
  const mount = (x, y, k, now, { dir = 1, walk = 0, robe = 1, cr = 1, who, a = 1 } = {}) => fade(a, () => { g.save(); g.translate(x, y); g.scale(dir, 1); const t = walk ? now * 3.4 * walk : 0.5, b = -Math.abs(Math.sin(t)) * 3 * k; g.save(); g.beginPath(); g.rect(-90 * k, (-66.4 - 3) * k, 190 * k, 100 * k); g.clip(); horse(0, 0, k, t, 1, COAT); g.restore(); if (robe > 0) fade(robe, () => { g.save(); g.translate(0, b); g.scale(k, k); shape([[-17, -40], [-4, -45, 9, -41], [13, -28, 11, -15], [6, -12, 2, -15], [-4, -11, -9, -14], [-15, -12, -19, -16], [-20, -30, -17, -40]]); g.closePath(); fill('#5b2c82'); ink('214,170,255', 1, 1.2); for (const u of [-12, -5, 3]) { shape([[u, -41], [u - 2, -28, u - 1, -15]]); ink('214,170,255', 0.5, 0.8); } shape([[-19, -18], [-13, -14, -9, -16], [-3, -13, 2, -17], [7, -14, 11, -17]]); ink(GOLD, 1, 2); for (let n = 0; n < 5; n++) { ell(-14 + n * 5.6, -23, 1.2, 1.2); fill('#ffe29e'); } g.restore(); }); if (cr > 0) crown(34 * k, -63 * k + b, 0.72 * k, cr); if (who) who(-2 * k, -49 * k + b); g.restore(); });
  return { ...S, mount };
}

/** 挂着的长袍：一整块长布平搭在横杆上，边上滚金。不张袖子、不束腰，离地一段（张开了像没有头的人）。legs 画不画架子 */
export const hung = ({ at, ell, fill, g, ink, path, seg }, { fade }) => (x, y, k = 1, c = 'purple', a = 1, legs = 1) => fade(a, () => at(x, y, 0, () => {
  g.scale(k, k); const [f, l] = { white: ['#a9b3d2', '246,248,255'], blue: ['#2c4f9e', '150,190,255'], purple: ['#5e2f86', '222,180,255'] }[c];
  if (legs) for (const e of [-34, 34]) { seg(e, -66, e, 0, '150,112,74', 1, 2.6); seg(e - 6, 0, e + 6, 0, '150,112,74', 1, 2.6); }
  path([[-20, -66], [27, -66], [27, -24], [-20, -24]]); g.closePath(); fill(f); ink(l, 0.7, 1.1); path([[-26, -66], [20, -66], [20, -13], [-26, -13]]); g.closePath(); fill(f); ink(l, 1, 1.4);
  for (const u of [-17, -8, 2, 11]) seg(u, -63, u, -21, l, 0.45, 0.9); seg(-26, -17, 20, -17, GOLD, 1, 3); for (let n = 0; n < 6; n++) { ell(-22 + n * 7.6, -25, 1.3, 1.3); fill('#ffe29e'); } seg(-40, -66, 40, -66, '196,150,100', 1, 3.4);
}));
/** 榻：床面铺平，紫布叠好放在脚那一头 */
export const daybed = ({ at, ell, fill, g, ink, path, seg }) => (x, y, k = 1) => at(x, y, 0, () => {
  g.scale(k, k); for (const e of [-50, 50]) for (let n = 0; n < 4; n++) { ell(e, -3 - n * 5, 5 - (n % 2) * 1.6, 2.7); fill('#a87c34'); ink('255,226,158', 1, 0.8); }
  path([[-58, -46], [-50, -46], [-46, -27], [57, -27], [57, -19], [-56, -19]]); g.closePath(); fill('#a87c34'); ink('255,226,158', 1, 1.3); path([[-45, -27], [-45, -32], [55, -32], [55, -27]]); g.closePath(); fill('#7c86b0'); ink('226,232,252', 1, 1);
  for (let n = 0; n < 3; n++) { path([[28 + n, -32 - n * 4.4], [53 - n, -32 - n * 4.4], [53 - n, -36.4 - n * 4.4], [28 + n, -36.4 - n * 4.4]]); g.closePath(); fill('#5e2f86'); ink('222,180,255', 1, 1); }
  seg(-40, -23, 50, -23, '255,226,158', 0.6, 0.8);
});

export const BEATS = [
  { at: '王睡不着觉', set: 'awake', dur: 8.5, p: {} },
  { at: '末底改曾经告发王的两个守门的太监', set: 'record', dur: 8, p: {} },
  { at: '没有给他什么', set: 'none', dur: 7.5, p: {} },
  { at: '那时哈曼正进到王宫的外院', set: 'outer', dur: 7.5, p: {} },
  { at: '叫他进来', set: 'enter', dur: 6.5, p: {} },
  { at: '还有谁比我更该得呢', set: 'think', dur: 8, p: {} },
  { at: '把王骑过的马拿来', set: 'horse', dur: 8, p: {} },
  { at: '交给王的一位最尊贵的首领', set: 'noble', dur: 8.5, p: {} },
  { at: '对坐在王门口的犹大人末底改这样做', set: 'turn', dur: 8, p: {} },
  { at: '给末底改穿上', set: 'clothe', dur: 8, p: {} },
  { at: '他叫末底改骑在马上', set: 'parade', dur: 10, p: {} },
  { at: '末底改回到王的门口', set: 'back', dur: 6.5, p: {} },
  { at: '哈曼却赶紧回家', set: 'cover', dur: 7.5, p: {} },
  { at: '你在他面前已经开始败落', set: 'fall', dur: 8, p: {} },
  { at: '催哈曼赶快去赴', set: 'fetch', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const S = royalHorse(K), { box, cloth, crowd, crown, fade, friends, gate, gloom, hall, haman, haze, home, jug, king, lampstand, letter, mord, mount, night, one, palaceFar, post, rings, scroll, seatY, shape, steps, stones, table, throne, town, wave, zeresh } = S; const robe = hung(K, S), bed = daybed(K);
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 想出来的一幅画：一块从光里升上来的亮地方 */
  const idea = (x, y, t, c, f) => { for (let n = 0; n < 3; n++) { ell(lerp(x[0], y[0], (n + 1) / 4.4), lerp(x[1], y[1], (n + 1) / 4.4), 3 + n * 1.6, 3 + n * 1.6); fill(`rgba(${c},${0.8 * t})`); } haze(y[0], y[1] - 30, 150, 80, 0.7 * t, c); fade(t, f); };
  return {
    awake({ now, s }) {
      hall({ cols: COLS }); box(64, 46, 96, 88, '#0c1230', GOLD, 1, 2); g.save(); g.beginPath(); g.rect(65, 47, 94, 86); g.clip(); for (let n = 0; n < 14; n++) { ell(68 + RND[n] * 88, 50 + RND[n + 20] * 80, 0.9, 0.9); fill('#dfe6ff'); } moon(lerp(78, 140, cl(s / 8)), 78, 0.9); g.restore(); box(54, 134, 116, 9, '#4b578a', PALE, 1, 1.1); box(58, 36, 108, 10, '#6a4a2e', GOLD, 1, 1.1); bed(196, 222, 1.14); // 他翻来覆去；然后捧书的人来了
      const u = ramp(s, 3.4, 4.6), x = 288 + Math.sin(now * 1.7) * 12 * (1 - u), k = ramp(s, 3.2, 5.4); haze(x, 188, 60, 50, 1, AHAS); king(x, 190 + Math.abs(Math.sin(now * 1.7)) * 4 * (1 - u), 12); fade(1 - u, () => { for (let n = 0; n < 5; n++) { const q = (now * 0.4 + n / 5) % 1; shape([[x - 24 - q * 16, 174 - n * 3], [x - 32 - q * 16, 184 - n * 3, x - 24 - q * 16, 194 - n * 3]]); ink(AHAS, 0.6 * (1 - q), 1.2); } }); lampstand(346, 214, 92, now, 1); const X = lerp(440, 318, k); one(X, 236, AIDE, 8); one(X + 30, 244, AIDE, 7); scroll(X - 24, 262, 74, 34, { t: 1, rows: 3, open: lerp(0.2, 1, ramp(s, 5, 6.4)) }); if (s > 6) wave(X - 10, 224, Math.PI - 0.4, now, AIDE, ramp(s, 6, 7), 3, 70, 0.4);
    },
    record({ now, s }) {
      hall({ FY: 224, cols: COLS }); haze(200, 116, 210, 100, 0.8); scroll(200, 114, 280, 124, { t: 1, rows: 9 }); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.4, 6.2); // 念到一行，停住；那一行上浮出当日的门口：两点红，一点青绿
      const v = 64 + Math.floor(lerp(0, 5, t)) * 11.4; g.fillStyle = `rgba(20,130,100,${0.36 * (0.4 + 0.6 * t)})`; g.fillRect(80, v, 240, 11); for (const x of [150, 178]) { one(x, v + 6, '226,112,92', 6, k); } one(262, v + 6, MORD, 8.4, k); if (k > 0) wave(250, v + 6, Math.PI, now, MORD, k, 3, 56, 0.4); one(320, 256, AIDE, 8); wave(300, 250, Math.PI + 0.3, now, AIDE, 0.8, 3, 90, 0.35); bed(96, 284, 0.86); king(170, 262, 9);
    },
    none({ now, s }) {
      hall({ FY: 222, cols: COLS }); bed(88, 262, 0.94); king(88, 224, 10); wave(104, 220, 0, now, AHAS, 1 - ramp(s, 2.6, 4), 3, 80, 0.4); const t = ramp(s, 0.8, 3.4); // 该有赏赐的架子和桌子，全是空的；那个人还坐在门口的石头座上
      table(296, 252, 130, 30); for (const x of [252, 296, 340]) { ell(x, 220, 13, 3.4); g.setLineDash([3, 3]); ink(PALE, 0.7 * t, 1.1); g.setLineDash([]); } for (const x of [236, 262, 330, 356]) one(x, 274, AIDE, 6); const k = ramp(s, 3.4, 6); g.save(); g.beginPath(); g.rect(134, 46, 154, 128); g.clip(); fade(k, () => { night(140, 0.2); gate(196, 150, 0.68); g.fillStyle = '#1c2650'; g.fillRect(120, 150, 180, 50); box(232, 154, 44, 13, '#4b578a', GOLD, 1, 1); mord(254, 142, 9); }); g.restore(); box(134, 46, 154, 128, 'rgba(0,0,0,0)', GOLD, k, 1.6);
    },
    outer({ now, s }) {
      night(150, 0.35); g.fillStyle = '#232d56'; g.fillRect(L, 112, R - L, 96); S.crenels(L, R, 112, GOLD, 15); S.pave(208); post(62, 206, 220, 1, 0.95); stones(62, 208, 0.9); box(262, 62, 122, 146, '#2a2147', GOLD, 1, 2); box(252, 50, 142, 13, '#6a4a2e', GOLD, 1, 1.3); g.save(); g.beginPath(); g.rect(263, 63, 120, 144); g.clip(); haze(324, 150, 90, 70, 1, AHAS); bed(330, 206, 0.76); king(330, 175, 9); g.restore(); wave(312, 172, Math.PI, now, AHAS, ramp(s, 0.4, 1.4), 4, 120, 0.4); const t = ramp(s, 0.8, 5), x = lerp(40, 204, t), y = lerp(262, 240, t); steps((q) => [lerp(20, 204, q), lerp(274, 256, q)], t, HAMAN, 1.1, 0.06); haze(x, y, 56, 46, 1, HAMAN); haman(x, y, 12); g.setLineDash([3, 5]); if (t > 0.3) seg(66, 130, x - 8, y - 14, HAMAN, 0.75 * ramp(s, 3, 5), 1.3); g.setLineDash([]);
    },
    enter({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.2, 2.2); box(40, 66, 104, 140, '#26305a', GOLD, 1, 2); box(30, 54, 124, 13, '#6a4a2e', GOLD, 1, 1.3); S.leaf(41, 67, 51 * (1 - t), 138, 1); S.leaf(143 - 51 * (1 - t), 67, 51 * (1 - t), 138, -1); bed(296, 224, 1.1); king(296, 176, 12); wave(278, 172, Math.PI, now, AHAS, 1 - ramp(s, 3, 4.4), 4, 120, 0.4); const u = ramp(s, 1.6, 5.2), x = lerp(92, 206, u), y = lerp(188, 238, u); one(154, 236, AIDE, 6.6); one(44, 236, AIDE, 6.6); steps((q) => [lerp(92, 206, q), lerp(204, 254, q)], u, HAMAN, 1, 0.1); if (u > 0) haman(x, y, lerp(8, 12, u), Math.min(1, u * 4));
    },
    think({ now, s }) {
      hall({ FY: 224, cols: COLS }); bed(322, 268, 0.86); king(322, 232, 9.6); wave(306, 230, Math.PI, now, AHAS, 1 - ramp(s, 2, 3.4), 4, 90, 0.4); const t = ramp(s, 1.8, 5); haze(100, 246, 60 + 40 * t, 50 + 20 * t, 1, HAMAN); haman(100, 248, lerp(11, 15, t)); // 他想的是自己骑在马上
      idea([112, 230], [200, 196], t, HAMAN, () => { mount(196, 190, 1.7, now, { walk: 0.6, who: (x, y) => haman(x, y - 4, 13) }); for (let n = 0; n < 9; n++) one(60 + n * 35, 200 + (n % 2) * 6, FOLK, 3.6); });
    },
    horse({ now, s }) {
      hall({ FY: 236, cols: COLS }); const a = ramp(s, 0.3, 2.6), b = ramp(s, 0.4, 3), c = ramp(s, 4.6, 6.6); robe(76, 236, 1.4 * lerp(0.7, 1, a), 'purple', a); haze(270, 160, 130, 90, 0.9); mount(lerp(470, 256, b), 244, 2.1, now, { dir: -1, walk: b < 1 ? 1 : 0, robe: 0, cr: 0 }); if (c > 0) at(256 - 34 * 2.1, lerp(60, 244 - 65 * 2.1, c), 0, () => { haze(0, -14, 40, 34, c); crown(0, 0, 1.55, c); }); haman(142, 270, 10); wave(156, 264, -0.7, now, HAMAN, 1, 3, 50, 0.4); king(56, 276, 8);
    },
    noble({ now, s }) {
      night(160, 0.6); town(164, L, R, 1.1, 0.8, 40); g.fillStyle = '#39406e'; g.fillRect(L, 164, R - L, 500); const k = ramp(s, 0.2, 2.2), t = ramp(s, 2, 7); for (let n = 0; n < 26; n++) one(-190 + n * 32, (n % 2 ? 186 : 284) + RND[n] * 8, FOLK, 4.4); fade(0.9, () => { mount(lerp(130, 200, t), 250, 1.7, now, { walk: 0.7 * (t > 0 && t < 1 ? 1 : 0.2), robe: k, who: (x, y) => { haze(x, y - 4, 40, 40, 1); one(x, y - 4, GOLD, 12); } }); const X = lerp(236, 306, t); haze(X, 226, 40, 36, 0.8, LORD); one(X, 226, LORD, 10); seg(X - 6, 228, lerp(130, 200, t) + 74, 176, '236,190,110', 0.9, 1.6); wave(X + 8, 222, 0, now, LORD, ramp(s, 3, 4.4), 4, 90, 0.5); }); // 骑在马上的还没有名字：只是一团金光
    },
    turn({ now, s }) {
      hall({ FY: 224, cols: COLS }); bed(80, 268, 0.86); king(80, 232, 9.6); wave(96, 226, -0.3, now, AHAS, 1, 4, 90, 0.4); const t = ramp(s, 2, 4.2), c = t < 0.5 ? HAMAN : MORD; haze(200, 120, 150, 90, 0.9, c); mount(200, 200, 1.75, now, { walk: 0.3, who: (x, y) => { haman(x, y - 4 + 10 * t, 13 * (1 - t) + 0.1, 1 - t); mord(x, y - 4, 13 * t + 0.1, t); } }); const f = ramp(s, 3, 6); haman(320, lerp(228, 262, f), lerp(14, 8, f), lerp(1, 0.75, f)); for (let n = 0; n < 6; n++) { const q = cl(f * 1.3 - n * 0.05); if (f > 0) { ell(320 + (n - 2.5) * 13, 228 + q * 44, 2.4 * (1 - q) + 0.4, 2.4 * (1 - q) + 0.4); fill(`rgba(${HAMAN},${0.8 * (1 - q)})`); } } // 他想的那幅画没有变，骑在上面的人变了
    },
    clothe({ now, s }) {
      night(180, 0.6); town(182, L, 10, 0.9, 0.7, 44); town(182, 320, R, 0.9, 0.7, 81); gate(120, 206, 1); box(92, 228, 62, 17, '#4b578a', GOLD, 1, 1.2); const t = ramp(s, 0.4, 3.6), u = ramp(s, 4.4, 7); haze(122, 212, 60 + 30 * u, 50 + 20 * u, 1, MORD); mord(122, 212, 13); if (u > 0) { ring(122, 212, 19, '214,170,255', u, 3); ring(122, 212, 23, GOLD, u, 1.4); } const rx = lerp(300, 196, t); robe(rx, 262, 0.86, 'purple', 1, 0); haman(rx + 48, 252, 10, 0.9); steps((q) => [lerp(380, 234, q), 270], t, HAMAN, 1, 0.09); mount(lerp(410, 312, ramp(s, 0, 2.6)), 246, 1.35, now, { dir: -1, walk: s < 2.6 ? 1 : 0, robe: 0 });
    },
    parade({ now, s }) {
      night(150, 0.75); const t = cl(s / 9.6); g.save(); g.translate(-60 * t, 0); town(156, L, R + 80, 1.35, 0.9, 40); g.restore(); g.fillStyle = '#434a7a'; g.fillRect(L, 156, R - L, 500); seg(L, 156, R, 156, PALE, 0.6, 1); const x = lerp(60, 190, ramp(s, 0, 8)); const folk = (m) => { for (let n = m; n < 34; n += 2) { const u = -200 + n * 24, near = cl(1 - Math.abs(u - x) / 120); one(u, (m ? 278 : 176) + RND[n] * 9 - near * Math.abs(Math.sin(now * 4 + n)) * 6, FOLK, 4 + near * 1.6, 0.7 + 0.3 * near); } }; folk(0); haze(x, 150, 110, 80, 1.1, MORD); mount(x, 254, 1.9, now, { walk: s < 9.4 ? 0.9 : 0, who: (u, v) => mord(u, v - 4, 14) }); const X = x + 126; seg(X - 4, 236, x + 82, 158, '236,190,110', 0.9, 1.6); haman(X, 236, 11, 0.95); wave(X + 10, 230, 0, now, HAMAN, 1, 4, 110, 0.6); wave(X, 222, -Math.PI / 2, now, HAMAN, 0.7, 3, 50, 0.5); folk(1);
    },
    back({ now, s }) {
      night(180, 0.55); town(182, L, 40, 0.9, 0.7, 44); town(182, 350, R, 0.9, 0.7, 81); gate(196, 206, 1.12); box(236, 230, 66, 18, '#4b578a', GOLD, 1, 1.2); const t = ramp(s, 0.2, 4); steps((q) => [lerp(420, 269, q), 262], t, MORD, 1.1, 0.08); const x = lerp(400, 269, t), y = lerp(240, 214, ramp(s, 3, 4.4)); haze(x, y, 70, 56, 1, MORD); mord(x, y, 13); mount(lerp(330, 60, ramp(s, 0.4, 5.6)), 262, 1.2, now, { dir: -1, walk: s < 5.6 ? 1 : 0, robe: 1 }); one(lerp(280, 10, ramp(s, 0.4, 5.6)), 250, AIDE, 6);
    },
    cover({ now, s }) {
      night(170, 0.35); town(174, L, 270, 1.15, 0.7, 60); g.fillStyle = '#232c56'; g.fillRect(L, 174, R - L, 500); box(280, 82, 220, 124, '#4a3444', '236,190,130', 1, 1.6); box(270, 72, 240, 11, '#6a4a2e', GOLD, 1, 1.2); box(306, 132, 46, 74, '#120f20', GOLD, 1, 1.6); post(384, 80, 0.1, 1, 1); const t = ramp(s, 0.2, 6.2), x = lerp(30, 300, t), y = lerp(250, 218, t); steps((q) => [lerp(10, 300, q), lerp(268, 232, q)], t, HAMAN, 1.2, 0.045); haze(x, y, 44, 38, 0.6, HAMAN); haman(x, y, 11, 0.6); const k = ramp(s, 0.6, 2.6); fade(k, () => { at(x, y, 0, () => { g.scale(0.72, 0.72); shape([[-44, -26], [0, -18, 44, -26], [40, 0, 43, 24], [30, 30, 20, 24], [8, 30, -2, 25], [-14, 30, -24, 24], [-34, 30, -43, 24], [-40, 0, -44, -26]]); g.closePath(); fill('rgba(74,60,74,0.8)'); ink('206,180,176', 1, 1.4); for (const u of [-32, -19, -6, 7, 20, 32]) { shape([[u, -23], [u + 3, 0, u, 23]]); ink('206,180,176', 0.5, 1); } }); }); // 一块深色的布蒙住了光
    },
    fall({ now, s }) {
      home(now, { table: 0 }); const t = ramp(s, 0.8, 6.4); const P = [[30, 240], [30, 118]]; for (let n = 0; n < 5; n++) P.push([n ? 76 + n * 34 : 30, 118 + n * 23], [110 + n * 34, 118 + n * 23]); P.push([246, 240]); path(P); g.closePath(); fill('#2d3560'); ink(PALE, 0.8, 1.2); for (let v = 130, m = 0; v < 240; v += 11.5, m++) { const xe = Math.min(246, 110 + Math.floor((v - 118) / 23) * 34); seg(30, v, xe, v, PALE, 0.3, 0.8); for (let u = 30 + (m % 2) * 14; u < xe - 4; u += 28) seg(u, v, u, Math.min(240, v + 11.5), PALE, 0.3, 0.8); } for (let n = 0; n < 5; n++) box(n ? 74 + n * 34 : 28, 116 + n * 23, n ? 38 : 84, 5, '#8a6a4a', '255,226,158', 1, 1); const q = t * 4, m = Math.min(3, Math.floor(q)), f = q - m, X = 93 + Math.min(4, q) * 34, Y = 104 + (m + (f > 0.5 ? (f - 0.5) * 2 : 0)) * 23; // 他一级一级往下滚；青绿的光升起来
      haze(X, Y, 50, 44, 1 - 0.5 * t, HAMAN); haman(X, t >= 1 ? 196 : Y, lerp(13, 9, t), 1 - 0.35 * t); const my = lerp(210, 86, t); haze(304, my, 70, 56, t, MORD); mord(304, my, lerp(7, 14, t), 0.35 + 0.65 * t); zeresh(196, 262); friends(1, 2); for (let n = 0; n < 4; n++) one(130 + n * 20 + (n > 1 ? 60 : 0), 274, LORD, 6); wave(196, 250, -Math.PI / 2, now, HOUSE, 0.8, 3, 60, 0.5);
    },
    fetch({ now, s }) {
      home(now, { table: 0 }); box(300, 70, 78, 142, '#0f1530', GOLD, 1, 2); box(290, 58, 98, 13, '#6a4a2e', GOLD, 1, 1.3); g.save(); g.beginPath(); g.rect(301, 71, 76, 140); g.clip(); palaceFar(339, 160, 0.42, now, 1); g.restore(); zeresh(74, 246); for (let n = 0; n < 3; n++) one(40 + n * 26, 270 + (n % 2) * 8, HOUSE, 6.4); one(130, 272, LORD, 6); const a = ramp(s, 0.3, 2), t = ramp(s, 3, 7.4), hx = lerp(150, 336, t), hy = lerp(236, 200, t); for (const [dx, dy] of [[-28, 10], [-20, -14], [30, 6]]) one(lerp(lerp(339, 150 + dx, a), hx + dx * 0.8, t), lerp(lerp(200, 236 + dy, a), hy + dy * 0.6, t), AIDE, 7.4); haman(hx, hy, 11, 0.8); steps((q) => [lerp(150, 330, q), lerp(252, 216, q)], t, HAMAN, 1, 0.07); wave(176, 240, Math.PI, now, AIDE, ramp(s, 1.6, 2.4) * (1 - ramp(s, 3.4, 4.2)), 3, 40, 0.5); g.save(); g.beginPath(); g.rect(296, 212, 86, 60); g.restore();
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
