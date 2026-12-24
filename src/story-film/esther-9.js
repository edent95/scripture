// 《以斯帖记》第 9 章故事版的画面：亚达月十三日情势翻转，十四、十五日安息，普珥日的由来。
// 光照第 1 章：犹大人 = 蓝白，恨他们的人 = 赭红，哈曼和他的儿子 = 暗红，末底改 = 青绿，以斯帖 = 金加王后的小冠，王 = 紫加直筒冠。
// 厮杀只画两边的光进退、熄灭；不画血、不画身体。五百、三百照数画点；七万五千画七百五十点，一点当一百。没有夺财物 = 东西原样放着没人碰。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, ENEMY, FOLK, HAMAN, JEW, LORD, MORD, RND } from './esther-1.js';
import { royalHorse } from './esther-6.js';

export const BEATS = [
  { at: '情势却翻转了', set: 'turn', dur: 9, p: {} },
  { at: '没有一个人能站在他们面前', set: 'front', dur: 7.5, p: {} },
  { at: '都扶助犹大人', set: 'aid', dur: 7.5, p: {} },
  { at: '他的名声传遍所有的省', set: 'great', dur: 8, p: {} },
  { at: '击杀他们所有的仇敌', set: 'strike', dur: 8, p: {} },
  { at: '他们杀死、灭绝了五百人', set: 'five', dur: 8, p: {} },
  { at: '还有哈曼的十个儿子：', set: 'sons', dur: 9, p: {} },
  { at: '犹大人杀了这十个人', set: 'leave', dur: 7.5, p: {} },
  { at: '被杀的人数，呈到了王面前', set: 'report', dur: 7.5, p: {} },
  { at: '明天也照今天的法令做', set: 'again', dur: 7.5, p: {} },
  { at: '人也把哈曼的十个儿子挂起来了', set: 'hung', dur: 8, p: {} },
  { at: '在书珊杀了三百人', set: 'three', dur: 7.5, p: {} },
  { at: '杀了恨他们的人七万五千', set: 'many', dur: 9, p: {} },
  { at: '十四日就安息', set: 'rest', dur: 8, p: {} },
  { at: '十五日才安息', set: 'susa', dur: 8, p: {} },
  { at: '住在没有城墙的村镇', set: 'portions', dur: 8.5, p: {} },
  { at: '写信给各省远近所有的犹大人', set: 'write', dur: 8, p: {} },
  { at: '从忧愁转为欢喜', set: 'sorrow', dur: 8, p: {} },
  { at: '也要周济穷人', set: 'poor', dur: 8.5, p: {} },
  { at: '掷了普珥，就是签', set: 'pur', dur: 7.5, p: {} },
  { at: '归到他自己的头上', set: 'back', dur: 8, p: {} },
  { at: '把这两天叫作普珥日', set: 'name', dur: 7.5, p: {} },
  { at: '无论哪一代、哪一家', set: 'ages', dur: 10, p: {} },
  { at: '确定这第二封关于普珥日的信', set: 'second', dur: 7.5, p: {} },
  { at: '信送给一百二十七省的所有犹大人', set: 'sent', dur: 8, p: {} },
  { at: '也写在书上', set: 'book', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, moon, path, ring, seg, sky } = K;
  const S = royalHorse(K), { box, bulla, calendar, cloth, couch, courier, cup, dish, dust, esther, fade, flame, gate, hall, haman, haze, house, ingot, king, lampstand, land, letter, lot, mord, night, one, palaceFar, post, rings, robe, sack, scroll, seatY, shape, spear, steps, stones, table, tears, throne, town, wave } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 灭掉的光：先亮后灭，留一个淡圈 */
  const out = (x, y, r, c, a) => { if (a < 0.99) one(x, y, c, r * (1 - 0.3 * a), 1 - a); if (a > 0.3) ring(x, y, r, PALE, 0.8 * a, 1.3); };
  /** 小点版本，几百个也画得动 */
  const dot = (x, y, r, a) => { ell(x, y, r, r); if (a < 1) fill(`rgba(${ENEMY},${1 - a})`); if (a > 0.4) { ell(x, y, r, r); ink(PALE, 0.62 * a, 0.8); } };
  /** 一堆没人动的财物 */
  const goods = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); box(-52, -28, 44, 28, '#6a4a2e', GOLD, 1, 1.3); for (let n = 0; n < 9; n++) { ell(-46 + (n % 5) * 8, -29 - (n > 4 ? 4 : 0), 5, 3); fill('#d8a748'); ink('255,244,210', 0.9, 0.7); } cup(3, 10, 0, 0.9, 'gold', 0); cup(4, 38, 0, 0.8, 'silver', 0); for (let n = 0; n < 3; n++) ingot(58 + n * 17, 0, 0.8); ingot(75, -8, 0.8); });
  /** 十二月那一排的三天：13、14、15 */
  const days = (x, y, k, now, on) => { box(x - 74 * k, y - 23 * k, 148 * k, 46 * k, '#8a6040', '250,214,160', 1, 1.5); for (let n = 0; n < 12; n++) seg(x + (-68 + n * 2.8) * k, y - 18 * k, x + (-68 + n * 2.8) * k, y - 12 * k, '60,36,24', 0.95, 1); for (let d = 0; d < 3; d++) { const u = x + (-46 + d * 46) * k; for (let n = 0; n < 13 + d; n++) { ell(u + (-15 + (n % 5) * 7.4) * k, y + (-3 + Math.floor(n / 5) * 7.4) * k, 2.4 * k, 2.4 * k); fill('#3a2418'); } const c = on[d]; if (c) { haze(u, y + 3 * k, 32 * k, 28 * k, 1.1 * c[1], c[0]); g.beginPath(); g.rect(u - 20 * k, y - 9 * k, 40 * k, 27 * k); ink(c[0], c[1], 2.6); } } };
  /** 一只送人的篮子，盛着饼和果 */
  const portion = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { ell(-7 + n * 7, -8, 5.4, 4); fill(['#d8a05c', '#8a5cc0', '#d8a05c'][n]); ink('255,226,158', 1, 0.8); } shape([[-14, -6], [-12, 6, 0, 6], [12, 6, 14, -6]]); g.closePath(); fill('#8a6040'); ink('255,226,158', 1, 1.1); for (let n = 0; n < 4; n++) seg(-9 + n * 6, -5, -7 + n * 4.6, 4, '255,226,158', 0.6, 0.8); });
  return {
    turn({ now, s }) {
      sky(1); dawn(0.35); const t = ramp(s, 2.6, 7.4); g.fillStyle = '#1a2246'; g.fillRect(L, 150, R - L, 500); hills(150, L, R, 0.8); calendar(200, 70, 0.92, { upto: 342, mark: [12, 13], c: HAMAN, now }); const push = Math.sin(now * 2) * 3, X = lerp(96, 306, t); // 赭红先压到左边，然后蓝白把线推了过去
      haze(X - 190, 224, 210, 90, 1, JEW); haze(X + 190, 224, 210, 90, 0.9, ENEMY); const wob = (y) => Math.sin(y * 0.09 + now * 1.4) * 9; for (let n = 0; n < 78; n++) { const col = n % 13, row = Math.floor(n / 13), jx = (RND[n] - 0.5) * 13, y = 174 + row * 20 + (RND[n + 80] - 0.5) * 9; one(X - 18 - col * 22 + jx + push + wob(y), y, JEW, 4.8); const q = cl(t * 1.5 - (12 - col) * 0.05), ex = X + 20 + col * 22 + jx + push + wob(y); one(ex, y, ENEMY, 4.8, 1 - 0.3 * q); if (n % 3 === 0) at(ex - 5 * (1 - 2 * t), y + 6, lerp(-0.7, 0.9, t), () => spear(0, 0, 22, 0.85)); } // 枪尖先朝着左边，后来掉过头往右退
    },
    front({ now, s }) {
      night(140, 0.5); town(142, L, 66, 0.86, 0.8, 24); town(142, 334, R, 0.86, 0.8, 62); g.fillStyle = '#1c2650'; g.fillRect(L, 142, R - L, 500); const t = ramp(s, 0.8, 6); haze(200, 214, 150, 80, 1, JEW); for (let n = 0; n < 48; n++) { const a = n * 2.4, r = Math.sqrt((n + 0.5) / 48); one(200 + Math.cos(a) * r * lerp(74, 100, t), 212 + Math.sin(a) * r * lerp(36, 46, t), JEW, 5.2); } for (let n = 0; n < 34; n++) { const a = (n / 34) * Math.PI * 2, k = 1 + (n % 3) * 0.16, r = lerp(1.14, 2.3, t) * k, x = 200 + Math.cos(a) * 118 * r, y = 214 + Math.sin(a) * 52 * r * 0.8; if (y < 150) continue; one(x, y, ENEMY, 5, 1 - 0.5 * t); const d = ramp(s, 1 + RND[n], 3 + RND[n]); at(lerp(200 + Math.cos(a) * 118 * 1.14 * k, x, 0.55), lerp(214 + Math.sin(a) * 43 * k, y, 0.55) + 8, d * 1.5 * (n % 2 ? 1 : -1), () => spear(0, 0, 22, 0.75)); } // 兵器丢在地上，人往外退
    },
    aid({ now, s }) {
      night(150, 0.6); palaceFar(200, 150, 0.7, now, 1); mord(200, 126, 9); haze(200, 126, 60, 46, 1.2, MORD); g.fillStyle = '#1c2650'; g.fillRect(L, 150, R - L, 500); const t = ramp(s, 0.6, 5.6); for (let n = 0; n < 30; n++) { const a = n * 2.4, r = Math.sqrt((n + 0.5) / 30) * 62; one(200 + Math.cos(a) * r * 1.3, 236 + Math.sin(a) * r * 0.44, JEW, 5.2); } for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = lerp(200 + e * (270 + m * 20), 200 + e * (106 + (m % 2) * 18), cl(t * 1.3 - m * 0.04)), y = 196 + m * 14; haze(x, y, 22, 18, 0.6, LORD); one(x, y, LORD, 6.6); if (n % 3 === 0) letter(x + e * 13, y - 3, 0.7); } for (const [X, Y] of [[90, 206], [120, 244], [172, 214], [200, 208], [230, 214], [282, 244], [310, 206]]) for (let m = 0; m < 11; m++) { const q = (now * 0.06 + m / 11) % 1; ell(lerp(200, X, q), lerp(140, Y - 6, q), 1.6, 1.6); fill(`rgba(${MORD},${0.95 * Math.min(1, q * 8)})`); } // 官员从两边走来，站到他们旁边
    },
    great({ now, s }) {
      sky(1); g.fillStyle = '#141d40'; g.fillRect(L, 128, R - L, 500); land(now, { lit: 1 }); palaceFar(200, 128, 0.72, now, 1); const t = ramp(s, 0.4, 6.4), r = lerp(8, 27, t), y = lerp(104, 78, t); haze(200, y, 60 + 150 * t, 50 + 90 * t, 1.1, MORD); mord(200, y, r); for (let n = 0; n < 5; n++) { const q = (now * 0.16 + n / 5) % 1; ell(200, y + 20 + 60 * q, 60 + 340 * q, 20 + 150 * q); ink(MORD, 0.75 * (1 - q) * t, 1.5); }
    },
    strike({ now, s }) {
      night(130, 0.45); town(132, L, R, 0.8, 0.7, 24); g.fillStyle = '#1a2246'; g.fillRect(L, 132, R - L, 500); const t = ramp(s, 0.6, 7); for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) { const i = r * 12 + c, x = 104 + c * 25 + (RND[i] - 0.5) * 15, y = 160 + r * 22 + (RND[i + 90] - 0.5) * 11, a = cl(t * 1.5 - (c + (r % 3) * 0.7) * 0.085); out(x, y, 5.2, ENEMY, a); } const X = lerp(60, 380, t); haze(X - 90, 214, 150, 90, 1, JEW); for (let n = 0; n < 40; n++) { const c = n % 5, r = Math.floor(n / 5); one(X - 8 - c * 22 - RND[n] * 13 + Math.sin(now * 3 + r) * 3, 156 + r * 17 + RND[n + 40] * 7, JEW, 5); } if (X < 372) for (let r = 0; r < 8; r += 2) at(X + 4, 160 + r * 17, 0.9 + Math.sin(now * 5 + r) * 0.25, () => { seg(0, 0, 0, -20, '226,236,255', 1, 2.4); seg(0, 5, 0, 0, GOLD, 1, 3.4); }); // 蓝白往前推到哪里，赭红就灭到哪里
    },
    five({ now, s }) {
      night(96, 0.35); gate(200, 98, 0.5); town(98, L, 150, 0.6, 0.6, 24); town(98, 250, R, 0.6, 0.6, 62); g.fillStyle = '#1a2246'; g.fillRect(L, 98, R - L, 500); const t = ramp(s, 0.6, 6.8); for (let n = 0; n < 500; n++) { const c = n % 25, r = Math.floor(n / 25); dot(26 + c * 14.5, 114 + r * 8.8, 2.9, cl(t * 510 - n)); } // 二十排，每排二十五点：五百
    },
    sons({ now, s }) {
      S.home(now, { table: 0 }); const t = ramp(s, 0.8, 7.8); for (let n = 0; n < 10; n++) { const x = 72 + (n % 5) * 64, y = n < 5 ? 128 : 206, a = cl(t * 10.4 - n); box(x - 22, y + 15, 44, 7, '#6a4a2e', GOLD, 1, 1); haze(x, y, 34, 30, 0.8 * (1 - a), HAMAN); out(x, y, 10, HAMAN, a); if (a > 0.4) for (let m = 0; m < 3; m++) { const q = (now * 0.2 + m / 3 + n * 0.1) % 1; ell(x + Math.sin(q * 5 + n) * 4, y - 8 - q * 22, 1.4 + q * 3, 1.1 + q * 2.4); fill(`rgba(170,180,214,${0.4 * a * (1 - q)})`); } } // 十个名字，十点光，一个一个灭
    },
    leave({ now, s }) {
      night(150, 0.4); box(66, 66, 268, 140, '#4a3444', '236,190,130', 1, 1.7); box(54, 54, 292, 13, '#6a4a2e', GOLD, 1, 1.3); box(96, 88, 208, 118, '#1c1626', GOLD, 1, 1.5); haze(200, 180, 110, 60, 0.9); goods(186, 200, 1.05); robe(290, 200, 0.7, 'red'); g.fillStyle = '#1a2246'; g.fillRect(L, 206, R - L, 400); const t = ramp(s, 0.2, 2.6), u = ramp(s, 3.4, 7); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = 200 + e * lerp(lerp(250, 14 + m * 13, t), 60 + m * 34, u), y = lerp(236 + (m % 3) * 11, 256 + (m % 3) * 11, u); one(x, y, JEW, 6); } // 走到门口，看见了，又转身走开；东西一件没少
    },
    report({ now, s }) {
      hall({ cols: COLS }); throne(268, 206, 1); king(268, seatY(206, 1), 10.6); esther(344, 212, 10); const t = ramp(s, 0.3, 3); const x = lerp(-20, 122, t); one(x, 218, AIDE, 9); steps((q) => [lerp(-30, 122, q), 234], t, AIDE, 1, 0.09); scroll(lerp(10, 152, t), 236, 90, 40, { t: 1, rows: 3, open: lerp(0.15, 1, ramp(s, 2.6, 4.2)) }); wave(136, 208, -0.35, now, AIDE, ramp(s, 3.4, 4.2) * (1 - ramp(s, 5, 5.6)), 4, 90, 0.4); const k = ramp(s, 1.6, 4); for (let n = 0; n < 50; n++) { const a = cl(k * 52 - n); if (a > 0) { ell(66 + (n % 10) * 11, 66 + Math.floor(n / 10) * 11, 3, 3); ink(PALE, 0.7 * a, 1); } } wave(286, 138, 0.8, now, AHAS, ramp(s, 5.2, 6), 3, 60, 0.4);
    },
    again({ now, s }) {
      hall({ cols: COLS }); throne(320, 206, 0.92); king(320, seatY(206, 0.92), 10); haze(218, 212, 60, 50, 1); esther(218, 212, 12); wave(232, 204, -0.4, now, GOLD, 1, 4, 80, 0.4); const t = ramp(s, 1.2, 4.8); days(112, 112, 1.1, now, [[HAMAN, 1], [HAMAN, t], null]); if (t > 0) { shape([[62, 82], [87, 66, 112, 82]]); ink(GOLD, t, 2.2); path([[105, 76], [113, 83], [104, 87]]); ink(GOLD, t, 2.2); } for (let n = 0; n < 12; n++) one(40 + n * 26, 262 + (n % 2) * 12, JEW, 5.2);
    },
    hung({ now, s }) {
      night(216, 0.15); town(218, L, 90, 0.86, 0.5, 40); town(218, 310, R, 0.86, 0.5, 90); g.fillStyle = '#1c2650'; g.fillRect(L, 218, R - L, 400); post(200, 232, 222, 1, 1.35); stones(200, 234, 1.5); const t = ramp(s, 0.4, 6.4); for (let n = 0; n < 10; n++) { const x = 200 + (n - 4.5) * 31, a = cl(t * 11 - n); ring(lerp(x, x, a), lerp(300, 262, a), 8, PALE, 0.8 * a, 1.4); if (a > 0.5) for (let m = 0; m < 2; m++) { const q = (now * 0.14 + m / 2 + n * 0.13) % 1; ell(x + Math.sin(q * 5 + n) * 4, 252 - q * 26, 1.3 + q * 3, 1 + q * 2.4); fill(`rgba(170,180,214,${0.4 * (1 - q)})`); } } // 一根空木头，十个早已灭了的圈
    },
    three({ now, s }) {
      night(110, 0.45); gate(200, 112, 0.56); town(112, L, 142, 0.66, 0.6, 24); town(112, 258, R, 0.66, 0.6, 62); g.fillStyle = '#1a2246'; g.fillRect(L, 112, R - L, 500); const t = ramp(s, 0.6, 5.4); for (let n = 0; n < 300; n++) dot(26 + (n % 25) * 14.5, 128 + Math.floor(n / 25) * 8.8, 2.9, cl(t * 306 - n)); goods(186, 280, 0.86); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, m = n >> 1; one(200 + e * lerp(90, 104 + m * 24, ramp(s, 4, 6.6)), 262 + (m % 2) * 13, JEW, 5.4); }
    },
    many({ now, s }) {
      sky(1); dawn(0.4); g.fillStyle = '#1a2246'; g.fillRect(L, 100, R - L, 500); hills(100, L, R, 0.8); const t = ramp(s, 0.6, 7.8); for (let n = 0; n < 750; n++) { const x = L + 6 + ((n * 0.618034) % 1) * (R - L), y = 112 + ((n * 0.754878) % 1) * 176, a = cl(t * 1.4 - ((n * 0.3247) % 1)); dot(x, y, 2.5, a); } [[60, 140], [168, 134], [290, 142], [110, 196], [232, 190], [346, 200], [50, 254], [170, 256], [292, 258], [-70, 170], [480, 160], [-180, 220], [590, 230], [-300, 150], [710, 170]].forEach(([x, y], i) => { haze(x, y, 44 + 22 * t, 32 + 14 * t, 1.1, JEW); for (let n = 0; n < 8; n++) { const a = n * 2.4, r = Math.sqrt((n + 0.4) / 8) * 17; one(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.62, JEW, 4.4); } }); // 一点代表一百人，七百五十点
    },
    rest({ now, s }) {
      const t = ramp(s, 0.6, 4); night(150, 0.4 + 0.4 * t); days(200, 66, 1.05, now, [[HAMAN, 1 - 0.6 * t], [JEW, t], null]); g.fillStyle = '#1c2650'; g.fillRect(L, 150, R - L, 500); [[52, 190], [350, 186], [-90, 200], [490, 200]].forEach(([x, y]) => house(x, y, 58, 42, t)); for (let n = 0; n < 5; n++) at(-2 + n * 7, 232, 1.2, () => spear(0, 0, 38, 0.8)); table(200, 244, 210, 24); fade(ramp(s, 2.6, 5), () => { dish(130, 216, 0.95, 2); cup(4, 176, 220, 0.9); dish(226, 216, 0.95, 1); cup(2, 268, 220, 0.85); }); for (let n = 0; n < 16; n++) { const x = 100 + (n % 8) * 28, y = n < 8 ? 196 : 266, u = ramp(s, 1 + RND[n], 3 + RND[n]); one(lerp(x + (n % 2 ? 140 : -140), x, u), y - 4 * t * Math.abs(Math.sin(now * 2.6 + n)), JEW, 5.8); }
    },
    susa({ now, s }) {
      const t = ramp(s, 1, 5); night(180, 0.4 + 0.4 * t); gate(296, 206, 0.92); town(182, 380, R, 0.9, 0.9, 62); g.fillStyle = '#1c2650'; g.fillRect(L, 206, R - L, 500); days(108, 82, 1.12, now, [[HAMAN, 0.8], [HAMAN, 0.8], [JEW, t]]); [[40, 200], [100, 204]].forEach(([x, y], i) => house(x, y, 44, 32, 1)); for (let n = 0; n < 5; n++) one(26 + n * 22, 226, JEW, 5); table(292, 264, 170, 22); fade(t, () => { cup(1, 226, 242, 0.8); dish(262, 238, 0.85, 0); cup(4, 300, 242, 0.8); dish(342, 238, 0.85, 1); }); for (let n = 0; n < 12; n++) one(216 + (n % 6) * 30, (n < 6 ? 222 : 284) - 4 * t * Math.abs(Math.sin(now * 2.6 + n)), JEW, 5.6, 0.5 + 0.5 * t); // 村镇的人先歇了一天；城里的人晚一天
    },
    portions({ now, s }) {
      night(130, 0.75); g.fillStyle = '#28305a'; g.fillRect(L, 130, R - L, 500); const H = [[66, 176], [200, 166], [334, 178], [112, 262], [288, 264], [-80, 190], [480, 190], [-40, 268], [450, 268]]; const E = [[0, 1], [1, 2], [2, 4], [4, 3], [3, 0], [1, 4], [5, 0], [6, 2], [7, 3], [8, 4]]; for (const [a, b] of E) seg(H[a][0], H[a][1] + 6, H[b][0], H[b][1] + 6, '206,180,140', 0.22, 8); H.forEach(([x, y], n) => { house(x, y, 52, 38, 1); for (let m = 0; m < 3; m++) one(x - 16 + m * 16, y + 13 - 3 * Math.abs(Math.sin(now * 2.6 + m + n)), JEW, 5); }); const k = ramp(s, 0.3, 2); E.forEach(([a, b], n) => { const q = (now * 0.16 + n * 0.23) % 1, d = n % 2 ? q : 1 - q, x = lerp(H[a][0], H[b][0], d), y = lerp(H[a][1], H[b][1], d) + 8; fade(k * Math.min(1, Math.sin(Math.PI * q) * 3), () => { portion(x, y, 1); one(x + (n % 2 ? -17 : 17), y - 4, JEW, 4.6); }); });
    },
    write({ now, s }) {
      sky(1); g.fillStyle = '#141d40'; g.fillRect(L, 138, R - L, 500); land(now, { lit: 1, only: 1 }); const t = ramp(s, 0.4, 3.4), u = ramp(s, 3.2, 7.4); scroll(200, 82, 190, 82, { t, rows: 6 }); haze(74, 82, 60, 50, 1, MORD); mord(74, 82, 12); if (t < 1) S.reed(lerp(286, 130, (t * 6) % 1), 56 + Math.floor(t * 5.99) * 11, 0.6); [[56, 178], [120, 230], [196, 196], [272, 236], [346, 186], [92, 276], [240, 276], [340, 272], [-80, 200], [480, 200], [-170, 250], [580, 250]].forEach(([x, y], n) => { const q = cl(u * 1.5 - n * 0.04); if (q <= 0) return; const X = lerp(200, x, q), Y = lerp(124, y, q); haze(X, Y, 24, 20, 0.9, MORD); letter(X, Y, 0.95, -0.12); });
    },
    sorrow({ now, s }) {
      const t = ramp(s, 1.4, 6); night(196, 0.75 * t); town(198, L, R, 0.95, 0.15 + 0.85 * t, 24); g.fillStyle = '#1c2650'; g.fillRect(L, 198, R - L, 500); fade(1 - t, () => { for (let n = 0; n < 5; n++) sack(56 + n * 72, 268, 66, 12, 1, 1); }); for (let n = 0; n < 15; n++) { const x = 38 + n * 23.4, y = lerp(250, 232, t) + (n % 3) * 6 - Math.abs(Math.sin(now * 3 + n)) * 9 * t; haze(x, y, 26, 22, t, '255,226,160'); one(x, y, JEW, 6, lerp(0.5, 1, t)); } fade(t, () => { table(200, 290, 280, 20); for (let n = 0; n < 6; n++) (n % 2 ? dish(86 + n * 46, 266, 0.8, n >> 1) : cup([1, 4, 2][n >> 1], 86 + n * 46, 270, 0.75)); for (let n = 0; n < 6; n++) { const x = 40 + n * 64; flame(x, 190, 15 * t, now + n); ell(x, 191, 7, 2.6); fill('#8a5f3a'); ink('250,214,160', 1, 1); } });
    },
    poor({ now, s }) {
      night(150, 0.7); g.fillStyle = '#28305a'; g.fillRect(L, 150, R - L, 500); house(70, 206, 92, 72, 1); house(-60, 200, 80, 60, 1); const t = ramp(s, 1, 6.4), k = ramp(s, 4.6, 7.4); // 右边的破屋：墙裂了，没有灯；篮子送到，灯亮起来
      box(284, 160, 74, 46, '#26283c', '150,150,170', 0.9, 1.1); path([[300, 160], [306, 172], [300, 182], [308, 196]]); ink('150,150,170', 0.9, 1.2); path([[280, 160], [300, 155], [326, 161], [344, 154], [362, 160]]); ink('150,130,110', 1, 2.2); box(324, 178, 16, 28, k > 0.4 ? '#e0aa62' : '#0e1020', '150,150,170', 0.9, 1); haze(332, 190, 60, 50, k); for (let n = 0; n < 4; n++) one(290 + n * 17, 226 + (n % 2) * 6, FOLK, 5.2, 0.35 + 0.65 * k); for (let n = 0; n < 4; n++) { const q = cl(t * 1.5 - n * 0.15), x = lerp(96, 270 - n * 27, q), y = 244 + (n % 2) * 13; one(x - 19, y - 6, JEW, 6); if (n % 2) at(x, y + 6, 0, () => { K.jar(0, 4, 30, 1); }); else portion(x, y, 1.25); } for (let n = 0; n < 4; n++) one(44 + n * 16, 224, JEW, 5);
    },
    pur({ now, s }) {
      hall({ FY: 226, cols: COLS }); calendar(200, 98, 1.16, { upto: 342, mark: s > 5 ? [12, 13] : null, c: HAMAN, now }); haman(82, 206, 13); haze(82, 206, 70, 56, 1, HAMAN); const t = ramp(s, 0.6, 3.4); table(236, 278, 180, 24); for (let n = 0; n < 3; n++) { const u = cl(t * 1.15 - n * 0.07), b = Math.abs(Math.sin(u * Math.PI * 2.5)) * (1 - u) * 60; lot(lerp(104, 200 + n * 38, u), lerp(204, 242, u) - b, 1.25, (1 - u) * 9 + n * 0.2); } haze(236, 240, 100, 40, 0.8 * ramp(s, 3.4, 5), HAMAN);
    },
    back({ now, s }) {
      night(216, 0.15); town(218, L, 60, 0.86, 0.5, 40); town(218, 340, R, 0.86, 0.5, 90); g.fillStyle = '#1c2650'; g.fillRect(L, 218, R - L, 400); const t = ramp(s, 0.6, 5), k = ramp(s, 5, 7.2); post(290, 232, 218, 1, 1.2); stones(290, 234, 1.4); king(66, 100, 10); letter(104, 108, 1.7); wave(118, 118, 0.7, now, AHAS, 1, 4, 110, 0.35); for (let n = 0; n < 9; n++) one(56 + n * 17, 268 + (n % 2) * 9, JEW, 5); const f = (q) => [lerp(290, 290, q) - Math.sin(q * Math.PI) * 190, lerp(250, 250, q) - Math.sin(q * Math.PI * 2) * 34]; const P = []; for (let q = 0; q <= t + 0.001; q += 0.02) P.push(f(q)); if (P.length > 1) { path(P); ink(HAMAN, 0.95 * (1 - 0.35 * k), 3.4); const [x, y] = f(t), [u, v] = f(Math.max(0, t - 0.03)), d = Math.atan2(y - v, x - u); at(x, y, d, () => { path([[-9, -6], [3, 0], [-9, 6]]); ink(HAMAN, 1 - 0.35 * k, 3.4); }); } haze(290, 256, 50, 40, 1 - k, HAMAN); out(290, 256, 12, HAMAN, k); for (let n = 0; n < 10; n++) ring(236 + (n % 5) * 27, 268 + Math.floor(n / 5) * 13, 5, PALE, 0.6 * k, 1); // 朝着犹大人去的那一条，绕了一圈，回到他自己头上
    },
    name({ now, s }) {
      hall({ FY: 226, cols: COLS }); const t = ramp(s, 0.8, 4.4); lot(200, lerp(96, 78, t), 2.6, Math.sin(now * 0.6) * 0.05); haze(200, 80, 90, 60, lerp(0.8, 0, t), HAMAN); haze(200, 80, 110, 70, 1.1 * t); days(200, 168, 1.35, now, [null, [GOLD, t], [GOLD, ramp(s, 1.6, 5)]]); for (const [n, x] of [[0, 200], [1, 262]]) { const a = ramp(s, 2 + n * 0.8, 4.4 + n * 0.8); for (let m = 0; m < 6; m++) { const q = m / 5; if (q <= a) { ell(lerp(200, x, q), lerp(112, 150, q), 2.6, 2.6); fill(`rgba(${GOLD},0.95)`); } } } for (let n = 0; n < 12; n++) one(48 + n * 27.6, 262 + (n % 2) * 12 - 5 * t * Math.abs(Math.sin(now * 2.6 + n)), JEW, 5.8); // 签的名字，成了那两天的名字
    },
    ages({ now, s }) {
      sky(1); const t = ramp(s, 0.4, 9.4); g.fillStyle = '#141d40'; g.fillRect(L, 80, R - L, 600); hills(80, L, R, 0.7); for (let r = 0; r < 6; r++) { const q = r / 5, y = lerp(96, 268, q * q * 0.6 + q * 0.4), k = lerp(0.42, 1.25, q), a = ramp(s, 0.2 + r * 1.4, 1.6 + r * 1.4), n = Math.ceil(10 / k); for (let c = -n; c <= n; c++) { const x = 200 + (c + (r % 2) * 0.5) * 62 * k; if (x < L || x > R) continue; fade(0.36 + 0.64 * a, () => { house(x, y, 26 * k, 20 * k, a); haze(x, y + 6 * k, 30 * k, 22 * k, a, '255,226,160'); one(x + 20 * k, y + 2 * k, JEW, 4.6 * k); one(x + 29 * k, y + 4 * k, JEW, 3.4 * k); if (a > 0) flame(x - 18 * k, y + 2 * k, 11 * k * a, now + c + r); }); } } // 一代接一代，灯从远处一排排点到眼前
    },
    second({ now, s }) {
      hall({ cols: COLS }); haze(84, 176, 70, 56, 1); esther(84, 178, 13); haze(316, 176, 70, 56, 1, MORD); mord(316, 178, 13); table(200, 268, 300, 26); const a = ramp(s, 0.6, 3.6), b = ramp(s, 3.8, 6.2); fade(0.75, () => at(98, 230, 0, () => { box(-34, -10, 68, 20, '#c9ac7c', '255,236,196', 1, 1.3); for (const e of [-34, 34]) { ell(e, 0, 5, 11); fill('#a0804e'); ink('255,236,196', 1, 1.1); } })); fade(0.75, () => bulla(98, 230, 0.9)); scroll(232, 212, 166, 58, { t: a, rows: 4 }); if (a < 1) { S.reed(lerp(306, 160, (a * 4) % 1), 190 + Math.floor(a * 3.99) * 11, 0.6); } if (b > 0) { fade(b, () => bulla(232, lerp(200, 244, b), 1.2)); } wave(98, 180, 0.3, now, GOLD, 1 - b, 3, 70, 0.4); wave(302, 180, Math.PI - 0.3, now, MORD, 1 - b, 3, 50, 0.4); // 第一封卷好放在一边，这是第二封
    },
    sent({ now, s }) {
      sky(1); g.fillStyle = '#141d40'; g.fillRect(L, 128, R - L, 500); land(now, { lit: 1, only: 1 }); palaceFar(200, 128, 0.7, now, 1); esther(180, 108, 7.6); mord(222, 108, 7.6); const t = ramp(s, 0.4, 7); [[52, 184], [132, 214], [206, 188], [280, 216], [350, 186], [84, 268], [180, 262], [270, 272], [352, 260], [-70, 200], [470, 190], [-170, 240], [560, 250], [-290, 200], [680, 210]].forEach(([x, y], n) => { const q = cl(t * 1.6 - n * 0.045); if (q > 0) { const X = lerp(200, x, q), Y = lerp(124, y, q) - Math.sin(q * Math.PI) * 10; letter(X, Y, 1, -0.1); const k = cl((q - 0.9) * 10); haze(x, y, 70 * k, 44 * k, 1.1, '255,232,180'); } });
    },
    book({ now, s }) {
      hall({ FY: 224, cols: COLS }); haze(200, 118, 220, 110, 1); const t = ramp(s, 0.4, 7.2); scroll(200, 118, 288, 128, { t, rows: 9 }); if (t < 1) { const n = t * 9, r = Math.min(8, Math.floor(n)); S.reed(326 - (n - r) * 244, 66 + r * 11.4, 0.66); } haze(200, 256, 70, 50, 1); esther(200, 260, 13); wave(200, 244, -Math.PI / 2, now, GOLD, 1 - ramp(s, 6.6, 7.6), 3, 56, 0.6); for (const x of [92, 308]) lampstand(x, 282, 74, now, 1);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
