// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 18 章故事版的画面：哥林多的帐棚铺、紧挨会堂的那户人家、迦流的审判台、几段海路、从亚历山大来的亚波罗。
// 光色照第 1、15、16、17 章。这一章另加：亚居拉 沙色 AQUILA，百基拉 粉 WOMAN，亚波罗 青 APOLLOS（照哥林多前书），迦流 紫光带金边。
// corinth(K, A)：city 大石山下的哥林多、bema 集市里的石头审判台、shears 罗马的弹簧剪刀、lock 一绺头发
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, PAUL, PHAR, RND, SILAS, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { PLACE, WARM, roadProps } from './acts-15.js';

export const AQUILA = '222,192,140', APOLLOS = '112,208,200';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('保罗离开雅典', 'arrive', 7.5),
  b('原籍本都', 'rome', 8),
  b('手艺都是做帐棚', 'tents', 8),
  b('他在会堂里讨论', 'weekly', 7),
  b('西拉和提摩太从马其顿下来', 'two', 7.5),
  b('抖了抖衣服', 'shake', 7),
  b('提多犹士都', 'next', 7),
  b('管会堂的基利司布和他全家', 'washed', 7.5),
  b('不要怕，只管讲', 'vision', 8),
  b('一年六个月', 'months', 8),
  b('把他拉到审判台前', 'bema', 7.5),
  b('你们自己去处理吧', 'bema', 7.5, { reply: 1 }),
  b('从审判台前赶了出去', 'drive', 6.5),
  b('揪住管会堂的所提尼', 'beat', 7),
  b('剪了头发', 'hair', 7.5),
  b('他们请他多住些时候', 'leave', 8),
  b('上去问候了教会', 'home', 8),
  b('依次走遍加拉太地区', 'inland', 8),
  b('很有口才', 'apollos', 7.5),
  b('心里火热', 'fervent', 7),
  b('更准确地讲给他听', 'teach', 8),
  b('后来他想到亚该亚去', 'cross', 8),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), bema: { reply: 0 } };
const BENCH = [[24, 160], [66, 158], [132, 160], [158, 173], [244, 172], [268, 159], [334, 160], [378, 158], [40, 174], [92, 172], [316, 174], [358, 172], [-60, 160], [-100, 173], [454, 160], [506, 173]];
const FLOOR = scatter(16, 20, 384, 228, 262, 181, 24), TOWN = scatter(60, -200, 600, 150, 206, 185, 20), YARD = scatter(30, -40, 440, 212, 264, 187, 20);

