// 《撒母耳记上》第 2 章故事版的画面：哈拿的祷告、以利的两个儿子、上帝的人来宣告。
// 光照第 1 章：哈拿 淡粉，以利加拿 天青，撒母耳 暖白，以利 橙，以利的两个儿子（和他们的仆人）黄绿，百姓 蓝白，上帝 只有从上面来的金光。
// 上帝的人 = 天蓝加一根杖；将来的受膏者、王 = 一个空圈，上面一顶小冠（这时还没有王）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELI, ELKANAH, FOE, HANNAH, SAMUEL, SONS, shiloh } from './1samuel-1.js';

const PROPHET = '112,176,250', STONE = '222,204,170', WOOD = '196,150,100', KING = '184,140,236', LINEN = '226,232,246', BRONZE = '232,172,104';
const RND = (() => { const r = seeded(1202); return Array.from({ length: 400 }, () => r()); })();

export const BEATS = [
  { at: '我的角因耶和华高高举起', set: 'horn', dur: 6.5, p: {} },
  { at: '也没有哪块磐石像我们的上帝', set: 'rock', dur: 6.5, p: {} },
  { at: '人做的事都由他来衡量', set: 'scales', dur: 6.5, p: {} },
  { at: '勇士的弓都折断了', set: 'bow', dur: 6.5, p: {} },
  { at: '要为一口饭去做雇工', set: 'bread', dur: 7, p: {} },
  { at: '不能生育的女人，生了七个', set: 'seven', dur: 6.5, p: {} },
  { at: '使人下到阴间，也使人上来', set: 'sheol', dur: 7, p: {} },
  { at: '他把穷人从尘土里抬起来', set: 'dust', dur: 7, p: {} },
  { at: '他把世界放在这些柱子上', set: 'pillars', dur: 6.5, p: {} },
  { at: '他守护他忠心的人的脚步', set: 'feet', dur: 7, p: {} },
  { at: '高举他的受膏者的角', set: 'anoint', dur: 7.5, p: {} },
  { at: '撒母耳这孩子留下来', set: 'left', dur: 6.5, p: {} },
  { at: '拿着三个齿的叉子来', set: 'fork', dur: 6.5, p: {} },
  { at: '不要你煮过的肉，只要生的', set: 'raw', dur: 6.5, p: { take: 0.45 } },
  { at: '不然我就硬抢', set: 'raw', dur: 5.5, p: { take: 1 } },
  { at: '他们藐视了耶和华的祭物', set: 'scorn', dur: 6.5, p: {} },
  { at: '细麻布的以弗得', set: 'ephod', dur: 6.5, p: {} },
  { at: '每年给他做一件小外袍', set: 'robes', dur: 7.5, p: {} },
  { at: '三个儿子、两个女儿', set: 'bless', dur: 7, p: {} },
  { at: '以利已经很老了', set: 'rumor', dur: 6.5, p: {} },
  { at: '你们为什么做这样的事', set: 'sonsv', dur: 6, p: { talk: 1 } },
  { at: '他们却不听父亲的话', set: 'plead', dur: 7.5, p: {} },
  { at: '都越来越好', set: 'grow', dur: 7, p: {} },
  { at: '属于法老家的时候', set: 'egypt', dur: 7, p: {} },
  { at: '拣选了他做我的祭司', set: 'chosen', dur: 7, p: {} },
  { at: '用脚践踏我的祭物', set: 'trample', dur: 6.5, p: {} },
  { at: '藐视我的，必被看轻', set: 'honor', dur: 7, p: {} },
  { at: '使你家里不再有老人', set: 'staffs', dur: 7, p: {} },
  { at: '要在同一天死去', set: 'sameday', dur: 7, p: {} },
  { at: '立一个忠心的祭司', set: 'sure', dur: 7.5, p: {} },
  { at: '好让我有一口饼吃', set: 'beg', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const S = shiloh(K), { above, bowl, box, cam, crown, curve, day, fade, fire, gate, haze, house, inside, land, loaf, mat, olive, one, prints, quad, rings, road, say, seat, shape, smoke, stand, stoneAltar, tabernacle, tears, tufts, village, ox, FY } = S;
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  const out = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.85 * a, 1.4); ring(x, y, r * 1.7, c, 0.3 * a, 0.8); };
  const eliSits = (x, now, y = FY + 26, k = 1) => { seat(x, y, k); one(x, y - 40 * k, ELI, 8 * k, 1, now); };
  /** 一只牛角：根在 (x, y)，尖朝上弯 */
  const horn = (x, y, k, rot = 0, c = GOLD) => at(x, y, rot, () => { g.scale(k, k); const H = () => { shape([[-15, 0], [-20, -44, 2, -82], [12, -100, 32, -112], [24, -92, 20, -76], [10, -40, 15, 0]]); g.closePath(); }; H(); fill('#6d5230'); ink(c, 1, 1.6); g.save(); H(); g.clip(); for (let n = 0; n < 9; n++) { ell(-2 + n * n * 0.35, -4 - n * 11, 17 - n * 1.3, 5, -0.25 + n * 0.05, 0.1, Math.PI - 0.1); ink(c, 0.5, 0.9); } g.restore(); ell(0, 0, 15, 4.5); fill('#9a763f'); ink('255,226,158', 1, 1.2); });
  /** 三齿叉：齿尖在 (x, y) 下面 */
  const fork = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.roundRect(-3, -150, 6, 112, 3); fill('#5c4028'); ink(WOOD, 1, 1.2); shape([[-13, 0], [-15, -26, -11, -34], [0, -42, 11, -34], [15, -26, 13, 0]]); ink(BRONZE, 1, 3.4); seg(0, -40, 0, 0, BRONZE, 1, 3.4); for (const e of [-13, 0, 13]) { path([[e - 3, -2], [e, 9], [e + 3, -2]]); g.closePath(); fill(`rgb(${BRONZE})`); } });
  const meat = (x, y, k, raw = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-20, 2], [-24, -12, -8, -14], [8, -18, 20, -8], [26, 2, 14, 9], [-6, 13, -20, 2]]); g.closePath(); fill(raw ? '#9a4450' : '#8a5a42'); ink(raw ? '250,170,170' : '240,190,150', 1, 1.3); shape([[-12, -4], [0, -10, 12, -4]]); ink(LINEN, 0.8, 1.6); shape([[-10, 3], [2, -2, 12, 3]]); ink(LINEN, 0.5, 1.1); });
  /** 煮祭肉的大陶锅，架在石头上，下面有火 */
  const pot = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 5; n++) fire(-32 + n * 16, 4, 0.75, now + n, 1); for (const e of [-52, 50]) { g.beginPath(); g.roundRect(e - 11, -16, 24, 20, 7); fill('#46506c'); ink(STONE, 0.9, 1); } shape([[-46, -74], [-70, -40, -42, -14], [0, -2, 42, -14], [70, -40, 46, -74]]); g.closePath(); fill('#4e3528'); ink('240,196,140', 1, 1.6); for (const q of [-58, -50]) { shape([[-55, q], [0, q + 9, 55, q]]); ink('240,196,140', 0.4, 0.9); } for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 58, -52, 9, e < 0 ? 1.4 : -1.75, e < 0 ? 4.9 : 1.75); ink('240,196,140', 1, 3); } ell(0, -75, 48, 10); fill('#8a5a44'); ink('255,222,170', 1, 1.8); for (let n = 0; n < 9; n++) { const q = (now * 0.8 + n * 0.37) % 1; ring(-34 + n * 8.5, -75 + Math.sin(n * 2) * 5, 1 + q * 3.4, '255,226,190', 1 - q, 1); } });
  /** 小外袍：直筒长袍，两只宽袖，摊开挂着；底在 y */
  const robe = (x, y, k, a = 1, c = HANNAH) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-8, -92], [0, -87, 8, -92], [26, -86], [35, -38], [21, -35], [16, -62], [23, 0], [0, 5, -23, 0], [-16, -62], [-21, -35], [-35, -38], [-26, -86]]); g.closePath(); fill('#4d4468'); ink(c, 1, 1.4); for (const e of [-10, 6, 12]) seg(e * 0.8, -60, e * 1.4, 0, c, 0.35, 0.8); seg(0, -89, 1, 2, c, 0.9, 1.3); shape([[-22, -6], [0, -1, 22, -6]]); ink(GOLD, 0.9, 1.8); for (const e of [-1, 1]) seg(e * 21, -40, e * 34, -43, GOLD, 0.8, 1.6); for (let n = -4; n <= 4; n++) seg(n * 5, 2, n * 5, 8, c, 0.8, 1); }));
  /** 细麻布的以弗得：两条肩带、一幅围裙似的麻布、一条束带 */
  const ephod = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { shape([[e * 9, -76], [e * 17, -76], [e * 20, -50], [e * 10, -50]]); g.closePath(); fill('#9aa4c4'); ink(LINEN, 1, 1.1); } shape([[-22, -52], [22, -52], [27, 0], [0, 5, -27, 0]]); g.closePath(); fill('#a9b3d2'); ink('255,255,255', 1, 1.4); for (let n = -4; n <= 4; n++) seg(n * 4.6, -4, n * 4.8, 4, '90,104,150', 0.9, 0.9); quad([[-25, -34], [25, -34], [26, -26], [-26, -26]], '#7f8bb4', '255,255,255', 1, 1.1); shape([[8, -27], [12, -14, 9, -4]]); ink('255,255,255', 1, 2.4); shape([[12, -27], [18, -16, 17, -7]]); ink('255,255,255', 1, 2.4); }));
  const staffOf = (x, y, k, rot = 0, a = 1, c = WOOD) => fade(a, () => at(x, y, rot, () => { shape([[0, 0], [2.4 * k, -16 * k, -0.6 * k, -30 * k], [-2.4 * k, -44 * k, 1.5 * k, -56 * k]]); ink(c, 1, 2.8 * k); seg(-0.6 * k, -30 * k, 4 * k, -35 * k, c, 1, 1.8 * k); ell(1.6 * k, -57 * k, 2.6 * k, 3.2 * k); fill(`rgb(${c})`); }));
  const prophet = (x, y, now, r = 8) => { staffOf(x + r * 1.7, y + r * 1.9, 0.95, 0.04, 1, GOLD); one(x, y, PROPHET, r, 1, now); };
  const noKing = (x, y, k, now, a = 1) => { fade(a, () => { ring(x, y, 9 * k, KING, 0.95, 1.6); ring(x, y, 14 * k, KING, 0.35, 0.9); }); crown(x, y - 8.7 * k, 0.85 * k, a); };
  const floor = (gy) => { sky(0.7); land(gy); };

  return {
    horn({ now, s }) {
      day(0.35); land(196); tabernacle(352, 202, 0.5, now, { open: 0.5, fence: 0 }); const t = ramp(s, 0.6, 4); above(200, t, now); haze(200, 110, 120, 130, 0.9 * t); horn(188, 214, 1.55, lerp(1.45, -0.06, t)); for (let n = 0; n < 9; n++) { const a = -Math.PI * 0.95 + (n / 8) * Math.PI * 0.8, q = 1 + 0.1 * Math.sin(now * 2 + n); seg(232 + Math.cos(a) * 20, 40 + Math.sin(a) * 20, 232 + Math.cos(a) * 40 * q, 40 + Math.sin(a) * 40 * q, '255,232,176', 0.95 * ramp(s, 3.6, 5), 1.4); } one(92, 232, HANNAH, lerp(8, 11, t), 1, now); say(92, 232, -0.9, now, HANNAH, 1, 44, 15);
    },
    rock({ now, s }) {
      sky(1); land(206); const t = ramp(s, 0.4, 4.6), z = lerp(0.72, 1.06, t); above(204, 0.7 * t, now); at(204, 250, 0, () => { g.scale(z, z); haze(0, -100, 180, 140, 0.8 * t); path([[-120, 0], [-104, -58], [-78, -84], [-66, -132], [-30, -168], [4, -178], [40, -150], [58, -112], [92, -80], [112, -34], [126, 0]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.8); for (const P of [[[-66, -132], [-40, -100], [-52, -48], [-34, 0]], [[4, -178], [10, -120], [-10, -70], [4, 0]], [[58, -112], [40, -70], [58, -30], [48, 0]], [[-104, -58], [-80, -40], [-84, 0]], [[92, -80], [82, -40], [94, 0]]]) { path(P); ink(STONE, 0.6, 1.1); } for (let n = 0; n < 44; n++) { const e = -88 + RND[n] * 176, q = -8 - RND[n + 50] * (150 - Math.abs(e) * 1.1); seg(e, q, e + 9, q + 7, STONE, 0.35, 0.8); } });
      for (let n = 0; n < 16; n++) { const x = n < 8 ? 8 + n * 11 - 40 : 330 + (n - 8) * 13, y = 248 + RND[n] * 22; ell(x, y, 5 + RND[n + 20] * 5, 3.4 + RND[n + 30] * 2.4); fill('#2c3856'); ink(PALE, 0.7, 0.9); } one(204, 256, HANNAH, 7.5, 1, now);
    },
    scales({ now, s }) {
      sky(0.8); land(226); const k = ramp(s, 1, 4.4), a = lerp(-0.2, 0.17, k) + Math.sin(now * 1.2) * 0.012; above(200, 0.8 * k, now); seg(200, 34, 200, 62, GOLD, 1, 2); at(200, 62, a, () => { g.beginPath(); g.roundRect(-112, -4, 224, 8, 4); fill('#7a5a34'); ink(GOLD, 1, 1.4); ell(0, 0, 6, 6); fill('#b48a3c'); ink('255,240,200', 1, 1.1); });
      for (const e of [-1, 1]) { const x = 200 + e * 108 * Math.cos(a), y = 62 + e * 108 * Math.sin(a); for (const d of [-32, 0, 32]) seg(x, y, x + d, y + 82, '240,214,160', 0.8, 1); shape([[x - 38, y + 82], [x - 26, y + 100, x, y + 100], [x + 26, y + 100, x + 38, y + 82]]); g.closePath(); fill('#8a5c30'); ink(BRONZE, 1, 1.5);
        if (e < 0) { for (let n = 0; n < 4; n++) { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(x - 24 + n * 16 + Math.sin(q * 6 + now + n) * 5, y + 78 - q * (52 + (n % 2) * 14)); ink(FOE, 0.95, 2); } one(x, y + 72, FOE, 9, 1, now); } else for (let n = 0; n < 4; n++) { const t = ramp(s, 0.8 + n * 0.55, 1.6 + n * 0.55), yy = lerp(y - 10, y + 76 - (n > 2 ? 12 : 0), t); fade(t, () => { g.beginPath(); g.roundRect(x - 26 + (n % 3) * 18 + (n > 2 ? 10 : 0), yy - 5, 15, 12, 4); fill('#59607c'); ink(STONE, 1, 1.2); }); } }
    },
    bow({ now, s }) {
      floor(206); const t = ramp(s, 1.4, 2.2), q = ramp(s, 1.4, 3.4); for (const e of [-1, 1]) at(118 + q * e * 4, 128 + q * 58, e * q * 0.62, () => { shape([[0, 0], [30, e * 22, 24, e * 48], [20, e * 74, -6, e * 92]]); ink('110,72,40', 1, 7.5); shape([[0, 0], [30, e * 22, 24, e * 48], [20, e * 74, -6, e * 92]]); ink(WOOD, 1, 4); if (t < 0.05) seg(-6, e * 92, -30, 0, LINEN, 1, 1.3); else { shape([[-6, e * 92], [-26 + Math.sin(now * 3) * 2, e * 80, -20, e * 56], [-14, e * 40, -28, e * 30]]); ink(LINEN, 1, 1.3); } if (t) for (const d of [-3, 1, 5]) seg(d, 0, d - 3, -e * 9, WOOD, 1, 1.5); });
      if (t > 0 && s < 3) for (let n = 0; n < 10; n++) { const a = n * 0.63, r = ramp(s, 1.4, 2.8) * 44; seg(122 + Math.cos(a) * r, 128 + Math.sin(a) * r, 122 + Math.cos(a) * (r + 8), 128 + Math.sin(a) * (r + 8), GOLD, 1 - ramp(s, 1.6, 3), 1.4); } one(64, 238, FOE, 8, 1 - 0.55 * q, now);
      const k = ramp(s, 2.6, 5), y = lerp(246, 180, k); folk(296, y, lerp(6, 11, k)); haze(296, y, 80, 70, 0.8 * k); shape([[270, lerp(262, 206, k)], [296, lerp(272, 218, k), 322, lerp(262, 206, k)]]); ink('110,72,40', k, 9); shape([[270, lerp(262, 206, k)], [296, lerp(272, 218, k), 322, lerp(262, 206, k)]]); ink(GOLD, k, 5); fade(k, () => { seg(300, 212, 306, 236, GOLD, 1, 3); seg(294, 212, 290, 232, GOLD, 1, 3); }); prints((u) => [232 + u * 52, 254], k, LAMP, 1, 0.16);
    },
    bread({ now, s }) {
      day(0.45); land(186); const t = ramp(s, 1, 5); mat(104, 226, 64); bowl(84, 220, 1.1, 1 - t); for (let n = 0; n < 6; n++) fade(1 - ramp(s, 0.6 + n * 0.35, 1.5 + n * 0.35), () => loaf(104 + (n % 3) * 15, 214 - Math.floor(n / 3) * 8, 9)); one(lerp(112, 60, t), lerp(188, 250, t), FOE, lerp(12, 7, t), 1, now); // 吃饱的人下田去翻地
      for (let n = 0; n < 5; n++) { const x = 14 + n * 24; seg(x, 268 - (n % 2) * 4, x + 18, 256, WOOD, 0.8 * t, 2.4); } at(lerp(100, 76, t), lerp(206, 262, t), Math.sin(now * 2.4) * 0.16 * t + 0.35, () => fade(t, () => { seg(0, 0, 0, -44, WOOD, 1, 2.8); path([[0, 0], [-16, 3], [-14, 10], [2, 6]]); g.closePath(); fill('#8a5c30'); ink(BRONZE, 1, 1.2); }));
      mat(296, 250, 74); folk(296, 206, lerp(7, 11, t)); haze(296, 208, 80, 64, 0.8 * t); bowl(264, 243, 1.3, t); for (let n = 0; n < 5; n++) fade(ramp(s, 1.6 + n * 0.5, 2.6 + n * 0.5), () => loaf(300 + (n % 3) * 18, 241 - Math.floor(n / 3) * 9, 10)); jar(226, 248, 30);
    },
    seven({ now, s }) {
      floor(190); mat(92, 252, 70); mat(294, 262, 100); one(294, 214, HANNAH, 11, 1, now); for (let n = 0; n < 7; n++) { const t = ramp(s, 0.7 + n * 0.5, 1.7 + n * 0.5), a = Math.PI * (0.04 + 0.92 * (n / 6)), x = 294 + Math.cos(a) * 78, y = 214 + Math.sin(a) * 34; ring(x, y, 6, HANNAH, 0.7 * (1 - t), 1); one(lerp(294, x, t), lerp(214, y, t), '255,214,226', 5.2, t, now); }
      const d = ramp(s, 1.4, 5.6); light(92, 218, 10, '184,164,232', 1 - 0.6 * d); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, q = ramp(s, 1 + n * 0.4, 2.2 + n * 0.4), x = 92 + Math.cos(a) * (46 + q * 66), y = 226 + Math.sin(a) * (18 + q * 14); light(x, y, 3.8, '184,164,232', 1 - q); }
    },
    sheol({ now, s }) {
      sky(0.8); land(116); village(318, 122, 0.36, 0.6, now, 0.2); olive(52, 124, 0.7, now); shape([[L, 138], [R, 138], [R, 700], [L, 700]]); fill('#141a30'); for (let n = 0; n < 34; n++) { const x = L + RND[n] * (R - L), y = 144 + RND[n + 40] * 34; ell(x, y, 5 + RND[n + 80] * 7, 3); ink(STONE, 0.3, 0.8); }
      shape([[20, 210], [70, 178, 200, 180], [330, 178, 382, 212], [404, 262, 372, 330], [28, 330], [-4, 262, 20, 210]]); g.closePath(); fill('#05070f'); ink(PALE, 0.85, 1.4); for (const e of [-1, 1]) { const x = 200 + e * 74; shape([[x - 13, 124], [x - 16, 160, x - 12, 194], [x + 12, 194], [x + 16, 160, x + 13, 124]]); g.closePath(); fill('#05070f'); seg(x - 13, 124, x - 12, 188, PALE, 0.8, 1.2); seg(x + 13, 124, x + 12, 188, PALE, 0.8, 1.2); }
      for (let n = 0; n < 11; n++) out(56 + n * 29, 226 + RND[n] * 34, 5, PALE, 0.6); const a = ramp(s, 0.2, 3), b = ramp(s, 2.8, 6); light(126, lerp(104, 238, a), 8, LAMP, 1 - 0.65 * a); if (a > 0.98) out(126, 238, 10, LAMP); haze(274, lerp(238, 100, b), 60, 60, 0.9 * b); one(274, lerp(238, 100, b), LAMP, lerp(5, 9, b), 0.4 + 0.6 * b, now); for (let n = 0; n < 7; n++) { const q = n / 7; ell(274 + Math.sin(q * 9) * 3, lerp(236, 116, q), 1.6, 1.6); fill(`rgba(${GOLD},${b > q ? 0.8 : 0})`); }
    },
    dust({ now, s }) {
      sky(0.7); land(214); const t = ramp(s, 0.8, 5.2); shape([[4, 262], [20, 238, 52, 234], [84, 226, 112, 244], [130, 252, 138, 264]]); g.closePath(); fill('#3a3436'); ink('176,160,150', 0.95, 1.2); for (let n = 0; n < 26; n++) { ell(18 + RND[n] * 108, 244 + RND[n + 30] * 16, 2.4, 1.5); fill('rgba(176,160,150,0.7)'); } for (const [x, y] of [[36, 238], [94, 240]]) { shape([[x - 7, y], [x - 5, y - 9], [x + 6, y - 6], [x + 7, y]]); g.closePath(); fill('#7a5236'); ink('240,196,140', 0.9, 1); } // 灰堆和碎陶片
      box(196, 200, 220, 18, '#39425f', STONE, 0.95, 1.2); box(214, 184, 190, 17, '#424c6a', STONE, 0.95, 1.2); for (const [x, on] of [[242, 1], [300, 0], [358, 1]]) { S.seat(x, 184, 0.95); if (on) { one(x, 147, KING, 8.5, 1, now); } } haze(300, 142, 90, 80, t); const P = curve([70, 232], [110, 150], [220, 96], [300, 146]); for (let n = 0; n < 16; n++) { const q = n / 16; if (q > t) break; const [x, y] = P(q); ell(x, y, 1.7, 1.7); fill(`rgba(${GOLD},0.8)`); } const [x, y] = P(t); one(x, y, LAMP, lerp(5.5, 10, t), lerp(0.55, 1, t), now); above(210, 0.7 * t, now);
    },
    pillars({ now, s }) {
      sky(1); for (let n = 0; n < 7; n++) { const y = 262 + n * 8; g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, y + Math.sin(x * 0.04 + now + n) * 2); ink(PALE, 0.5 - n * 0.06, 1); } const t = ramp(s, 0.4, 3), d = ramp(s, 2.8, 5), top = lerp(262, 164, t); for (let n = 0; n < 7; n++) { const x = -76 + n * 92; for (let q = 0; q < 6; q++) { const y = top + q * 18; if (y < 262) { const w = 15 + RND[n * 6 + q] * 6; g.beginPath(); g.roundRect(x - w, y, w * 2, 17.4, 5); fill(q % 2 ? '#39425f' : '#424c6a'); ink(STONE, 1, 1.2); } } }
      const y = lerp(104, 162, d); above(200, 0.6 + 0.4 * d, now); shape([[-150, y - 14], [-80, y - 40, 40, y - 30], [200, y - 46, 330, y - 28], [470, y - 40, 552, y - 14], [540, y + 4, 480, y], [-60, y], [-140, y + 4, -150, y - 14]]); g.closePath(); fill('#1f3350'); ink(LAMP, 1, 1.6); for (let n = 1; n < 4; n++) seg(-120 + n * 8, y - n * 6, 520 - n * 8, y - n * 6, PALE, 0.25, 0.8); village(214, y - 30, 0.36, 0.7, now, 0.4); olive(98, y - 30, 0.6, now); olive(334, y - 26, 0.6, now); palm(36, y - 28, 34, 0.9); haze(200, y - 40, 230, 80, 0.5 * d);
    },
    feet({ now, s }) {
      sky(0.9); land(150); const P = curve([20, 268], [120, 262], [190, 214], [330, 176]), t = ramp(s, 0, 5); road(P, 46, 16); prints(P, lerp(0.05, 0.86, t), GOLD, 1.7, 0.05); const [x, y] = P(lerp(0.05, 0.86, t)); haze(x, y - 8, 84, 60, 1); one(x, y - 8, LAMP, 8, 1, now); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const [a, b] = P(0.08 + n * 0.09); if (n / 9 < t) light(a, b + e * lerp(25, 12, n / 9), 2, GOLD, 0.9); } // 路两边一点点的灯
      { const q = g.createLinearGradient(230, 0, 330, 0); q.addColorStop(0, 'rgba(3,5,12,0)'); q.addColorStop(1, 'rgba(3,5,12,0.92)'); g.save(); shape([[250, 290], [270, 226, 350, 214], [430, 200, R, 206], [R, 420], [240, 420]]); g.closePath(); g.clip(); g.fillStyle = q; g.fillRect(200, 180, 700, 300); g.restore(); } const d = ramp(s, 1, 4.6); one(lerp(282, 352, d), lerp(252, 256, d), FOE, 8, 1 - 0.75 * d, now); say(lerp(282, 352, d), 254, -2.6, now, FOE, 1 - d, 34, 13); if (d > 0.9) out(352, 256, 9, FOE, 0.6);
    },
    anoint({ now, s }) {
      sky(0.35); clouds(0.9); land(206); const b = ramp(s, 0.3, 2), t = ramp(s, 2.4, 4.4); for (let n = 0; n < 4; n++) for (const e of [0, 1, 2]) { const q = (now * 0.35 + n / 4) % 1, d = 0.5 + e * 0.68 + (n % 2) * 0.26; g.beginPath(); g.arc(70, 4, 24 + q * 180 + e * 5, d, d + 0.3); ink(LAMP, 0.9 * Math.sin(Math.PI * q) * (1 - 0.5 * t), 2); } for (let n = 0; n < 9; n++) { const a = -Math.PI * (0.08 + n * 0.105), r = 12 + b * (24 + RND[n] * 24); at(74 + Math.cos(a) * r, 254 + Math.sin(a) * r * 0.7, n + b * 2, () => { path([[-7, 5], [0, -8], [8, 4]]); g.closePath(); fill('#7a4636'); ink(FOE, 1, 1.4); }); } // 敌对的被打碎，像陶片
      haze(268, 170, 130, 130, t); horn(330, 96, 0.95, lerp(-0.6, -2.0, t)); fade(t, () => { shape([[327, 98], [292, 104, 268, 150], [266, 176, 268, 200]]); ink('255,214,130', 0.95, 4); shape([[327, 98], [292, 104, 268, 150], [266, 176, 268, 200]]); ink('255,246,214', 0.9, 1.4); }); const k = ramp(s, 4, 6); noKing(268, 222, 1.35, now, 0.4 + 0.6 * k); light(268, 222, 7, GOLD, 0.7 * k); rings(268, 222, k, GOLD, 3, 26, now);
    },
    left({ now, s }) {
      day(0.4); land(170); tabernacle(236, 178, 0.95, now, { open: 0.7 }); stoneAltar(356, 194, 0.6, now, { smoke: 0.8 }); const P = curve([200, 222], [130, 250], [60, 240], [-50, 262]), t = ramp(s, 0.4, 5.6), q = lerp(0.05, 0.78, t); road(P, 20, 34); prints(P, q, LAMP, 1); const [x, y] = P(q), [x2, y2] = P(Math.max(0, q - 0.1)); one(x, y - 6, ELKANAH, 7, 1, now); one(x2, y2 - 5, HANNAH, 7, 1, now); one(284, 212, ELI, 8.5, 1, now); one(256, 222, SAMUEL, 5.6, 1, now); haze(256, 222, 44, 40, 0.8, SAMUEL); rings(256, 222, ramp(s, 4.4, 6), SAMUEL, 2, 11, now);
    },
    fork({ now, s }) {
      day(0.25); land(196); tabernacle(20, 204, 0.55, now, { open: 0.5, fence: 0 }); pot(194, 262, 1.15, now); const a = ramp(s, 0.4, 1.6), b = ramp(s, 2.2, 4.4), y = lerp(lerp(96, 178, a), 100, b), x = lerp(194, 262, b); g.save(); if (b < 0.45) { g.beginPath(); g.rect(L, -400, R - L, 577); g.clip(); } if (b > 0.03) { meat(x - 11, y - 1, 0.62); meat(x + 13, y + 4, 0.62); meat(x, y - 14, 0.55); } fork(x, y, 1.05, lerp(0.12, 0.3, b)); g.restore(); for (let n = 0; n < 5; n++) { const q = (now * 0.8 + n / 5) % 1; ell(x - 10 + n * 5, y + 10 + q * 60, 1.5, 2.2); fill(`rgba(255,214,170,${b * (1 - q)})`); } smoke(194, 168, 120, now, 0.8, 1.3);
      one(lerp(330, 344, b), 176, SONS, 10, 1, now); folk(86, 246, 8); folk(62, 258, 6);
    },
    raw({ now, s, p, B }) {
      day(0.25); land(190); stoneAltar(96, 256, 1.35, now, { fire: 0.35 }); for (let n = 0; n < 4; n++) { shape([[60 + n * 18, 190], [58 + n * 18, 180, 68 + n * 18, 180], [78 + n * 18, 180, 76 + n * 18, 190]]); g.closePath(); fill('#b9ad92'); ink('255,246,220', 1, 1.1); } // 还没有烧的脂油
      const t = p.take, jerk = t > 0.5 ? Math.sin(now * 9) * 2 * (1 - ramp(s, 3, 4.6)) : 0, x = lerp(196, 306, t) + jerk; quad([[166, 262], [176, 246], [250, 246], [260, 262]], '#46506c', STONE, 0.95, 1.1); meat(x, lerp(238, 216, t), 1.35, 1); one(lerp(352, 356, t), 206, SONS, lerp(9, 13, t), 1, now); seg(346, 210, x + 26, lerp(236, 216, t), BRONZE, 1, 3.4); for (const d of [-8, 0, 8]) seg(x + 30, lerp(236, 216, t) + d * 0.5, x + 10, lerp(236, 216, t) + d, BRONZE, 1, 2.4);
      const hx = lerp(196, 214, t); folk(hx, 196 - t * 6, 9); if (t > 0.5) { seg(hx + 6, 196, x - 20, 214, LAMP, 0.9 * (1 - ramp(s, 2.6, 4)), 1.6); K.rage(356, 206, ramp(s, 0.6, 2)); } say(352, 204, Math.PI - 0.05, now, SONS, 1, 80, 17, 0.35); if (t < 0.5) say(hx, 196, 0.1, now, LAMP, 0.6, 24, 12);
    },
    scorn({ now, s }) {
      day(0.1); land(170); tabernacle(230, 180, 1.05, now, { open: 0.4, glow: 0.4 }); const t = ramp(s, 0.6, 5); { const q = g.createLinearGradient(0, -80, 0, 170); q.addColorStop(0, `rgba(10,8,18,${0.95 * t})`); q.addColorStop(1, 'rgba(10,8,18,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 570); } clouds(0.9 * t); for (const [x, y, a] of [[98, 246, 0.3], [160, 262, -2.6], [220, 244, 0.1]]) { at(x, y, a, () => bowl(0, 0, 1.25, a > 0 && a < 0.2 ? 0.4 : 0)); } for (const [x, y] of [[126, 262], [188, 252], [248, 264]]) meat(x, y, 0.6, 1); const Q = (u) => [lerp(60, 330, u), 254 + Math.sin(u * 9) * 5]; prints(Q, t, SONS, 2, 0.06); const [x, y] = Q(t); one(x, y - 14, SONS, 10, 1, now); one(x - 26, y - 20, SONS, 9, 1, now); smoke(340, 160, 90, now, 1 - t);
    },
    ephod({ now, s }) {
      inside(now, { vx: null, lx: 318, lamp: 1 }); const t = ramp(s, 0.6, 3.4); haze(190, 160, 130, 120, 0.7, LINEN); ephod(190, lerp(196, 212, t), lerp(2.1, 1.3, t)); const k = ramp(s, 2.4, 4.6), kx = lerp(190, 112, k), ky = lerp(250, 226, k); one(kx, ky, SAMUEL, 9, 1, now); haze(kx, ky, 60, 56, 0.8, SAMUEL); rings(kx, ky, ramp(s, 4.6, 6), SAMUEL, 2, 15, now); // 衣服挂着，孩子站在旁边
    },
    robes({ now, s }) {
      day(0.35); land(204); tabernacle(368, 212, 0.62, now, { open: 0.6, fence: 0 }); seg(-10, 88, 302, 88, WOOD, 1, 3.4); for (const x of [2, 292]) seg(x, 88, x, 212, WOOD, 1, 3.4); for (let n = 0; n < 5; n++) { const t = ramp(s, 0.2 + n * 0.95, 1.2 + n * 0.95), k = 0.72 + n * 0.16, x = 30 + n * 50 + n * n * 3; seg(x, 88, x, 94, LINEN, t, 1.2); robe(x, 94 + 82 * k, k * 0.86, t); } const t = ramp(s, 0, 5.4); one(lerp(20, 296, t), 236, HANNAH, 8.5, 1, now); prints((q) => [lerp(0, lerp(20, 286, t), q), 256], 1, HANNAH, 1, 0.07); one(340, 240, SAMUEL, lerp(5, 9.5, t), 1, now); haze(340, 240, 50, 46, 0.8, SAMUEL);
    },
    bless({ now, s }) {
      day(0.35); gate(now, { dx: 330, open: 0.6 }); eliSits(254, now); one(150, 220, HANNAH, 10, 1, now); one(114, 214, ELKANAH, 9, 1, now); say(254, 218, Math.PI, now, GOLD, 1, 72, 15, 0.4); for (let n = 0; n < 5; n++) { const t = ramp(s, 1.6 + n * 0.7, 2.6 + n * 0.7), x = 44 + n * 34; one(lerp(150, x, t), lerp(222, 256 - (n % 2) * 6, t), n < 3 ? '190,226,240' : '255,206,222', 5.2, t, now); } above(130, 0.7 * ramp(s, 1, 3), now); const k = ramp(s, 2, 6); one(330, 226, SAMUEL, lerp(6, 11, k), 1, now); haze(330, 226, 60, 56, 0.8, SAMUEL);
    },
    rumor({ now, s }) {
      sky(0.8); land(170); tabernacle(304, 186, 1.05, now, { open: 0.2, glow: 0.5 }); for (const [x, y, c] of [[340, 200, SONS], [322, 208, '214,196,230'], [366, 206, SONS], [384, 214, '214,196,230']]) { const t = ramp(s, 0.4, 3); light(x, y, 6, c, 1 - 0.55 * t); } { const t = ramp(s, 1, 3.6); shape([[312, 226], [316, 196, 312, 168], [404, 168], [400, 196, 406, 226]]); g.closePath(); fill(`rgba(47,58,114,${0.72 * t})`); ink(PALE, 0.8 * t, 1.2); for (let n = 1; n < 7; n++) seg(312 + n * 13, 168, 312 + n * 13.4, 226, PALE, 0.35 * t, 0.8); } // 垂下来的幔子遮住
      S.seat(104, 262, 1.2); one(104, 214, ELI, 10, 0.8, now); staffOf(140, 262, 0.95); for (let n = 0; n < 9; n++) { const a = Math.PI * (0.9 + n * 0.16), t = ramp(s, 0.4 + n * 0.25, 1.4 + n * 0.25), x = 104 + Math.cos(a) * 92, y = 200 + Math.sin(a) * 72; folk(x, y, 4, t); say(x, y, Math.atan2(214 - y, 104 - x), now + n * 0.4, LAMP, t, 44, 8, 0.4); }
    },
    sonsv({ now, s, p }) {
      gate(now, { dx: 96, open: 0.35 }); S.seat(180, 250, 1.1); one(180, 206, ELI, 10.5, 1, now); say(180, 206, 0.05, now, ELI, p.talk, 88, 17, 0.4); const t = ramp(s, 2.6, 5.4); one(lerp(272, 306, t), lerp(212, 226, t), SONS, 9, 1, now); one(lerp(304, 356, t), lerp(224, 238, t), SONS, 9, 1, now); prints((q) => [lerp(278, lerp(280, 344, t), q), 250], t, SONS, 1.1, 0.12); for (let n = 0; n < 4; n++) folk(388 + n * 30, 236 + (n % 2) * 16, 5);
    },
    plead({ now, s }) {
      // 左：人和人争，上面的光可以断；右：人得罪了那光，中间没有人站着
      sky(0.8); land(196); const a = ramp(s, 0.4, 2.4), b = ramp(s, 2, 4); folk(40, 226, 9); one(140, 226, FOE, 9, 1, now); say(140, 226, Math.PI, now, FOE, 1 - a, 40, 14); haze(90, 214, 100, 74, a); light(90, lerp(80, 214, a), 13, GOLD, a); // 两个人中间有人断案
      seg(200, 60, 200, 262, PALE, 0.35, 1); const d = ramp(s, 4.4, 7); haze(362, 190, 120, 110, 1.1 * b); light(362, 196, 17, GOLD, b); fade(b, () => { ring(306, 214, 13, PALE, 0.95, 1.5); ring(306, 214, 20, PALE, 0.35, 0.9); }); for (const e of [-1, 1]) one(250 - d * 8 + e * 9, 226 + e * 9 + d * 24, SONS, 8.5, 1 - 0.5 * d, now); one(236, 178, ELI, 8, 1, now); say(236, 178, 1.2, now, ELI, 1 - d, 34, 13); // 这一边，中间的位置是空的
    },
    grow({ now, s }) {
      day(0.45); land(176); tabernacle(214, 186, 0.86, now, { open: 0.8 }); const t = ramp(s, 0.2, 5.6), Q = (u) => [lerp(40, 262, u), 238 - Math.sin(u * 3) * 4]; prints(Q, t, SAMUEL, 1.2, 0.055); for (const u of [0, 0.33, 0.66]) if (u < t - 0.08) { const [x, y] = Q(u); ring(x, y, lerp(5, 14, u), SAMUEL, 0.75, 1.3); } const [x, y] = Q(t); above(x, 0.4 + 0.6 * t, now); haze(x, y, 90, 80, 0.9, SAMUEL); one(x, y, SAMUEL, lerp(5, 14, t), 1, now); for (let n = 0; n < 12; n++) { const q = ramp(s, 2 + n * 0.2, 3.6 + n * 0.2); folk(lerp(420, 300 + RND[n + 60] * 92, q), 212 + RND[n + 90] * 52, 4.6, 0.5 + 0.5 * q); }
    },
    egypt({ now, s }) {
      day(0.6); K.hills(168, L - 200, R + 200, 0.4); g.fillStyle = '#3a3040'; g.fillRect(L, 168, R - L, 600); for (const [x, w] of [[86, 74], [178, 50], [-70, 60]]) { path([[x - w, 172], [x, 172 - w * 1.12], [x + w, 172]]); g.closePath(); fill('#5a4636'); ink(STONE, 1, 1.4); path([[x, 172 - w * 1.12], [x + w * 0.3, 172], [x + w, 172]]); g.closePath(); fill('#43342e'); for (let n = 1; n < 8; n++) seg(x - w + (n * w) / 8, 172 - (n * w * 1.12) / 8, x + w - (n * w) / 8, 172 - (n * w * 1.12) / 8, STONE, 0.3, 0.7); } S.ground(172, '#3a3040'); { box(-420, 198, 1240, 15, '#28508a', LAMP, 0.8, 1); for (let n = 0; n < 20; n++) seg(-400 + n * 62 + Math.sin(now + n) * 6, 205, -376 + n * 62 + Math.sin(now + n) * 6, 205, LAMP, 0.6, 1); } palm(332, 198, 62, 1); palm(360, 200, 46, 0.9); palm(16, 198, 44, 0.9);
      for (let n = 0; n < 15; n++) { const r = Math.floor(n / 5); box(44 + (n % 5) * 24 + (r % 2) * 8, 262 - r * 12, 22, 11, '#7a5a40', '240,196,140', 0.9, 1); } const t = ramp(s, 1, 4.4); above(260, t, now); haze(258, 236, 130, 70, t); for (let n = 0; n < 15; n++) folk(200 + RND[n] * 130, 226 + RND[n + 20] * 36, 4.6, lerp(0.45, 1, t)); one(262, 240, ELI, 8, t, now);
    },
    chosen({ now, s }) {
      sky(0.8); land(182); stoneAltar(300, 214, 1.05, now, { smoke: 1 }); const t = ramp(s, 1.2, 4.8); for (let n = 0; n < 12; n++) { const x = 22 + (n % 6) * 33 + Math.floor(n / 6) * 14, y = 222 + Math.floor(n / 6) * 30; if (n === 4) { ring(x, y, 9, ELI, 0.9 * t, 1.3); continue; } for (let m = 0; m < 5; m++) folk(x + (RND[n * 5 + m] - 0.5) * 22, y + (RND[n * 5 + m + 90] - 0.5) * 17, 2.7, 0.95); } const P = curve([154, 222], [180, 180], [210, 176], [234, 192]), [x, y] = P(t); above(230, 0.8 * t, now); haze(x, y, 70, 60, 0.9 * t); prints((q) => [P(q)[0], P(q)[1] + 14], t, ELI, 1, 0.12); one(x, y, ELI, lerp(6, 10, t), 1, now); const k = ramp(s, 4, 5.8); ephod(x - 46, 176, 0.72, k); fade(k, () => { bowl(x + 2, 232, 0.8, 0.2); }); smoke(x + 2, 222, 60, now, 0.7 * k, 0.5);
    },
    trample({ now, s }) {
      sky(0.5); land(186); stoneAltar(60, 226, 0.95, now, { fire: 0.25 }); const t = ramp(s, 0.4, 5); for (let n = 0; n < 5; n++) meat(126 + n * 30, 256 - (n % 2) * 6, 0.62 * (1 - 0.8 * ramp(s, 0.6 + n * 0.7, 1.6 + n * 0.7)) + 0.001, 1); for (const [x, a] of [[110, 2.7], [196, 0.2], [252, -2.5]]) at(x, 236, a, () => bowl(0, 0, 0.95, 0)); prints((q) => [lerp(96, 290, q), 252], t, SONS, 2.3, 0.075); const r = lerp(8, 21, t); one(306, 236 - r * 0.6, SONS, r, 1, now); one(350, 244 - r * 0.6, SONS, r * 0.92, 1, now); one(312, 176 - t * 14, ELI, 8, 1, now); say(312, 176 - t * 14, 1.3, now, ELI, t, 22, 12); above(70, 0.35 * (1 - t) + 0.1, now); light(80, 74, lerp(13, 7, t), GOLD, lerp(1, 0.5, t));
    },
    honor({ now, s }) {
      gate(now, { dx: 200, open: 0.7 }); const t = ramp(s, 0.8, 5); above(200, 0.7, now); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.8 + n * 0.6, 2.2 + n * 0.6); one(252 + n * 30, 226 + n * 7, ELI, 8 - n * 0.6, 1 - 0.85 * q, now); if (q > 0.5) out(252 + n * 30, 226 + n * 7, 8 - n * 0.6, ELI, q); } const y = lerp(250, 214, t); haze(116, y, 90, 80, 1.1 * t); one(116, y, LAMP, lerp(5, 13, t), 1, now); rings(116, y, ramp(s, 3.6, 5.6), GOLD, 3, 20, now); prints((q) => [lerp(30, 104, q), lerp(262, y + 18, q)], t, GOLD, 1.1, 0.12);
    },
    staffs({ now, s }) {
      sky(0.7); land(196); house(200, 208, 1.35, now, { lit: 1 - 0.75 * ramp(s, 1, 5), stair: 1 }); for (let n = 0; n < 6; n++) { const t = ramp(s, 0.7 + n * 0.7, 1.9 + n * 0.7), x = 30 + n * 62, y = 244 + (n % 2) * 10; staffOf(x + 14, y + 16, 0.95, lerp(0.04, 1.45, t)); light(x, y - 6, 9 - (n % 3), ELI, 1 - t); if (t > 0.6) out(x, y - 2, 8, ELI, 0.8 * t); }
    },
    sameday({ now, s }) {
      const u = ramp(s, 0, 5.6); sky(0.3 + 0.5 * u); dawn(1 - 0.85 * u); const a = Math.PI * (1.06 + 0.88 * u), sx = 200 + Math.cos(a) * 178, sy = 176 + Math.sin(a) * 146; for (let n = 0; n < 40; n++) { const q = Math.PI * (1.06 + 0.88 * (n / 39)); if (n / 39 < u) { ell(200 + Math.cos(q) * 178, 176 + Math.sin(q) * 146, 1.3, 1.3); fill(`rgba(${GOLD},0.6)`); } } haze(sx, sy, 90, 90, 1); ell(sx, sy, 15, 15); fill('#ffdf96'); ink('255,246,214', 1, 1.4); land(186); const d = ramp(s, 4.4, 5.6); for (const x of [150, 250]) { light(x, 232, 13, SONS, 1 - d); out(x, 232, 13, SONS, d); } mat(200, 268, 120); one(200, 250, ELI, 7, 1, now);
    },
    sure({ now, s }) {
      day(0.35); land(190); above(160, 0.9, now); const N = 6; for (let r = 0; r < 5; r++) for (let n = 0; n < N; n++) { const t = ramp(s, 0.2 + (r * N + n) * 0.13, 0.9 + (r * N + n) * 0.13); if (t <= 0) continue; if (r < 4 && (n === 2 || n === 3)) continue; fade(t, () => { g.beginPath(); g.roundRect(86 + n * 26, 206 - r * 20 - (1 - t) * 30, 25, 19, 3.5); fill(r % 2 ? '#46506c' : '#3d4664'); ink(STONE, 1, 1.2); }); } box(74, 226, 180, 11, '#59607c', STONE, 1, 1.3); { const k = ramp(s, 3.8, 4.8); fade(k, () => { box(78, 116, 172, 9, '#6a4a2e', WOOD, 1, 1.3); }); } haze(164, 200, 60, 50, 1); const t = ramp(s, 4.4, 7); one(lerp(164, 268, t), lerp(202, 236, t), GOLD, 10, 1, now); prints((q) => [lerp(168, 262, q), lerp(224, 256, q)], t, GOLD, 1, 0.14); noKing(330, 230, 1.35, now, ramp(s, 3.6, 5.4));
    },
    beg({ now, s }) {
      day(0.3); land(186); house(306, 208, 1.5, now, { lit: 1, stair: 1 }); one(306, 224, GOLD, 11, 1, now); haze(306, 222, 80, 70, 0.9); const t = ramp(s, 0.2, 3), k = ramp(s, 3, 5); for (let n = 0; n < 7; n++) { const x = lerp(-40 - n * 30, 246 - n * 36, t), y = 236 + (n % 2) * 9; one(x, y + (n < 2 ? 8 * k : 4 * k), ELI, 5.6, 0.62, now); for (const e of [-6, -14]) { ell(x + e, y + 13 + (e < -9 ? 3 : 0), 2.4, 1.4); fill(`rgba(${ELI},0.7)`); } } fade(k, () => { loaf(lerp(300, 266, k), 252, 11); at(lerp(300, 284, k), 266, 0.2, () => { g.beginPath(); g.roundRect(-6, -4, 12, 7, 2); fill('#c4cde0'); ink('255,255,255', 1, 1.1); }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
