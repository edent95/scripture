// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 27 章故事版的画面：两条船、友拉革罗、十四个夜晚、四个锚、搁浅、二百七十六个人都上了岸。
// 光照第 1、22 章：保罗 橙，百夫长犹流 红，「我们」 淡蓝白，舵手 青，船主 米黄。
// 运粮船 corbita(K, A) 第 28 章也用：一根主桅挂一张方帆，船头一根斜的小桅挂小帆，船尾两支大舵桨，船尾一个天鹅颈。船头朝右。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, PAUL, RND, STONE, WOOD } from './acts-1.js';
import { romeProps } from './acts-22.js';

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const PILOT = '126,206,214', OWNER = '232,206,150', CREW = '170,182,222', WHEAT = '240,196,104';
export const BEATS = [
  b('交给一个百夫长', 'handed', 7),
  b('船出了海。和我们', 'leave', 7),
  b('受他们照应', 'sidon', 7),
  b('百夫长在那里找到', 'grain', 7.5),
  b('叫「佳澳」的地方', 'slow', 8),
  b('不只是货物和船', 'warn', 8),
  b('宁可相信舵手和船主', 'choose', 7),
  b('南风轻轻吹起来', 'south', 7),
  b('一股狂风从岛上扑下来', 'gale', 8, { storm: 0.7 }),
  b('又用缆绳把船身捆牢', 'cables', 8, { storm: 0.8 }),
  b('就放下帆具', 'lower', 7.5, { storm: 0.9 }),
  b('开始把货物抛进海里', 'jettison', 8, { storm: 1 }),
  b('看不见太阳，也看不见星星', 'dark', 8, { storm: 1 }),
  b('保罗站在他们当中', 'amid', 7.5, { storm: 0.7 }),
  b('昨夜他的一位天使', 'angel', 8, { storm: 0.7 }),
  b('冲到某个岛上', 'island', 7, { storm: 0.7 }),
  b('测得二十寻', 'sound', 8, { storm: 0.5 }),
  b('从船尾抛下四个锚', 'anchors', 8, { storm: 0.6 }),
  b('他们把小艇放到海里', 'escape', 7, { storm: 0.5 }),
  b('砍断小艇的绳子', 'cut', 7, { storm: 0.5 }),
  b('他拿起饼，在大家面前', 'bread', 8, { storm: 0.3 }),
  b('二百七十六人', 'souls', 8),
  b('把麦子抛进海里', 'wheat', 7.5, { storm: 0.4 }),
  b('只看见一个带沙滩的海湾', 'bay', 7, { storm: 0.4 }),
  b('升起前帆', 'run', 7.5, { storm: 0.7 }),
  b('船尾却被海浪的猛力冲散', 'broken', 9, { storm: 1 }),
  b('不准他们这样做', 'spare', 7, { storm: 0.6 }),
  b('有的抱着木板', 'swim', 8, { storm: 0.7 }),
  b('平安上了岸', 'safe', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

export const corbita = (K, A) => {
  const { at, bale, coil, ell, fill, g, ink, jar, light, path, seg } = K, { box, haze, quad, rope, shape } = A;
  const LINE = '236,196,140';
  const outline = () => { g.beginPath(); g.moveTo(-112, -46); g.bezierCurveTo(-108, -10, -96, 20, -66, 25); g.lineTo(62, 25); g.bezierCurveTo(92, 20, 104, -6, 112, -38); g.bezierCurveTo(92, -24, 70, -17, 40, -15); g.lineTo(-52, -15); g.bezierCurveTo(-78, -18, -98, -28, -112, -46); g.closePath(); };
  /** 船身，cables 捆了几道缆 */
  const hull = (now, cables = 0) => {
    // 船尾的天鹅颈
    g.beginPath(); g.moveTo(-108, -40); g.bezierCurveTo(-124, -58, -124, -78, -108, -80); g.bezierCurveTo(-98, -80, -96, -70, -103, -66); ink(LINE, 1, 4.4); g.beginPath(); g.moveTo(-108, -40); g.bezierCurveTo(-124, -58, -124, -78, -108, -80); g.bezierCurveTo(-98, -80, -96, -70, -103, -66); ink('90,60,40', 1, 2);
    outline(); fill('#4a3226'); ink(LINE, 1, 1.8); g.save(); outline(); g.clip(); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-120, -34 + n * 9); g.bezierCurveTo(-80, -6 + n * 8, -40, -7 + n * 7, 0, -7 + n * 7); g.bezierCurveTo(50, -7 + n * 7, 90, -10 + n * 8, 120, -32 + n * 9); ink(LINE, n === 1 ? 0.9 : 0.36, n === 1 ? 2.4 : 0.9); } for (let n = 0; n < 26; n++) seg(-92 + n * 7.4, 6 + (n % 3) * 5, -92 + n * 7.4, 9 + (n % 3) * 5, LINE, 0.6, 1); g.restore();
    for (let n = 0; n < 6; n++) { const q = cl(cables * 6 - n); if (q <= 0) continue; const x = -58 + n * 23; g.save(); g.beginPath(); g.rect(x - 8, -24, 18, 52 * q); g.clip(); for (const d of [0, 4]) { g.beginPath(); g.moveTo(x + d, -20); g.quadraticCurveTo(x + d - 4, 4, x + d, 28); ink('255,240,206', 1, 2.2); } g.restore(); }
  };
  /** 整条船。sail 主帆 0–1，fore 船头小帆 0–1，cargo 货 0–1，gear 桅上的横杆在不在，oars 舵桨放下去多少，broken 船尾碎了多少 */
  const ship = (now, { sail = 1, fore = 1, cargo = 1, gear = 1, cables = 0, oars = 1, broken = 0, wind = 1, crew = null } = {}) => {
    const w = Math.sin(now * 2.4) * 2 * sail;
    // 主桅、横杆、索具
    seg(4, -14, 4, -136, '120,84,56', 1, 5); seg(3, -14, 3, -136, LINE, 1, 1.2); for (const [x, y] of [[-88, -26], [-54, -15], [58, -16], [100, -32]]) seg(x, y, 4, -130, PALE, 0.55, 0.8); ell(4, -138, 3, 3); fill(`rgb(${LINE})`);
    if (gear > 0) { const y = lerp(-20, -122, gear); if (sail > 0.05) { const h = 84 * sail, B = 16 * wind * sail + w; g.beginPath(); g.moveTo(-54, y); g.lineTo(62, y); g.quadraticCurveTo(62 + B, y + h / 2, 57, y + h); g.quadraticCurveTo(4 + B * 0.5, y + h + B * 0.7, -49, y + h); g.quadraticCurveTo(-54 + B, y + h / 2, -54, y); g.closePath(); fill('#c9b690'); ink('255,244,214', 1, 1.5); for (let n = 1; n < 6; n++) { const x = -54 + n * 19.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + B, y + h / 2, x + 0.6, y + h + 2); ink('120,92,62', 0.55, 1); } for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(-52, y + (h * n) / 4); g.quadraticCurveTo(4 + B * 1.6, y + (h * n) / 4 + B * 0.3, 61, y + (h * n) / 4); ink('120,92,62', 0.4, 0.9); } } else { g.beginPath(); g.roundRect(-52, y - 1, 112, 7, 3.5); fill('#c9b690'); ink('255,244,214', 1, 1.1); for (let n = 0; n < 9; n++) seg(-44 + n * 12, y - 2, -45 + n * 12, y + 7, '120,84,56', 1, 1.6); } seg(-60, y - 1, 68, y - 1, '120,84,56', 1, 4.4); seg(-60, y - 2.4, 68, y - 2.4, LINE, 1, 1.1); }
    // 船头斜的小桅
    seg(84, -20, 122, -78, '120,84,56', 1, 3.6); seg(83, -21, 121, -79, LINE, 1, 1); if (fore > 0.05) { const h = 34 * fore; g.beginPath(); g.moveTo(98, -72); g.lineTo(138, -72); g.quadraticCurveTo(146 + w, -72 + h / 2, 135, -72 + h); g.quadraticCurveTo(118, -68 + h, 100, -72 + h); g.quadraticCurveTo(108 + w, -72 + h / 2, 98, -72); g.closePath(); fill('#c9b690'); ink('255,244,214', 1, 1.3); for (const x of [111, 124]) seg(x, -72, x + 1, -72 + h, '120,92,62', 0.55, 0.9); seg(95, -73, 141, -73, LINE, 1, 2.4); }
    // 船尾舱房
    if (broken < 0.3) { box(-90, -46, 34, 28, '#5a3c2a', LINE, 1, 1.3); quad([[-94, -46], [-90, -53], [-56, -53], [-52, -46]], '#7a4a34', LINE, 1, 1.2); box(-80, -38, 9, 9, '#ffd890', LINE, 1, 0.9); }
    if (cargo > 0) { const N = [[-36, 0], [-24, 0], [-12, 0], [22, 0], [34, 0], [46, 0], [-30, 1], [-18, 1], [28, 1], [40, 1]]; N.forEach(([x, r], n) => { if (n / 10 < cargo) bag(x, -14 - r * 10); }); }
    if (crew) crew();
    if (broken <= 0.01) hull(now, cables); else {
      const J = [[-40, -60], [-34, -20], [-44, -10], [-33, -2], [-42, 8], [-32, 16], [-40, 40]]; g.save(); g.beginPath(); g.moveTo(200, -60); for (const [x, y] of J) g.lineTo(x, y); g.lineTo(200, 40); g.closePath(); g.clip(); hull(now, cables); g.restore(); path(J.slice(1, 6)); ink('255,226,170', 1, 1.6);
      at(-60 - 34 * broken, 4 + 20 * broken, -0.5 * broken, () => { g.save(); g.beginPath(); g.moveTo(-140, -90); for (const [x, y] of J) g.lineTo(x + 60, y - 4); g.lineTo(-140, 40); g.closePath(); g.clip(); g.translate(60, -4); hull(now, 0); g.restore(); });
    }
    if (oars > 0 && broken < 0.5) for (const d of [0, 15]) { const X = lerp(-116, -112, oars) + d, Y = lerp(-6, 40, oars); seg(-88 + d, -28, X, Y, '120,84,56', 1, 3.4); seg(-88 + d, -28, X, Y, LINE, 1, 1); at(X, Y, 0.34, () => { quad([[-5, -20], [5, -20], [7, 6], [-7, 6]], '#5a3c2a', LINE, 1, 1.3); }); }
  };
  const bag = (x, y) => { g.beginPath(); g.moveTo(x - 6.5, y); g.quadraticCurveTo(x - 8, y - 9, x - 2.4, y - 11); g.lineTo(x + 2.4, y - 11); g.quadraticCurveTo(x + 8, y - 9, x + 6.5, y); g.closePath(); fill('#a58656'); ink('255,232,180', 1, 1); seg(x - 2.6, y - 10.4, x + 2.6, y - 10.4, '120,84,56', 1, 1.4); };
  /** 船在浪上：x 处第 k 层浪上，z 大小 */
  const afloat = (x, k, storm, base, z, now, o = {}) => { const y = K.sea(x, k, storm, base), d = (K.sea(x + 60 * z, k, storm, base) - K.sea(x - 60 * z, k, storm, base)) / (120 * z); at(x, y - 4 * z + (o.sink ?? 0), cl(d * 0.7 + 0.5) - 0.5 + (o.tilt ?? 0), () => { g.scale(z, z); ship(now, o); }); };
  /** 小艇 */
  const skiff = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); g.beginPath(); g.moveTo(-28, -10); g.quadraticCurveTo(-22, 7, -8, 8); g.lineTo(12, 8); g.quadraticCurveTo(24, 6, 30, -12); g.quadraticCurveTo(0, -4, -28, -10); g.closePath(); fill('#5a3c2a'); ink(LINE, 1, 1.5); g.beginPath(); g.moveTo(-25, -3); g.quadraticCurveTo(0, 3, 26, -4); ink(LINE, 0.6, 0.9); });
  /** 罗马的锚：木杆、木爪、上头一根铅横杆 */
  const anchor = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); seg(0, -34, 0, 0, '150,106,70', 1, 5); seg(0, -34, 0, 0, LINE, 1, 1.2); path([[-17, -13], [-9, -1], [0, 3], [9, -1], [17, -13]]); ink('150,106,70', 1, 5); path([[-17, -13], [-9, -1], [0, 3], [9, -1], [17, -13]]); ink(LINE, 1, 1.2); seg(-14, -29, 14, -29, '150,164,196', 1, 5); K.ring(0, -37, 3.4, LINE, 1, 1.4); });
  /** 漂着的船板 */
  const plank = (x, y, w, rot) => at(x, y, rot, () => { box(-w / 2, -3, w, 6, '#6a4a34', LINE, 1, 1.3); seg(-w * 0.3, -3, -w * 0.3, 3, LINE, 0.8, 1); });
  /** 暴雨和被风撕开的云 */
  const squall = (now, a = 1) => { if (a <= 0.01) return; for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 60], t = (now * (1.1 + w * 0.6) + v) % 1, x = L * 1.2 + u * (R - L) * 1.25 - t * 90, y = -60 + t * 360; seg(x, y, x - 7, y + 24, '176,196,238', 0.42 * a * Math.sin(Math.PI * t), 1); } };
  const cloud = (now, a = 1) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= a; for (let n = 0; n < 15; n++) { const x = -330 + n * 76 + Math.sin(now * 0.2 + n) * 9, y = -4 + (n % 3) * 17; ell(x, y, 88, 30); fill(['#111831', '#18203d', '#141b36'][n % 3]); g.beginPath(); g.ellipse(x, y, 88, 30, 0, 0.35, Math.PI - 0.6); ink(PALE, 0.3, 1); g.beginPath(); g.ellipse(x, y - 4, 74, 24, 0, 0.5, Math.PI - 0.8); ink(PALE, 0.14, 0.8); } g.fillStyle = '#111831'; g.fillRect(L * 2, -500, 2500, 490); g.restore(); };
  /** 浪尖打起来的白沫 */
  const spray = (x, y, r, now, a = 1) => { for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 200], t = (now * 0.9 + u) % 1, q = -Math.PI * (0.15 + 0.7 * v); ell(x + Math.cos(q) * r * t * 1.2, y + Math.sin(q) * r * t + t * t * r * 0.7, 2.4 * (1 - t) + 0.6, 2.4 * (1 - t) + 0.6); fill(`rgba(230,238,255,${a * (1 - t)})`); } };
  return { afloat, anchor, bag, cloud, hull, plank, ship, skiff, spray, squall };
};