export function corinth(K, A) {
  const { g, at, fill, ink, path, seg } = K, { H, box, day, far, ground, haze, paving, ruler, shape, steps } = A;
  /** 哥林多后面那座高高的平顶石山 */
  const rock = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-210, 0], [-150, -30, -112, -70], [-84, -112, -50, -116], [10, -124, 64, -114], [96, -92, 122, -54], [160, -18, 220, 0]]); g.closePath(); fill('#202c4e'); ink(STONE, 0.85, 1.4); for (let n = 0; n < 12; n++) { const u = -96 + n * 17; seg(u, -88 + (n % 4) * 7, u - 7, -50 + (n % 3) * 9, STONE, 0.28, 0.9); } H.temple(4, -117, 30, 18, 0.9); });
  const city = (now, d = 0.4, lit = 0.6) => { day(d); far(146, 0.7); rock(214, 160, 1); ground(156, '#1c2541'); H.colony(206, 196, 1.05, lit); };
  /** 集市里的审判台：高高一座石台，后面是柱廊 */
  const bema = (now, d = 0.5, { turn = 0 } = {}) => { day(d); far(140, 0.7); rock(330, 152, 0.8); ground(150, '#1e2744'); H.stoa(200, 172, 330, 88, 10, 1); H.stoa(-150, 172, 260, 80, 8, 1); H.stoa(560, 172, 260, 80, 8, 1); paving(174, '#262e4c'); box(110, 158, 180, 42, '#46527a', STONE, 1, 1.6); box(102, 150, 196, 9, '#5a668c', STONE, 1, 1.4); for (let n = 0; n < 5; n++) seg(128 + n * 36, 160, 128 + n * 36, 199, STONE, 0.4, 0.9); steps(292, 168, 40, 4); A.stool(172, 150, 1.15); haze(214 + turn, 132, 60, 40, 0.8, '176,140,236'); ruler(214 + turn, 134, 9); };
  /** 罗马的剪刀：两片刀，靠一段弯铁弹开。open 张开多少 */
  const shears = (x, y, k, open, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (const e of [-1, 1]) { const q = e * (3 + open * 9); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(e * 16, 40, e * 12, 20, q, 4); ink('150,164,200', 1, 3); shape([[q - e * 3, 6], [q + e * 5, 2, q + e * 4, -14], [q + e * 2, -30, q - e * 3 * open, -44], [q - e * 3, -20, q - e * 3, 6]]); g.closePath(); fill('#7a86a8'); ink('232,238,255', 1, 1.2); } });
  const lock = (x, y, r, k = 1, n = 0) => at(x, y, r, () => { g.scale(k, k); for (let m = 0; m < 5; m++) { path(Array.from({ length: 9 }, (_, i) => [-12 + i * 3, Math.sin(i * 0.8 + n) * 3 + m * 1.5 - 3])); ink(m % 2 ? '150,104,70' : '206,160,116', 1, 1.2); } });
  /** 会堂外墙：平顶石屋，中间一道门，两扇小窗 */
  const hallOut = (x, y, lit) => { A.wall(x - 80, y - 98, 160, 98, '#2f3a5a', 14); box(x - 88, y - 107, 176, 10, '#59607c', STONE, 1, 1.3); H.door(x, y, 44, 70, { open: 1, glow: 0.7 * lit + 0.1 }); for (const e of [-54, 54]) box(x + e - 8, y - 76, 16, 22, `rgba(246,206,128,${0.6 * lit})`, STONE, 1, 1.2); };
  return { bema, city, hallOut, lock, rock, shears };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const { H, along, atlas, box, curve, day, fade, far, flat, ground, haze, lamp, mat, merchant, olive, one, paul, paving, prints, quad, road, room, ruler, say, scroll, seaDay, shape, spot, syn, tents, trail, warm } = A;
  const C = corinth(K, A), { hallOut } = C, CLAY = '240,196,140';
  const pris = (x, y, now, r = 6.2) => one(x, y, WOMAN, r, 1, now), aqui = (x, y, now, r = 6.6) => one(x, y, AQUILA, r, 1, now);
  /** 镜头推近：以 (x, y) 为中心放大 z 倍 */
  const zoom = (x, y, z, f) => { g.save(); g.translate(200, 146); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };
  const quay = (pts, y0, q0, q1) => { quad(pts, '#2c3654', STONE, 0.95, 1.4); for (let n = 0; n < 4; n++) for (let q = q0; q < q1; q++) seg(q * 40 + (n % 2) * 20, y0 + n * 16, q * 40 + (n % 2) * 20, y0 + 13 + n * 16, STONE, 0.26, 0.8); };
  const bales = (x, y, n = 3) => { for (let m = 0; m < n; m++) box(x - 24 - m * 2, y - (n - 1 - m) * 7, 48 + m * 4, 7, m % 2 ? '#4b3a36' : '#3b2f33', CLAY, 0.9, 1); };
  return {
    arrive({ s, now }) {
      // 一个人从东边的大路走来，前头是大石山下的城
      const t = ramp(s, 0.2, 7), P = curve([460, 268], [350, 262], [300, 226], [216, 208]); C.city(now, 0.4, lerp(0.4, 0.9, t)); g.fillStyle = '#1c2541'; g.fillRect(L, 200, R - L, 120); road((q) => (q < 0.4 ? [lerp(R + 40, 460, q / 0.4), 268] : P((q - 0.4) / 0.6)), 22, 9); for (const [x, y, k] of [[60, 232, 1.2], [110, 250, 1.4], [-40, 240, 1.3], [350, 222, 0.9], [480, 236, 1.2], [580, 230, 1.2]]) olive(x, y, k, now); prints(P, t * 0.94, PAUL, 1, 0.05); const [x, y] = P(t * 0.95); paul(x, y - 8, now, lerp(8.4, 6.4, t));
    },
    rome({ s, now }) {
      // 左边小山上的罗马，城里的光一点点出来；两点光上了船，到了右边的岸
      const k = ramp(s, 0.2, 3.4), q = ramp(s, 3, 7.4); day(0.36); hills(168, 120, R + 200, 0.5); water(0, 7, 0.06, 176); g.save(); g.translate(46, 0); shape([[L * 3, 176], [-60, 146, -20, 150], [20, 128, 60, 146], [96, 138, 118, 160], [146, 196, 118, 214], [70, 250, 40, 300], [L * 3, 300]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.9, 1.4); for (const [x, y, z] of [[-60, 164, 0.7], [44, 158, 0.72]]) H.colony(x, y, z, 0.5); H.temple(-8, 146, 44, 28, 0.9); haze(-8, 100, 50, 34, 0.9, '176,140,236'); ruler(-8, 98, 7); const P = curve([20, 168], [40, 196], [70, 214], [-60, 262]); road(P, 9, 16); for (let n = 0; n < 11; n++) { const u = k * 1.15 - n * 0.09; if (u > 0 && u < 1) { const [x, y] = P(u); one(x, y - 5, n % 3 ? LAMP : WOMAN, 4.4, 1, now); } } g.restore();
      shape([[R * 2, 190], [380, 188, 340, 202], [316, 226, 350, 262], [360, 290, 356, 300], [R * 2, 300]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.9, 1.4); H.colony(420, 206, 0.8, 0.7); const X = lerp(186, 300, q), e = ramp(s, 7.2, 7.9); merchant(X, 222, 0.62, now, 1, 1); one(lerp(X - 9, X + 58, e), lerp(210, 226, e), AQUILA, 5.6, ramp(s, 1.6, 2.8), now); one(lerp(X + 7, X + 76, e), lerp(210, 232, e), WOMAN, 5.4, ramp(s, 1.8, 3), now);
    },
    tents({ s, now }) {
      // 帐棚铺：架子上一幅幅羊毛布缝到一起，三点光各做各的
      const sew = ramp(s, 0.6, 6.8), ny = 74 + 74 * sew, w = Math.sin(now * 5) * 6 * (s < 6.8); room(now, { FY: 204, door: 372, open: 0.5 }); for (const x of [92, 268]) box(x - 3, 54, 6, 152, '#5a4030', WOOD, 1, 1.2); box(84, 56, 192, 7, '#6a4c30', WOOD, 1, 1.2); tents.goat(180, 64, 168, 92, { sew, n: 4 }); seg(172 + w, ny - 2, 188 + w, ny - 9, '246,226,196', 1, 2); box(306, 106, 48, 5, '#5a4430', WOOD, 1, 1); lamp(330, 100, now, 1, 1); haze(184 + w, ny, 40, 30, 0.6, PAUL); paul(206, 188, now, 8); aqui(112 + Math.sin(now * 4) * 2, 188, now, 7.4); pris(292, 216 + Math.sin(now * 4) * 1.4, now, 7); bales(48, 236); tents.needleKit(150, 242, 1.5); H.table(330, 238, 74, 20); A.rope([[306, 234], [322, 228], [338, 235], [352, 229]], 2.6);
    },
    weekly({ s, now }) {
      const k = ramp(s, 0.2, 6); syn(now, { read: lerp(0.3, 1, k) }); paul(172, 214, now, 8); for (const d of [0.4, Math.PI - 0.4]) say(172, 212, d, now, GOLD, 1, 90, 14, 0.5); BENCH.forEach(([x, y], m) => warm(x, y - 2, m % 3 ? 0 : ramp(k, m * 0.05, m * 0.05 + 0.2), now + m, 4.7)); FLOOR.forEach(([x, y], m) => { if (Math.abs(x - 190) < 50 && y < 242) return; const X = lerp(x + Math.sign(x - 200) * 110, x, ramp(s, m * 0.14, 2.4 + m * 0.14)); m % 4 === 1 ? one(X, y, WOMAN, 4.7, 1, now) : warm(X, y, m % 3 ? 0 : k, now + m, 4.7); });
    },
    two({ s, now }) {
      // 两点光从北边下来，到了铺子门口；羊毛布收在一边，书卷摊开
      const t = ramp(s, 0.2, 4), k = ramp(s, 3.6, 6.8); day(0.45); far(146, 0.8); C.rock(330, 158, 0.7); ground(152, '#1d2643'); for (const [x, w, h, l] of [[230, 150, 84, 0.8], [400, 104, 58, 0.6], [560, 104, 58, 0.6]]) H.tileHouse(x, 206, w, h, l); H.door(196, 206, 34, 54, { open: 1, glow: 0.8 }); paving(206, '#232b48'); const P = curve([-60, 172], [20, 178], [60, 214], [134, 232]); road(P, 7, 14); olive(24, 204, 1.1, now); olive(-60, 214, 1.2, now); for (const [d, c, r] of [[0, SILAS, 6.8], [0.09, TIM, 6.4]]) { const [x, y] = P(Math.max(0, t - d)); one(x, y - 7, c, r, 1, now); } paul(186, 224, now, 8.4); bales(354, 224); aqui(318, 240, now, 6); pris(338, 248, now, 5.6); haze(224, 246, 90 * k, 34 * k, 0.9 * k); if (k > 0.02) fade(cl(k * 4), () => scroll(232, 252, lerp(26, 110, k), 24, k, 1, 4)); say(186, 222, 0, now, GOLD, k, 100, 14, 0.7);
    },
    shake({ s, now }) {
      // 会堂门口：外衣一抖，尘土落在地上；他转身往外走
      const k = ramp(s, 0.6, 3.6), q = ramp(s, 3.8, 6.6), w = k > 0 && k < 1 ? Math.sin(s * 9) * 8 : 0, X = 250; day(0.4); far(142, 0.7); ground(148, '#1c2541'); hallOut(96, 206, 1); for (const x of [420, -110, 560]) H.tileHouse(x, 206, 110, 60, 0.5); paving(206, '#232b48'); [[64, 218], [88, 226], [112, 218], [44, 232], [130, 230]].forEach(([x, y]) => one(x, y, PHAR, 5.8, 1, now)); say(112, 220, -0.05, now, FOE, 1 - q, 90, 12, 0.5); shape([[X - 30, 150], [X - 10, 142 + w * 0.3, X + 8, 150], [X + 24, 156, X + 34, 148], [X + 38 + w, 176, X + 30 + w * 1.6, 208], [X + 6 + w, 214 - w * 0.4, X - 12 + w * 1.6, 206], [X - 30 + w, 202, X - 32 + w * 1.2, 208], [X - 38, 176, X - 30, 150]]); g.closePath(); fill('#5a4a3a'); ink('240,206,160', 1, 1.6); for (const e of [-18, 0, 16]) { shape([[X + e, 156], [X + e + w * 0.6, 180, X + e + w * 1.3, 200]]); ink('240,206,160', 0.45, 1); } seg(X - 42, 146, X + 46, 146, WOOD, 1, 3); for (const e of [-40, 44]) seg(X + e, 146, X + e, 224, WOOD, 1, 3); for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 10], f = ramp(k, c * 0.6, c * 0.6 + 0.4); if (f > 0) { ell(X - 34 + a * 74 + (d - 0.5) * 40 * f, lerp(180, 226 + c * 14, f), 1.7, 1.4); fill('rgba(226,200,160,0.9)'); } } paul(lerp(206, 334, q), 244, now, 8.6); [[362, 240], [382, 230], [376, 252]].forEach(([x, y], n) => warm(x, y, q, now + n, 5.2)); prints((e) => [lerp(206, 334, e), 256], q, PAUL, 1, 0.12);
    },
    next({ s, now }) {
      // 两座屋子墙挨着墙：他从会堂门口走几步，就进了隔壁的门
      const t = ramp(s, 0.4, 4.6), k = ramp(s, 3.8, 6.6); day(0.35); far(142, 0.7); ground(148, '#1c2541'); hallOut(104, 206, 0.5); H.tileHouse(270, 206, 158, 88, lerp(0.3, 1, k)); H.door(252, 206, 36, 60, { open: k, glow: k }); haze(266, 180, 110 * k, 70 * k, 0.9 * k); for (const x of [440, -60, 570]) H.tileHouse(x, 206, 100, 56, 0.4); paving(206, '#232b48'); const P = curve([104, 214], [130, 244], [210, 246], [250, 220]); prints(P, t, PAUL, 1.1, 0.09); const [x, y] = P(t); paul(x, y - 5, now, 8); one(290, 220, WARM, 7, 1, now); [[310, 230], [328, 220], [300, 244], [336, 240]].forEach(([u, v], n) => warm(u, v, k, now + n, 5)); [[70, 222], [50, 234], [84, 238]].forEach(([u, v]) => one(u, v, PHAR, 5, 0.8, now));
    },
    washed({ s, now }) {
      // 从会堂和街上来的人，一个个下到水池里，上来时是暖的
      const k = ramp(s, 0.2, 7); day(0.5); far(140, 0.7); C.rock(300, 154, 0.8); ground(150, '#1d2643'); hallOut(30, 196, 0.6); H.tileHouse(380, 196, 110, 62, 0.7); H.tileHouse(520, 196, 110, 62, 0.7); paving(196, '#232b48'); shape([[120, 236], [124, 212, 200, 210], [280, 212, 286, 236], [280, 258, 204, 260], [124, 258, 120, 236]]); g.closePath(); fill('#1c4a78'); ink(STONE, 1, 3); for (let n = 0; n < 5; n++) { const y = 220 + n * 7; path(Array.from({ length: 15 }, (_, i) => [148 + (n % 2) * 6 + i * 7, y + Math.sin(i * 1.1 + now * 1.6 + n) * 1.2])); ink('150,206,250', 0.5, 1); } for (let n = 0; n < 15; n++) { const u = cl(k * 1.75 - n * 0.055), [a, c] = RND[n + 4], x = u < 0.5 ? lerp(20 + a * 80, 200 + (a - 0.5) * 60, u * 2) : lerp(200 + (a - 0.5) * 60, 306 + a * 76, u * 2 - 1), y = u < 0.5 ? lerp(212 + c * 40, 236, u * 2) : lerp(236, 214 + c * 44, u * 2 - 1), inn = 1 - cl(Math.abs(u - 0.5) * 5); if (inn > 0) ring(x, y + 4, 9 + inn * 5, '190,226,255', inn * 0.8, 1.2); n === 0 ? one(x, y, u > 0.6 ? WARM : PHAR, 7, 1, now) : warm(x, y, ramp(u, 0.45, 0.7), now + n, 5); } paul(204, 204, now, 7.6);
    },
    vision({ s, now }) {
      // 夜里，屋顶小楼有光；天上的光说话，城里的灯一盏盏亮起来
      const k = ramp(s, 0.4, 3), q = ramp(s, 3, 7.4); sky(1); far(146, 0.7); C.rock(330, 158, 0.9); ground(156, '#161e39'); for (const [x, y] of [[330, 200], [-140, 204], [560, 204]]) H.colony(x, y, 1, 0.3 + 0.6 * q); flat(204, '#182140'); A.loft(110, 214, 1.05, now, 1); haze(110, 40, 180 * k, 120 * k, 1.1 * k, HOLY); for (let n = 0; n < 9; n++) { const a = Math.PI * (0.14 + 0.72 * (n / 8)); seg(110 + Math.cos(a) * 14, 10 + Math.sin(a) * 14, 110 + Math.cos(a) * (40 + (n % 2) * 26) * k, 10 + Math.sin(a) * (40 + (n % 2) * 26) * k, GOLD, 0.5 * k, 1.4); } for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 60], t = (now * 0.2 + c) % 1; light(110 + (a - 0.5) * lerp(16, 70, t), lerp(16, 108, t), 1.7, GOLD, k * Math.sin(Math.PI * t)); } paul(146, 244, now, 8.6); haze(146, 244, 60 * k, 40 * k, 0.8 * k); TOWN.forEach(([x, y], n) => { const f = ramp(q, (n % 20) * 0.04, (n % 20) * 0.04 + 0.16); if (Math.abs(x - 110) < 100 || f <= 0) return; light(x, y + 26, 4, WARM, f); });
    },
    months({ s, now }) {
      // 十八个月亮一个个过去；树落了叶又长，围着听的人越来越多
      const k = ramp(s, 0.2, 7.2), M = k * 18, leaf = 0.5 + 0.5 * Math.cos((M / 9) * TAU); day(0.3); far(150, 0.7); C.rock(330, 160, 0.7); ground(156, '#1d2643'); for (let n = 0; n < 18; n++) { const x = 32 + n * 19.8, y = 62 - Math.sin((n / 17) * Math.PI) * 32, on = ramp(M, n, n + 0.8); ell(x, y, 6.4, 6.4); fill('#1a2342'); ink(PALE, 0.5, 1); if (on > 0) { ell(x, y, 6.4, 6.4); fill(`rgba(250,232,180,${on})`); haze(x, y, 14, 14, 0.7 * on); } } H.tileHouse(96, 208, 150, 84, 0.9); H.door(96, 208, 34, 56, { open: 1, glow: 0.9 }); for (const x of [-90, 480, 610]) H.tileHouse(x, 208, 104, 60, 0.6); flat(208, '#222b49'); at(316, 214, 0, () => { for (const [a, c, d, e, w] of [[0, 0, -2, -40, 7], [-2, -36, -30, -66, 4], [-2, -38, 4, -76, 4.4], [0, -34, 32, -62, 4]]) seg(a, c, d, e, WOOD, 1, w); for (let n = 0; n < 60; n++) { const t = n * 2.4, r = Math.sqrt(n / 60) * 34, f = ramp(leaf, (n % 10) * 0.07, (n % 10) * 0.07 + 0.3); if (f > 0) { ell(Math.cos(t) * r * 1.2, -72 + Math.sin(t) * r * 0.8, 5 * f, 3.4 * f, t); fill(n % 3 ? '#5f9a72' : '#8ab07c'); } } for (let n = 0; n < 16; n++) { const f = 1 - leaf; if (f > 0.1) { ell(-40 + RND[n][0] * 84, 2 + RND[n][1] * 10, 3, 1.8, n); fill(`rgba(206,150,90,${f})`); } } }); haze(196, 234, 150 * k, 44 * k, 0.8 * k); paul(196, 226, now, 8.4); one(172, 232, SILAS, 6, 1, now); one(220, 232, TIM, 5.8, 1, now); YARD.forEach(([x, y], n) => { const f = ramp(k, n * 0.028, n * 0.028 + 0.08); if (f > 0 && Math.hypot(x - 196, (y - 228) * 1.5) > 44) warm(x, y, 1, now + n, 4.8 * f); });
    },
    bema({ s, now, p }) {
      // 一群人把他带到石台前，摊开一卷；台上的回话把书卷推了回去
      const r = p.reply, on = r > 0.01, k = on ? 1 : ramp(s, 0.2, 4), X = lerp(20, 176, k), z = lerp(1, 1.5, on ? ramp(s, 0, 2) : 0); zoom(lerp(200, 184, (z - 1) * 2), lerp(146, 186, (z - 1) * 2), z, () => { C.bema(now, 0.5); paul(X + 40, 226, now, 8.4); [[-26, 6], [-44, -8], [-40, 18], [-66, 2], [-62, 20], [-84, -8], [-88, 14], [-106, 4]].forEach(([d, e], n) => one(X + d - 14 * r, 228 + e, PHAR, 5.4, 1, now + n)); say(X - 20, 222, -0.65, now, PHAR, on ? 1 - r : ramp(s, 3.6, 5), 80, 12, 0.5); [[300, 220], [326, 236], [350, 218], [368, 244], [288, 246], [-60, 230], [440, 226], [500, 240]].forEach(([x, y], n) => one(x, y, LAMP, 4.8, 1, now + n)); [[92, 190], [342, 200]].forEach(([x, y]) => one(x, y, FOE, 5.4, 1, now)); const q = on ? ramp(s, 1.6, 5.4) : 0; fade(on ? 1 : ramp(s, 4, 5.6), () => scroll(lerp(186, 60, q), 256, lerp(84, 30, q), 22, 1 - 0.8 * q, 1, 3)); say(214, 138, Math.PI * 0.72, now, '206,176,250', r * ramp(s, 0.6, 1.6), 120, 14, 0.4); });
    },
    drive({ s, now }) {
      // 差役往前一步，告状的光从台前往左退出去，台前空了
      const k = ramp(s, 0.6, 5.4); zoom(140, 208, 1.36, () => { C.bema(now, 0.5); [[150, 224], [130, 244], [166, 256]].forEach(([x, y], n) => { const X = lerp(x + 40, x - 40, k); one(X, y, FOE, 6.4, 1, now + n); say(X, y, Math.PI, now + n, FOE, ramp(s, 0.2, 1), 46, 9, 0.5); }); [[108, 226], [90, 240], [118, 256], [66, 224], [70, 252], [44, 238], [36, 220], [28, 256]].forEach(([x, y], n) => one(lerp(x, x - 130 - n * 8, k), y, PHAR, 5.4, 1, now + n)); for (let n = 0; n < 14; n++) { const [a, c] = RND[n + 8]; ell(lerp(100, -30, k) + a * 90, 262 - c * 40, 1.7, 1.1); fill(`rgba(206,190,170,${0.6 * k})`); } paul(248, 226, now, 8.4); [[300, 220], [326, 236], [350, 218], [368, 244], [288, 246], [440, 226], [500, 240]].forEach(([x, y], n) => one(x, y, LAMP, 4.8, 1, now + n)); });
    },
    beat({ s, now }) {
      // 台前乱成一圈，当中那点光一下一下暗下去；台上的紫光转到一边
      const k = ramp(s, 0.4, 5.6), hit = s < 6 ? Math.max(0, Math.sin(s * 5)) : 0; zoom(196, 204, 1.55, () => { C.bema(now, 0.36, { turn: 70 * ramp(s, 1, 4.4) }); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU + (n % 3) * 0.13, r = 46 + (n % 4) * 8 - hit * 5; one(156 + Math.cos(a) * r * 1.35, 234 + Math.sin(a) * r * 0.45, n % 3 ? FOE : '236,170,140', 5, 1, now + n); } one(156, 232, PHAR, 7.4, lerp(1, 0.4, k), now); for (const [x, y, r] of [[104, 258, 0.3], [206, 260, -0.4]]) at(x, y, r * (1 - hit), () => box(-19, -2, 38, 4.4, '#6a4a30', CLAY, 1, 1)); paul(306, 240, now, 7.6); [[332, 230], [352, 246]].forEach(([x, y], n) => warm(x, y, 1, now + n, 5)); });
    },
    hair({ s, now }) {
      // 坚革哩的码头：剪刀一开一合，几绺头发落在布上；船等着
      const k = ramp(s, 0.4, 5.6), o = s < 5.6 ? 0.5 + 0.5 * Math.sin(s * 5) : 0.3; seaDay(now, { day: 0.5, y: 172 }); merchant(96, 198, 0.86, now, 0.1 + 0.6 * ramp(s, 4, 7)); quay([[L * 2, 210], [R * 2, 210], [R * 2, 320], [L * 2, 320]], 214, -14, 26); quad([[166, 262], [318, 262], [300, 232], [184, 232]], '#7c7864', '244,232,204', 1, 1.4); for (let n = 0; n < 9; n++) { const f = ramp(k, n * 0.1, n * 0.1 + 0.16), [a, c] = RND[n + 23]; if (f > 0) C.lock(lerp(176, 196 + a * 98, f), lerp(214, 240 + c * 14, f * f), a * 5 * f, 0.95, n); } C.shears(338, 252, 0.62, o, -1.2); paul(150, 226, now, 8.4); pris(114, 236, now); aqui(92, 226, now); [[330, 222], [356, 228]].forEach(([x, y]) => one(x, y, WARM, 5.4, 1, now));
    },
    leave({ s, now }) {
      // 以弗所的码头：众人挽留，两点光留下，他的船开出去
      const k = ramp(s, 2, 7.6), m = ramp(s, 0.4, 2); seaDay(now, { day: 0.5, y: 172 }); H.colony(56, 180, 0.9, 0.8); quay([[L * 2, 196], [176, 196], [198, 214], [198, 330], [L * 2, 330]], 200, -11, 4); const X = lerp(236, 340, k), Y = lerp(206, 194, k), z = lerp(0.9, 0.6, k); merchant(X, Y, z, now, lerp(0.1, 1, k)); paul(lerp(178, X - 4, m), lerp(212, Y - 16 * z, m), now, lerp(8, 5.6, k)); aqui(160, 214, now, 6.6); pris(140, 222, now, 6.4); [[104, 214], [76, 226], [48, 216], [118, 240], [88, 246], [30, 238], [-20, 224], [-60, 240]].forEach(([x, y], n) => one(x, y, n % 3 === 1 ? PHAR : LAMP, 5, 1, now + n)); for (const [x, y] of [[104, 212], [140, 220]]) say(x, y, -0.05, now + x, LAMP, 1 - k, 90, 10, 0.4); for (let n = 0; n < 14 * k; n++) { ell(206 + n * 9, 226 - n * 1.6, 1.8, 1.1); fill(`rgba(${GOLD},0.8)`); }
    },
    home({ s, now }) {
      // 以弗所 → 该撒利亚 → 上去问安 → 安提阿
      const k = 0.02 + 0.98 * ramp(s, 0.2, 7.6), P = atlas({ lon: 31.6, lat: 34.6, z: 34 }), W = [PLACE.eph, [26.9, 37.3], [28.2, 35.9], [30.5, 34.4], [33.0, 33.4], PLACE.caes, PLACE.jeru, [35.2, 33.2], [35.7, 34.6], PLACE.antioch].map(P), f = along(W); for (const [q, t] of [['eph', 0], ['caes', 0.62], ['jeru', 0.7], ['antioch', 0.99]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.03, t + 0.01) : 0.9, q === 'antioch' ? 1.8 : 1.3); trail(W, k, now, { who: [PAUL], r: 6 }); const [x, y] = f(k); if (k > 0.05 && k < 0.58) merchant(x, y + 9, 0.34, now, 1, 1);
    },
    inland({ s, now }) {
      // 一路往西，一处一处的小群，他到过就更亮更稳
      const k = ramp(s, 0.2, 7.4), P = curve([470, 226], [330, 268], [200, 186], [-50, 236]); day(0.45); hills(150, L - 100, R + 100, 0.7); hills(170, L - 100, R + 100, 0.9); ground(178, '#1d2643'); road((q) => (q < 0.25 ? [lerp(R + 40, 470, q * 4), 226] : q > 0.75 ? [lerp(-50, L - 40, q * 4 - 3), 236] : P(q * 2 - 0.5)), 13, 13); [[330, 196, 0.24], [232, 192, 0.45], [140, 194, 0.64], [52, 196, 0.82]].forEach(([x, y, u], n) => { const f = ramp(k, u - 0.06, u + 0.06); for (const [d, v, w] of [[-26, -4, 34], [24, -6, 34], [0, 6, 42]]) H.tileHouse(x + d, y + v, w, w * 0.62, lerp(0.15, 1, f)); haze(x, y + 48, 50 * f, 26 * f, f); for (let m = 0; m < 6; m++) { const a = m * 1.05 + n; warm(x + Math.cos(a) * 25, y + 50 + Math.sin(a) * 9, f, now + m, lerp(3.4, 5.2, f)); } }); prints(P, k * 0.94, PAUL, 1, 0.04); const [x, y] = P(k * 0.94); paul(x, y - 8, now, 8);
    },
    apollos({ s, now }) {
      // 从南边的大灯塔港口来了一条船，下来一点青光，身边全是书卷
      const k = ramp(s, 0.2, 4.4), q = ramp(s, 4, 7); seaDay(now, { day: 0.36, y: 172 }); at(44, 172, 0, () => { box(-22, -10, 44, 10, '#3a4566', STONE, 1, 1.1); quad([[-13, -10], [-10, -48], [10, -48], [13, -10]], '#46527a', STONE, 1, 1.2); box(-13, -52, 26, 5, '#59668e', STONE, 1, 1); quad([[-7, -52], [-6, -74], [6, -74], [7, -52]], '#46527a', STONE, 1, 1.1); box(-8, -77, 16, 4, '#59668e', STONE, 1, 1); haze(0, -86, 60, 40, 1, '250,180,90'); for (const [d, h] of [[-3, 9], [3, 9], [0, 15]]) H.flame(d, -77, h, 3, now * 6 + d, '250,190,100', 1); }); H.colony(352, 186, 0.86, 0.8); quay([[262, 214], [292, 200], [R * 2, 200], [R * 2, 330], [262, 330]], 204, 7, 26); const X = lerp(84, 206, k); merchant(X, 212, 0.86, now, lerp(1, 0.3, k)); one(lerp(X, 312, q), lerp(198, 222, q), APOLLOS, lerp(6.4, 8.4, q), 1, now); if (q > 0) [[288, 248], [306, 256], [334, 252], [352, 260]].forEach(([x, y], n) => fade(ramp(q, n * 0.2, n * 0.2 + 0.4), () => H.letter(x, y, 30, (n - 1.5) * 0.2, 1))); [[356, 224], [376, 214], [384, 236], [440, 226], [500, 220]].forEach(([x, y], n) => one(x, y, n % 2 ? WOMAN : LAMP, 5, 1, now)); say(312, 222, 0, now, APOLLOS, q, 60, 12, 0.7);
    },
    fervent({ s, now }) {
      // 他像火一样讲；旁边是约翰的河：他知道的只到水边为止
      const k = ramp(s, 0.3, 4.4); sky(1); far(150, 0.8); ground(156, '#18213d'); shape([[230, 158], [250, 190, 214, 216], [190, 246, 214, 300], [330, 300], [316, 250, 342, 220], [366, 190, 330, 158]]); g.closePath(); fill('#1c4a78'); ink('150,206,250', 0.9, 1.5); for (let n = 0; n < 11; n++) { const y = 168 + n * 11; path(Array.from({ length: 10 }, (_, i) => [240 + Math.sin(n) * 6 + i * 7.4, y + Math.sin(i * 1.2 + now * 1.6 + n) * 1.4])); ink('150,206,250', 0.45, 1); } for (const [x, y, z] of [[400, 200, 1.1], [470, 216, 1.2], [560, 208, 1.1], [-60, 214, 1.2]]) olive(x, y, z, now); one(284, 214, '236,214,150', 7, k, now); ring(284, 220, 14, '190,226,255', 0.8 * k, 1.4); ring(284, 220, 22, '190,226,255', 0.4 * k, 1.2); haze(110, 210, 120 * k, 90 * k, k, '250,170,90'); H.brazier(62, 214, 1.1, now, lerp(0.3, 1, k)); one(110, 222, APOLLOS, 9, 1, now); say(110, 222, 0, now, APOLLOS, k, 110, 16, 0.6); [[20, 236], [44, 250], [78, 256], [146, 256], [172, 244], [12, 220], [-40, 240]].forEach(([x, y], n) => one(x, y, LAMP, 5, 1, now + n));
    },
    teach({ s, now }) {
      // 帐棚铺的灯下：三点光围着一卷书，缺的那一段慢慢补上
      const k = ramp(s, 0.4, 7), t = ramp(s, 0.2, 2); room(now, { FY: 200, door: 376, open: 0.3 }); at(110, 0, 0, () => { for (const x of [-44, 44]) box(x - 3, 70, 6, 132, '#5a4030', WOOD, 1, 1.1); box(-50, 72, 100, 6, '#6a4c30', WOOD, 1, 1.1); tents.goat(0, 78, 84, 70, { sew: 1, n: 3 }); }); box(214, 118, 56, 5, '#5a4430', WOOD, 1, 1); lamp(242, 112, now, 1, 1.4); mat(206, 258, 210); haze(206, 236, 140 * k, 60 * k, 0.9 * k); scroll(206, 238, lerp(60, 176, k), 40, 0.3 + 0.7 * k, 1, 6); one(lerp(350, 206, t), 202, APOLLOS, 7.6, 1, now); aqui(92, 228, now, 7); pris(320, 228, now, 7); say(98, 226, -0.1, now, AQUILA, 1, 90, 12, 0.4); say(314, 226, Math.PI + 0.1, now, WOMAN, 1, 90, 12, 0.4); haze(206, 202, 60 * k, 40 * k, k);
    },
    cross({ s, now }) {
      // 带着一封信，从以弗所渡过海，到哥林多；那边的光迎着亮起来
      const k = ramp(s, 0.3, 6.4), q = ramp(s, 6, 7.8), P = atlas({ lon: 25.2, lat: 37.8, z: 78 }), W = [PLACE.eph, [26.7, 37.85], [25.6, 37.75], [24.3, 37.5], [23.5, 37.75], PLACE.corinth].map(P), f = along(W); spot(P(PLACE.eph), 1, 1.8); spot(P(PLACE.athens), 0, 1.3); spot(P(PLACE.corinth), q, 1.8); const [ex, ey] = P(PLACE.eph), [cx, cy] = P(PLACE.corinth); aqui(ex + 16, ey + 12, now, 5.4); pris(ex + 30, ey + 4, now, 5.2); for (let n = 0; n < 70 * k; n++) { const [x, y] = f(n / 70); ell(x, y, 1.7, 1.5); fill(`rgba(${GOLD},0.95)`); } const [x, y] = f(k); if (k > 0.03 && k < 0.95) merchant(x, y + 5, 0.5, now, 1, -1); H.letter(x + 22, y - 26, 26, -0.2, 0.9); one(x, y - 8, APOLLOS, 6.2, 1, now); haze(cx, cy, 70 * q, 50 * q, q); if (q > 0.02) for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 51]; warm(cx - 44 + a * 66, cy + 14 + c * 34, 1, now + n, 4.4 * q); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
