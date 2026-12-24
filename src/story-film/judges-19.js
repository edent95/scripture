// 《士师记》第 19 章故事版的画面：利未人和他的妾，在基比亚的一夜。
// 光：利未人（和第 17、18 章的不是同一个人）= 淡紫，他的妾 = 淡粉，她父亲 = 沙黄，仆人 = 浅青绿，老人 = 橄榄绿，那伙无赖 = 锈红，别的以色列人 = 蓝白。
// 那一夜的事不画：只画关上的门、外面的黑夜、天亮时门槛边一点慢慢熄掉的光。分尸也不画，只画十二条路从一处通向各支派。
// 耶和华在这一章没有说话，天上就没有金光。第 20 章接着用：SCOUNDREL、OLDMAN、LEVITE、WIFE 这几种颜色。
import { L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { GRAIN, MUD, STONE, WOOD } from './judges-1.js';
import { late } from './judges-16.js';

export const LEVITE = '188,168,246', WIFE = '250,186,206', FATHER = '232,204,140', SERVANT = '140,220,204', OLDMAN = '186,206,130', SCOUNDREL = '196,84,58';
const RND = (() => { const r = seeded(1931); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '住在以法莲山地偏远的一边', set: 'remote', dur: 7, p: {} },
  { at: '回到伯利恒她父亲的家', set: 'fled', dur: 7.5, p: {} },
  { at: '她父亲一看见他', set: 'fetch', dur: 7, p: {} },
  { at: '他就在那里住了三天', set: 'feast', dur: 7, p: {} },
  { at: '先吃点东西补补力气', set: 'stay', dur: 7, p: { late: 0 } },
  { at: '请你们再住一夜吧', set: 'stay', dur: 7, p: { late: 1 } },
  { at: '来到耶布斯的对面', set: 'jebus', dur: 7, p: { on: 0 } },
  { at: '我们不转到外族人的城里去', set: 'jebus', dur: 7, p: { on: 1 } },
  { at: '太阳落下了', set: 'sunset', dur: 7, p: {} },
  { at: '没有一个人接他们回家过夜', set: 'square', dur: 7.5, p: { old: 0 } },
  { at: '有一个老人从田里做完工回来', set: 'square', dur: 7, p: { old: 1 } },
  { at: '我们的驴有草也有料', set: 'fodder', dur: 6.5, p: {} },
  { at: '他领他们进了自己的屋子', set: 'inside', dur: 7, p: {} },
  { at: '城里的一伙无赖围住了房子', set: 'door', dur: 7, p: { step: 0 } },
  { at: '请你们不要作恶', set: 'door', dur: 7, p: { step: 1 } },
  { at: '他们整夜虐待她', set: 'night', dur: 8, p: { dawn: 0 } },
  { at: '倒在那房子的门口', set: 'night', dur: 8, p: { dawn: 1 } },
  { at: '两只手放在门槛上', set: 'sill', dur: 7, p: {} },
  { at: '没有回答', set: 'home', dur: 7.5, p: {} },
  { at: '送到以色列各处的地界', set: 'twelve', dur: 8, p: {} },
  { at: '从来没有发生过这样的事', set: 'hear', dur: 7.5, p: {} },
];
const START = { stay: { late: 0 }, jebus: { on: 0 }, square: { old: 0 }, door: { step: 0 }, night: { dawn: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, ell, fill, ink, moon, seg, sky } = K;
  const S = late(K), { bowl, box, curve, day, donkey, fade, folk, haze, highland, house, jar, knoll, land, loaf, olive, one, out, prints, quad, road, sack, say, shape, tell, town } = S;
  const lev = (x, y, r = 9, now = 0, a = 1) => one(x, y, LEVITE, r, a, now), wife = (x, y, r = 8, now = 0, a = 1) => one(x, y, WIFE, r, a, now), dad = (x, y, r = 9, now = 0) => one(x, y, FATHER, r, 1, now), boy = (x, y, r = 6, now = 0) => one(x, y, SERVANT, r, 1, now);
  /** 熄掉的那一盏：一圈，带一点余光 */
  const gone = (x, y, a = 1) => { haze(x, y, 26, 20, 0.6 * a, WIFE); out(x, y, 7, WIFE, a); out(x, y, 7, WIFE, a); };
  /** 天边的太阳，和周围的霞光 */
  const sun = (x, y, a = 1) => { haze(x, y, 230, 120, 1.1 * a, '255,150,80'); ell(x, y, 17, 17); fill(`rgba(255,206,130,${a})`); };
  /** 备好鞍的驴：背上一块厚毯子 */
  const saddled = (x, y, k, dir, now, w = 0) => { donkey(x, y, k, dir, now, w); quad([[x - 17 * k, y - 48 * k], [x + 13 * k, y - 49 * k], [x + 17 * k, y - 30 * k], [x - 19 * k, y - 29 * k]], '#5a3f6a', LEVITE, 1, 1.2); seg(x - 18 * k, y - 36 * k, x + 15 * k, y - 37 * k, LEVITE, 0.7, 1); };
  /** 老人家的正面：一面泥墙、一扇木门、一道石门槛。open 开多少，lit 屋里的光 */
  const front = (now, { open = 0, lit = 1, tint = 0, shake = 0 } = {}) => {
    S.ground(222, '#24303a'); g.fillStyle = '#2f2a3a'; g.fillRect(60, 40, 280, 182); for (let v = 52, r = 0; v < 222; v += 12, r++) { seg(60, v, 340, v, MUD, 0.24, 0.8); for (let e = 72 + (r % 2) * 13; e < 340; e += 26) seg(e, v, e, Math.min(222, v + 12), MUD, 0.2, 0.8); } seg(54, 40, 346, 40, MUD, 1, 4); seg(60, 40, 60, 222, MUD, 0.9, 1.4); seg(340, 40, 340, 222, MUD, 0.9, 1.4); for (let e = 74; e < 336; e += 22) { ell(e, 50, 4, 4); fill('#6a4a2e'); ink(WOOD, 1, 1); }
    for (const [x, w] of [[-60, 1.5], [470, 1.5]]) house(x, 214, w, now, { lit: 0, stair: 0 });
    box(158, 92, 84, 130, '#120e16'); { const q = g.createLinearGradient(0, 92, 0, 222); q.addColorStop(0, `rgba(150,96,56,${lit * open})`); q.addColorStop(1, `rgba(250,206,136,${lit * open})`); box(158, 92, 84, 130, q); }
    const dw = lerp(84, 16, open), dx = 158 + shake * Math.sin(now * 38) * 1.6; box(dx, 92, dw, 130, '#5c4028', WOOD, 1, 1.6); for (let n = 1; n < 5; n++) seg(dx + (dw * n) / 5, 93, dx + (dw * n) / 5, 221, WOOD, 0.6, 1); for (const v of [112, 160, 202]) seg(dx, v, dx + dw, v, '236,190,130', 0.8, 2.6);
    for (const e of [148, 242]) box(e, 84, 10, 138, '#6a4a2e', '236,190,130', 1, 1.4); box(136, 76, 128, 12, '#6a4a2e', '236,190,130', 1, 1.6); if (open < 0.1) { seg(162, 221, 238, 221, '255,206,122', 0.9 * lit, 2); haze(200, 224, 60, 12, 0.7 * lit); }
    quad([[140, 222], [260, 222], [272, 238], [128, 238]], '#5d6888', STONE, 1, 1.6); seg(178, 223, 172, 237, STONE, 0.4, 1); seg(228, 223, 234, 237, STONE, 0.4, 1); if (tint) { g.fillStyle = `rgba(3,5,14,${tint})`; g.fillRect(L, -400, R - L, 1100); }
  };
  return {
    remote({ now, s }) {
      day(0.5); S.far(130, 0.8); knoll(-90, 74, 260, 196, { terr: 4 }); knoll(470, 96, 240, 196, { terr: 4 }); knoll(230, 62, 200, 214, { terr: 6 }); S.ground(212, '#24353c'); house(228, 78, 0.62, now, { lit: 1 }); tell(-40, 240, 0.34, now, { lit: 0.7 }); const Q = curve([-20, 256], [140, 262], [330, 200], [244, 84]), t = ramp(s, 0.2, 6.2); road(Q, 24, 9, 0.9); for (const [x, y, k] of [[340, 226, 0.9], [90, 218, 0.7], [180, 226, 0.7]]) olive(x, y, k, now); for (const [d, c, r] of [[0.08, WIFE, 8], [0, LEVITE, 9]]) { const [x, y] = Q(cl(t * 0.98 - d)), k = lerp(1, 0.55, t); one(x, y - 7 * k, c, r * k, 1, now); }
    },
    fled({ now, s }) {
      sky(1); const u = cl(s / 7.4) * 4, q = Math.min(u, 3.999) % 1; moon(s >= 7.4 ? 300 : lerp(40, 360, q), s >= 7.4 ? 44 : 84 - Math.sin(Math.PI * q) * 50, s >= 7.4 ? 1 : Math.min(1, Math.sin(Math.PI * q) * 2.4), 0); S.far(150, 0.7); S.ground(182, '#24353c'); town(110, 214, 0.9, now, 0.7); house(300, 226, 1.15, now, { lit: 1, stair: 1 }); const Q = curve([-60, 262], [80, 264], [200, 262], [296, 236]), t = ramp(s, 0, 2.6); prints(Q, t, WIFE, 1.2, 0.045); const [x, y] = Q(t); wife(x, y - 6, 9, now); dad(338, 236, 9, now); for (let m = 0; m < 4; m++) { const a = ramp(u, m + 0.75, m + 1); ell(196 + m * 13, 254, 4, 2.8); if (a) { fill(`rgba(222,204,170,${a})`); } } // 月亮升落四回，门前多了四颗石子
    },
    fetch({ now, s }) {
      day(0.55); highland(now, 184, { tops: [100, 112, 92], near: 0 }); house(320, 222, 1.2, now, { lit: 1, stair: 1 }); const t = ramp(s, 0, 4), k = ramp(s, 2.8, 5.4), w = t < 1 ? 1 : 0, X = lerp(-150, 96, t); saddled(X - 44, 236, 0.95, 1, now, w); saddled(X + 22, 250, 0.95, 1, now + 1, w); boy(X - 88, 238, 6, now); lev(X + 76, 232, 9.5, now); prints((q) => [lerp(-300, X - 90, q), 256], 1, MUD, 1.1, 0.05); wife(302, 240, 8.5, now); dad(lerp(330, 212, k), lerp(218, 234, k), 9.5, now); haze(200, 232, 70, 40, k, FATHER);
    },
    feast({ now, s }) {
      const q = (s / 7) * 3, d = q % 1, dn = s >= 6.99 ? 0.2 : Math.sin(Math.PI * d); S.room(now, { FY: 160, win: 296, view: () => { sky(1); day(dn); ell(284 + (s >= 6.99 ? 0.4 : d) * 24, 104 - dn * 12, 5, 5); fill('#ffd890'); } }); haze(296, 104, 70, 60, dn * 1.1, '255,220,160'); S.lamp(96, 96, now, 1 - dn * 0.6); box(83, 98, 30, 4, '#6a4e34', WOOD, 1, 1); ell(200, 222, 92, 25); fill('#5a4636'); ink(GRAIN, 1, 1.4); for (const v of [0.8, 0.6]) { ell(200, 222, 92 * v, 25 * v); ink(GRAIN, 0.3, 0.9); } const n = s >= 6.99 ? 3 : Math.floor(q); bowl(200, 230, 1.7, 1); for (let m = 0; m < 6 - n; m++) loaf(140 + m * 11 + (m > 2 ? 54 : 0), 220 + (m % 2) * 8, 8); jar(306, 236, 38); for (let m = 0; m < n; m++) jar(334 + m * 17, 240 + m * 3, 32); dad(82, 212, 10, now); lev(150, 186, 9.5, now); wife(222, 184, 8, now); boy(280, 196, 6, now); say(88, 212, -0.2, now, FATHER, 0.9, 40, 14); // 一天、两天、三天，喝空的罐子排起来
    },
    stay({ now, s, p }) {
      // 从屋里往门外看：驴已经备好，太阳从左边走到右边
      const k = p.late, x = lerp(lerp(150, 176, ramp(s, 0, 7)), 262, k), y = lerp(112, lerp(112, 128, k), k); g.save(); g.beginPath(); g.rect(116, 60, 178, 132); g.clip(); day(lerp(0.6, 0.95, k)); sun(x, y, 1); S.far(150, 0.8); S.ground(166, k > 0.5 ? '#3a3038' : '#2b3a38'); saddled(176, 188, 0.8, 1, now); saddled(238, 190, 0.8, 1, now + 1); g.restore(); g.fillStyle = '#2a2433'; for (const [a, b, c, d] of [[L, -400, 116 - L, 700], [294, -400, R - 294, 700], [116, -400, 178, 460]]) g.fillRect(a, b, c, d); for (let v = -20, r = 0; v < 192; v += 14, r++) for (const [a, b] of [[L, 104], [306, R]]) { seg(a, v, b, v, MUD, 0.18, 0.8); for (let e = a + (r % 2) * 17; e < b; e += 34) seg(e, v, e, Math.min(192, v + 14), MUD, 0.15, 0.8); } for (const e of [104, 294]) box(e, 52, 12, 141, '#6a4a2e', '236,190,130', 1, 1.5); box(90, 42, 230, 12, '#6a4a2e', '236,190,130', 1, 1.6); g.fillStyle = '#2c2838'; g.fillRect(L, 192, R - L, 400); seg(L, 192, R, 192, STONE, 0.9, 1.3); quad([[116, 192], [294, 192], [lerp(300, 230, k), 290], [lerp(150, 60, k), 290]], `rgba(255,${Math.round(lerp(214, 150, k))},130,0.16)`);
      const go = ramp(s, 0.6, 2.2) * (1 - ramp(s, 3.6, 5.6)); lev(lerp(96, 176, go), lerp(236, 212, go), 9.5, now); wife(62, 240, 8, now); boy(40, 226, 6, now); dad(lerp(300, 232, ramp(s, 1.6, 3)), 218, 9.5, now); say(lerp(300, 232, ramp(s, 1.6, 3)), 218, Math.PI, now, FATHER, ramp(s, 2.6, 3.2), 44, 13); ell(110, 262, 56, 12); fill('#5a4636'); ink(GRAIN, 1, 1.3); loaf(92, 260, 7); loaf(128, 262, 7); bowl(110, 266, 0.9, 1);
    },
    jebus({ now, s, p }) {
      const k = p.on, t = k > 0 ? 1 : ramp(s, 0, 5), m = k > 0 ? ramp(s, 2.4, 6.8) : 0; day(lerp(0.8, 0.4, k)); haze(-20, 150, 260, 90, lerp(0.9, 0.6, k), '255,150,80'); S.far(150, 0.7); knoll(306, 118, 170, 212, { terr: 4 }); knoll(120, 150, 260, 212, { terr: 2 }); S.ground(210, '#24353c'); tell(306, 142, 0.62, now, { lit: 0.8, open: 1, windows: ['240,170,110'] }); const Q = curve([-120, 246], [60, 246], [230, 254], [470, 236]), B = curve([176, 248], [230, 232], [262, 200], [300, 148]); road(B, 14, 7, 0.9); road(Q, 28, 28, 0.9); olive(24, 212, 0.9, now); if (k > 0) { const a = 1 - ramp(s, 1.8, 2.8); for (let n = 1; n < 9; n++) { const [x, y] = B(n / 9); ell(x, y, 2, 1.6); fill(`rgba(${SERVANT},${0.95 * a})`); } }
      const q = lerp(lerp(0.02, 0.46, t), 0.76, m), w = t < 1 || (m > 0 && m < 1) ? 1 : 0; const P = (d) => Q(cl(q - d)); prints(Q, Math.max(0, q - 0.2), LEVITE, 1, 0.03); { const [x, y] = P(0.2); saddled(x, y + 8, 0.7, 1, now, w); } { const [x, y] = P(0.1); saddled(x, y + 14, 0.7, 1, now + 1, w); } { const [x, y] = P(0.06); wife(x, y - 22, 7.5, now); } { const [x, y] = P(-0.02); lev(x, y - 8, 9, now); } { const [x, y] = P(0.02); boy(x + 8, y + 14, 6, now); if (k > 0) say(x + 12, y + 12, -0.9, now, SERVANT, 1 - ramp(s, 1.4, 2.2), 26, 9); }
    },
    sunset({ now, s }) {
      const t = ramp(s, 0.2, 5.6); day(lerp(0.95, 0.12, t)); sun(92, lerp(112, 190, t), 1 - t * 0.5); S.far(160, 0.8); knoll(40, 150, 260, 214, { terr: 3 }); knoll(292, 126, 190, 214, { terr: 5 }); S.ground(206, '#22303a'); tell(292, 148, 0.72, now, { lit: 0.3 + 0.6 * t, open: 1 }); const Q = curve([-60, 258], [90, 262], [220, 236], [286, 158]); road(Q, 26, 10, 0.9); const q = lerp(0.12, 0.62, t), w = t < 1 ? 1 : 0; for (const [d, n] of [[0.16, 0], [0.07, 1]]) { const [x, y] = Q(q - d); saddled(x, y + 4, 0.62, 1, now + n, w); } { const [x, y] = Q(q - 0.115); wife(x, y - 24, 7, now); } { const [x, y] = Q(q + 0.03); lev(x, y - 6, 8.5, now); } { const [x, y] = Q(q - 0.02); boy(x + 8, y + 12, 5.4, now); }
    },
    square({ now, s, p }) {
      const k = p.old, B = k > 0.001; sky(1); S.ground(150, '#262b3c'); const H = [[-150, 210, 1.1], [-20, 188, 0.86], [76, 176, 0.72], [156, 170, 0.66], [240, 170, 0.66], [322, 178, 0.74], [418, 190, 0.88], [548, 212, 1.1]]; H.forEach(([x, y, z], n) => house(x, y, z, now, { lit: B ? 0 : 1 - ramp(s, 0.8 + ((n * 3) % 8) * 0.62, 1.3 + ((n * 3) % 8) * 0.62), stair: 0 })); // 一家家的灯都熄了，门都关着
      for (let n = 0; n < 40; n++) { ell(-60 + RND[n] * 520, 200 + RND[n + 50] * 66, 7 + RND[n + 90] * 5, 2.6); ink(STONE, 0.22, 0.9); } saddled(120, 244, 0.85, 1, now); saddled(286, 246, 0.85, -1, now + 1); lev(196, 234, 9, now); wife(222, 242, 8, now); boy(172, 246, 6, now); if (B) { const t = ramp(s, 0.2, 3), x = lerp(-40, 82, t); prints((q) => [lerp(-120, x - 12, q), 270], t, OLDMAN, 1.1, 0.08); one(x, 256, OLDMAN, 9, 1, now); seg(x + 10, 262, x + 34, 224, WOOD, 1, 2.6); shape([[x + 30, 226], [x + 42, 222, x + 48, 234]]); ink('176,188,210', 1, 4); say(x, 254, -0.2, now, OLDMAN, ramp(s, 3, 3.8), 52, 14); haze(x, 256, 60, 40, 0.8 * k, OLDMAN); }
    },
    fodder({ now, s }) {
      sky(0.8); S.ground(130, '#2a2c3a'); for (const [x, z] of [[-90, 1], [40, 0.8], [360, 0.8], [490, 1]]) house(x, 150, z, now, { lit: 0, stair: 0 }); saddled(66, 236, 1.25, 1, now); lev(270, 158, 10, now); one(346, 162, OLDMAN, 9.5, 1, now); say(278, 158, 0, now, LEVITE, ramp(s, 0.2, 0.8), 44, 14); const it = (n, f) => { const u = ramp(s, 0.6 + n * 1.1, 1.6 + n * 1.1); fade(u, () => { g.save(); g.translate(0, (1 - u) * -16); f(); g.restore(); }); }; it(0, () => { for (let n = 0; n < 26; n++) { const e = (n - 12.5) * 1.9; shape([[160 + e * 1.5, 250], [160 + e * 0.6, 226, 160 + e * 1.7, 200 + (n % 3) * 4]]); ink(GRAIN, 0.95, 1.6); } seg(146, 226, 174, 226, '150,110,60', 1, 4); }); it(1, () => sack(214, 250, 1.7)); it(2, () => { for (const [a, b] of [[262, 248], [280, 250], [271, 241]]) loaf(a, b, 11); }); it(3, () => { jar(326, 252, 46); jar(356, 254, 40); }); // 草、料、饼、酒，什么都不缺
    },
    inside({ now, s }) {
      S.room(now, { FY: 170 }); S.lamp(200, 100, now, 1, 1.2); box(187, 105, 30, 4, '#6a4e34', WOOD, 1, 1); box(-20, 196, 130, 9, '#6a4a2e', '236,190,130', 1, 1.3); for (const e of [-10, 40, 90]) box(e, 205, 8, 34, '#5c4028', WOOD, 1, 1); donkey(6, 238, 1, 1, now); donkey(52, 246, 1, 1, now + 1); for (let n = 0; n < 34; n++) seg(70 + RND[n] * 60, 252 + RND[n + 40] * 6, 76 + RND[n] * 60, 244 + RND[n + 40] * 8, GRAIN, 1, 1.4); shape([[182, 236], [190, 256, 214, 256], [238, 256, 246, 236]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.5); ell(214, 236, 32, 8); fill('#3f6ca4'); ink('196,226,255', 1, 1.4); { const t = (now * 0.5) % 1; ell(214, 236, 6 + t * 24, 1.5 + t * 6); ink('226,240,255', 0.8 * (1 - t), 1); } jar(258, 240, 34); for (const [a, b] of [[306, 246], [326, 250], [316, 239]]) loaf(a, b, 9); bowl(352, 252, 1.1, 1); const t = ramp(s, 0.2, 3.4); one(lerp(420, 292, t), 200, OLDMAN, 9.5, 1, now); lev(lerp(450, 236, t), 206, 9, now); wife(lerp(470, 196, t), 212, 8, now); boy(lerp(490, 156, t), 214, 6, now); haze(230, 210, 150, 60, 0.6 * ramp(s, 3.4, 5.4));
    },
    door({ now, s, p }) {
      const k = p.step, B = k > 0.001; sky(0.8); front(now, { open: 0.42 * k, lit: 1, shake: B ? 0 : (Math.sin(now * 5) > 0.1 ? 1 : 0) * ramp(s, 2.4, 3) }); const t = B ? 1 : ramp(s, 0, 2.6); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, d = 34 + RND[n] * 150, x = 200 + e * d * (B ? 1.05 : 1); one(lerp(200 + e * 330, x, t), 236 + RND[n + 40] * 34 - (d < 70 ? 4 : 0), SCOUNDREL, 5, 1, now); } if (!B) { const a = ramp(s, 2.4, 3); for (const [x, y] of [[178, 176], [216, 160], [196, 200]]) for (const d of [-0.5, 0.5]) { const q = (now * 1.4 + x * 0.01) % 1; g.beginPath(); g.arc(x, y, 6 + q * 9, d * Math.PI - 0.6 + Math.PI / 2, d * Math.PI + 0.6 + Math.PI / 2); ink('255,190,150', a * Math.sin(Math.PI * q), 2.2); } for (let n = 0; n < 16; n++) { const q = (now * 0.7 + RND[n + 90]) % 1; ell(150 + RND[n + 120] * 100, 90 + q * q * 130, 1.5, 1.5); fill(`rgba(${MUD},${a * (1 - q)})`); } } else { one(200, 226, OLDMAN, 10, 1, now); say(200, 230, 0.4, now, OLDMAN, ramp(s, 1.6, 2.4) * (1 - ramp(s, 5, 6)), 70, 16, 0.6); say(200, 230, Math.PI - 0.4, now, OLDMAN, ramp(s, 1.6, 2.4) * (1 - ramp(s, 5, 6)), 70, 16, 0.6); }
    },
    night({ now, s, p }) {
      const k = p.dawn, B = k > 0.001; sky(1 - k * 0.6); { const u = B ? 1 : cl(s / 7.6); moon(lerp(8, 392, u), 32 - Math.sin(Math.PI * u) * 14, cl(0.9 - k * 1.4), 0); } if (k > 0) { K.dawn(k * 0.55); } front(now, { open: 0, lit: B ? 0.5 - 0.5 * k : lerp(0.9, 0.5, ramp(s, 1, 6)), tint: lerp(lerp(0.3, 0.6, B ? 1 : ramp(s, 0.4, 5)), 0.02, k) });
      if (B) { const t = ramp(s, 0.4, 4), x = lerp(330, 226, t), d = ramp(s, 4.6, 7.8); prints((q) => [lerp(420, x + 8, q), 262 - q * 12], t, WIFE, 1, 0.1); wife(x, 244, 6, now, (1 - d) * 0.8); gone(x, 244, d); } // 天亮了，门槛边那一点光熄了
    },
    sill({ now, s }) {
      K.dawn(1); g.save(); g.translate(200, 226); g.scale(1.3, 1.3); g.translate(-200, -222); const t = ramp(s, 0.6, 3.4); sky(0.5); K.dawn(0.8); front(now, { open: t, lit: 0.45 }); lev(196, lerp(204, 208, t), 9, now, ramp(t, 0.4, 0.9)); gone(226, 238); haze(214, 238, 90, 24, 0.7 * t, '255,226,190'); g.restore();
    },
    home({ now, s }) {
      day(0.5); S.far(140, 0.8); knoll(120, 92, 330, 212, { terr: 5 }); knoll(520, 80, 260, 212, { terr: 5 }); S.ground(208, '#24303a'); road((q) => [lerp(L, R, q), 242], 34, 34, 0.9); const t = ramp(s, 1.8, 7.4), X = lerp(70, 236, t), w = s > 1.8 && s < 7.4 ? 1 : 0; prints((q) => [lerp(-300, X - 60, q), 256], 1, LEVITE, 1, 0.03); saddled(X, 246, 1.1, 1, now, w); saddled(X - 92, 252, 1, 1, now + 1, w); gone(X - 4, 182); lev(X + 66, 236, 8.5, now, 0.85); boy(X - 130, 240, 5.5, now); say(X + 60, 230, Math.PI, now, LEVITE, 1 - ramp(s, 1.2, 1.8), 40, 12); house(420, 214, 0.9, now, { lit: 0.5, stair: 1 });
    },
    twelve({ now, s }) {
      // 近处一座房子，十二条路翻过山地，通到十二个支派的城
      sky(0.9); S.far(116, 0.7); S.ground(128, '#1d2c36'); for (const [x, y, w, t] of [[-170, 176, 170, 100], [90, 168, 130, 128], [300, 172, 150, 122], [560, 180, 180, 104], [190, 206, 120, 176], [-60, 226, 130, 184], [450, 226, 130, 182]]) knoll(x, t, w, y, { terr: 2, c: '#22343f' }); const C = [[-70, 178, 0.24], [10, 152, 0.17], [66, 176, 0.22], [116, 144, 0.15], [166, 164, 0.19], [214, 142, 0.15], [258, 168, 0.2], [306, 146, 0.15], [352, 174, 0.22], [408, 152, 0.17], [474, 180, 0.24], [30, 210, 0.27]], t = ramp(s, 0.6, 6.2); C.forEach(([x1, y1, k], n) => { const Q = curve([200, 250], [lerp(200, x1, 0.2), 214], [lerp(200, x1, 1.06), 222 - (n % 3) * 8], [x1, y1]); const P = []; for (let q = 0; q <= 1.001; q += 0.05) P.push(Q(q)); K.path(P); ink('124,112,118', 0.75, 3.6); prints(Q, t, LEVITE, 0.75, 0.07, 0.1); const l = ramp(s, 5.4 + RND[n + 80], 6.4 + RND[n + 80]); tell(x1, y1 + 2, k, now, { lit: 0.2 + 0.8 * l, open: l, windows: ['206,226,255'] }); haze(x1, y1 - 8, 46, 30, l * 0.9, LAMP); if (t < 1) { const [x, y] = Q(t); folk(x, y - 4, 3); } }); house(200, 268, 0.95, now, { lit: 0.5, stair: 1 }); lev(252, 264, 7, now, 0.7);
    },
    hear({ now, s }) {
      sky(0.9); S.far(150, 0.8); S.ground(176, '#24303a'); [[-140, 196, 0.5], [30, 186, 0.36], [130, 182, 0.32], [262, 182, 0.32], [372, 186, 0.38], [540, 196, 0.5]].forEach(([x, y, k], n) => tell(x, y, k, now, { lit: ramp(s, 0.2 + n * 0.3, 1.2 + n * 0.3), open: ramp(s, 0.6 + n * 0.3, 1.6 + n * 0.3), windows: ['206,226,255'] })); const t = ramp(s, 1.4, 5.6), C = [[30, 194], [130, 190], [262, 190], [372, 194], [-140, 206], [540, 206]]; for (let n = 0; n < 66; n++) { const [cx, cy] = C[n % 6], a = Math.PI * (0.94 + 1.12 * (n / 65)), r = 0.72 + (n % 4) * 0.24 + RND[n] * 0.1, u = cl(t * 1.3 - RND[n + 70] * 0.3); folk(lerp(cx + (RND[n + 140] - 0.5) * 60, 200 + Math.cos(a) * 124 * r, u), lerp(cy + 4 + RND[n + 200] * 16, 256 + Math.sin(a) * 40 * r, u), 4); } gone(200, 254, ramp(s, 4.6, 6)); // 众人聚拢来，前面是那一盏熄掉的光
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