const sets = (K) => {
  const A = romeProps(K), { g, at, bale, coil, ell, fill, hills, ink, jar, light, moon, path, ring, sea, seg, sky, water, wind } = K;
  const { W, angel, beams, bench, box, centurion, chained, cloth, curve, day, fade, far, ground, guard, harbour, haze, house, lamp, loaf, mat, one, paul, prints, purse, quad, road, rope, shape, sword, torch, village } = A;
  const C = corbita(K, A), { afloat, anchor, bag, cloud, hull, plank, ship, skiff, spray, squall } = C;
  const crewOf = (list, now) => () => list.forEach(([x, y, c, r]) => c === PAUL ? paul(x, y, now, r) : one(x, y, c, r, 1, now));
  const FOLK = [[-46, -27, FOE, 5], [-4, -25, PAUL, 6], [14, -23, LAMP, 4.6], [58, -24, LAMP, 4.6], [70, -26, CREW, 4.4]];
  /** 甲板近景：地板、船舷、一根大桅 */
  const deck = (now, tilt = 0, { lit = 0.6 } = {}) => at(200, 200, tilt, () => { g.translate(-200, -200); g.fillStyle = '#3a2820'; g.fillRect(L * 2, 184, 2500, 700); for (let n = 1; n < 9; n++) seg(L * 2, 184 + n * n * 2 + n * 4, R * 2, 184 + n * n * 2 + n * 4, WOOD, 0.4, 1.1); for (let n = -16; n < 30; n++) seg(n * 60 + (n % 2) * 20, 190 + (n % 3 + 3) * 9, n * 60 + (n % 2) * 20 + 2, 198 + (n % 3 + 3) * 9, WOOD, 0.5, 1); box(L * 2, 160, 2500, 25, '#4a3226', WOOD, 1, 1.6); seg(L * 2, 172, R * 2, 172, WOOD, 0.6, 1); for (let n = -14; n < 28; n++) box(n * 48 - 4, 152, 8, 34, '#5a3c2a', WOOD, 1, 1.2); box(L * 2, 147, 2500, 7, '#6a4a34', WOOD, 1, 1.3); box(320, -300, 24, 500, '#5a3c2a', WOOD, 1, 1.8); for (let n = 0; n < 8; n++) { seg(320, 40 + n * 7, 344, 37 + n * 7, '255,232,180', 0.9, 1.7); } if (lit > 0) lamp(332, 128, now, lit, 1.2); });
  /** 海岸：带沙滩的海湾 */
  const coast = (now, k = 1) => { shape([[L, 120], [-60, 96], [40, 108, 90, 128], [150, 140, 200, 140], [260, 140, 310, 126], [360, 92, 440, 84], [R, 70], [R, 330], [L, 330]]); g.closePath(); fill('#25365a'); ink(PALE, 0.8 * k, 1.4); shape([[40, 190], [70, 150, 120, 142], [200, 134, 280, 142], [330, 150, 372, 190]]); g.closePath(); fill('#a08a64'); ink('255,232,180', 0.9 * k, 1.3); };
  return {
    handed({ s, now }) {
      // 码头上，几条锁链排着；百夫长把他们一个个接过去，上船
      const k = ramp(s, 0.3, 5.6); harbour(now, { sail: 0.1, x: 312, day: 0.5 }); [[0, PAUL, 9], [40, '186,170,160', 6.6], [72, '186,170,160', 6.6], [102, '186,170,160', 6.6]].forEach(([d, c, r], n) => { const x = lerp(20, 118, k) - d, y = 240 - (n % 2) * 3; if (n) { W.chain(x + 9, y + 16, x + (n === 1 ? 26 : 20), y + 16, 5); one(x, y, c, r, 1, now); } else { haze(x, y, 44, 30, 0.8, PAUL); chained(x, y, now, x - 26, y + 16, { r, sag: 3 }); } }); centurion(152, 232, now, 9); guard(lerp(-120, -14, k), 246, now, 0.85); one(lerp(60, 96, k), 214, LAMP, 6, 1, now); one(lerp(40, 76, k), 216, LAMP, 5.6, 1, now);
    },
    leave({ s, now }) {
      // 亚大米田的船离开码头，城越来越远
      const k = ramp(s, 0.2, 6.4); day(0.7); far(120, 0.7); g.save(); W.colony(40, 146, lerp(0.7, 0.5, k), 0.8); g.restore(); water(0, 4, 0.06, 142); W.voyage(lerp(110, 270, k), lerp(196, 214, k), lerp(0.9, 1.5, k), now, 1); for (const [d, c, r] of [[-20, FOE, 6], [2, PAUL, 7.4], [22, LAMP, 5.6], [36, '190,226,170', 5.6]]) { const z = lerp(0.9, 1.5, k), x = lerp(110, 270, k) + d * z, y = lerp(196, 214, k) - 17 * z + Math.sin(now * 1.1) * 1.6; c === PAUL ? paul(x, y, now, r) : one(x, y, c, r, 1, now); } water(8, 11, 0.06, 142);
    },
    sidon({ s, now }) {
      // 一道亮着的门：朋友们端着饼、拿着外衣出来接他；百夫长在后面等着，没有跟过去
      const k = ramp(s, 0.3, 4); sky(1); far(140, 0.6); g.save(); g.beginPath(); g.rect(L * 2, 138, 2500, 70); g.clip(); water(0, 5, 0.05, 146); g.restore(); W.voyage(20, 184, 0.7, now, 0.05); g.fillStyle = '#26305a'; g.fillRect(L * 2, 206, 2500, 500); seg(L, 206, R, 206, STONE, 0.8, 1.3); house(300, 212, 1.5, now, { stair: 0, lit: 1 }); haze(286, 210, 130, 70, 0.9); W.tileHouse(430, 210, 70, 50, 0.7); W.tileHouse(520, 212, 80, 56, 0.7); const x = lerp(60, 190, k); prints((q) => [lerp(40, 196, q), 254], cl((x - 40) / 156), PAUL, 1.1, 0.08); haze(x, 236, 44, 32, 0.8, PAUL); paul(x, 236, now, 9); [[272, 234], [246, 246], [296, 246], [228, 226]].forEach(([u, v], n) => { const q = ramp(s, 1 + n * 0.3, 4 + n * 0.3); one(lerp(300, u, q), lerp(214, v, q), LAMP, 6.6, 1, now); }); const q = ramp(s, 3, 5.4); fade(q, () => { loaf(lerp(262, 222, q), 254, 11); loaf(lerp(272, 238, q), 258, 11); cloth(266, 266, 0.9, 1); jar(290, 268, 24, 1); }); centurion(48, 238, now, 8);
    },
    grain({ s, now }) {
      // 每拉的港口：亚历山大来的运粮大船，比原来那条大得多，一袋袋麦子扛上去
      const k = ramp(s, 0.2, 6.4); day(0.55); far(118, 0.7); W.colony(-60, 140, 0.5, 0.7); water(0, 3, 0.04, 146); W.voyage(26, 184, 0.62, now, 0.05); afloat(236, 3, 0.04, 178, 1.3, now, { sail: 0, fore: 0, cargo: 0.2 + 0.8 * k }); water(5, 6, 0.04, 156); quad([[L * 2, 236], [330, 236], [356, 330], [L * 2, 330]], '#39425f', STONE, 1, 1.5); quad([[150, 240], [166, 240], [198, 190], [186, 190]], '#6a4a34', WOOD, 1, 1.4); for (let n = 0; n < 6; n++) { const t = (now * 0.13 + n / 6) % 1, x = t < 0.6 ? lerp(-60, 154, t / 0.6) : lerp(154, 192, (t - 0.6) / 0.4), y = t < 0.6 ? 246 : lerp(246, 186, (t - 0.6) / 0.4); one(x, y, CREW, 5.6, 1, now); bag(x + 13, y + 7); } centurion(286, 252, now, 7); haze(262, 252, 40, 26, 0.9, PAUL); paul(258, 254, now, 7.6); one(306, 256, LAMP, 5.6, 1, now);
    },
    slow({ s, now }) {
      // 逆风里一点点往前挪，一连好些天；好不容易挪进一个小湾
      const k = ramp(s, 0.2, 7.4), t = cl(s / 7.2); sky(1); moon(lerp(60, 360, (t * 3) % 1 || 1), 66 - Math.sin(((t * 3) % 1) * Math.PI) * 34, 0.9 * Math.sin(((t * 3) % 1) * Math.PI)); shape([[L, 116], [40, 100], [110, 70, 190, 78], [270, 62, 330, 96], [350, 120, 340, 142], [392, 150, 430, 128], [R, 100], [R, 200], [L, 200]]); g.closePath(); fill('#243257'); ink(PALE, 0.8, 1.4); W.tileHouse(372, 142, 34, 22, 0.9); W.tileHouse(408, 134, 36, 24, 0.9); W.tileHouse(446, 128, 36, 24, 0.9); haze(376, 146, 80, 36, 0.8 * ramp(t, 0.7, 1)); water(0, 3, 0.16, 152); const x = lerp(50, 306, k) + Math.sin(now * 1.3) * 7 * (1 - k); afloat(x, 3, 0.16, 172, 0.86, now, { sail: 0.55, fore: 0.6, wind: -0.8, crew: crewOf(FOLK, now) }); water(5, 9, 0.16, 162); for (let n = 0; n < 12; n++) { const q = (now * 0.45 + n / 12) % 1, X = lerp(470, -90, q), Y = 86 + (n % 6) * 22; path(Array.from({ length: 9 }, (_, m) => [X - m * 8, Y + Math.sin(m * 0.8 + now * 3 + n) * 3])); ink('214,228,255', (1 - 0.6 * k) * 0.7 * Math.sin(Math.PI * q), 1.4); }
    },
    warn({ s, now }) {
      // 他指着停在港里的船：水面上映出来的，却是一条断掉的船
      const k = ramp(s, 1.4, 6); sky(0.5); day(0.35); far(96, 0.7); cloud(now, 0.7); water(0, 1, 0.03, 128); g.save(); g.beginPath(); g.rect(L * 2, 142, 2500, 600); g.clip(); g.save(); g.globalAlpha *= 0.62; at(238, 152, 0, () => { g.scale(0.94, -0.7); g.translate(Math.sin(now * 1.2) * 1.5, 0); ship(now, { sail: 0, fore: 0, cargo: 0.8 * (1 - k), broken: k, gear: 1 }); }); g.restore(); for (let n = 0; n < 12; n++) seg(100 + (n * 37) % 90, 150 + n * 7, 330 + (n * 23) % 50, 150 + n * 7, PALE, 0.3, 1); haze(238, 190, 150, 50, 0.7 * k, FOE); g.restore(); at(238, 128 + Math.sin(now) * 0.8, 0, () => { g.scale(0.94, 0.94); ship(now, { sail: 0, fore: 0 }); }); quad([[L * 2, 232], [140, 232], [170, 330], [L * 2, 330]], '#39425f', STONE, 1, 1.5); haze(116, 226, 54, 40, 1, PAUL); paul(112, 222, now, 9.6); centurion(36, 238, now, 7.4); one(62, 250, PILOT, 6.4, 1, now); one(12, 250, OWNER, 6.4, 1, now);
    },
    choose({ s, now }) {
      // 两边：一边是舵手的舵桨和船主的麦袋，一边是保罗一个人。百夫长走到那边去了
      const k = ramp(s, 0.8, 5); day(0.4); far(120, 0.7); g.save(); g.beginPath(); g.rect(L * 2, 118, 2500, 80); g.clip(); water(0, 6, 0.05, 128); g.restore(); g.fillStyle = '#2b3352'; g.fillRect(L * 2, 190, 2500, 500); seg(L, 190, R, 190, STONE, 1, 1.4); for (let n = 1; n < 5; n++) seg(L, 190 + n * n * 5, R, 190 + n * n * 5, STONE, 0.2, 0.9); at(306, 236, 0.5, () => { seg(0, 0, 0, -130, '120,84,56', 1, 6); seg(-1, 0, -1, -130, WOOD, 1, 1.4); quad([[-9, -4], [9, -4], [12, 34], [-12, 34]], '#5a3c2a', WOOD, 1, 1.6); }); for (const [x, y] of [[338, 246], [356, 246], [374, 246], [347, 233], [365, 233], [356, 220]]) at(x, y, 0, () => { g.scale(1.3, 1.3); bag(0, 0); }); one(272, 220, PILOT, 8, 1, now); one(320, 212, OWNER, 8, 1, now); for (let n = 0; n < 8; n++) { const t = (now * 0.3 + n / 8) % 1; ell(lerp(n % 2 ? 272 : 320, 226, t), lerp(216, 222, t) - Math.sin(Math.PI * t) * 14, 1.9, 1.9); fill(`rgba(${n % 2 ? PILOT : OWNER},${Math.sin(Math.PI * t)})`); } haze(70, 226, 50, 36, 0.9, PAUL); paul(70, 226, now, 9.4); const x = lerp(110, 232, k); prints((q) => [lerp(104, 236, q), 252], k, FOE, 1.1, 0.09); centurion(x, 234, now, 9.4);
    },
    south({ s, now }) {
      // 南风轻，帆一下子鼓起来，锚提上来，贴着岸走
      const k = ramp(s, 0.4, 3.4); day(0.95); haze(80, 50, 90, 60, 0.9); light(80, 50, 11, GOLD, 1); shape([[L, 124], [20, 112], [120, 78, 220, 92], [320, 74, 420, 100], [R, 116], [R, 200], [L, 200]]); g.closePath(); fill('#2f4670'); ink(PALE, 0.8, 1.4); water(0, 3, 0.05, 150); const x = lerp(140, 226, ramp(s, 1.6, 6.8)); if (k < 1) { const ay = lerp(250, 178, k); seg(x + 92, 164, x + 98, ay - 30, '236,196,140', 1, 1.5); anchor(x + 98, ay, 0.8); } afloat(x, 3, 0.05, 178, 1.12, now, { sail: 0.05 + 0.95 * k, fore: k, crew: crewOf(FOLK, now) }); water(5, 9, 0.05, 162); for (let n = 0; n < 7; n++) { const q = (now * 0.22 + n / 7) % 1, X = lerp(-60, 420, q), V = 70 + (n % 4) * 30; path(Array.from({ length: 9 }, (_, m) => [X + m * 9, V + Math.sin(m * 0.6 + n) * 3])); ink('255,240,206', 0.55 * Math.sin(Math.PI * q), 1.2); }
    },
    gale({ s, now }) {
      // 黑云从山那边翻下来，一股风扑到海上，帆一下子横过来，船被拖着跑
      const k = ramp(s, 0.4, 3.4); sky(1 - k); shape([[L, 110], [L * 0.4, 70], [0, 60, 90, 50], [170, 30, 240, 70], [290, 100, 330, 146], [L, 150]]); g.closePath(); fill('#1c2748'); ink(PALE, 0.8, 1.4); cloud(now, k); wind(k); g.save(); g.scale(-1, 1); g.translate(-400, 0); wind(k * 0.9); g.restore(); const st = lerp(0.08, 0.62, k); water(0, 3, st, 156); afloat(lerp(170, 236, ramp(s, 1, 7.4)), 3, st, 178, 1.05, now, { sail: lerp(1, 0.5, k), fore: 1 - k, wind: lerp(1, 2, k), tilt: 0.14 * k, crew: crewOf(FOLK, now) }); water(5, 9, st, 164); spray(300, 190, 60, now, k); squall(now, k);
    },
    cables({ s, now }) {
      // 小艇拉上船；缆绳从船底绕过去，一道一道捆紧
      const k = ramp(s, 2.6, 7), h = ramp(s, 0.4, 2.8); sky(0); cloud(now, 1); shape([[L, 128], [30, 112], [90, 90, 150, 110], [220, 128, 260, 140], [L, 150]]); g.closePath(); fill('#1c2748'); ink(PALE, 0.7, 1.3); const y = sea(200, 2, 0.4, 170); water(0, 1, 0.4, 152); const tilt = Math.sin(now * 1.2) * 0.05; const sx = lerp(20, 128, h), sy = lerp(218, y - 52, h); seg(sx + 20, sy - 4, 180, y - 90, '236,196,140', 1, 1.4); at(200, y - 12, tilt, () => { g.scale(1.5, 1.5); ship(now, { sail: 0, fore: 0, cables: k, cargo: 0.7 }); [[-40, -27, CREW, 4.6], [-16, -25, CREW, 4.6], [10, -25, CREW, 4.6], [34, -25, CREW, 4.6], [58, -25, PAUL, 5.6]].forEach(([x, v, c, r], n) => c === PAUL ? paul(x, v, now, r) : one(x, v + Math.sin(now * 5 + n) * 1.2, c, r, 1, now)); }); skiff(sx, sy, 1.15, lerp(0.2, tilt, h)); water(6, 9, 0.3, 172); spray(58, 214, 50, now, 0.9); spray(350, 214, 56, now + 0.4, 0.9); squall(now, 0.8);
    },
    lower({ s, now }) {
      // 前面是一道道看不见的浅滩；横杆连帆放到甲板上，船横着漂
      const k = ramp(s, 0.4, 4); sky(0); cloud(now, 1); water(0, 3, 0.55, 154); afloat(lerp(130, 176, ramp(s, 0, 7)), 3, 0.55, 176, 1.1, now, { sail: 0, fore: 0, gear: 1 - k * 0.98, cables: 1, cargo: 0.7, crew: crewOf(FOLK, now) }); water(5, 9, 0.5, 162); const a = 0.45 + 0.55 * ramp(s, 2, 5); for (const [x, y, w] of [[330, 224, 70], [400, 240, 90], [300, 252, 60], [480, 222, 80], [590, 244, 100], [700, 228, 90]]) { shape([[x - w, y], [x - w * 0.4, y - 13, x, y - 11], [x + w * 0.5, y - 12, x + w, y], [x, y + 10, x - w, y]]); g.closePath(); g.save(); g.globalAlpha *= a; fill('#8f7a56'); ink('255,232,180', 1, 1.3); for (let n = 0; n < 4; n++) seg(x - w * 0.5 + n * w * 0.24, y - 4 + (n % 2) * 4, x - w * 0.3 + n * w * 0.24, y - 5 + (n % 2) * 4, '80,62,40', 0.8, 1); g.restore(); path(Array.from({ length: 14 }, (_, m) => [x - w + (m * w * 2) / 13, y - 13 + Math.sin(m * 1.3 + now * 3) * 3])); ink('230,238,255', a, 1.8); } squall(now, 0.9);
    },
    jettison({ s, now }) {
      // 麦袋、货包、陶罐从船边翻下去；后来连横杆和桅上的绳具也扔了
      const k = ramp(s, 0.4, 5), q = ramp(s, 4.6, 7); sky(0); cloud(now, 1); water(0, 2, 0.6, 148); const y = sea(190, 3, 0.45, 172); at(186, y - 10, Math.sin(now * 1.2) * 0.06 + 0.05, () => { g.scale(1.35, 1.35); ship(now, { sail: 0, fore: 0, gear: 0.02 * (1 - q), cables: 1, cargo: 0.7 * (1 - k) }); crewOf([[-34, -27, CREW, 4.6], [-8, -26, PAUL, 5.6], [20, -26, LAMP, 4.8], [46, -26, LAMP, 4.8]], now)(); }); for (let n = 0; n < 12; n++) { const t = ramp(s, 0.5 + n * 0.45, 2.1 + n * 0.45); if (t <= 0) continue; const e = 1, x0 = 170 + (n % 4) * 24, x = x0 + 40 + e * t * (40 + ((n * 5) % 12) * 17), Y = y - 52 - Math.sin(Math.PI * Math.min(1, t * 1.1)) * 40 + t * (58 + (n % 4) * 8) + (t >= 1 ? Math.sin(now * 2 + n) * 3 : 0); at(x, Y, t * (3 + n), () => { n % 4 === 2 ? jar(0, 12, 26, 1) : bag(0, 5); }); } if (q > 0) at(lerp(200, 90, q), lerp(y - 40, 232, q), -0.4 * q, () => { seg(-70, 0, 70, 0, '120,84,56', 1, 5); seg(-70, -1, 70, -1, WOOD, 1, 1.2); for (let n = 0; n < 6; n++) seg(-50 + n * 20, 0, -54 + n * 20 + Math.sin(now * 3 + n) * 4, 18, PALE, 0.7, 1); }); water(7, 10, 0.5, 170); spray(312, 226, 44, now, 0.9); squall(now, 1);
    },
    dark({ s, now }) {
      // 星星一颗颗没有了；船越来越小，船上的光一点点暗下去
      const k = ramp(s, 0.4, 6); sky(1 - k); moon(300, 48, 1 - k); cloud(now, ramp(k, 0.3, 1)); water(0, 4, lerp(0.35, 0.75, k), 158); const z = lerp(0.8, 0.46, k), d = 1 - 0.72 * k; afloat(200, 4, lerp(0.35, 0.75, k), 172, z, now, { sail: 0, fore: 0, gear: 0, cargo: 0, cables: 1, crew: () => { for (const [x, y] of [[-46, -27], [-24, -25], [20, -24], [44, -24], [64, -26]]) light(x, y, 5, LAMP, d); paul(-2, -26, now, 7); } }); water(6, 10, lerp(0.35, 0.75, k), 162); squall(now, k);
    },
    amid({ s, now }) {
      // 甲板上，大家都缩在暗处；他站到当中，他的光照到每个人
      const k = ramp(s, 0.6, 4), t = Math.sin(now * 0.9) * 0.05; sky(0); cloud(now, 1); water(0, 3, 0.6, 128); deck(now, t, { lit: 0.25 }); at(200, 200, t, () => { g.translate(-200, -200); haze(196, 212, 150 * k + 30, 90 * k + 20, 1.1, PAUL); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU, x = 196 + Math.cos(a) * (120 + (n % 3) * 26), y = 222 + Math.sin(a) * (24 + (n % 2) * 7), q = ramp(k, 0.3 + (n % 5) * 0.08, 0.7 + (n % 5) * 0.08); light(x, y, 5.6, n % 5 === 0 ? FOE : LAMP, lerp(0.3, 1, q)); } paul(lerp(110, 196, k), lerp(232, 210, k), now, 10.6); }); squall(now, 0.6);
    },
    angel({ s, now }) {
      // 前一夜：别人都睡着，船头那边一团金光停在他旁边；光里照出每一个同船的人
      const k = ramp(s, 0.4, 2.6), q = ramp(s, 3, 6.6), t = Math.sin(now * 0.8) * 0.035; sky(0); cloud(now, 0.9); water(0, 3, 0.5, 126); deck(now, t, { lit: 0 }); haze(236, 150, 250 * k, 160 * k, 1.1 * k); angel(238, lerp(60, 150, k), now, k, 1.2); haze(170, 216, 50, 36, 0.9, PAUL); paul(170, 216, now, 9.4); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 30], x = -90 + ((n * 0.618) % 1) * 560, y = 206 + c * 56; if (Math.abs(x - 170) < 26 && y < 236) continue; const u = ramp(q, d * 0.6, d * 0.6 + 0.4); light(x, y, 4.6, lerp(0, 1, u) > 0.5 ? '255,232,176' : LAMP, lerp(0.22, 1, u)); }
    },
    island({ s, now }) {
      // 他说的结局：船保不住，人一个不少，都到一个岛上
      const k = ramp(s, 0.6, 6); sky(0.5); cloud(now, 0.6); haze(292, 130, 180, 100, k); water(0, 1, 0.35, 146); shape([[196, 182], [230, 146, 280, 130], [330, 112, 380, 138], [430, 160, 470, 182]]); g.closePath(); fill('#2f4468'); ink('255,232,180', 1, 1.6); water(4, 5, 0.2, 146); afloat(lerp(80, 130, k), 5, 0.4, 152, 0.7, now, { sail: 0, fore: 0, gear: 0, cargo: 0, broken: k, tilt: 0.1 }); water(8, 11, 0.4, 150); for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 90], q = ramp(k, 0.15 + d * 0.4, 0.55 + d * 0.4), x = lerp(70 + a * 170, 250 + ((n * 0.618) % 1) * 170, q), y = lerp(176 + c * 20, 166 - c * 24, q) + Math.sin(Math.PI * q) * 30; n === 0 ? paul(x, y, now, 7) : light(x, y, 4.4, LAMP, 1); }
    },
    sound({ s, now }) {
      // 铅锤放下去：先是二十寻，往前漂一段再放，海底已经高起来了
      const a = ramp(s, 0.4, 2.6), c = ramp(s, 4, 6), m = ramp(s, 2.8, 4.2); sky(0.3); cloud(now, 0.8); water(0, 0, 0.12, 96); const x = lerp(96, 176, m), bed = (u) => 252 - 78 * ramp(u, 60, 380) - Math.sin(u * 0.05) * 5; { const q = g.createLinearGradient(0, 96, 0, 260); q.addColorStop(0, 'rgba(40,74,120,0.6)'); q.addColorStop(1, 'rgba(8,14,32,0.95)'); g.fillStyle = q; g.fillRect(L * 2, 112, 2500, 600); } const pts = []; for (let u = L; u <= R; u += 12) pts.push([u, bed(u)]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#5a4c3c'); ink('236,206,160', 1, 1.8); for (let n = 1; n < 4; n++) { path(pts.map(([u, v]) => [u, v + n * 8])); ink('236,206,160', 0.3, 1); } for (const [u, r] of [[318, 12], [340, 17], [372, 14], [420, 20], [500, 18]]) quad([[u - r, bed(u) + 5], [u - r * 0.7, bed(u) - r], [u, bed(u) - r * 1.5], [u + r * 0.8, bed(u) - r * 0.8], [u + r, bed(u) + 5]], '#4a5272', STONE, 1, 1.4); at(x, 100 + Math.sin(now * 1.4) * 2, Math.sin(now) * 0.03, () => { g.scale(0.8, 0.8); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 0.4, cables: 1, crew: crewOf([[62, -25, CREW, 5.4], [76, -27, CREW, 5.4], [-4, -25, PAUL, 6.4]], now) }); }); const X = x + 72, d = m <= 0 ? a : m < 1 ? 1 - m : c, y1 = lerp(118, bed(X) - 8, d); seg(X, 80, X, y1, '255,240,206', 1, 1.8); for (let y = 96; y < y1 - 6; y += 10) { seg(X - 4, y, X + 4, y, '255,214,150', 1, 1.8); } quad([[X - 5, y1 + 8], [X - 3, y1 - 6], [X + 3, y1 - 6], [X + 5, y1 + 8]], '#96a4c4', '240,245,255', 1, 1.2); if (m > 0) { const h = 96 + 72; seg(h, 114, h, bed(h) - 6, '255,240,206', 0.4, 1.4); for (let y = 116; y < bed(h) - 8; y += 10) seg(h - 3, y, h + 3, y, '255,214,150', 0.4, 1.4); }
    },
    anchors({ s, now }) {
      // 前面是礁石；四个锚从船尾一个接一个沉下去，抓住海底，绳子绷紧
      const bed = (u) => 236 - Math.sin(u * 0.03) * 5; sky(0.2); cloud(now, 0.8); water(0, 0, 0.18, 92); { const q = g.createLinearGradient(0, 92, 0, 260); q.addColorStop(0, 'rgba(40,74,120,0.6)'); q.addColorStop(1, 'rgba(8,14,32,0.95)'); g.fillStyle = q; g.fillRect(L * 2, 110, 2500, 600); } for (const [u, r] of [[366, 40], [420, 60], [500, 50], [600, 66], [330, 22]]) quad([[u - r, 250], [u - r * 0.8, 190 - r * 0.4], [u - r * 0.2, 146 - r * 0.9], [u + r * 0.3, 160 - r * 0.7], [u + r, 250]], '#3a4260', STONE, 1, 1.6); for (let n = 0; n < 3; n++) spray(360 + n * 80, 110, 30, now + n * 0.3, 0.8); const pts = []; for (let u = L; u <= R; u += 12) pts.push([u, bed(u)]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#5a4c3c'); ink('236,206,160', 1, 1.8); const bx = 214 + Math.sin(now * 1.2) * 3, by = 96 + Math.sin(now * 1.5) * 2.4; [[24, 0], [58, 1], [94, 2], [130, 3]].forEach(([x, n]) => { const t = ramp(s, 0.4 + n * 1.3, 2.2 + n * 1.3); if (t <= 0) return; const X = lerp(bx - 86, x, ease(t)), Y = lerp(by - 6, bed(x) + 2, t * t); g.beginPath(); g.moveTo(bx - 84 + n * 5, by - 20); g.quadraticCurveTo(lerp(bx - 86, x, 0.4), lerp(by, Y, 0.62) + 10 * (1 - t), X + 3, Y - 32); ink('236,196,140', 1, 1.8); anchor(X, Y, 0.9, 0.35 * t); }); at(bx, by, Math.sin(now) * 0.035, () => { g.scale(0.86, 0.86); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 0.4, cables: 1, oars: 0.3, crew: crewOf([[-50, -26, CREW, 5], [-34, -25, CREW, 5], [-4, -25, PAUL, 6.4], [28, -24, LAMP, 5]], now) }); });
    },
    escape({ s, now }) {
      // 船头那边，几个水手偷偷把小艇放下水
      const k = ramp(s, 0.6, 5.4); sky(0.3); cloud(now, 0.7); water(0, 2, 0.22, 158); const y = sea(150, 3, 0.22, 176) - 12; at(140, y, Math.sin(now) * 0.02, () => { g.scale(1.35, 1.35); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 0.4, cables: 1, crew: crewOf([[-20, -26, FOE, 5], [-2, -26, PAUL, 6.4], [16, -25, LAMP, 4.8]], now) }); }); const X = 318, Y = lerp(y - 34, 216, k) + Math.sin(now * 1.6) * 2 * k; seg(X - 24, Y - 12, 270, y - 60, '236,196,140', 1, 1.6); seg(X + 24, Y - 12, 296, y - 96, '236,196,140', 1, 1.6); for (const [d, q] of [[-14, 0.1], [0, 0.25], [14, 0.4]]) { const u = ramp(k, q, q + 0.4); one(lerp(262, X + d, u), lerp(y - 42, Y - 12, u) - Math.sin(Math.PI * u) * 18, CREW, 5.8, 1, now); } skiff(X, Y, 1.25, Math.sin(now * 1.4) * 0.04); water(7, 9, 0.22, 158);
    },
    cut({ s, now }) {
      // 一刀下去，绳子断了；空的小艇漂进黑夜里，人都留在船上
      const k = ramp(s, 1.2, 1.7), d = ramp(s, 1.7, 6.6); sky(0.3); cloud(now, 0.7); water(0, 3, 0.25, 150); const y = 176; const X = lerp(268, 380, d), Y = lerp(208, 172, d) + Math.sin(now * 1.6) * 3; skiff(X, Y, lerp(1.4, 0.7, d), 0.06 * Math.sin(now * 1.3)); water(5, 6, 0.2, 152); g.save(); shape([[L * 2, y - 26], [80, y - 22], [170, y - 26, 196, y - 62], [188, y + 20, 130, y + 80], [L * 2, y + 80]]); g.closePath(); fill('#4a3226'); ink(WOOD, 1, 2.2); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(L * 2, y - 26 + n * 17); g.lineTo(70, y - 24 + n * 17); g.quadraticCurveTo(150, y - 30 + n * 17, 192 - n * 9, y - 54 + n * 18); ink(WOOD, 0.45, 1.1); } g.restore(); if (k < 1) seg(176, y - 40, X - 34, Y - 12, '255,240,206', 1, 2.4); else { path([[176, y - 40], [186, y - 26 + Math.sin(now * 3) * 2], [184, y - 8]]); ink('255,240,206', 1, 2.4); path([[X - 28 * lerp(1.4, 0.7, d), Y - 10], [X - 44, Y + 4], [X - 52, Y + 2]]); ink('255,240,206', 0.8, 1.8); } sword(166 + 8 * k, y - 70 + 20 * k, 1.1 + 0.5 * k, 1.1, 1); one(148, y - 52, FOE, 8, 1, now); one(118, y - 42, FOE, 7, 1, now); haze(76, y - 46, 50, 36, 0.9, PAUL); paul(76, y - 46, now, 9.4); for (const [a, c] of [[36, 42], [10, 48], [-20, 42], [-60, 46], [-110, 42]]) one(a, y - c, a % 4 ? CREW : LAMP, 6, 1, now);
    },
    bread({ s, now }) {
      // 天边发白。一块大饼在他手边掰成两半，一块块分出去，大家的光都亮起来
      const k = ramp(s, 1.2, 2.8), q = ramp(s, 2.8, 7); sky(0.4); K.dawn(0.5 + 0.4 * q); water(0, 3, 0.2, 126); deck(now, Math.sin(now * 0.8) * 0.02, { lit: 0.6 }); haze(200, 214, 90 + 110 * q, 60 + 30 * q, 1.1); for (const e of [-1, 1]) at(200 + e * lerp(0, 17, k), 226, e * 0.16 * k, () => { g.beginPath(); g.moveTo(0, -19); for (const [x, y] of [[4, -11], [-3, -4], [4, 3], [-2, 10], [0, 15]]) g.lineTo(x * k, y); g.ellipse(0, -2, 32, 17, 0, Math.PI / 2, -Math.PI / 2, e > 0); g.closePath(); fill('#d2a468'); ink('255,240,206', 1, 1.6); for (let n = 1; n < 3; n++) { g.beginPath(); g.ellipse(0, -2, 32 - n * 9, 17 - n * 5, 0, Math.PI / 2, -Math.PI / 2, e > 0); ink('130,84,44', 0.7, 1.2); } }); haze(200, 182, 40, 30, 0.8, PAUL); paul(200, 180, now, 9.4); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = 200 + e * (62 + m * 26), y = 208 + (m % 3) * 20, u = ramp(q, m * 0.07, m * 0.07 + 0.35); light(x, y, 5.8, n % 7 === 3 ? FOE : LAMP, lerp(0.35, 1, u)); if (u > 0 && m < 7) { const t = u; ell(lerp(200 + e * 22, x - e * 9, t), lerp(226, y + 7, t) - Math.sin(Math.PI * t) * 18, 4.4, 3); fill('#d2a468'); ink('255,240,206', 1, 0.8); } }
    },
    souls({ s, now }) {
      // 从上面往下看整条船：二百七十六点光，一点不少
      const N = 275, k = cl((s - 0.3) / 6.2) * N; g.fillStyle = '#0c1730'; g.fillRect(L * 2, -500, 2500, 1300); for (let n = 0; n < 26; n++) { const y = -60 + n * 14; path(Array.from({ length: 60 }, (_, m) => [L + m * 22, y + Math.sin(m * 0.7 + now * 0.8 + n) * 4])); ink(PALE, 0.13, 1); } const deckShape = (d) => { g.beginPath(); g.moveTo(16 - d, 168); g.lineTo(16 - d, 100); g.bezierCurveTo(30 - d, 66 - d, 90, 52 - d, 180, 52 - d); g.bezierCurveTo(300, 52 - d, 356, 92 - d, 392 + d * 1.4, 134); g.bezierCurveTo(356, 176 + d, 300, 216 + d, 180, 216 + d); g.bezierCurveTo(90, 216 + d, 30 - d, 202 + d, 16 - d, 168); g.closePath(); }; haze(200, 134, 250, 140, 0.8 * cl(k / N)); deckShape(8); fill('#5a3c2a'); ink(WOOD, 1, 2.2); deckShape(0); fill('#33241e'); ink(WOOD, 1, 1.4); g.save(); deckShape(0); g.clip(); for (let n = 0; n < 16; n++) seg(0, 56 + n * 11, 400, 56 + n * 11, WOOD, 0.22, 0.9); g.restore(); for (const e of [-1, 1]) { seg(30, 134 + e * 84, 2, 134 + e * 104, '120,84,56', 1, 6); seg(30, 134 + e * 84, 2, 134 + e * 104, WOOD, 1, 1.4); } box(22, 104, 34, 60, '#6a4630', WOOD, 1, 1.6); seg(39, 104, 39, 164, WOOD, 0.9, 1.4); box(226, 124, 20, 20, '#7a5636', WOOD, 1, 2); const P = []; for (let r = 0; r < 16; r++) for (let c = 0; c < 40; c++) { const x = 30 + c * 9.2 + (r % 2) * 4.6, y = 62 + r * 9.8, u = (x - 196) / 186, h = 80 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.4)) - 8; if (Math.abs(y - 134) < h && Math.hypot(x - 130, y - 150) > 13 && Math.hypot(x - 236, y - 134) > 18 && x > 62) P.push([x, y]); } const step = P.length / N; for (let n = 0; n < N; n++) { const [x, y] = P[Math.floor(n * step)] || P[P.length - 1]; light(x, y, 2.5, n % 9 === 4 ? FOE : n % 9 === 7 ? CREW : LAMP, cl(k - n)); } paul(130, 150, now, 6.4);
    },
    wheat({ s, now }) {
      // 麦袋解开口，金黄的麦子一股股倒进海里；船浮高了
      const k = ramp(s, 0.6, 6.6); sky(0.4); K.dawn(0.8); water(0, 2, 0.2, 154); const y = lerp(190, 176, k) + Math.sin(now * 1.2) * 2; at(164, y - 14, Math.sin(now) * 0.02, () => { g.scale(1.4, 1.4); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 1 - 0.95 * k, cables: 1, crew: crewOf([[-30, -28, CREW, 4.8], [-4, -26, PAUL, 5.8], [24, -25, LAMP, 4.8], [52, -26, LAMP, 4.8]], now) }); }); water(6, 7, 0.2, 158); for (const [x, d] of [[206, 0], [244, 0.3], [282, 0.6]]) { const top = y - 44 - (x - 206) * 0.12; at(x, top, 1.9, () => { g.scale(1.9, 1.9); bag(0, 4); }); const a = ramp(s, 0.4 + d, 1.4 + d); for (let n = 0; n < 34; n++) { const t = (now * 0.8 + n / 34 + d) % 1; ell(x + 13 + t * 22 + Math.sin(n * 4) * (2 + t * 7), top + 8 + t * t * (218 - top) + t * 8, 1.9, 1.3, n); fill(`rgba(${WHEAT},${a})`); } } const m = ramp(s, 1.6, 6.8); for (let n = 0; n < 130; n++) { const [a, c] = RND[n % 300], q = cl(m * 1.4 - a * 0.4); ell(262 + (c - 0.5) * 210 * q + (a - 0.5) * 30, 224 + a * 34 + Math.sin(now * 1.6 + n) * 1.5, 2.1, 1.3, n); fill(`rgba(${WHEAT},${q})`); } haze(262, 236, 110 * m + 1, 34 * m + 1, m, WHEAT);
    },
    bay({ s, now }) {
      // 天亮了，雾散开：两边是山，中间一片亮的沙滩，没有人认得
      const k = ramp(s, 0.6, 5.6); sky(0.2); K.dawn(1); haze(200, 100, 320, 120, 0.9 * k); coast(now, 1); for (let n = 0; n < 9; n++) seg(96 + n * 26, 136 + Math.abs(n - 4) * 1.2, 106 + n * 26, 135 + Math.abs(n - 4) * 1.2, '110,88,60', 0.6, 1); water(0, 7, 0.16, 162); for (let n = 0; n < 12; n++) { const x = -260 + n * 82 + Math.sin(now * 0.2 + n) * 10, y = 84 + (n % 4) * 22; ell(x + (x < 200 ? -1 : 1) * k * 130, y, 86, 19); fill(`rgba(150,164,200,${0.62 * (1 - k)})`); } g.save(); shape([[L * 2, 226], [20, 228], [220, 214, 420, 228], [R * 2, 226], [R * 2, 400], [L * 2, 400]]); g.closePath(); fill('#4a3226'); ink(WOOD, 1, 2); g.restore(); for (let n = -14; n < 28; n++) box(n * 48 - 4, 214, 8, 20, '#5a3c2a', WOOD, 1, 1.2); box(L * 2, 208, 2500, 7, '#6a4a34', WOOD, 1, 1.3); for (let n = 0; n < 15; n++) { const x = -150 + n * 52; if (Math.abs(x - 214) < 20) continue; one(x, 250 - (n % 3) * 4, n % 5 === 1 ? FOE : n % 3 ? LAMP : CREW, 6.4, 1, now); } haze(214, 246, 44, 30, 0.9, PAUL); paul(214, 246, now, 9);
    },
    run({ s, now }) {
      // 锚绳砍断丢进海里，舵桨放下去，船头小帆鼓起来，直冲沙滩
      const k = ramp(s, 0.4, 2), m = ramp(s, 1.6, 7); sky(0.2); K.dawn(1); shape([[230, 200], [286, 160, 330, 130], [390, 96, 470, 90], [R, 80], [R, 330], [230, 330]]); g.closePath(); fill('#2c4066'); ink(PALE, 0.8, 1.4); water(0, 4, 0.35, 150); shape([[262, 236], [310, 196, 400, 180], [R, 168], [R, 330], [262, 330]]); g.closePath(); fill('#a08a64'); ink('255,232,180', 1, 1.6); for (let n = 0; n < 4; n++) { const x0 = lerp(70, 160, m) - 90; g.beginPath(); g.moveTo(-20 + n * 14, 262); g.quadraticCurveTo(-10 + n * 16, 214, lerp(x0, 4 + n * 16, k), lerp(168, 226, k)); ink('255,240,206', 0.9, 1.8); } afloat(lerp(90, 206, m), 4, 0.35, 160, 1.05, now, { sail: 0, fore: k, gear: 0, cargo: 0, cables: 1, oars: k, tilt: 0.03, crew: crewOf([[-60, -30, PILOT, 5], [-34, -26, FOE, 5], [-4, -25, PAUL, 6.2], [18, -24, LAMP, 4.8], [38, -24, LAMP, 4.8], [58, -24, LAMP, 4.8]], now) }); water(6, 10, 0.3, 158); for (let n = 0; n < 10; n++) { const q = (now * 0.5 + n / 10) % 1, X = lerp(-90, 330, q), V = 54 + (n % 5) * 20; path(Array.from({ length: 9 }, (_, u) => [X + u * 9, V + Math.sin(u * 0.7 + n) * 3])); ink('255,240,206', 0.6 * Math.sin(Math.PI * q), 1.3); }
    },
    broken({ s, now }) {
      // 船头插进沙洲，一动不动；一个个大浪打在船尾上，船尾裂开、散掉
      const k = ramp(s, 1.8, 6.6), hit = 0.3 + 0.7 * Math.max(0, Math.sin(now * 2.1)); sky(0.1); K.dawn(0.7); cloud(now, 0.55); water(0, 2, 0.75, 144); shape([[150, 300], [210, 250, 262, 214], [310, 190, 350, 192], [410, 194, 460, 226], [520, 262, 560, 300]]); g.closePath(); fill('#a08a64'); ink('255,232,180', 1, 1.5); at(206, 178, 0.13 + Math.sin(now * 2.1) * 0.012, () => { g.scale(1.42, 1.42); ship(now, { sail: 0, fore: 0.7 * (1 - k * 0.6), gear: 0, cargo: 0, cables: 1 - k, broken: k, oars: 1 - k, crew: crewOf([[4, -26, PAUL, 5.8], [22, -25, LAMP, 4.6], [38, -25, LAMP, 4.6], [54, -26, FOE, 4.8], [70, -28, LAMP, 4.6], [86, -33, LAMP, 4.4]], now) }); }); for (let n = 0; n < 11; n++) { const [a, c, d] = RND[n + 14], q = ramp(k, 0.1 + a * 0.5, 0.4 + a * 0.5); if (q > 0) plank(lerp(110, -70 + c * 300, q), lerp(170, 214 + d * 40, q) - Math.sin(Math.PI * q) * 40 + Math.sin(now * 2 + n) * 3, 22 + d * 22, q * (a * 5 - 2) + Math.sin(now * 1.6 + n) * 0.1); }
      // 打上来的大浪
      const x = lerp(-90, 72, hit); g.beginPath(); g.moveTo(L * 2, 330); g.lineTo(L * 2, 196); g.bezierCurveTo(x - 160, 190, x - 70, 170 - hit * 60, x + 10, 128 - hit * 30); g.bezierCurveTo(x + 40, 112 - hit * 26, x + 62, 130 - hit * 20, x + 56, 150); g.bezierCurveTo(x + 36, 138, x + 22, 158, x + 40, 196); g.lineTo(x + 90, 330); g.closePath(); fill('rgba(28,52,92,0.94)'); ink('230,238,255', 1, 2); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(x - 190, 196 + n * 11); g.bezierCurveTo(x - 80, 184 + n * 10 - hit * 40, x - 30, 150 + n * 12 - hit * 24, x + 26 - n * 4, 146 + n * 12); ink('190,210,246', 0.4, 1.1); } spray(x + 56, 134 - hit * 16, 74, now, 0.5 + 0.5 * hit); spray(112, 156, 60, now + 0.5, k > 0.05 ? 1 : 0.3); water(8, 11, 0.4, 158);
    },
    spare({ s, now }) {
      // 刀都拔出来了；百夫长的光挡到囚犯前面，刀一把把放低、丢在甲板上
      const k = ramp(s, 1.8, 4), d = ramp(s, 3.4, 5.6); sky(0.2); K.dawn(0.8); water(0, 3, 0.4, 124); deck(now, 0.05, { lit: 0 }); [[300, 210], [334, 232], [306, 252], [372, 214], [380, 248]].forEach(([x, y], n) => { one(x, y, FOE, 7, 1, now); sword(lerp(x - 16, x - 20, d), lerp(y - 6, y + 12, d), lerp(-2.5, -3.05, d), 0.95, 1); }); [[92, 216, PAUL, 9.6], [58, 236, '186,170,160', 7], [96, 250, '186,170,160', 7], [26, 218, '186,170,160', 7], [20, 250, '186,170,160', 7]].forEach(([x, y, c, r]) => { if (c === PAUL) { haze(x, y, 44, 32, 0.9, PAUL); paul(x, y, now, r); } else one(x, y, c, r, 1, now); }); W.chain(24, 266, 96, 266, 4); haze(lerp(330, 196, k), 224, 90, 80, 1.1 * k + 0.2, FOE); centurion(lerp(340, 196, k), lerp(200, 226, k), now, 11); if (k > 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(196, 226, 22 + t * 40, -0.7, 0.7); ink(FOE, (1 - t) * (k - 0.5) * 2 * (1 - 0.5 * d), 2); }
    },
    swim({ s, now }) {
      // 浪里一点点光：有的自己浮着，有的抱着船板，一起往亮的岸边去
      const k = ramp(s, 0.2, 7.6); sky(0.2); K.dawn(1); haze(340, 130, 200, 90, 1); shape([[262, 172], [310, 116, 380, 96], [R, 76], [R, 220], [262, 220]]); g.closePath(); fill('#2c4066'); ink(PALE, 0.8, 1.4); shape([[264, 172], [310, 142, 390, 132], [R, 122], [R, 240], [264, 240]]); g.closePath(); fill('#a08a64'); ink('255,232,180', 1, 1.4); water(0, 1, 0.35, 150); at(20, 168, 0.16, () => { g.scale(0.72, 0.72); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 0, broken: 1, oars: 0 }); }); const S = Array.from({ length: 26 }, (_, n) => { const [a, c, d] = RND[n + 40]; return [n, 2 + (n % 8), a, c, d]; }); for (let l = 2; l < 10; l++) { water(l, l, 0.35, 150); for (const [n, m, a, c, d] of S) { if (m !== l) continue; const x = lerp(30 + a * 90, 190 + c * 190 - l * 4, cl(k * 1.15 - d * 0.15)), y = sea(x, l, 0.35, 150); if (n % 5 < 3) { plank(x + 6, y + 2, 30, Math.sin(now * 1.5 + n) * 0.16); } else if (n % 5 === 3) jar(x + 13, y + 9, 22, 1); n === 11 ? paul(x - 8, y - 6, now, 7.6) : one(x - 8, y - 6, n % 6 === 2 ? FOE : LAMP, 5.6, 1, now); } }
    },
    safe({ s, now }) {
      // 沙滩上，一点点光从水里上来，站成一大片；断船留在后面
      const k = ramp(s, 0.2, 6.8), N = 130; sky(0.2); K.dawn(1); haze(300, 60, 130, 90, 1); light(300, 62, 13, GOLD, 1); water(0, 6, 0.22, 116); at(96, 138, 0.14, () => { g.scale(0.62, 0.62); ship(now, { sail: 0, fore: 0, gear: 0, cargo: 0, broken: 1, oars: 0 }); }); water(4, 5, 0.18, 104); shape([[L * 2, 190], [40, 186], [160, 168, 260, 178], [420, 186, R * 2, 170], [R * 2, 500], [L * 2, 500]]); g.closePath(); fill('#7d6b50'); ink('255,240,206', 1, 2); for (let n = 1; n < 6; n++) { path(Array.from({ length: 50 }, (_, m) => [L + m * 26, 186 + n * 15 + Math.sin(m * 0.8 + n) * 3])); ink('255,232,180', 0.22, 1); } for (const [x, y, w, r] of [[40, 206, 34, 0.2], [330, 200, 28, -0.3], [120, 256, 30, 0.1], [370, 252, 32, 0.4]]) plank(x, y, w, r); for (let n = 0; n < N; n++) { const [a, c, d] = RND[n + 100], x1 = -160 + ((n * 0.618) % 1) * 720, y1 = 198 + c * 60, q = ramp(k, d * 0.6, d * 0.6 + 0.4), x = lerp(x1 * 0.8 + 30, x1, q), y = lerp(166, y1, q); if (Math.hypot(x1 - 200, y1 - 224) < 20) continue; light(x, y, 3.9, n % 8 === 3 ? FOE : n % 8 === 6 ? CREW : LAMP, q); } const q = ramp(s, 0.4, 3); haze(200, lerp(170, 224, q), 60, 40, q, PAUL); paul(200, lerp(170, 224, q), now, 9.6);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
