// 《列王纪下》第 8 章故事版的画面：妇人七年后回来、以利沙对哈薛哭、便哈达死、犹大的两个王。
// 光：以利沙 = 嫩绿，基哈西 = 杏橙，书念的妇人 = 淡粉，她儿子 = 小的暖白，以色列王约兰 = 紫，便哈达 = 红，哈薛 = 橙红，犹大王约兰 = 湖蓝，犹大王亚哈谢 = 淡黄，亚他利雅 = 玫红，以东人 = 棕橙。
// 便哈达的死只画他的光熄成圈，旁边一盆水和一块湿透平铺的被子，不画床上的人。以利沙看见的恶事只画城里起火、光一点点熄。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ARAM, EARTH, ELISHA, GEHAZI, JORAM, SHUNEM, STONE, WOOD, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22008); return Array.from({ length: 900 }, () => r()); })(), FOLK = '244,222,196', BOY = '255,240,214', HAZ = '255,138,62', JUD = '110,206,240', AHZ = '244,226,130', ATH = '240,112,172', EDOM = '240,170,96', RIM = '250,206,160', SEA = '#24598c';

export const BEATS = [
  { at: '饥荒要来到这地方七年', set: 'famine', dur: 7.5, p: {} },
  { at: '在非利士人的地', set: 'philistia', dur: 8, p: {} },
  { at: '要回她的房子和她的田地', set: 'back', dur: 7, p: {} },
  { at: '请你把以利沙所做的一切大事讲给我听', set: 'tell', dur: 7, p: {} },
  { at: '那妇人就来了', set: 'enter', dur: 7.5, p: {} },
  { at: '把她所有的东西都还给她', set: 'restore', dur: 7.5, p: {} },
  { at: '以利沙来到大马士革', set: 'damascus', dur: 7, p: {} },
  { at: '用四十头骆驼驮着', set: 'camels', dur: 8, p: {} },
  { at: '我能不能从这病中活过来', set: 'ask', dur: 7.5, p: {} },
  { at: '以利沙定睛看着哈薛', set: 'wept', dur: 7.5, p: {} },
  { at: '要放火烧他们的坚固的城', set: 'burning', dur: 8, p: {} },
  { at: '你要作亚兰的王', set: 'king', dur: 7, p: {} },
  { at: '哈薛回去见王', set: 'half', dur: 7, p: {} },
  { at: '铺在王的脸上，王就死了', set: 'coverlet', dur: 8, p: {} },
  { at: '哈薛接替他作了王', set: 'throne', dur: 6.5, p: {} },
  { at: '他娶了亚哈的女儿', set: 'judah', dur: 7.5, p: {} },
  { at: '要永远给他和他的子孙一盏灯', set: 'lamp', dur: 8, p: {} },
  { at: '自己立了一个王', set: 'edom', dur: 7, p: {} },
  { at: '他夜里起来冲杀', set: 'night', dur: 8, p: {} },
  { at: '立拿（犹大的一座城）也背叛了', set: 'libnah', dur: 7, p: {} },
  { at: '葬在大卫城他祖先的墓地里', set: 'buried', dur: 7.5, p: {} },
  { at: '他母亲亚他利雅出自亚哈家', set: 'ahaziah', dur: 7, p: {} },
  { at: '亚兰人打伤了约兰', set: 'ramoth', dur: 7.5, p: {} },
  { at: '约兰回到耶斯列养伤', set: 'jezreel', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg } = K;
  const W = wonders(K), { booth, box, camel, chariot, curve, day, donkey, elisha, fade, fire, folks, gone, haze, house, hut, king, lamp, land, lit, mat, one, prints, pts, road, samaria, say, shape, spear, sun, tears, town, vision, wheat, wild, zion } = W;
  const men = (P, now, a = 1, r = 5.4, c = FOLK) => folks(P, now, { r, c, a }), lady = (x, y, r, now, a) => lit(x, y, r, now, SHUNEM, a), geh = (x, y, r, now, a) => lit(x, y, r, now, GEHAZI, a), haz = (x, y, r, now, a) => lit(x, y, r, now, HAZ, a);
  const boy = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.5 * a, BOY); one(x, y, BOY, r, a, now); };
  const field = (x0, x1, y0, now, dry) => { for (let n = 0; n < 110; n++) { const x = lerp(x0, x1, RND[n]), y = y0 + RND[n + 120] * 58, h = (20 + RND[n + 240] * 10) * (1 - 0.45 * dry), b = dry * (6 + RND[n + 360] * 14); shape([[x, y], [x + 1, y - h * 0.6, x + b + Math.sin(now + n) * 1.2, y - h + b * 0.5]]); ink(dry > 0.5 ? '150,120,96' : '226,200,110', 0.95, 1.4); if (dry < 0.5) { ell(x + b, y - h, 1.8, 4); fill('rgba(250,216,124,0.95)'); } } };
  /** 大马士革王宫里：石墙下半截立着玄武岩石板，木柱 */
  const court = (now, l = 0.5) => { K.sky(0); g.fillStyle = '#2b2740'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 24; n++) { const x = L + n * 54; box(x, 142, 52, 62, n % 2 ? '#3a3850' : '#34324a', STONE, 0.6, 1.1); shape([[x + 26, 196], [x + 26, 170, x + 26, 156]]); ink(STONE, 0.35, 1.1); for (const e of [-1, 1]) for (const v of [160, 172, 184]) { shape([[x + 26, v + 8], [x + 26 + e * 9, v + 2, x + 26 + e * 14, v - 4]]); ink(STONE, 0.35, 1); } } box(L, 136, R - L, 6, '#6a4a32', WOOD, 1, 1.2); for (const x of [-120, 30, 370, 520]) { box(x - 7, 40, 14, 164, '#6a4a32', WOOD, 1, 1.4); ell(x, 206, 14, 6); fill('#4c4a62'); ink(STONE, 1, 1.2); } box(L, 32, R - L, 9, '#6a4a32', WOOD, 1, 1.3); g.fillStyle = '#322a3e'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.8, 1.2); haze(200, 130, 260, 110, 0.6 * l); };
  const bed = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-66, 58]) box(e, -20, 8, 20, '#5a3f2a', WOOD, 1, 1.1); box(-72, -28, 144, 10, '#7a5638', WOOD, 1, 1.3); shape([[-70, -28], [-68, -35, -54, -35], [10, -33, 58, -35], [70, -35, 70, -28]]); g.closePath(); fill('#5d3a4c'); ink('250,200,210', 0.9, 1.2); seg(-66, -31, 68, -31, '250,200,210', 0.4, 1); });
  /** 一盆清水 */
  const basin = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-20, -14], [-18, 0, -8, 0], [8, 0], [18, 0, 20, -14]]); g.closePath(); fill('#7a5038'); ink(RIM, 1, 1); ell(0, -14, 20, 4.6); fill('#2f75ae'); ink('200,232,252', 1, 1); seg(-9, -14.6, 4, -14.6, '220,242,255', 0.8, 0.8); });
  /** 连绵的红色山地：以东 */
  const redland = (now, dk) => { day(dk); land(150); W.rock([[L, 158], [-300, 104], [-190, 96], [-90, 134], [10, 112], [60, 70], [134, 62], [176, 96], [214, 104], [262, 52], [338, 46], [392, 92], [470, 80], [580, 124], [R, 106], [R, 170], [L, 170]], { c: '#4b2c34', line: EARTH, n: 26 }); g.fillStyle = '#38273a'; g.fillRect(L, 168, R - L, 400); };
  return {
    famine({ now, s }) {
      day(0.6); const k = ramp(s, 2.4, 5.6); sun(330, 52, 14, now); land(148); house(322, 206, 1.05, now, { lit: 0.8 * (1 - k * 0.6) }); W.ground(206, k > 0.5 ? '#3a2f34' : '#34343c'); field(-60, 460, 222, now, k); if (k > 0.2) for (let n = 0; n < 16; n++) { const x = -40 + n * 30, y = 224 + RND[n + 480] * 56; path([[x, y], [x + 10, y + 4], [x + 18, y - 1], [x + 28, y + 5]]); ink('14,10,18', 0.9 * k, 1.5); } elisha(92, 194, 14, now); lady(232, 198, 12, now); boy(254, 206, 7, now); say(106, 190, 0, now, ELISHA, ramp(s, 0.2, 1), 74, 16, 0.35);
    },
    philistia({ now, s }) {
      day(0.6); land(120); shape([[L, 120], [L, 300], [40, 300], [84, 240, 70, 190], [56, 150, 92, 120]]); g.closePath(); fill(SEA); ink('170,214,246', 1, 1.5); for (let n = 0; n < 24; n++) { const x = L + RND[n] * 440, y = 130 + RND[n + 40] * 160, o = Math.sin(now * 0.8 + n) * 5; if (x < 40) { shape([[x + o, y], [x + 9 + o, y - 2, x + 18 + o, y]]); ink('190,226,250', 0.55, 1.1); } } town(168, 178, 0.6, now, 0.9); for (const [x, y] of [[104, 200], [120, 210]]) W.palm(x, y, 46); const t = ramp(s, 0, 2.6), P = curve([430, 214], [340, 250], [260, 226], [190, 226]); road(P, 24, 24, 0.7); const [x, y] = P(t); lady(x + 4, y - 10, 11.5, now); boy(x + 28, y - 4, lerp(6, 8, ramp(s, 3, 7)), now); men([[x + 46, y - 6], [x + 62, y + 2]], now, 1, 5.6); if (t < 1) donkey(x + 92, y + 8, 0.6, -1, now, { walk: 1 }); // 七年：七回收割
      for (let n = 0; n < 7; n++) { const a = ramp(s, 2.8 + n * 0.6, 3.3 + n * 0.6), u = 116 + n * 40; seg(u - 12, 284, u + 12, 284, RIM, 0.35, 1.2); if (a > 0.01) fade(a, () => W.sheaf(u, 284, 1.05)); }
    },
    back({ now, s }) {
      day(0.6); land(148); house(96, 214, 1.35, now, { lit: 0.2 }); W.ground(214, '#34343c'); field(170, 330, 226, now, 0); men([[74, 226], [118, 230]], now, 0.9, 7, '196,176,190'); samaria(352, 176, 0.4, now, { lit: 0.7 }); const t = ramp(s, 0, 2), k = ramp(s, 3, 6.6), P = curve([-20, 268], [160, 292], [300, 280], [352, 184]); road(P, 26, 10, 0.75); const q = lerp(0, 0.32, t) + 0.5 * k, [x, y] = P(q); lady(x, y - 10, lerp(12, 9, k), now); boy(x - 20, y - 4, lerp(9, 6.5, k), now); prints(P, q, SHUNEM, 1, 0.05); say(x + 8, y - 22, -1.7, now, SHUNEM, ramp(s, 1.8, 2.4) * (1 - ramp(s, 3.2, 4)), 22, 12, 0.4);
    },
    tell({ now, s }) {
      W.ivoryHall(now, { lit: 0.8 }); king(314, 218, 15, now, JORAM); geh(118, 230, 13, now); men([[356, 246], [374, 232]], now, 0.6, 6.5); say(300, 214, Math.PI, now, JORAM, ramp(s, 0.2, 1) * (1 - ramp(s, 1.8, 2.4)), 80, 16, 0.4); say(130, 226, 0, now, GEHAZI, ramp(s, 2.2, 3), 80, 16, 0.4); const u = cl((s - 2.6) / 4.4) * 3; vision(206, 116, 136, 62, ramp(s, 2.2, 3.4), () => { for (let n = 0; n < 3; n++) { const a = ramp(u, n, n + 0.5), x = 126 + n * 80; if (a > 0.01) fade(a, () => { if (n === 0) { for (const [e, h] of [[-20, 0.6], [0, 0.72], [20, 0.6]]) W.cruse(x + e, 142, h * 0.8, 1); } else if (n === 1) { mat(x, 144, 46); gone(x - 8, 128, 5, BOY, 0.8); boy(x + 12, 122, 7, now); } else { W.fireChariot(x - 4, 140, 0.42, now, { dir: 1, a: 1 }); } }); } });
    },
    enter({ now, s }) {
      W.ivoryHall(now, { lit: 1 }); king(322, 216, 15, now, JORAM); geh(234, 232, 12.5, now); const t = ramp(s, 0.4, 2.8); lady(lerp(-40, 104, t), 222, 13.5, now); boy(lerp(-70, 72, t), 236, 9.5, now); prints((q) => [lerp(-60, 92, q), 266], t, SHUNEM, 1.1, 0.09); say(222, 230, Math.PI, now, GEHAZI, ramp(s, 3, 3.8), 74, 16, 0.4); const k = ramp(s, 4, 6); haze(88, 226, 110, 70, 1.2 * k, BOY); ell(72, 236, 16 + 22 * k, 16 + 22 * k); ink(BOY, 0.9 * k * (1 - k) * 3, 1.6);
    },
    restore({ now, s }) {
      day(0.75); const k = ramp(s, 2, 6); land(148); house(110, 214, 1.5, now, { lit: 0.2 + 0.8 * ramp(s, 1.4, 3) }); W.ground(214, '#34343c'); field(212, 470, 226, now, 0); lady(110, 236, 13, now); boy(142, 246, 9, now); const o = ramp(s, 0, 1.6); lit(lerp(-40, 40, o), 238, 9.5, now, '226,206,255'); say(52, 234, 0, now, '226,206,255', ramp(s, 1.4, 2.2) * (1 - ramp(s, 3.4, 4.2)), 38, 14, 0.4); men([[74, 222], [54, 222]].map(([x, y]) => [x - 140 * ramp(s, 2, 4), y]), now, 1 - ramp(s, 3, 4), 6.5, '196,176,190'); for (let n = 0; n < 7; n++) { const q = ramp(k, n * 0.12, n * 0.12 + 0.24); if (q > 0.01) at(lerp(420, 178 + (n % 4) * 32, q), 286 - Math.floor(n / 4) * 17 - Math.sin(q * Math.PI) * 24, 0, () => W.sack(0, 0, 0.78)); }
    },
    damascus({ now, s }) {
      day(0.5); land(140); W.rock([[L, 140], [-60, 110], [60, 96], [140, 58], [206, 44], [250, 66], [330, 84], [470, 112], [R, 140]], { c: '#343a5c', line: '190,206,240', n: 12 }); town(290, 204, 1.15, now, 0.9); W.ground(204, '#2c2a40'); g.beginPath(); for (let n = 0; n <= 40; n++) g.lineTo(L + n * 31, 268 + Math.sin(n * 0.7) * 6); ink('60,130,190', 1, 13); g.beginPath(); for (let n = 0; n <= 40; n++) g.lineTo(L + n * 31, 265 + Math.sin(n * 0.7) * 6); ink('190,230,250', 0.9, 1.3); for (const [x, y] of [[376, 232], [34, 206], [400, 236]]) W.palm(x, y, 58); const t = ramp(s, 0, 5); elisha(lerp(-40, 192, t), 232, 14, now); prints((q) => [lerp(-60, 180, q), 250], t, ELISHA, 1.1, 0.07); const k = ramp(s, 3.6, 5.6); vision(150, 92, 84, 44, k, () => { bed(150, 126, 0.62); king(134, 92, 9.5, now, ARAM); for (let n = 0; n < 5; n++) { const q = (((now * 0.3 + n * 0.2) % 1) + 1) % 1; ell(134 + (n - 2) * 5, 78 - q * 18, 1.4, 2); fill(`rgba(255,140,110,${0.8 * (1 - q)})`); } });
    },
    camels({ now, s }) {
      day(0.6); land(136); town(384, 170, 0.6, now, 0.9); const P = curve([400, 172], [150, 176], [470, 236], [76, 268]); const t = lerp(0.24, 1, ramp(s, 0, 6)); const go = t < 1 ? now * 5 : 0; const A = []; for (let n = 0; n < 40; n++) { const q = t - n * 0.0245; if (q > 0.02) A.push([q, n]); } A.sort((a, b) => a[0] - b[0]); for (const [q, n] of A) { const [x, y] = P(q), [u] = P(cl(q + 0.02)), k = lerp(0.18, 0.5, q ** 1.4); if (n === 0) continue; camel(x, y + 6, k, go + n, 1, u >= x ? 1 : -1); } const [x, y] = P(t); haz(x - 2, y - 6, 12.5, now); elisha(24, 252, 13.5, now);
    },
    ask({ now, s }) {
      day(0.5); wild(148); for (const [x, k] of [[330, 0.95], [388, 0.85], [450, 0.9]]) camel(x, 254, k, 0, 1, -1); haz(216, 234, 14, now); elisha(76, 230, 14.5, now); say(204, 230, Math.PI, now, HAZ, ramp(s, 0.2, 1) * (1 - ramp(s, 2, 2.6)), 66, 16, 0.4); say(90, 226, 0, now, ELISHA, ramp(s, 2.4, 3.2), 66, 16, 0.4); const k = ramp(s, 4.8, 6.6); vision(160, 98, 104, 54, ramp(s, 1, 2.2), () => { bed(160, 142, 0.8); if (k < 0.97) king(146, 98, 11, now, ARAM, 1 - k); if (k > 0.4) gone(146, 104, 9, ARAM, (k - 0.4) * 1.7); });
    },
    wept({ now, s }) {
      day(0.3); wild(148); const k = ramp(s, 0.6, 4); elisha(116, 224, 17, now); haz(284 + 10 * k, 230 + 4 * k, 14, now, 1 - 0.35 * k); for (let n = 0; n < 15; n++) { const q = n / 14; if (q < ramp(s, 0.2, 1.6)) { ell(lerp(142, 262, q), 226 + Math.sin(q * 3.1) * -5, 1.9, 1.7); fill(`rgba(${ELISHA},${0.55 + 0.4 * Math.sin(now * 2 - q * 6)})`); } } haze(284, 232, 60, 40, 0.7 * k, '20,12,24'); const w = ramp(s, 4, 6); tears(96, 232, 282, now, w); tears(139, 240, 286, now + 0.9, w); haze(116, 230, 90, 60, 0.7 * w, '120,170,240');
    },
    burning({ now, s }) {
      day(0.15); wild(156); elisha(64, 248, 13, now); haz(340, 250, 12, now); say(78, 244, 0, now, ELISHA, ramp(s, 0.6, 1.4), 60, 16, 0.4); say(328, 246, Math.PI, now, HAZ, ramp(s, 0, 0.4) * (1 - ramp(s, 0.6, 1)), 40, 12, 0.4); const k = ramp(s, 2.4, 6.6); vision(204, 116, 170, 86, ramp(s, 0.8, 2.4), () => { box(20, 30, 368, 176, '#10122a'); haze(204, 120, 160, 70, 1.1 * k, '255,96,50'); W.hebron(116, 142, 0.52, now, { lit: 0.7 * (1 - k) }); W.town(280, 140, 0.55, now, 0.8 * (1 - k)); for (const [x, y, z, o] of [[92, 122, 0.75, 0], [134, 118, 0.9, 0.15], [262, 122, 0.8, 0.25], [300, 118, 0.95, 0.4]]) { const a = ramp(k, o, o + 0.3); if (a > 0.01) { fire(x, y, z, now + x, a); W.smoke(x, y - 26, 60, now + o, 0.8 * a, 1); } } pts(26, 204, 166, 130, 13, 12).forEach(([x, y], n) => { const a = ramp(k, 0.15 + RND[n + 500] * 0.7, 0.3 + RND[n + 500] * 0.7), r = n % 4 === 0 ? 3 : 4.6; if (a < 0.97) one(x, y, FOLK, r, 1 - a, now); if (a > 0.5) gone(x, y, r, FOLK, (a - 0.5) * 1.6); }); });
    },
    king({ now, s }) {
      day(0.25); wild(150); elisha(76, 236, 14.5, now); haz(326, 240, lerp(9.5, 13, ramp(s, 3, 5)), now); say(314, 238, Math.PI, now, HAZ, ramp(s, 0.2, 1) * (1 - ramp(s, 2, 2.6)), 46, 14, 0.4); say(90, 232, 0, now, ELISHA, ramp(s, 2.4, 3.2), 70, 16, 0.4); const k = ramp(s, 3.6, 5.8); vision(210, 104, 112, 60, ramp(s, 2.6, 4), () => { town(210, 150, 0.62, now, 0.9); haze(210, 92, 70, 40, 1 * k, HAZ); haz(210, 96, 12, now); king(210, 96, 12, now, HAZ, k); });
    },
    half({ now, s }) {
      court(now, 0.5); bed(292, 256, 1.05); king(280, 204, 13, now, ARAM); for (let n = 0; n < 6; n++) { const q = (((now * 0.3 + n / 6) % 1) + 1) % 1; ell(280 + (n - 2.5) * 6, 186 - q * 26, 1.6, 2.4); fill(`rgba(255,140,110,${0.8 * (1 - q)})`); } const t = ramp(s, 0, 1.6); haz(lerp(-30, 110, t), 230, 13.5, now); say(122, 226, 0, now, HAZ, ramp(s, 1.8, 2.6), 90, 18, 0.35); const k = ramp(s, 4, 6); vision(104, 116, 74, 38, ramp(s, 3, 4.4), () => { king(78, 118, 9, now, ARAM, 1); fade(1 - 0.78 * k, () => gone(134, 118, 9, ARAM)); shape([[104, 86], [106, 116, 104, 148]]); ink('255,240,214', 0.7 * k, 1.4); }); // 另一半没有说：圈暗下去
    },
    coverlet({ now, s }) {
      court(now, 0.35); bed(292, 256, 1.05); const d = ramp(s, 0.4, 2.4), k = ramp(s, 3.8, 6); haz(lerp(110, 176, ramp(s, 2.6, 3.8)), 226, 13.5, now); basin(92, 284, 2.1); if (k < 0.97) king(280, 204, 13, now, ARAM, 1 - k); if (k > 0.45) gone(280, 206, 11, ARAM, (k - 0.45) * 1.9);
      // 湿透的被子：先在盆边浸水，最后平搭在空了的床尾，边上滴着水
      const q = ramp(s, 1.6, 3.6), X = lerp(120, 326, q), Y = lerp(268, 221, q) - 34 * Math.sin(q * Math.PI), c = `rgb(${Math.round(lerp(170, 74, d))},${Math.round(lerp(120, 92, d))},${Math.round(lerp(116, 150, d))})`; at(X, Y, 0, () => { shape([[-40, 2], [-20, -4, 0, -2], [22, -5, 40, 1], [42, 14, 38, 30], [28, 26, 20, 33], [8, 27, -4, 34], [-16, 27, -26, 32], [-38, 28, -37, 31], [-42, 14, -40, 2]]); g.closePath(); fill(c); ink('214,226,252', 1, 1.3); shape([[-40, 4], [0, 9, 40, 3]]); ink('214,226,252', 0.6, 1); for (const e of [-24, -5, 14, 29]) { shape([[e, 8], [e + 3, 18, e - 1, 28]]); ink('214,226,252', 0.4, 1); } }); for (let n = 0; n < 7; n++) { const v = (((now * 0.7 + n * 0.37) % 1) + 1) % 1; ell(X - 34 + n * 11, Y + 34 + v * 20, 1.5, 2.6); fill(`rgba(150,206,250,${0.95 * d * (1 - v)})`); }
    },
    throne({ now, s }) {
      court(now, 0.9); W.seat(200, 214, 1.7); const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 4.2); gone(346, 226, 9, ARAM, 0.8); haz(lerp(330, 200, t), lerp(236, 160, t), 15, now); king(200, 160, 15, now, HAZ, k); haze(200, 150, 110, 80, k, HAZ); men([[70, 256], [104, 270], [140, 262], [260, 270], [298, 262], [60, 236]].map(([x, y]) => [x, y + 6 * ramp(s, 4, 5.4)]), now, 1, 7, ARAM);
    },
    judah({ now, s }) {
      day(0.55); land(150); zion(118, 250, 0.85, now, { lit: 0.9 }); samaria(352, 178, 0.46, now, { lit: 0.7 }); const P = curve([344, 190], [320, 268], [230, 290], [150, 262]); road(P, 12, 24, 0.75); const t = ramp(s, 0.6, 4.4), [x, y] = P(t); king(118, 262, 13.5, now, JUD); lit(x, y - 8, lerp(7, 11.5, t), now, ATH); prints(P, t, ATH, 1, 0.05); const k = ramp(s, 4.6, 6.6); haze(138, 256, 100, 50, 0.8 * k, '30,16,44'); vision(238, 92, 76, 42, ramp(s, 3.8, 5.4), () => { at(278, 118, 0, () => { path([[-17, 0], [-15, -16], [-10, -27], [-8, -50], [3, -43], [9, -31], [14, -24], [19, 0]]); g.closePath(); fill('#66627e'); ink(STONE, 1, 1.5); path([[-8, -50], [-2, -24], [-6, 0]]); ink(STONE, 0.4, 0.9); path([[9, -31], [4, -17], [8, 0]]); ink(STONE, 0.3, 0.9); }); king(236, 88, 8.6, now, JORAM); king(202, 109, 6.8, now, JUD); });
    },
    lamp({ now, s }) {
      K.sky(0.9); land(170); const d = ramp(s, 0, 2.4), k = ramp(s, 2.4, 5); zion(200, 276, 1.15, now, { lit: 0.8 - 0.6 * d + 0.5 * k }); g.fillStyle = `rgba(8,8,24,${0.5 * d * (1 - 0.7 * k)})`; g.fillRect(L, -300, R - L, 900); haze(200, 108, 190, 120, 1.5 * k, '255,214,130'); lamp(200, 122, now, 0.25 + 0.75 * k, 1.8); const P = (q) => [24 + q * 352, 66 - Math.sin(q * 5.4) * 16 - q * 14]; for (let n = 0; n < 9; n++) { const a = ramp(s, 4 + n * 0.26, 4.8 + n * 0.26), [x, y] = P(n / 8); lit(x, y, n === 0 ? 7.5 : 5.4, now, n === 0 ? '255,224,150' : JUD, a); if (n) for (const o of [0.33, 0.66]) { const [u, v] = P((n - o) / 8); ell(u, v, 1.6, 1.4); fill(`rgba(255,224,150,${0.8 * a})`); } }
    },
    edom({ now, s }) {
      redland(now, 0.5); const k = ramp(s, 2.4, 4.6); men(pts(44, 236, 246, 124, 32, 9), now, 1, 5.4, EDOM); king(236, 204, 13, now, EDOM, 0.4 + 0.6 * k); if (k < 0.6) lit(236, 204, 9, now, EDOM); zion(0, 188, 0.42, now, { lit: 0.7 }); const b = ramp(s, 0.6, 2.4); for (let n = 0; n < 13; n++) { const q = n / 12, side = q < 0.5 ? -1 : 1, x = lerp(44, 150, q) + side * 16 * b, y = lerp(196, 236, q) + Math.sin(q * 3.1) * 16 + (Math.abs(q - 0.5) < 0.24 ? 22 * b * (1 - Math.abs(q - 0.5) * 4) : 0); ell(x, y, 4.4, 2.6, 0.5); ink(JUD, 1 - 0.55 * b, 1.7); } for (let n = 0; n < 6; n++) spear(166 + n * 30, 280, 46, k, 0.04);
    },
    night({ now, s }) {
      K.moon(56, 44, 12, 0.85); redland(now, 0); const a = ramp(s, 1.4, 3.6), b = ramp(s, 4.2, 7.4); for (const [x, y] of [[44, 214], [90, 206], [30, 246]]) booth(x, y, 0.6, 0.6); for (let n = 0; n < 84; n++) { const T = (n / 84) * Math.PI * 2, w = RND[n + 200], gap = Math.max(0, Math.cos(T - Math.PI * 0.98)) ** 6, rx = 72 + w * 96 + gap * a * 60, ry = 28 + w * 40; one(236 + Math.cos(T) * rx, 238 + Math.sin(T) * ry + gap * a * (Math.sin(T) > 0 ? 24 : -24), EDOM, 5, 1 - 0.8 * gap * a, now); } for (let n = 0; n < 24; n++) { const q = cl(b * 1.5 - RND[n + 320] * 0.5), x = 236 + (RND[n + 350] - 0.5) * 80, y = 238 + (RND[n + 380] - 0.5) * 34; one(lerp(x, -40 + RND[n + 350] * 100, q), lerp(y, 214 + RND[n + 380] * 50, q), JUD, 5, 1, now); } const X = lerp(256, 176, a); chariot(X, 256, 0.72, now, { dir: -1, run: a > 0 && a < 1 ? 1 : 0 }); king(X + 10, 218, 11.5, now, JUD);
    },
    libnah({ now, s }) {
      day(0.35); land(150); zion(200, 206, 0.62, now, { lit: 0.8 }); W.ground(214, '#2b2a42'); W.hebron(58, 264, 0.62, now, { lit: 0.7 }); W.rock([[262, 270], [276, 226], [310, 216], [334, 226], [372, 212], [420, 240], [470, 270]], { c: '#4b2c34', line: EARTH, n: 8 }); men(pts(14, 338, 256, 54, 14, 4), now, 1, 5, EDOM); men(pts(10, 58, 278, 44, 7, 7), now, 1, 5, '176,214,150'); king(200, 222, 11.5, now, JUD); for (const [x1, y1, x2, y2, o] of [[222, 226, 306, 250, 0.4], [178, 226, 92, 262, 3]]) { const b = ramp(s, o, o + 2.2); for (let n = 0; n < 9; n++) { const q = n / 8, far = Math.abs(q - 0.5) < 0.3; ell(lerp(x1, x2, q), lerp(y1, y2, q) + Math.sin(q * 3.1) * 10 + (far ? 26 * b : 0), 4.4, 2.6, 0.3); ink(JUD, far ? 1 - b : 1 - 0.4 * b, 1.7); } }
    },
    buried({ now, s }) {
      day(0.2); land(150); zion(300, 214, 0.62, now, { lit: 0.6 }); W.rock([[L, 300], [L, 150], [-60, 128], [50, 118], [130, 134], [186, 170], [214, 300]], { c: '#33344f', line: STONE, n: 14 }); path([[70, 262], [70, 206], [84, 192], [124, 192], [136, 206], [136, 262]]); g.closePath(); fill('#0c0c1a'); ink(STONE, 1, 1.8); box(72, 224, 62, 6, '#2c2d46', STONE, 0.8, 1); for (const [x, y] of [[80, 217], [95, 216.5], [108, 217.5], [124, 217]]) gone(x, y, 4.4, '170,190,230', 0.6); const t = ramp(s, 0.4, 3); gone(lerp(250, 104, t), lerp(250, 246, t), 9, JUD); men([[lerp(280, 168, t), 260], [lerp(300, 184, t), 274], [lerp(270, 156, t), 280]], now, 0.8, 6.5); const k = ramp(s, 3.6, 5.8); lit(296, 246, 13, now, AHZ); king(296, 246, 13, now, AHZ, k); haze(296, 246, 80, 50, 0.9 * k, AHZ);
    },
    ahaziah({ now, s }) {
      hut(now, 0.6); mat(200, 266, 220); king(220, 218, 14, now, AHZ); lit(138, 214, 13.5, now, ATH); say(152, 210, 0, now, ATH, ramp(s, 0.8, 1.6), 46, 14, 0.4); const t = ramp(s, 3.4, 6.4); vision(236, 104, 116, 52, ramp(s, 1.6, 3.2), () => { samaria(306, 138, 0.4, now, { lit: 0.9 }); { g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(136 + n * 6, 138 - Math.sin(n / 20 * 3.1) * 6); ink('200,170,140', 0.7, 6); } king(lerp(146, 238, t), 124, 8, now, AHZ); });
    },
    ramoth({ now, s }) {
      day(0.4); land(150); W.hebron(300, 192, 0.8, now, { lit: 0.6 }); W.ground(194, '#2c2a40'); const t = ramp(s, 0.2, 2.8), h = ramp(s, 3.8, 5); men(pts(30, lerp(-30, 78, t), 246, 60, 28, 5), now, 1, 5.2, '214,206,240'); men(pts(34, lerp(440, 326, t), 246, 62, 30, 8), now, 1, 5.2, ARAM); king(364, 212, 11.5, now, HAZ); king(60, 208, 11.5, now, AHZ); const X = lerp(20, 146, t); chariot(X, 262, 0.92, now, { dir: 1, run: t < 1 ? 1 : 0 }); king(X - 14, 216, 13, now, JORAM, 1 - 0.45 * h); for (let n = 0; n < 7; n++) { const q = cl((s - 2.6 - n * 0.16) / 1.2); if (q > 0 && q < 1) { const x = lerp(300, 134 + n * 6, q), y = lerp(224, 224 + (n % 3) * 10, q) - Math.sin(q * Math.PI) * 74, d = Math.atan2(-Math.cos(q * Math.PI) * 232, -166 + n * 6); at(x, y, d, () => { seg(-12, 0, 10, 0, RIM, 1, 1.6); path([[10, -3], [16, 0], [10, 3]]); g.closePath(); fill('#c8d0e4'); }); } } haze(X - 14, 218, 50, 36, 1.1 * h, '255,70,60');
    },
    jezreel({ now, s }) {
      hut(now, 0.6); bed(276, 256, 1.2); king(262, 198, 13.5, now, JORAM, 0.6); haze(262, 204, 44, 30, 0.8 * (0.6 + 0.4 * Math.sin(now * 2)), '255,80,70'); W.jar(350, 270, 0.9); basin(206, 284, 1.2); const t = ramp(s, 0.4, 3.4); king(lerp(-40, 126, t), 226, 13.5, now, AHZ); men([[lerp(-80, 66, t), 250], [lerp(-100, 44, t), 238]], now, 1, 6.5); prints((q) => [lerp(-60, 112, q), 274], t, AHZ, 1.1, 0.09); say(138, 222, 0, now, AHZ, ramp(s, 3.6, 4.4), 56, 14, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
