// 《列王纪上》第 18 章故事版的画面：第三年，以利亚去见亚哈；迦密山上两座坛，巴力没有回应，耶和华的火降下来；然后一小片云从海里上来，大雨。
// 光：以利亚 = 金，亚哈 = 紫（窄金额带），俄巴底 = 青绿，巴力的先知 = 暗红，亚舍拉的先知 = 粉紫，仆人 = 淡绿，百姓 = 白。上帝只用从上面来的光与火。
// 以利亚的外衣平放在地上。先知划伤自己只画丢在地上的刀和矛；基顺河边只画灯一盏盏灭。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, BAAL, EARTH, IVORY, OBADIAH, WOOD, prophets } from './1kings-17.js';

const ASHERAH = '222,160,206', SERVANT = '206,236,190';
const RND = (() => { const r = seeded(18018); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '到了第三年', set: 'third', dur: 7.5, p: {} },
  { at: '每五十人藏在一个洞里', set: 'caves', dur: 7.5, p: {} },
  { at: '两个人把这地分开', set: 'grass', dur: 7.5, p: {} },
  { at: '真是你吗，我主以利亚', set: 'meet', dur: 7, p: {} },
  { at: '王派人到各国找过以利亚', set: 'afraid', dur: 7.5, p: {} },
  { at: '亚哈也出来迎以利亚', set: 'sworn', dur: 7.5, p: {} },
  { at: '你这个害以色列遭灾的人', set: 'trouble', dur: 7.5, p: {} },
  { at: '召集到海边的迦密山', set: 'gather', dur: 8, p: {} },
  { at: '百姓一句话也没有回答', set: 'choose', dur: 7.5, p: {} },
  { at: '牵两头公牛来', set: 'bulls', dur: 7.5, p: {} },
  { at: '从早晨喊到中午', set: 'morning', dur: 8, p: {} },
  { at: '以利亚嘲笑他们', set: 'mock', dur: 7.5, p: {} },
  { at: '他们喊得更大声', set: 'silent', dur: 8, p: {} },
  { at: '取了十二块石头', set: 'twelve', dur: 8, p: {} },
  { at: '他在坛的四周挖了一条沟', set: 'trench', dur: 7.5, p: {} },
  { at: '用四个罐子装满水', set: 'water', dur: 8, p: {} },
  { at: '以利亚走上前来祷告', set: 'pray', dur: 7.5, p: {} },
  { at: '耶和华的火降下来', set: 'fire', dur: 8, p: {} },
  { at: '全体百姓看见了', set: 'bow', dur: 8, p: {} },
  { at: '带到山下的基顺河边', set: 'kishon', dur: 8, p: {} },
  { at: '他自己上了山顶', set: 'summit', dur: 7.5, p: {} },
  { at: '有一小片云从海里上来', set: 'cloud', dur: 8, p: {} },
  { at: '天上布满乌云', set: 'rain', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = prophets(K), { above, boulder, carmel, curve, day, eli, fade, fire, folks, haze, idol, king, land, mantle, one, ox, prints, pts, road, samaria, say, shape, smoke, spear, sun, sword, veil, village, vision, who, wild } = S;
  /** 巴力的石柱：底宽顶窄、顶上斜着削平的粗石，立在几块矮石上；gray 换成灰的，base 0 不画矮石 */
  const baalStone = (x, y, k, gray = 0, base = 1) => at(x, y, 0, () => { g.scale(k, k); const c = gray ? '232,216,190' : '250,170,140'; if (base) for (const [u, w] of [[-10, 9], [1, 10], [11, 8]]) { path([[u - w * 0.6, 1], [u - w * 0.5, -5], [u + w * 0.45, -6], [u + w * 0.6, 1]]); g.closePath(); fill(gray ? '#454b62' : '#5c3834'); ink(c, 0.8, 0.8); } path([[-10, -5], [-8.6, -20], [-7, -38], [-3, -41], [5, -37], [6.4, -26], [8.4, -16], [10, -5]]); g.closePath(); fill(gray ? '#59607c' : '#83483f'); ink(c, 1, 0.9); path([[-7, -38], [-2, -34], [5, -37]]); ink(c, 0.6, 0.7); path([[-2, -34], [-1, -22], [-3, -6]]); ink(c, 0.4, 0.7); });
  const ahab = (x, y, r, now, a = 1) => king(x, y, r, now, AHAB, a), oba = (x, y, r, now, a = 1) => who(x, y, r, now, OBADIAH, a);
  /** 迦密山顶：后面一条海，前面是干黄的山顶。dark 0–1 天色压暗 */
  const top = (now, dayK = 0.6, wet = 0) => { day(dayK); g.fillStyle = '#1f4f7a'; g.fillRect(L, 142, R - L, 60); seg(L, 142, R, 142, LAMP, 0.8, 1.1); for (let n = 0; n < 34; n++) { const x = L + RND[n] * (R - L) + Math.sin(now * 0.5 + n) * 5, y = 148 + (n % 5) * 6; shape([[x - 12, y], [x, y - 2, x + 12, y]]); ink(LAMP, 0.4, 0.9); } const P = [[L, 186], [-240, 172], [-60, 178], [90, 168], [240, 170], [400, 176], [560, 168], [R, 182]]; path([...P, [R, 700], [L, 700]]); g.closePath(); fill(wet ? '#2b4440' : '#43383f'); path(P); ink('236,206,160', 0.8, 1.3); for (let n = 0; n < 60; n++) { const x = L + RND[n + 40] * (R - L), y = 186 + RND[n + 110] * 110; seg(x, y, x + 8 + RND[n] * 14, y + 2, EARTH, 0.28, 0.9); } };
  // ── 十二块石头的坛：四层，每层三块；(x, y) 是坛底中间 ──
  const SLOT = Array.from({ length: 12 }, (_, n) => [(n % 3 - 1) * (34 - Math.floor(n / 3) * 2), -Math.floor(n / 3) * 15, 33 - Math.floor(n / 3) * 2]);
  const stone = (x, y, w, n, r = 0, hot = 0) => at(x, y, r, () => { path([[-w / 2, -1], [-w / 2 + 2, -11 - RND[n + 200] * 3], [-w * 0.2, -15], [w * 0.28, -14 - RND[n + 220] * 2], [w / 2, -10], [w / 2 - 1, 0], [0, 1]]); g.closePath(); fill(['#5a6384', '#4f5878', '#646d8e'][n % 3]); if (hot > 0.01) fill(`rgba(255,170,80,${hot})`); ink(IVORY, 0.95, 1.3); });
  const altar12 = (x, y, k, hot = 0) => at(x, y, 0, () => { g.scale(k, k); SLOT.forEach(([u, v, w], n) => stone(u, v, w, n, 0, hot)); });
  const logs = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 5; n++) seg(-44, -3 - (n % 2) * 6 - (n > 2 ? 5 : 0), 44, -5 - ((n + 1) % 2) * 6 - (n > 2 ? 5 : 0), WOOD, 1, 5); for (let n = -3; n <= 3; n++) { ell(n * 12, -14, 3.4, 3); fill('#7a5638'); ink('246,206,150', 0.9, 1); } }));
  const meat = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (const [u, v, w] of [[-24, 0, 15], [2, 0, 17], [27, 0, 14], [-10, -9, 14], [16, -9, 13]]) { path([[u - w, v], [u - w * 0.7, v - 10], [u + w * 0.2, v - 12], [u + w * 0.9, v - 7], [u + w, v]]); g.closePath(); fill('#8a5044'); ink('244,190,160', 0.95, 1.2); } }));
  /** 坛四周的沟：back 先画（坛后面那半圈一起画），w 水有多满 */
  const trench = (x, y, k, q, w = 0, now = 0) => { if (q < 0.01) return; fade(q, () => { ell(x, y, 106 * k, 27 * k); fill('#1b1622'); ink('236,206,160', 1, 1.6); if (w > 0.01) { ell(x, y, 104 * k, 26 * k); fill(`rgba(60,140,196,${0.9 * w})`); for (let n = 0; n < 12; n++) { const t = n * 0.52 + now * 0.16; ell(x + Math.cos(t) * 94 * k, y + Math.sin(t) * 23 * k, 7 * k, 1.4 * k); ink('214,240,255', 0.8 * w, 1); } } ell(x, y, 82 * k, 19 * k); fill('#43383f'); ink('236,206,160', 0.8, 1.1); }); };
  const baalAltar = (x, y, k) => { for (let r = 0; r < 4; r++) for (let n = 0; n < 4; n++) { const w = 25 * k; stone(x + (n - 1.5) * w + (r % 2 ? 3 : -3) * k, y - r * 13 * k, w, n + r * 4 + 30); } g.fillStyle = 'rgba(120,40,40,0.28)'; g.fillRect(x - 52 * k, y - 56 * k, 104 * k, 57 * k); logs(x, y - 53 * k, k * 0.95); meat(x, y - 70 * k, k * 0.95); };
  const elijahAltar = (x, y, k, now, { w = 0, dug = 1, hot = 0, load = 1 } = {}) => { trench(x, y + 2, k, dug, w, now); altar12(x, y, k, hot); if (load) { logs(x, y - 59 * k, k); meat(x, y - 76 * k, k); } if (w > 0.01) for (let n = 0; n < 9; n++) { const u = x + (n - 4) * 11 * k; path([[u, y - 60 * k], [u + 2, y - 40 * k], [u - 1, y - 20 * k], [u + 1, y]]); ink('170,216,250', 0.7 * w, 1.4); } };
  const crowd = (n, x, y, w, h, seed, now, r = 4.8) => folks(pts(n, x, y, w, h, seed), now, { r });
  const drops = (now, a, wind) => { for (let n = 0; n < 190; n++) { const t = (((now * 1.5 + RND[n + 400]) % 1) + 1) % 1, x = L - 60 + RND[n + 600] * (R - L + 160) - t * 60 * wind, y = lerp(-90, 310, t); seg(x, y, x - 7 * wind, y + 17, '190,220,250', 0.55 * a, 1.1); } };
  return {
    third({ now, s }) {
      day(0.5); wild(150); for (let n = 0; n < 30; n++) { const x = L + RND[n + 250] * (R - L), y = 170 + RND[n + 280] * 120; path([[x, y], [x + 10, y + 4], [x + 18, y + 1], [x + 30, y + 7]]); ink('16,10,20', 0.8, 1.4); seg(x + 18, y + 1, x + 22, y - 5, '16,10,20', 0.8, 1.2); } samaria(330, 206, 0.6, now, { lit: 0.25 }); const k = ramp(s, 0.4, 2.2), P = curve([40, 250], [110, 270], [190, 262], [262, 236]), t = ramp(s, 2.2, 7); above(60, k * (1 - 0.5 * t), now); prints(P, t, '255,214,120', 1.1, 0.06); const [x, y] = P(t); eli(x, y - 9, 13, now);
    },
    caves({ now, s }) {
      sky(0.7); g.fillStyle = '#2c2a44'; path([[L, 40], [-160, 20], [40, 44], [200, 16], [360, 42], [560, 18], [R, 40], [R, 700], [L, 700]]); g.closePath(); fill('#2c2a44'); ink(EARTH, 0.7, 1.4); for (let n = 0; n < 40; n++) { const x = L + RND[n + 300] * (R - L), y = 50 + RND[n + 340] * 150; path([[x, y], [x + 18, y - 8], [x + 40, y - 3]]); ink(EARTH, 0.3, 1); } g.fillStyle = '#373250'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, EARTH, 0.7, 1.2); const k = ramp(s, 0.2, 2); for (const e of [0, 1]) { const X = e ? 296 : 104; path([[X - 84, 214], [X - 78, 160], [X - 50, 122], [X - 10, 108], [X + 40, 116], [X + 74, 150], [X + 84, 214]]); g.closePath(); fill('#0a0c18'); ink('246,214,170', 1, 1.8); haze(X, 180, 90, 60, 0.6 * k); for (let n = 0; n < 50; n++) one(X - 60 + (n % 10) * 13.4 + (RND[n + e * 50 + 1200] - 0.5) * 9, 152 + Math.floor(n / 10) * 12.5 + (RND[n + e * 50 + 1300] - 0.5) * 9, LAMP, 4.2, cl(k * 2.4 - n * 0.026), now); } const t = ramp(s, 1.2, 6.8), x = lerp(20, 296, t); for (let n = 0; n < 5; n++) if (t > 0.18) S.cakeOn(66 + n * 18, 232, 8, 1, 1); if (t > 0.25) S.flask(170, 238, 0.8); if (t > 0.85) { for (let n = 0; n < 5; n++) S.cakeOn(252 + n * 16, 232, 8, ramp(t, 0.85, 1), 1); S.flask(346, 238, 0.8 * ramp(t, 0.85, 1) + 0.01); } oba(x, 260, 12, now); if (t < 0.9) { S.basket(x + 28, 268, 0.6); }
    },
    grass({ now, s }) {
      day(0.65); wild(140); sun(200, 50, 14, now); for (let n = 0; n < 26; n++) { const x = L + RND[n + 250] * (R - L), y = 170 + RND[n + 280] * 120; path([[x, y], [x + 10, y + 4], [x + 18, y + 1], [x + 30, y + 7]]); ink('16,10,20', 0.8, 1.4); } const A = curve([200, 290], [190, 240], [110, 220], [20, 176]), B = curve([200, 290], [210, 240], [290, 220], [380, 176]); road(A, 34, 10, 0.7); road(B, 34, 10, 0.7); S.stillHorse(178, 236, 0.62); S.donkey(232, 238, 0.7, 1, now, {}); const t = ramp(s, 0.8, 7), [x, y] = A(0.12 + t * 0.82), [u, v] = B(0.12 + t * 0.82); oba(x, y - 8, lerp(12, 8, t), now); ahab(u, v - 8, lerp(12, 8, t), now); fade(ramp(s, 5, 6.6), () => { for (let n = 0; n < 7; n++) { seg(48 + n * 5, 196, 45 + n * 5 + (n % 3) * 2, 184 - (n % 2) * 4, '150,214,150', 1, 1.5); } });
    },
    meet({ now, s }) {
      day(0.5); wild(150); road(curve([-120, 262], [80, 236], [240, 262], [R - 200, 236]), 34, 26, 0.7); mantle(330, 242, 0.85); eli(lerp(320, 246, ramp(s, 0, 2.2)), 226, 13, now); const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 4.6); oba(lerp(30, 158, t), lerp(226, 252, k), lerp(12, 9.5, k), now); fade(k, () => { ell(160, 262, 26, 4); fill(`rgba(${OBADIAH},0.45)`); }); say(246, 226, Math.PI, now, '255,214,120', ramp(s, 4.8, 5.8), 60, 18, 0.4);
    },
    afraid({ now, s }) {
      day(0.35); wild(156); eli(330, 236, 12, now); oba(70, 246, lerp(12, 9, ramp(s, 4, 6.5)), now, 1 - 0.35 * ramp(s, 4, 6.5)); vision(200, 96, 176, 74, ramp(s, 0.4, 1.8), () => { ahab(200, 112, 8, now); const C = [[70, 74], [120, 134], [138, 50], [270, 48], [286, 134], [334, 78]]; C.forEach(([x, y], n) => { village(x, y, 0.2, 0.7, now, n * 0.15); const t = cl(s * 0.42 - 0.6 - n * 0.12) , q = t < 0.5 ? t * 2 : 2 - t * 2; if (t > 0 && t < 1) one(lerp(200, x, q), lerp(112, y + 6, q), LAMP, 4, 1, now); for (let m = 1; m < 7; m++) { ell(lerp(200, x, m / 7), lerp(112, y + 6, m / 7), 1.9, 1.6); fill(`rgba(${LAMP},${0.95 * cl(t * 4)})`); } }); });
    },
    sworn({ now, s }) {
      day(0.45); land(150); samaria(346, 192, 0.5, now, { lit: 0.7 }); road(curve([-120, 256], [80, 262], [220, 240], [340, 196]), 32, 8, 0.7); mantle(36, 260, 0.75); eli(96, 236, 13, now); const t = ramp(s, 0.2, 2.8), k = ramp(s, 3, 6.6), P = curve([140, 246], [220, 244], [280, 216], [330, 196]); { const [x, y] = P(s < 3 ? t : lerp(1, 0.62, k)); oba(x + (s >= 3 ? 16 * k : 0), y + (s >= 3 ? 14 * k : 0), lerp(11, 7, s < 3 ? t : 1 - k * 0.7), now); } if (s > 2.8) { const [x, y] = P(lerp(1, 0.28, k)); ahab(x, y - 6, lerp(6, 12.5, k), now); for (let n = 0; n < 4; n++) { const [u, v] = P(lerp(1, 0.52 + n * 0.09, k)); one(u, v + 10 * k, LAMP, lerp(3, 5, k), 1, now); } }
    },
    trouble({ now, s }) {
      day(0.4); wild(156); const a = ramp(s, 0.2, 1) * (1 - ramp(s, 2.8, 3.4)), b = ramp(s, 3.6, 4.4); mantle(34, 260, 0.75); eli(112, 232, 13, now); ahab(268, 232, 13, now, 1 - 0.3 * ramp(s, 4.4, 6.6)); say(268, 232, Math.PI, now, AHAB, a, 80, 20, 0.45); say(112, 232, 0, now, '255,214,120', b, 80, 20, 0.45); fade(ramp(s, 4, 6), () => { haze(346, 200, 60, 70, 0.6, BAAL); baalStone(330, 236, 1.5, 1); idol(372, 238, 1.7, 2); });
    },
    gather({ now, s }) {
      day(0.4); carmel(now, { y: 206, k: 1, green: 0 }); const t = ramp(s, 0, 7.4), W = curve([420, 276], [330, 262], [250, 200], [214, 128]), B = curve([60, 296], [120, 268], [150, 196], [196, 124]); for (let n = 0; n < 60; n++) { const q = cl(t * 1.5 - n * 0.013), [x, y] = W(lerp(0, 1 - (n % 20) * 0.036, q)); one(x + (RND[n + 500] - 0.5) * 34 * (1 - q * 0.4), y + (RND[n + 560] - 0.5) * 16, LAMP, lerp(4.8, 3.2, q), 1, now); } for (let n = 0; n < 44; n++) { const q = cl(t * 1.5 - n * 0.014), [x, y] = B(lerp(0, 1 - (n % 22) * 0.03, q)); one(x + (RND[n + 700] - 0.5) * 24, y + (RND[n + 760] - 0.5) * 12, n < 24 ? BAAL : ASHERAH, lerp(4.8, 3.2, q), 1, now); } eli(236, 104, 9, now);
    },
    choose({ now, s }) {
      top(now, 0.6); haze(60, 150, 90, 100, 0.8); above(50, 0.9, now, -60); baalStone(344, 212, 1.9); haze(344, 180, 70, 70, 0.8, BAAL); const w = Math.sin(s * 2.2) * 40 * (1 - ramp(s, 3.6, 5.2)); folks(pts(46, 232, 240, 120, 28, 7).map(([x, y], n) => [x + w * (0.6 + 0.4 * RND[n]), y]), now, { r: 5 }); eli(70, 222, 13, now); say(70, 222, 0.1, now, '255,214,120', ramp(s, 3, 4) * (1 - ramp(s, 5.6, 6.6)), 60, 18, 0.35);
    },
    bulls({ now, s }) {
      top(now, 0.65); const t = ramp(s, 0.2, 3); const k = ramp(s, 3, 5.4); crowd(16, 200, 200, 60, 10, 6, now, 4.4); for (const [x, x0] of [[112, -130], [268, 480]]) { ox(lerp(x0, x, t), 258, 0.92, t < 1 ? s * 5 : 0); logs(x, 284, 0.9, k); } eli(24, 226, 12.5, now); folks(pts(16, 372, 226, 32, 44, 4), now, { r: 5.4, c: BAAL });
    },
    morning({ now, s }) {
      const t = cl(s / 7.4); top(now, 0.3 + 0.5 * t); sun(lerp(20, 200, t), lerp(128, 34, Math.sin(t * Math.PI / 2)), 13, now); haze(200, 200, 150, 50, 0.4, BAAL); const D = []; for (let n = 0; n < 26; n++) { const a = n / 26 * 6.283 + s * 0.5; D.push([200 + Math.cos(a) * 116, 236 + Math.sin(a) * 30 - Math.abs(Math.sin(s * 4 + n * 1.3)) * 8 * (s < 8 ? 1 : 0), Math.sin(a)]); } for (const [x, y, z] of D) if (z < 0) one(x, y, BAAL, 6, 1, now); baalAltar(200, 246, 0.9); for (const [x, y, z] of D) if (z >= 0) one(x, y, BAAL, 6.6, 1, now); eli(370, 214, 9, now, 0.8);
    },
    mock({ now, s }) {
      top(now, 0.85); sun(352, 34, 13, now); baalAltar(96, 246, 0.72); folks(pts(22, 96, 266, 130, 12, 5), now, { r: 5.4, c: BAAL }); boulder(326, 250, 0.7); eli(280, 226, 13, now); say(280, 226, Math.PI, now, '255,214,120', ramp(s, 0.4, 1.4), 70, 20, 0.4); vision(216, 104, 116, 58, ramp(s, 2, 3.4), () => { S.mat(216, 124, 130); const k = ramp(s, 3.6, 5.4); at(lerp(218, 252, k), lerp(130, 122, k), -1.57 * k, () => baalStone(0, 0, 1.6, 0, 0)); });
    },
    silent({ now, s }) {
      const t = ramp(s, 0.4, 7); top(now, lerp(0.8, 0.35, t)); sun(lerp(230, 372, t), lerp(40, 118, t * t), 13, now); baalAltar(200, 240, 0.9); const P = pts(28, 200, 262, 250, 22, 12); P.forEach(([x, y], n) => { const f = ramp(s, 2 + RND[n] * 3, 4 + RND[n] * 3); one(x + (1 - f) * Math.sin(s * 9 + n) * 7, y - (1 - f) * Math.abs(Math.sin(s * 7 + n * 2)) * 14 + f * 6, BAAL, lerp(6.8, 4.6, f), 1 - 0.55 * f, now); }); const d = ramp(s, 3.4, 5); for (const [x, y, r] of [[82, 222, 0.3], [300, 226, -0.4], [330, 268, 0.2]]) at(x, y, 1.4 + r, () => fade(d, () => sword(0, 0, 0.9, 0))); for (const [x, y, r] of [[60, 256, 1.3], [350, 238, -1.4]]) at(x, y, r, () => fade(d, () => spear(0, 0, 44, 1)));
    },
    twelve({ now, s }) {
      top(now, 0.4); SLOT.forEach(([u, v, w], n) => { const q = ramp(s, 0.8 + n * 0.46, 1.8 + n * 0.46), x0 = 60 + RND[n + 240] * 280, y0 = 226 + RND[n + 260] * 40, k = 1.15; stone(lerp(x0, 200 + u * k, q), lerp(y0, 246 + v * k, q) - Math.sin(q * Math.PI) * 26, w * k, n, (1 - q) * (RND[n] - 0.5) * 2.4); }); eli(94, 232, 13, now); folks(pts(34, 200, 278, 300, 14, 6).map(([x, y], n) => [lerp(x + (x - 200) * 0.8, x, ramp(s, 0, 2)), y + 2]), now, { r: 5 }); mantle(350, 242, 0.75);
    },
    trench({ now, s }) {
      top(now, 0.36); trench(200, 248, 1.15, ramp(s, 0.4, 3)); altar12(200, 246, 1.15); const k = ramp(s, 3, 4.6), b = ramp(s, 4.8, 6.6); if (k > 0.01) logs(200, lerp(120, 178, k), 1.15, k); if (b > 0.01) meat(200, lerp(100, 158.6, b), 1.15, b); const a = ramp(s, 0.2, 3.2) * 6.283; eli(s < 3.4 ? 200 + Math.cos(Math.PI + a) * 140 : 60, s < 3.4 ? 244 + Math.sin(Math.PI + a) * 34 : 244, 12, now); mantle(352, 232, 0.70);
    },
    water({ now, s }) {
      top(now, 0.34); const w = ramp(s, 1.2, 7); elijahAltar(200, 246, 1.15, now, { w }); [[96, 120], [160, 104], [240, 104], [304, 120]].forEach(([x, y], n) => { const e = n < 2 ? 1 : -1, c = s * 0.42, q = c < 3 ? Math.sin(Math.PI * (c % 1)) : 0, X = x + e * 16 * q, Y = y - 6 * q; fade(1 - ramp(s, 7.1, 7.9), () => at(X, Y, e * 1.9 * q, () => S.pot(0, 18, 36))); if (q > 0.45) for (let m = 0; m < 4; m++) { const x1 = X + e * (24 + m * 2), y1 = Y + 6; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(x1 + e * 14, y1 + 12, x1 + e * (17 + m), 168); ink('150,206,250', 0.9, 2); } }); crowd(26, 200, 290, 320, 6, 6, now); eli(48, 240, 12, now);
    },
    pray({ now, s }) {
      top(now, 0.2); veil(0.25); elijahAltar(226, 246, 1.1, now, { w: 1 }); const t = ramp(s, 0.2, 2.6); eli(lerp(10, 82, t), 238, 13.5, now); for (let n = 0; n < 16; n++) { const q = (((now * 0.16 + n / 16) % 1) + 1) % 1, a = ramp(s, 2.4, 4); ell(82 + Math.sin(q * 7 + n) * 7, lerp(222, 20, q), 2, 2); fill(`rgba(255,220,140,${a * Math.sin(Math.PI * q)})`); } above(200, ramp(s, 5, 7.4) * 0.6, now); crowd(26, 230, 290, 330, 6, 6, now, 4.4);
    },
    fire({ now, s }) {
      const k = ramp(s, 0.5, 1.6), b = ramp(s, 1.8, 6), e = ramp(s, 6, 7.8); top(now, 0.12); haze(200, 60, 420, 220, 0.9 * k * (1 - 0.4 * e)); haze(200, 210, 260, 110, k, '255,150,70'); trench(200, 248, 1.15, 1, 1 - b, now); if (b < 0.99) fade(1 - ramp(b, 0.55, 1), () => { altar12(200, 246, 1.15, 0.8 * b); if (b < 0.45) { logs(200, 178, 1.15, 1 - b * 2.2); meat(200, 158.6, 1.15, 1 - b * 2.2); } }); const y1 = lerp(-90, 246, k), W = 62 * (1 - 0.7 * e); if (k > 0.01) for (const [w, c, o] of [[1.5, '255,120,50', 0.34], [1, '255,170,80', 0.62], [0.62, '255,220,140', 0.85], [0.26, '255,252,232', 1]]) { const A = [], B = []; for (let n = 0; n <= 16; n++) { const q = n / 16, y = lerp(-95, y1, q), f = W * w * (0.55 + 0.6 * q) * (1 + 0.16 * Math.sin(now * 9 + n * 1.7)); A.push([200 - f + Math.sin(now * 7 + n) * 5, y]); B.unshift([200 + f + Math.sin(now * 8 + n * 1.3) * 5, y]); } path([...A, [200, y1 + 10], ...B]); g.closePath(); fill(`rgba(${c},${o * (1 - 0.45 * e)})`); } if (k > 0.3) fade(1 - ramp(b, 0.25, 0.75), () => altar12(200, 246, 1.15, 0.35 + 0.6 * b)); if (k > 0.9) { for (let n = 0; n < 9; n++) fire(200 + (n - 4) * 22, 252 + (n % 2) * 5, 1.7 * (1 - 0.75 * e), now + n, 1 - 0.4 * e); for (let n = 0; n < 50; n++) { const q = (((now * 0.5 + RND[n + 800]) % 1) + 1) % 1, u = (RND[n + 860] - 0.5) * 2; ell(200 + u * (40 + 190 * q), 246 - q * 200 * (0.5 + RND[n + 920] * 0.6), 2.2, 2.2); fill(`rgba(255,214,130,${(1 - q) * 0.95})`); } } eli(34, 240, 12.5, now); folks(pts(26, 200, 288, 380, 6, 6).map(([x, y]) => [x, y + 2]), now, { r: 5 });
    },
    bow({ now, s }) {
      top(now, 0.14); above(200, 1, now, -60); haze(200, 246, 150, 40, 0.9, '255,170,90'); ell(200, 244, 96, 20); fill('#1b1218'); ink('255,190,110', 0.9, 1.5); for (let n = 0; n < 16; n++) { const x = 126 + n * 10, y = 240 + (n % 3) * 5; ell(x, y, 3 + (n % 2), 1.6); fill(`rgba(255,${150 + (n % 3) * 30},80,${0.6 + 0.4 * Math.sin(now * 2 + n)})`); } smoke(200, 236, 90, now, 0.6, 1.2); const k = ramp(s, 1, 4); for (let n = 0; n < 72; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (124 + RND[n + 1000] * 190), y0 = 196 + RND[n + 1080] * 62, d = ramp(s, 1 + RND[n] * 1.4, 2.6 + RND[n] * 1.6); one(x, y0 + 18 * d - 6, LAMP, lerp(5.6, 4.2, d), 1, now); if (d > 0.3) { ell(x, y0 + 20 * d, 8 * d, 1.6); fill(`rgba(${LAMP},${0.5 * d})`); } } eli(92, 226, 13, now); haze(200, 120, 260, 90, 0.5 * k);
    },
    kishon({ now, s }) {
      sky(0.7); carmel(now, { y: 160, k: 0.72, green: 0 }); g.fillStyle = '#1c2038'; path([[L, 214], [60, 206], [240, 212], [420, 204], [R, 212], [R, 700], [L, 700]]); g.closePath(); fill('#1c2038'); ink(EARTH, 0.6, 1.2); { const P = []; for (let x = L; x <= R; x += 14) P.push([x, 250 + Math.sin(x * 0.017) * 9]); path([...P, ...P.slice().reverse().map(([x, y]) => [x, y + 24])]); g.closePath(); fill('#245078'); path(P); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 22; n++) { const x = L + (((RND[n] + now * 0.03) % 1) + 1) % 1 * (R - L), y = 262 + Math.sin(x * 0.017) * 9; shape([[x, y], [x + 13, y - 3, x + 26, y]]); ink(LAMP, 0.5, 1); } } const t = ramp(s, 0, 2.6); for (let n = 0; n < 30; n++) { const q = ramp(s, 2.8 + (n / 30) * 3.6, 3.4 + (n / 30) * 3.6), x = lerp(190 + (n % 5) * 8, 64 + (n % 15) * 20, t), y = lerp(110 + n * 1.4, 222 + Math.floor(n / 15) * 13, t); if (q < 1) one(x, y, BAAL, 5.6, 1 - q, now); } eli(lerp(214, 32, t), lerp(96, 230, t), lerp(9, 12, t), now); veil(0.2 * ramp(s, 4, 7));
    },
    summit({ now, s }) {
      day(0.2); carmel(now, { y: 226, k: 1.2, green: 0 }); const k = ramp(s, 3.6, 5.6), t = ramp(s, 0, 3.2), y = lerp(176, 108, t); eli(lerp(290, 214, t), y + 7 * k, lerp(12.5, 9, k), now); if (k > 0.05) { ell(214, 124, 26 * k, 3.4); fill(`rgba(255,214,120,${0.6 * k})`); } S.mat(330, 236, 90); S.bowl(312, 238, 0.8, 0, 1); S.cakeOn(338, 236, 10, 1, 1); S.flask(362, 240, 0.7); ahab(330, 212, 11, now); for (let n = 0; n < 4; n++) { const q = (((now * 0.2 + n / 4) % 1) + 1) % 1; path([[-40 + q * 120, 60 + n * 18], [-10 + q * 120, 54 + n * 18], [20 + q * 120, 60 + n * 18], [48 + q * 120, 56 + n * 18]]); ink('190,220,250', 0.6 * Math.sin(Math.PI * q) * ramp(s, 0.6, 2), 1.4); }
    },
    cloud({ now, s }) {
      day(0.35); g.fillStyle = '#1f4f7a'; g.fillRect(L, 134, R - L, 200); seg(L, 134, R, 134, LAMP, 0.9, 1.3); for (let n = 0; n < 60; n++) { const y = 142 + (n % 9) * 11, x = L + RND[n] * (R - L) + Math.sin(now * 0.5 + n) * 6, w = 8 + (n % 9) * 2; shape([[x - w, y], [x, y - 2.4, x + w, y]]); ink(LAMP, 0.42, 0.9); } path([[R, 176], [420, 180], [330, 196], [240, 222], [150, 246], [40, 262], [L, 268], [L, 700], [R, 700]]); g.closePath(); fill('#43383f'); ink('236,206,160', 0.9, 1.4); eli(330, 252, 9.5, now); ell(330, 262, 26, 3.4); fill('rgba(255,214,120,0.55)'); mantle(380, 254, 0.65); const c = cl(s / 6.2) * 7, i = Math.min(6, Math.floor(c)), q = c >= 7 ? 0.5 : c - i, u = c >= 6.5 ? 1 : Math.sin(Math.PI * q); for (let n = 0; n < 7; n++) if (n <= i && (n < i || q > 0.4)) { for (let m = 0; m < 5; m++) { ell(lerp(290, 190, m / 4) + n * 2, lerp(236, 214, m / 4) + n * 8 * (0.4 + 0.6 * m / 4) + 10, 2.6, 1.4); fill(`rgba(${SERVANT},0.6)`); } } who(lerp(300, 178, u), lerp(246, 226, u), 9.5, now, SERVANT); const k = ramp(s, 5.4, 7.4); if (k > 0.01) { haze(92, 120, 40, 30, 0.8 * k, '220,232,255'); for (const [a, b, r] of [[-9, 2, 6], [0, -2, 8], [9, 1, 6.5], [2, 4, 7]]) { ell(92 + a, lerp(136, 118, k) + b, r, r * 0.72); fill(`rgba(222,232,252,${0.95 * k})`); } }
    },
    rain({ now, s }) {
      const k = ramp(s, 0, 2.4); day(0.3 * (1 - k)); land(156); S.hill(344, 124, 130, 180, '#22304a'); S.hebron(344, 156, 0.4, now, { lit: 0.8, gate: 0.5 }); road(curve([-160, 256], [60, 262], [220, 250], [340, 176]), 38, 8, 0.6); for (let n = 0; n < 9; n++) S.cloud(lerp(-520 + n * 60, L + 60 + n * 150, k), 6 + (n % 2) * 22, 230, 74, now, 0.12, 1, 34, n); const t = ramp(s, 1.6, 7.6), x = lerp(-60, 118, t), y = lerp(262, 258, t); ahab(x - 6, y - 66, 11, now); S.chariot(x, y, 0.95, now, { run: s < 7.8 ? 1 : 0, c: '#5a3c28', line: '222,176,116', coat: ['#4a3c4c', LAMP, AHAB] }); const e = lerp(60, 272, t); prints((q) => [lerp(40, e - 14, q), 250 - q * 16], 1, '255,214,120', 1, 0.1); eli(e, lerp(236, 218, t), 12.5, now); drops(now, ramp(s, 1.6, 3.4), 1); veil(0.12 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
