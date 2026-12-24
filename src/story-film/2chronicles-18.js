// 《历代志下》第 18 章故事版的画面：两个王在打谷场上，四百个先知和一个米该雅；基列的拉末，日落。
// 光：约沙法 = 蓝加额带，亚哈 = 紫加额带，米该雅 = 奶黄，西底家 = 橙黄，四百先知 = 暗粉，亚兰人 = 红。上帝只有从上面来的金光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { RND, STONE, WOOD, judah } from './2chronicles-10.js';
import { AHAB, JEHOSHAPHAT, MICAIAH } from './1kings-17.js';

const PROPH = '226,186,196', ZED = '236,158,92', ARAM = '232,112,86';

export const BEATS = [
  { at: '亚哈结了亲', set: 'allied', dur: 7.5, p: {} },
  { at: '宰了许多牛羊款待他', set: 'feast', dur: 7.5, p: {} },
  { at: '请你今天先求问', set: 'ask', dur: 7.5, p: {} },
  { at: '召来四百个先知', set: 'fourhundred', dur: 7.5, p: {} },
  { at: '只是我恨他', set: 'hated', dur: 7.5, p: {} },
  { at: '两个王穿着朝服', set: 'floor', dur: 7.5, p: {} },
  { at: '西底家做了几个铁角', set: 'horns', dur: 8, p: {} },
  { at: '去叫米该雅的人', set: 'fetched', dur: 7.5, p: {} },
  { at: '我要叫你起誓多少次', set: 'doubt', dur: 7.5, p: {} },
  { at: '好像没有牧人的羊群', set: 'scattered', dur: 8, p: {} },
  { at: '天上的众军站在', set: 'throne', dur: 8, p: {} },
  { at: '作说谎的灵', set: 'lying', dur: 8, p: {} },
  { at: '西底家上前打了', set: 'struck', dur: 7, p: {} },
  { at: '把米该雅关进监牢', set: 'locked', dur: 7.5, p: {} },
  { at: '亚哈改了装上阵', set: 'disguise', dur: 7.5, p: {} },
  { at: '围了上来', set: 'surrounded', dur: 8.5, p: {} },
  { at: '有一个人随手拉弓', set: 'arrow', dur: 7.5, p: {} },
  { at: '亚哈撑着站在战车上', set: 'sunset', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, seg, sky } = K;
  const S = judah(K), { above, ashlar, beam, box, chariot, crown, curve, day, dust, fade, gone, haze, jar, jeru, king, land, mob, one, pts, road, samaria, seat, shape, sheep, spear, tower, vision, who, wild, words } = S;
  const ahab = (x, y, r, now, a = 1) => king(x, y, r, now, AHAB, a), jeho = (x, y, r, now, a = 1) => king(x, y, r, now, JEHOSHAPHAT, a), mic = (x, y, r, now, a = 1) => who(x, y, r, now, MICAIAH, a);
  /** 城门口的打谷场：夯平的地，边上堆着麦草；y = 墙脚 */
  const floor = (now, dayK = 0.5) => { day(dayK); land(150); ashlar(L, 136, 186, 8, 12, 2, 2.2); ashlar(264, R, 186, 8, 12, 5, 2.2); tower(136, 187, 40, 122); tower(264, 187, 40, 122); g.fillStyle = '#141a30'; g.fillRect(156, 108, 88, 78); samaria(200, 184, 0.3, now, { lit: 0.7 }); g.fillStyle = '#4a3f38'; g.fillRect(L, 187, R - L, 400); seg(L, 187, R, 187, '214,184,140', 0.9, 1.3); for (let n = 0; n < 90; n++) { const x = L * 0.4 + RND[n] * 780, y = 194 + RND[n + 90] * 84, r = RND[n + 180] * 3; seg(x, y, x + Math.cos(r) * 7, y + Math.sin(r) * 2.4, '236,206,140', 0.6, 1.2); } for (const [x, k] of [[-40, 1], [452, 1.1]]) { shape([[x - 60 * k, 216], [x - 30 * k, 178, x, 172], [x + 34 * k, 180, x + 62 * k, 216]]); g.closePath(); fill('#a8843e'); ink('250,224,150', 1, 1.3); } };
  const swarm = (P, now, a = 1, r = 4.6) => P.forEach(([x, y], n) => one(x, y, PROPH, r * (0.86 + 0.28 * RND[n + 11]), a, now));
  /** 铁角：一对弯角，装在木架上，朝右；(x, y) = 架子中间 */
  const horns = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); beam(-26, 0, 56); for (const v of [-13, 13]) { shape([[-4, v - 6], [20, v - 8, 44, v - 14], [60, v - 22, 72, v - 34], [70, v - 12, 48, v + 1], [22, v + 7, -4, v + 6]]); g.closePath(); fill('#6a7490'); ink('228,236,252', 1, 1.6); seg(4, v - 6, 5, v + 6, '228,236,252', 0.8, 1.4); seg(16, v - 7, 18, v + 6, '228,236,252', 0.6, 1.2); } box(-10, -22, 9, 44, '#6a4a2e', WOOD, 1, 1.4); });
  return {
    allied({ now, s }) {
      day(0.4); land(146); jeru(60, 184, 0.5, now, { lit: 1 }); samaria(344, 184, 0.56, now, { lit: 1 }); const P = curve([60, 206], [140, 236], [240, 216], [350, 210]); road(P, 20, 20, 0.8); const t = ramp(s, 0.4, 5); for (const e of [0, 1]) { const q = lerp(e, 0.5 + (e ? 0.055 : -0.055), t), [x, y] = P(q); (e ? ahab : jeho)(x, y - (e ? 30 : 8), 13, now); for (let n = 0; n < 7; n++) one(x + (e ? 1 : -1) * (24 + n * 11), y - 10 + RND[n + e * 9] * 24, e ? '222,206,250' : LAMP, 5, 1, now); } const u = ramp(s, 4.4, 6.6); for (const [e, c] of [[-1, JEHOSHAPHAT], [1, AHAB]]) one(290 + e * lerp(34, 8, u), 254 + e * 3, c, 6.4, u, now); haze(290, 250, 60, 34, u); // 两家的孩子站到一起
    },
    feast({ now, s }) {
      S.ivoryHall(now, { lit: 1 }); ahab(286, 190, 14, now); jeho(338, 206, 13.5, now); S.hearth(112, 214, 1.1, now, 1); const t = ramp(s, 0, 5); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + n * 0.3, 2 + n * 0.34), e = n % 2 ? 1 : -1, x = 200 + e * (62 + Math.floor(n / 2) * 32), X = lerp(x + e * 240, x, q); one(X, 226 + (n % 3) * 6, LAMP, 6, 1, now); if (n % 3 === 0) S.bowl(X, 256, 1.2, 1); else if (n % 3 === 1) jar(X, 260, 34, 1); else S.cakeOn(X, 258, 22, 1, 1); } haze(312, 200, 90, 60, 0.6 * t, AHAB);
    },
    ask({ now, s }) {
      S.ivoryHall(now, { lit: 0.7 }); const k = ramp(s, 1.4, 5); ahab(300, 210, 13, now, 1 - 0.3 * k); above(130, k, now, -60); haze(130, 200, 90, 70, k); jeho(130, 210, 15, now); S.motes(130, 200, 8, 130, -1.9, -1.24, now, k, { n: 24, c: '190,214,255' });
    },
    fourhundred({ now, s }) {
      sky(0.6); land(136); g.fillStyle = '#332a3a'; g.fillRect(L, 138, R - L, 400); ahab(92, 158, 14, now); jeho(142, 170, 12, now); const t = ramp(s, 0, 4.6), k = ramp(s, 4, 6); for (let n = 0; n < 200; n++) { const q = cl(t * 1.5 - RND[n] * 0.5), x = 200 + (RND[n + 200] - 0.5) * 500, y = 196 + RND[n + 420] * 78; one(lerp(x + (x < 200 ? -260 : 260), x, q), y - Math.abs(Math.sin(now * 4)) * 5 * k, PROPH, 4.6, 1, now); } S.motes(200, 210, 60, 200, -2.6, -0.54, now, k, { n: 40, c: PROPH }); // 一起起落，说的是同一句话
    },
    hated({ now, s }) {
      sky(0.8); land(150); g.fillStyle = '#2b2636'; g.fillRect(L, 152, R - L, 400); swarm(pts(70, 90, 226, 110, 44, 40), now, 0.8); const k = ramp(s, 1, 5); jeho(152, 164, 12, now); haze(214, 166, 90, 60, k, '255,100,80'); ahab(214, 166, 14, now); S.house(352, 206, 0.7, now, { lit: 0.6 }); mic(338, 224, lerp(7, 11, k), now); haze(338, 224, 60, 46, k, MICAIAH); words(226, 170, 312, 214, '255,130,100', now, ramp(s, 2, 3.4), 12, 14);
    },
    floor({ now, s }) {
      floor(now); const t = ramp(s, 0, 3); seat(150, 238, 1.3); seat(250, 238, 1.3); for (const [x, c, f] of [[150, '#5a3c78', ahab], [250, '#2c4a86', jeho]]) { f(lerp(200, x, t), lerp(170, 190, t), 14, now); haze(x, 196, 60, 44, 0.8 * t, f === ahab ? AHAB : JEHOSHAPHAT); fade(t, () => { const u = x < 200 ? x - 62 : x + 62; for (let n = 0; n < 4; n++) { box(u - 22, 230 - n * 6, 44, 6, c, '255,232,170', 1, 1.1); seg(u - 14, 230 - n * 6, u - 14, 236 - n * 6, GOLD, 1, 1.6); } for (let n = 0; n < 9; n++) seg(u - 20 + n * 5, 236, u - 20 + n * 5, 241, GOLD, 0.9, 1); }); } const u = ramp(s, 1.6, 6); for (const e of [-1, 1]) for (let n = 0; n < 30; n++) one(200 + e * (lerp(260, 140, u) + RND[n + (e > 0 ? 40 : 0)] * 110), 204 + RND[n + 90] * 66, PROPH, 4.8, 1, now); mob(pts(22, 200, 268, 90, 6, 11), now, { r: 4.8, c: PROPH, a: u });
    },
    horns({ now, s }) {
      floor(now, 0.4); const t = ramp(s, 1.6, 6.6), x = lerp(92, 214, t); who(x - 66, 230, 11.5, now, ZED); horns(x, 230, 1.15); for (let n = 0; n < 46; n++) { const x0 = 268 + RND[n + 20] * 90, y0 = 198 + RND[n + 90] * 70, p = Math.max(0, x + 84 - x0); one(x0 + p * 1.1 + 40 * t, y0, ARAM, 5, 1 - 0.55 * t, now); } dust(x, 262, 90, now, t < 1 ? 0.8 : 0.2); ahab(156, 170, 11, now); jeho(244, 170, 11, now);
    },
    fetched({ now, s }) {
      day(0.35); land(150); samaria(332, 182, 0.56, now, { lit: 0.8 }); S.house(56, 196, 0.8, now, { lit: 1 }); const P = curve([80, 216], [160, 246], [230, 220], [318, 200]); road(P, 28, 14, 0.8); const t = 0.72 * ramp(s, 1.2, 7), [x, y] = P(t); mic(x, y - 10, 13, now); one(x + 30, y - 2, LAMP, 8, 1, now); words(x + 30, y - 6, x + 6, y - 14, LAMP, now, 0.9 * (1 - ramp(s, 4, 5)), 7, 12); above(x, ramp(s, 3.6, 6), now, -80); haze(x, y - 10, 60, 44, ramp(s, 3.6, 6)); S.olive(150, 178, 0.9, now); S.olive(236, 172, 0.8, now);
    },
    doubt({ now, s }) {
      floor(now, 0.35); seat(262, 238, 1.3); jeho(344, 206, 12, now); const k = ramp(s, 3, 6); haze(262, 190, 90, 60, k, '255,130,90'); ahab(262, 190, 14.5, now); mic(lerp(20, 128, ramp(s, 0, 2)), 226, 12.5, now); words(140, 218, 246, 192, PROPH, now, ramp(s, 1.6, 2.4) * (1 - k), 14, 18); if (k > 0) { S.motes(136, 220, 4, 60, -0.6, 0.2, now, k * 0.9, { n: 14, c: PROPH }); } swarm(pts(26, 48, 256, 70, 12, 5), now, 0.8);
    },
    scattered({ now, s }) {
      sky(0.9); land(150); for (const [x, top, w, c] of [[60, 100, 170, '#24403f'], [210, 82, 190, '#2b4a48'], [360, 108, 170, '#24403f']]) S.hill(x, top, w, 250, c); const t = ramp(s, 0.4, 7); at(204, 232, 1.42, () => { seg(0, 0, 0, -62, WOOD, 1, 4); shape([[0, -62], [2, -76, 14, -74], [22, -70, 18, -60]]); ink(WOOD, 1, 4); }); const C = [[24, 214], [66, 130], [110, 190], [150, 116], [186, 170], [232, 108], [262, 160], [300, 214], [330, 138], [378, 196], [150, 240], [268, 250], [90, 250], [350, 250]]; C.forEach(([x, y], n) => sheep(lerp(200 + ((n % 5) - 2) * 26, x, t), lerp(214 + (n % 3) * 14, y, t), 0.62, t < 1 ? now * 5 + n : n, 0)); // 杖倒在地上，没有人牧养
    },
    throne({ now, s }) {
      sky(1); const k = ramp(s, 0.2, 3); above(200, 1, now, -60); haze(200, 40, 260, 170, k); haze(200, 20, 150, 110, k, '255,246,214'); for (const e of [-1, 1]) pts(74, 200 + e * 200, 112, 132, 88, e > 0 ? 210 : 40).forEach(([x, y], n) => { const q = ramp(s, 1 + RND[n] * 3, 3 + RND[n] * 3.4); one(x, y + 20 * (1 - q), n % 4 ? '236,242,255' : '255,240,200', 3.6 + RND[n + 320] * 1.8, q, now); }); land(236); mic(200, 256, 10, now); // 左右都是天上的众军，宝座只有光
    },
    lying({ now, s }) {
      sky(1); land(196); g.fillStyle = '#2b2636'; g.fillRect(L, 198, R - L, 400); above(200, 1, now, -90); const t = ramp(s, 1.6, 4), k = ramp(s, 3.8, 6.8); for (const e of [-1, 1]) for (let n = 0; n < 16; n++) one(200 + e * (90 + RND[n] * 150), 30 + RND[n + 40] * 54, '236,242,255', 4.4, 0.9, now); const y = lerp(70, 176, t); one(200, y, '190,196,214', 8.4, 1 - k, now); haze(200, 226, 230, 50, k, '150,156,180'); pts(80, 200, 238, 190, 30, 40).forEach(([x, v], n) => { const q = cl(k * 2 - Math.abs(x - 200) / 190); one(x, v, q > 0.5 ? '176,176,196' : PROPH, 4.8, 1, now); }); ahab(200, 214, 11, now);
    },
    struck({ now, s }) {
      floor(now, 0.3); const a = ramp(s, 0.6, 2), b = ramp(s, 2, 3), hit = ramp(s, 1.8, 2.3) * (1 - ramp(s, 2.6, 5)); mic(lerp(220, 262, b), 224, 12.5, now, 1 - 0.25 * hit); who(lerp(90, 196, a) - 20 * b, 224, 13, now, ZED); if (hit > 0) { haze(214, 222, 60, 50, hit, '255,130,90'); for (let n = 0; n < 9; n++) { const r = n * 0.7, d = 18 + 20 * ramp(s, 2, 4); seg(210 + Math.cos(r) * d, 222 + Math.sin(r) * d, 210 + Math.cos(r) * (d + 9), 222 + Math.sin(r) * (d + 9), '255,210,160', hit, 2); } } ahab(300, 160, 11, now); jeho(340, 172, 11, now); swarm(pts(24, 60, 258, 80, 12, 5), now, 0.85); haze(262, 224, 60, 46, ramp(s, 4, 6.4), MICAIAH);
    },
    locked({ now, s }) {
      g.fillStyle = '#20263c'; g.fillRect(L, -400, R - L, 1100); ashlar(L, R, 226, 15, 16, 7, 2.4); g.fillStyle = 'rgba(12,16,32,0.45)'; g.fillRect(L, -400, R - L, 626); g.fillStyle = '#171b2e'; g.fillRect(L, 226, R - L, 500); seg(L, 226, R, 226, STONE, 1, 1.3); const d = ramp(s, 2, 4.4), k = ramp(s, 4, 6.6); box(262, 112, 92, 114, `rgba(255,206,130,${0.5 * (1 - d)})`, STONE, 1, 1.6); box(262, 112, 92 * d, 114, '#6a4a2e', WOOD, 1, 1.6); for (let n = 1; n < 5; n++) if (d > n / 5) seg(262 + n * 18.4, 112, 262 + n * 18.4, 226, WOOD, 0.8, 1.2); fade(k, () => box(254, 162, 108, 9, '#8a94b0', '236,242,255', 1, 1.3)); mic(lerp(300, 116, ramp(s, 0, 2.2)), 218, 13, now); haze(116, 214, 110, 80, 0.8 * k, MICAIAH); S.cakeOn(176, 254, 17, 1, 1); S.bowl(212, 250, 0.9, 0.6);
    },
    disguise({ now, s }) {
      day(0.4); land(150); S.longTent(100, 206, 1.05, 0.9); S.longTent(302, 206, 1.05, 0.9); const t = ramp(s, 1, 4), c = ramp(s, 1.6, 4.4); one(128, 236, AHAB, lerp(13, 8, t), lerp(1, 0.75, t), now); crown(lerp(128, 72, c), lerp(219.6, 250, c), 13 / 8.5, 1); S.folded(72, 266, 1, '#5a3c78', '#c9b0f0'); jeho(286, 232, 14, now); haze(286, 232, 80, 60, ramp(s, 3, 6), JEHOSHAPHAT); mob(pts(14, 128, 262, 40, 9, 5), now, { r: 5.6, a: t }); // 金带摘下来，混在兵里
    },
    surrounded({ now, s }) {
      day(0.35); wild(140); const a = ramp(s, 0, 3), k = ramp(s, 3.6, 5), b = ramp(s, 4.4, 7.8); above(200, k, now, -70); haze(200, 214, 110, 70, k); for (const [e, y, z] of [[-1, 196, 0.62], [1, 196, 0.62], [-1, 256, 0.84], [1, 256, 0.84]]) { const x = 200 + e * (lerp(260, 84, a) + 108 * b), dir = b > 0.05 ? e : -e; one(x - dir * 5 * z, y - 46 * z, ARAM, 8.6 * z, 1, now); chariot(x, y, z, now, { dir, run: (a < 1 || (b > 0.05 && b < 1)) ? 1 : 0, c: '#5c3030', line: ARAM }); } jeho(200, 214, 14, now); S.motes(200, 206, 10, 130, -2, -1.14, now, ramp(s, 2.6, 3.6), { n: 26, c: '190,214,255' });
    },
    arrow({ now, s }) {
      day(0.25); wild(150); const u = ramp(s, 1.4, 3.4), h = ramp(s, 3.4, 4.2); one(38, 206, ARAM, 9, 1, now); S.bow(56, 206, 1.2, 0, 1 - ramp(s, 1.2, 1.5)); const x0 = lerp(66, 292, u), y0 = 206 - Math.sin(u * 3.14) * 60 - 6 * u; for (let n = 0; n < 30; n++) { const x = 110 + RND[n] * 150, y = 190 + RND[n + 40] * 76; one(x, y, n % 2 ? LAMP : ARAM, 5, 0.8, now); if (n % 5 === 0) spear(x, y + 4, 28, 1, n % 2 ? -0.3 : 0.3); } one(314, 201, AHAB, 11, 1 - 0.45 * h, now); chariot(320, 254, 1.2, now, { run: 0, c: '#4a3a5c', line: '206,190,240' }); if (u < 1) S.arrow(x0, y0, 0.9, lerp(-0.6, 0.5, u)); else at(306, 203, 0.4, () => S.arrow(0, 0, 0.7, 0)); haze(314, 201, 50, 40, h, '255,110,80');
    },
    sunset({ now, s }) {
      const t = ramp(s, 0, 6), k = ramp(s, 5.6, 7.2); day(1 - 0.75 * t); haze(120, 168, 260, 90, 1 - 0.7 * t, '255,130,80'); S.sun(120, lerp(108, 178, t), 17, now, 1 - ramp(s, 5, 6)); wild(158); if (k < 0.98) one(214, 183, AHAB, 11.5, lerp(0.85, 0.3, t) * (1 - k), now); gone(214, 183, 9, AHAB, k); chariot(220, 240, 1.3, now, { run: 0, c: '#4a3a5c', line: '206,190,240' }); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (110 + RND[n] * 130), y = 188 + RND[n + 40] * 80; one(x + e * 30 * k, y, e > 0 ? ARAM : LAMP, 5, 1 - 0.3 * k, now); if (n % 4 < 2) spear(x + e * 30 * k + 4, y + 4, 30, 1, e * -0.2); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
