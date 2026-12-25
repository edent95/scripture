// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 11 章故事版的画面：伯大尼来的消息、马大出来迎接、马利亚哭了、洞口的石头挪开、拉撒路出来、公会里的商量。
// 光的说法照第 1、9 章：耶稣 金，门徒 稍大的蓝白，众人 蓝白，祭司长和法利赛人 淡紫，拿石头的和差役 红，那个从前看不见的人 薄荷绿，上帝 只有高处的光。
// 伯大尼这一家三个人，每人一色，第 12 章照用：
//   马大 = 天蓝 MARTHA，马利亚 = 玫瑰红 MARY（比耶稣母亲的淡粉深得多），拉撒路 = 嫩草绿 LAZ。多马 = 青 THOMAS，外面两圈（他的名字是双胞胎）。
// 坟照经文画：山脚一个天然的洞，一块大石头挡着。里面不画人；拉撒路死了只剩一圈，出来的时候是一盏光，缠过他的布条散在地上。
// 第 12 章从 bethanyP(K) 拿这一家的光、坟和布条。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, PHAR, RND, STONE, WOOD } from './john-1.js';
import { BORN, nineProps } from './john-9.js';

export const MARTHA = '96,184,250', MARY = '240,112,176', LAZ = '186,226,96', THOMAS = '112,206,190', FOE = '226,110,88', CLOTH = '232,226,208';

export function bethanyP(K) {
  const { g, at, ell, fill, hills, ink, path, ring, seg, sky } = K, N = nineProps(K), { C, fade, ground, haze, olive, one, quad, shape, tufts } = N;
  /** 一条裹布：麻布撕成的宽带子，从 a 搭到 b，中间垂 sag，自己打了个转，两头毛边 */
  const strip = (x0, y0, x1, y1, sag = 8, w = 11, a = 1) => fade(a, () => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag, N = 26, P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1]; }, ph = (x0 * 0.7 + y0) % 3, W = (t) => (w / 2) * (0.62 + 0.38 * Math.cos(t * 5.2 + ph)), top = [], bot = []; for (let n = 0; n <= N; n++) { const t = n / N, [x, y] = P(t); top.push([x, y - W(t) * 0.9]); bot.push([x, y + W(t)]); } path([...top, ...bot.reverse()]); g.closePath(); fill('#a39c88'); ink(CLOTH, 0.95, 1); path(top.map(([x, y], n) => [x, y + W(n / N) * 1.25])); ink('92,84,72', 0.7, 1); for (let n = 1; n < 12; n++) { const t = n / 12, [x, y] = P(t); seg(x, y - W(t) * 0.7, x + 0.8, y + W(t) * 0.7, '120,110,94', 0.45, 0.6); } for (const [t, e] of [[0, -1], [1, 1]]) { const [x, y] = P(t); for (let n = -2; n <= 2; n++) seg(x, y + n * w * 0.16, x + e * (3 + (n & 1) * 2), y + n * w * 0.22, CLOTH, 0.9, 0.8); } });
  /** 叠起来的头巾 */
  const napkin = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); quad([[-15, 3], [-11, -7], [13, -8], [16, 2]], '#b5ae9a', CLOTH, 1, 1.1); quad([[-15, 3], [16, 2], [16, 6], [-15, 7]], '#8d8674', CLOTH, 1, 1); seg(-13, -2, 14, -3, '110,100,86', 0.6, 0.8); seg(1, -7.5, 2, 2.5, '110,100,86', 0.6, 0.8); }));
  /** 装香膏的玉瓶：蜜白色的石头瓶，圆肚细颈，瓶身有一道道石纹。tip 倾倒的角度 */
  const flask = (x, y, k = 1, tip = 0, a = 1) => fade(a, () => at(x, y, tip, () => { g.scale(k, k); const Q = () => { shape([[-4, -40], [-3.4, -34, -4, -30], [-15, -25, -15, -13], [-13, 0, 0, 0], [13, 0, 15, -13], [15, -25, 4, -30], [3.4, -34, 4, -40]]); g.closePath(); }; Q(); fill('#d9bf8e'); g.save(); Q(); g.clip(); for (const [e, c] of [[-24, 0.7], [-19, 0.35], [-13, 0.8], [-8, 0.4], [-4, 0.6]]) { shape([[-17, e], [-5, e - 4, 2, e], [9, e + 3, 17, e - 2]]); ink('255,246,220', c, 1.6); } g.fillStyle = 'rgba(110,70,40,0.28)'; g.fillRect(5, -42, 12, 44); g.restore(); Q(); ink('255,240,206', 1, 1.3); ell(0, -40, 6, 1.9); fill('#b8945c'); ink('255,240,206', 1, 1.1); }));
  /** 散在地上的布条和叠在一边的头巾；k 从 0 到 1 一条条落下来 */
  const wraps = (x, y, k) => [[-44, 6, -10, 12, 9], [-20, -2, 22, 4, -9], [6, 14, 46, 8, 10], [-34, 18, 4, 22, -7], [26, 20, 60, 18, 8]].forEach(([a, b, c, d, s], n) => { const t = cl(k * 5 - n); if (n === 4) { napkin(x + 58, y + 4, 1, t); return; } if (t > 0) strip(x + a * (0.4 + 0.6 * t), y + b - 30 * (1 - t), x + c * (0.4 + 0.6 * t), y + d - 30 * (1 - t), s, 11, t); });
  /** 坟：山脚的洞，洞口中间在 (276, 214)，高 60。open 0 石头挡着，1 滚到右边；lit 天光；deep 洞里画什么 */
  const MX = 276, MY = 214;
  const grave = (now, { open = 0, lit = 0.35, shake = 0, deep } = {}) => {
    sky(1 - 0.5 * lit); K.dawn(0.6 * lit); hills(136, L, R, 0.7); ground(150, C([26, 32, 52], [70, 80, 74], lit)); olive(30, 170, 0.8, now); olive(-120, 176, 1, now); tufts(166, 110, now, 60, '140,176,140');
    path([[150, 216], [164, 176], [182, 160], [196, 122], [226, 100], [262, 84], [306, 78], [346, 60], [400, 52], [470, 30], [600, 24], [R, 10], [R, 222], [150, 222]]); g.closePath(); fill(C([46, 50, 72], [104, 98, 98], lit)); ink(STONE, 0.95, 1.5);
    g.save(); g.clip(); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 40], x = 160 + a * 640, y = 40 + b * 170; if (Math.abs(x - MX) < 44 && y > 138) continue; path([[x, y], [x + 9 + c * 12, y - 5 - c * 5], [x + 24 + c * 12, y + 1], [x + 30 + c * 10, y + 9]]); ink(STONE, 0.26, 0.9); } g.restore();
    const mouth = (e) => { shape([[MX - 30 - e, MY + 2], [MX - 34 - e, MY - 34, MX - 19 - e, MY - 55 - e], [MX - 2, MY - 67 - e, MX + 17 + e, MY - 56 - e], [MX + 35 + e, MY - 36, MX + 29 + e, MY + 2]]); g.closePath(); };
    mouth(6); fill(C([38, 42, 62], [84, 80, 84], lit)); ink(STONE, 0.6, 1); mouth(0); fill('#05070f'); ink(STONE, 1, 1.5); g.save(); mouth(0); g.clip(); deep?.(MX, MY - 26); g.restore();
    quad([[MX - 40, MY + 2], [MX + 124, MY + 2], [MX + 124, MY + 8], [MX - 40, MY + 8]], C([34, 38, 58], [90, 86, 86], lit), STONE, 0.6, 1);
    const sx = MX + open * 78 + Math.sin(now * 19) * shake, r = 38; at(sx, MY - 31, open * 1.9, () => { const Q = (d) => { g.beginPath(); for (let n = 0; n <= 26; n++) { const t = (n / 26) * TAU, q = (r - d) * (0.95 + 0.07 * Math.sin(t * 3 + 1) + 0.04 * Math.sin(t * 7)); const u = Math.cos(t) * q, v = Math.sin(t) * q * 0.96; n ? g.lineTo(u, v) : g.moveTo(u, v); } g.closePath(); }; Q(0); fill(C([82, 84, 104], [150, 142, 136], lit)); ink(STONE, 1, 1.8); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 120], t = a * TAU, q = Math.sqrt(b) * 29; seg(Math.cos(t) * q, Math.sin(t) * q, Math.cos(t) * q + 4 + c * 6, Math.sin(t) * q - 2, STONE, 0.45, 0.9); } shape([[-20, -18], [-6, -8, -10, 6], [-4, 14, -8, 24]]); ink('60,60,78', 0.8, 1.2); });
  };
  /** 拉撒路：a 活着的光；没有了的时候只剩一圈 */
  const laz = (x, y, now, r = 7, a = 1) => { if (a < 0.98) ring(x, y, r, LAZ, 0.75 * (1 - a), 1.3); if (a > 0.02) { haze(x, y, r * 6 * a, r * 5 * a, 0.7 * a, LAZ); one(x, y, LAZ, r, a, now); } };
  const martha = (x, y, now, r = 7, a = 1) => { haze(x, y, r * 5, r * 4, 0.45 * a, MARTHA); one(x, y, MARTHA, r, a, now); };
  const mary = (x, y, now, r = 7, a = 1) => { haze(x, y, r * 5, r * 4, 0.5 * a, MARY); one(x, y, MARY, r, a, now); };
  /** 眼泪：从 (x, y) 一滴一滴落到地上，化开一小圈 */
  const tears = (x, y, h, now, a = 1, c = '170,214,250', seed = 0, k = 1) => { for (let n = 0; n < 3; n++) { const q = (now * 0.36 + n / 3 + seed) % 1, u = x + (n - 1) * 4 * k; if (q < 0.7) { const t = q / 0.7, v = y + h * t * t; shape([[u, v - 5 * k], [u + 3 * k, v, u, v + 1.6 * k], [u - 3 * k, v, u, v - 5 * k]]); g.closePath(); fill(`rgba(${c},${a * Math.min(1, t * 5)})`); } else { const t = (q - 0.7) / 0.3; g.beginPath(); g.ellipse(u, y + h + 2, 12 * t * k + 1, 3.6 * t * k + 0.4, 0, 0, TAU); ink(c, a * (1 - t), 1.2); } } };
  /** 远远看见的、或话里说到的坟：山坡的一段，洞口在 (x, y)；open 0 石头挡着 */
  const cave = (x, y, k, open = 0, inside) => at(x, y, 0, () => { g.scale(k, k); path([[-78, 0], [-70, -26], [-52, -40], [-40, -66], [-14, -84], [18, -88], [46, -104], [84, -112], [104, -84], [112, -40], [126, 0]]); g.closePath(); fill('#4a4e66'); ink(STONE, 1, 1.4 / k); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 210], u = -40 + a * 130, v = -12 - b * 62; if (Math.abs(u) < 30 && v > -56) continue; path([[u, v], [u + 8 + c * 8, v - 5], [u + 20, v + 2]]); ink(STONE, 0.35, 0.8 / k); } shape([[-20, 0], [-24, -26, -11, -40], [2, -46, 14, -38], [25, -24, 20, 0]]); g.closePath(); fill('#05070f'); ink(STONE, 1, 1.3 / k); inside?.(); g.beginPath(); for (let n = 0; n <= 20; n++) { const t = (n / 20) * TAU, q = 25 * (0.94 + 0.08 * Math.sin(t * 3 + 1) + 0.04 * Math.sin(t * 7)); const u = open * 54 + Math.cos(t) * q, v = -22 + Math.sin(t) * q * 0.96; n ? g.lineTo(u, v) : g.moveTo(u, v); } g.closePath(); fill('#7a7e94'); ink(STONE, 1, 1.4 / k); });
  return { MX, MY, cave, flask, grave, laz, martha, mary, napkin, strip, tears, wraps };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('是伯大尼人', 'sick', 7.5),
  b('用自己的头发擦干他脚', 'oil', 7.5),
  b('你所爱的人病了', 'send', 8),
  b('这病不至于死', 'glory', 7.5),
  b('又住了两天', 'two', 9),
  b('我们再到犹太去吧', 'again', 7.5),
  b('白天不是有十二个钟头吗', 'hours', 9),
  b('我去叫醒他', 'wake', 7),
  b('平常的睡觉', 'mistake', 7.5),
  b('拉撒路死了', 'dead', 7.5),
  b('又叫低土马', 'thomas', 7),
  b('在墓里已经四天了', 'four', 9),
  b('大约三公里', 'near', 7.5),
  b('就去迎接他', 'meet', 7.5),
  b('就是现在，我也知道', 'ifonly', 8),
  b('在末日复活的时候', 'lastday', 8),
  b('我是复活，也是生命', 'life', 8.5),
  b('我已经信了', 'believe', 7),
  b('悄悄地叫她的姐妹', 'whisper', 7),
  b('那时耶稣还没有进村子', 'hurry', 7),
  b('以为她是要到墓那里去哭', 'follow', 7.5),
  b('俯伏在他脚前', 'fall', 7),
  b('就心里激动', 'stir', 7),
  b('你们把他安放在哪里', 'where', 7),
  b('耶稣哭了', 'wept', 8),
  b('难道不能让这个人不死吗', 'loved', 7.5),
  b('有一块石头挡着', 'tomb', 7, { first: 1 }),
  b('「把石头挪开', 'tomb', 6.5, { push: 1 }),
  b('已经臭了', 'tomb', 7, { smell: 1 }),
  b('会看见上帝的荣耀', 'tomb', 7, { high: 1 }),
  b('他们就把石头挪开', 'tomb', 7.5, { push: 1, open: 1 }),
  b('耶稣抬眼向上', 'tomb', 7.5, { open: 1, pray: 1 }),
  b('拉撒路，出来', 'tomb', 7.5, { open: 1, shout: 1 }),
  b('那死了的人就出来了', 'tomb', 8, { open: 1, out: 1 }),
  b('解开他，让他走', 'tomb', 8.5, { open: 1, out: 1, free: 1 }),
  b('有许多就信了他', 'many', 7.5),
  b('也有人到法利赛人那里去', 'tell', 7.5),
  b('祭司长和法利赛人召集公会', 'council', 7.5, { first: 1 }),
  b('罗马人就会来', 'rome', 8.5),
  b('一个人替百姓死', 'council', 8, { one: 1 }),
  b('聚集成为一体', 'gather', 8.5),
  b('他们就商量要杀他', 'council', 7, { plot: 1 }),
  b('去了一座叫以法莲的城', 'ephraim', 7.5),
  b('逾越节近了', 'feast', 8),
  b('他不会来过节吧', 'seek', 7.5),
  b('就要报告', 'order', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { tomb: { push: 0, smell: 0, high: 0, open: 0, pray: 0, shout: 0, out: 0, free: 0 }, council: { one: 0, plot: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { C, bowl, born, box, bright, crew, curve, day, fade, folk, glow, ground, haze, house, jerusalem, jesus, jordan, lamp, olive, one, pall, pallet, plant, prints, quad, reeds, rings, road, rock, room, say, sheep, stone, stream, sun, temple, tufts, village } = nineProps(K), { MX, MY, cave, flask, grave, laz, martha, mary, strip, tears, wraps } = bethanyP(K);
  const flow = (A, B, now, a, c, n = 8, seed = 0, arc = 0) => { for (let m = 0; m < n; m++) { const q = (now * 0.2 + m / n + seed) % 1; ell(lerp(A[0], B[0], q), lerp(A[1], B[1], q) - Math.sin(Math.PI * q) * arc, 1.9, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  /** 说到的事浮在半空：一块软边的亮处 */
  const seen = (x, y, w, h, a, c = '120,140,190') => { haze(x, y, w * 1.5, h * 1.5, 1.2 * a, c); };
  const river = (now, k = 0.5) => { day(k); hills(120, L, R, 0.8); g.fillStyle = '#26324a'; g.fillRect(L, 126, R - L, 30); stream(150, 184, now); g.fillStyle = '#263048'; g.fillRect(L, 184, R - L, 400); seg(L, 184, R, 184, STONE, 0.7, 1.1); for (const x of [-280, -150, -60, 14, 352, 392, 470, 600]) reeds(x, 192, 0.9, now); };
  const thomas = (x, y, now, r = 6.6) => { one(x, y, THOMAS, r, 1, now); ring(x, y, r + 5, THOMAS, 0.9, 1.2); ring(x, y, r + 8.5, THOMAS, 0.6, 1); };
  const TWELVE = [[-34, 8], [-50, -10], [-62, 14], [-78, -4], [-88, 18], [-104, 2], [-46, 26], [-74, 32]];
  const walk = (x, y, now, r = 8.4) => { TWELVE.forEach(([a, c], n) => one(x + a, y + c * 0.7 + Math.sin(now * 2 + n) * 0.8, LAMP, 5.4, 1, now)); jesus(x, y, now, r); };
  /** 伯大尼的屋子：里面 */
  const inside = (now) => { room(now, { FY: 190, door: 338, open: 0.8 }); lamp(60, 128, now, 1, 0.9); };
  /** 伯大尼村外的路：村子在左，路从村子出来 */
  const lane = (now, k = 0.42) => { bright(k, 130, [96, 104, 84]); tufts(140, 140, now, 90, '160,190,130'); house(66, 178, 1.1, now, { lit: 0.6, stair: 1 }); house(-34, 172, 1, now, { lit: 0.4, stair: 0 }); house(-150, 176, 1.1, now, { lit: 0.4, stair: -1 }); olive(140, 150, 0.8, now); olive(372, 158, 1, now); const P = curve([76, 184], [120, 236], [230, 244], [470, 236]); road(P, 16, 30, 0.75); return P; };
  const bench = (now) => { room(now, { FY: 156, door: 200, open: 0.1 }); g.fillStyle = 'rgba(30,10,30,0.25)'; g.fillRect(L, -400, R - L, 1100); for (const x of [84, 316]) lamp(x, 92, now, 1, 0.9); for (const [y, w, h] of [[250, 176, 60], [236, 150, 48]]) { g.beginPath(); g.ellipse(200, y - 40, w, h, 0, 0.06, Math.PI - 0.06); ink('74,80,112', 1, 13); g.beginPath(); g.ellipse(200, y - 47, w, h, 0, 0.06, Math.PI - 0.06); ink(STONE, 0.7, 1.2); } };
  const SEATS = Array.from({ length: 19 }, (_, n) => { const o = n < 11, t = o ? 0.16 + (n / 10) * (Math.PI - 0.32) : 0.24 + ((n - 11) / 7) * (Math.PI - 0.48); return [200 + Math.cos(t) * (o ? 176 : 146), (o ? 200 : 184) + Math.sin(t) * (o ? 60 : 47)]; });

  return {
    sick({ s, now }) {
      const k = ramp(s, 1.2, 6); inside(now); pallet(176, 246, 0.86); laz(176, 214, now, 8.5, 1 - 0.72 * k); const x = lerp(258, 226, ramp(s, 0.6, 4)); bowl(118, 262, 0.8, 1, '110,170,220'); martha(lerp(80, 116, ramp(s, 0.6, 4)), 222, now, 7.6); mary(x, 232, now, 7.4);
    },
    oil({ s, now }) {
      // 香膏倒在他脚前，玫瑰红的光伏得很低，一缕一缕细细的光像头发一样铺过去擦干
      const k = ramp(s, 1, 6); inside(now); jesus(150, 206, now, 9.6); haze(166, 250, 110 * k, 34 * k, 1.4 * k); ell(158, 252, 40 * k, 7 * k); fill(`rgba(240,196,96,${0.7 * (1 - 0.7 * ramp(s, 3.6, 6.4))})`); for (let n = 0; n < 13; n++) { const e = n - 6, [a, c] = RND[n + 17], q = ramp(s, 2 + n * 0.08, 5 + n * 0.1) * (0.72 + a * 0.28); path(Array.from({ length: 30 }, (_, m) => { const t = (m / 29) * q; return [246 - t * 112, 238 + t * 14 + e * 1.7 * Math.min(1, t * 3) + Math.sin(t * 11 + c * 5 + now * 0.7) * 3.4 * t]; })); ink(MARY, 0.45 + 0.4 * c, 0.9); } mary(250, lerp(210, 236, ramp(s, 0.2, 2.4)), now, 8.4); flask(304, 258, 0.95, 0); laz(82, 236, now, 6.6); martha(66, 216, now, 6.6);
    },
    send({ s, now }) {
      const k = ramp(s, 0.6, 6.4); day(0.4); hills(116, L, R, 0.8); ground(122, '#28344a'); tufts(130, 150, now, 80); house(48, 172, 1, now, { lit: 0.8, stair: 1 }); house(-60, 168, 0.9, now, { lit: 0.4 }); laz(48, 148, now, 5, 0.4); martha(84, 178, now, 6); mary(68, 188, now, 6); olive(150, 148, 0.8, now); stream(204, 220, now); g.fillStyle = '#26324a'; const P = curve([84, 186], [140, 262], [230, 150], [306, 232]); road(P, 9, 15, 0.7); const [x, y] = P(k); prints(P, k, LAMP, 1.1, 0.04, 0.08); flow([80, 184], [x, y], now, k, MARTHA, 5, 0, 10); flow([72, 190], [x, y], now, k, MARY, 5, 0.1, 6); one(x, y, LAMP, 5.6, 1, now); jesus(334, 238, now, 8.6); crew([[364, 226], [372, 248], [350, 262], [392, 238]], LAMP, now, 5.4); if (k > 0.95) say(x, y, 0.1, now, LAMP, ramp(s, 6.4, 7.4), 22, 9, 0.5);
    },
    glory({ s, now }) {
      const k = ramp(s, 1.2, 6); river(now, 0.35); jesus(92, 232, now, 9); say(92, 232, -0.7, now, GOLD, 1, 60, 15, 0.4); crew([[40, 244], [58, 262], [24, 224], [124, 262]], LAMP, now, 5.4); seen(244, 86, 120, 74, 0.8); haze(244, 10, 230 * k, 130 * k, 1.5 * k, HOLY); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 14], q = (now * 0.16 + a) % 1; ell(244 + (c - 0.5) * lerp(110, 26, q), lerp(10, 88, q), 1.8, 2.4); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } pallet(244, 118, 0.66); laz(244, 90, now, 8, 0.22 + 0.78 * k); rings(244, 90, k, GOLD, 3, 17, now);
    },
    two({ s, now }) {
      // 太阳两次从东到西走过去，他还在河边；远处那点绿越来越小
      const t = cl((s - 0.3) / 7.6) * 2, d = Math.min(1.999, t), q = d % 1, up = Math.sin(Math.PI * cl(q / 0.72)), dayk = q < 0.72 ? up : 0; day(0.12 + 0.6 * dayk); if (q < 0.74) sun(lerp(-70, 470, q / 0.72), 96 - 84 * up, 13, now, 1); else moon(lerp(60, 330, (q - 0.74) / 0.26), 30, 0.9); hills(120, L, R, 0.8); g.fillStyle = C([22, 28, 46], [56, 74, 78], dayk); g.fillRect(L, 126, R - L, 30); village(52, 146, 0.44, 0.4 + 0.4 * (1 - dayk), now); laz(52, 118, now, 5.4, lerp(0.8, 0.06, cl(t / 2))); stream(156, 188, now); g.fillStyle = C([26, 32, 50], [60, 74, 74], dayk); g.fillRect(L, 188, R - L, 400); for (const x of [-280, -150, 14, 372, 470]) reeds(x, 196, 0.9, now); jesus(236, 232, now, 9); crew([[278, 224], [300, 242], [262, 258], [324, 226], [206, 260], [180, 242]], LAMP, now, 5.4); for (const n of [0, 1]) { const a = cl((t - n - 0.7) * 5); ell(174 + n * 26, 26, 7, 7); fill(`rgba(255,214,130,${0.85 * a})`); }
    },
    again({ s, now }) {
      const k = ramp(s, 0.6, 3), w = ramp(s, 2, 6); day(0.4); hills(116, L, R, 0.8); ground(122, '#28344a'); jerusalem(72, 128, 0.42, now, { lit: 0.4 }); tufts(132, 140, now, 80); const P = curve([330, 236], [240, 260], [170, 170], [84, 150]); road(P, 26, 8, 0.8); say(296, 232, Math.PI, now, GOLD, k, 60, 15, 0.4); for (const [x, y] of [[52, 172], [82, 184], [112, 170], [66, 200], [112, 200]]) { haze(x, y, 34 * w, 26 * w, 0.8 * w, FOE); one(x, y, FOE, 5.8, 0.15 + 0.85 * w, now); fade(w, () => rock(x + 11, y - lerp(-8, 13, w), 6.4, (x * 3) % 20)); } jesus(296, 232, now, 9); [[326, 220], [338, 240], [322, 258], [356, 224], [364, 250], [382, 236]].forEach(([x, y]) => one(x + 26 * w, y, LAMP, 5.6, 1 - 0.35 * w, now));
    },
    hours({ s, now }) {
      // 左边是白天，天上十二格一格一格亮过去，人走得稳；右边是黑夜，人绊在石头上
      const k = ramp(s, 0.4, 5), w = ramp(s, 3.4, 7.4); sky(1); g.save(); g.beginPath(); g.rect(L, -400, 206 - L, 1100); g.clip(); bright(0.95, 176, [98, 120, 84]); tufts(184, 100, now, 60, '170,210,130'); g.restore(); g.fillStyle = '#10152a'; g.fillRect(206, 176, R, 500); seg(206, 176, R, 176, STONE, 0.5, 1); for (let n = 0; n < 9; n++) { g.fillStyle = `rgba(8,12,28,${0.1 + n * 0.09})`; g.fillRect(170 + n * 4, -400, 4, 1100); } moon(322, 34, 0.35);
      const A = (n) => { const t = Math.PI * (1 - n / 12); return [92 + Math.cos(t) * 88, 142 - Math.sin(t) * 98]; }; for (let n = 0; n < 12; n++) { const on = cl(k * 12 - n), [x0, y0] = A(n + 0.1), [x1, y1] = A(n + 0.9); seg(x0, y0, x1, y1, '40,52,84', 0.9, 8); seg(x0, y0, x1, y1, '255,216,126', on, 6); } const [sx, sy] = A(k * 12); sun(sx, sy, 9, now); road((t) => [lerp(-420, 206, t), 232], 22, 22, 0.8); road((t) => [lerp(206, 820, t), 232], 22, 22, 0.25); const x = lerp(-6, 158, k); prints((t) => [lerp(-100, x, t), 238], 1, LAMP, 1.2, 0.07); one(x, 226, LAMP, 7, 1, now);
      const [rx, fx] = [318, lerp(232, 304, cl(w * 1.5))], f = ramp(s, 5.9, 6.9); rock(rx, 236, 11, 3); one(fx + 22 * f, 226 - Math.sin(Math.PI * f) * 14 + 16 * f, '120,134,176', 6.6, 0.85, now); if (f > 0) for (let n = 0; n < 5; n++) seg(rx + Math.cos(-2.7 + n * 0.55) * 15, 230 + Math.sin(-2.7 + n * 0.55) * 14, rx + Math.cos(-2.7 + n * 0.55) * 23, 230 + Math.sin(-2.7 + n * 0.55) * 22, LAMP, f, 1.4);
    },
    wake({ s, now }) {
      const k = ramp(s, 1.4, 6); river(now, 0.25); seen(110, 84, 96, 70, 1); pallet(110, 116, 0.62); laz(110, 90, now, 8, 0.14); for (let n = 0; n < 3; n++) { const q = (now * 0.22 + n / 3) % 1; ring(110, 90, 10 + q * 20, LAZ, 0.45 * (1 - q), 1); } const x = lerp(300, 214, k); prints((t) => [lerp(300, x, t), 240], k, GOLD, 1.2, 0.12); flow([x - 8, 224], [118, 96], now, k, GOLD, 12, 0, 14); jesus(x, 230, now, 9.4); crew([[330, 222], [344, 246], [318, 260], [364, 230]], LAMP, now, 5.6);
    },
    mistake({ s, now }) {
      // 左边是他们以为的：铺上睡着，光一起一伏，会好；右边是他说的：石头挡住的洞，光只剩一圈
      const k = ramp(s, 0.6, 3), w = ramp(s, 3, 6.4); river(now, 0.15); seen(92, 82, 92, 66, k, '150,170,200'); fade(k, () => { pallet(92, 112, 0.62); const q = 0.6 + 0.4 * Math.sin(now * 1.4); laz(92, 84, now, 7.6, 0.98); ring(92, 84, 12 + q * 7, LAZ, 0.8, 1.1); }); seen(302, 82, 92, 66, w, '70,76,120'); fade(w, () => { cave(292, 124, 0.76); ring(292, 24, 8, LAZ, 0.9, 1.3); }); crew([[60, 226], [92, 216], [122, 232], [76, 250], [108, 256], [40, 250]], LAMP, now, 5.8); say(92, 216, -Math.PI / 2, now, LAMP, k * (1 - 0.6 * w), 30, 12, 0.5); jesus(302, 226, now, 9); say(302, 226, -Math.PI / 2, now, GOLD, w, 34, 15, 0.5);
    },
    dead({ s, now }) {
      const a = 1 - ramp(s, 0.6, 3), k = ramp(s, 2.6, 7); grave(now, { lit: 0.05 }); laz(MX, 92 - 0, now, 8, 0.6 * a); haze(MX, 92, 60, 40, 0.5, '90,110,160'); const x = lerp(-50, 116, k); prints((t) => [lerp(-160, x, t), 262], 1, GOLD, 1.2, 0.07); walk(x, 246, now);
    },
    thomas({ s, now }) {
      const k = ramp(s, 1, 5.6), P = curve([-160, 266], [40, 268], [200, 206], [420, 166]); day(0.3); hills(116, L, R, 0.8); ground(122, '#263148'); jerusalem(330, 128, 0.4, now, { lit: 0.4 }); tufts(132, 140, now, 80); road(P, 34, 12, 0.8); const T = lerp(0.52, 0.72, k), [x, y] = P(T); jesus(x, y, now, 8.6); [0.13, 0.17, 0.21, 0.25, 0.29, 0.33, 0.37].forEach((d, n) => { const [u, v] = P(Math.max(0, T - d - 0.1 * (1 - k))); one(u, v + (n % 2 ? 11 : -9), LAMP, 5.6, 0.55 + 0.45 * k, now); }); const [u, v] = P(lerp(0.3, T - 0.075, k)); haze(u, v, 60, 40, 0.8, THOMAS); thomas(u, v, now, 7.6); say(u, v, Math.PI + 0.2, now, THOMAS, ramp(s, 3, 5), 40, 18, 0.4);
    },
    four({ s, now }) {
      const t = cl((s - 0.2) / 6) * 4, n = Math.min(3, Math.floor(t)), q = t >= 4 ? 0.5 : t - n; grave(now, { lit: 0.1 + 0.45 * Math.sin(Math.PI * q) }); for (let m = 0; m < 4; m++) { const a = m < n ? 1 : m === n ? cl(q * 2) : 0; if (t >= 4 || a > 0) { const c = t >= 4 ? 1 : a; haze(46 + m * 34, 34, 30, 26, 0.7 * c); ell(46 + m * 34, 34, 9, 9); fill(`rgba(255,214,130,${0.95 * c})`); } } ring(MX, 100, 8, LAZ, 0.6, 1.2); walk(lerp(-80, 104, ramp(s, 5, 8.4)), 246, now);
    },
    near({ s, now }) {
      const k = ramp(s, 0.4, 6.4), P = curve([82, 152], [130, 230], [210, 160], [300, 232]); bright(0.4, 124, [92, 100, 82]); jerusalem(70, 134, 0.56, now, { lit: 0.6 }); tufts(136, 140, now, 90, '160,190,130'); olive(196, 146, 0.8, now); olive(232, 152, 0.7, now); road(P, 9, 20, 0.85); house(334, 206, 1.05, now, { lit: 0.9, stair: 1 }); house(432, 200, 1, now, { lit: 0.4 }); martha(318, 232, now, 7); mary(346, 238, now, 7); for (let n = 0; n < 17; n++) { const T = cl(k * 1.7 - n * 0.055), [x, y] = P(T), end = [276 + RND[n + 33][0] * 110, 250 + RND[n + 33][1] * 26], q = ramp(T, 0.86, 1); one(lerp(x, end[0], q), lerp(y + (n % 3 - 1) * 4, end[1], q), LAMP, lerp(3.4, 5, T), T > 0.01 ? 1 : 0, now); }
    },
    meet({ s, now }) {
      const P = lane(now), k = ramp(s, 0.8, 5.8); haze(66, 168, 46, 40, 1, '240,176,120'); mary(66, 168, now, 6.6); const [x, y] = P(lerp(0.05, 0.62, k)); prints(P, lerp(0.05, 0.62, k), MARTHA, 1.1, 0.05, 0.12); martha(x, y, now, 7.6); jesus(330, 238, now, 9); crew([[362, 226], [370, 250], [392, 236]], LAMP, now, 5.4);
    },
    ifonly({ s, now }) {
      // 上面浮着她说的「要是」：他就在铺旁边，拉撒路的光还亮着；她的话一路往更高处去
      const k = ramp(s, 0.4, 2.8), w = ramp(s, 3.8, 7); lane(now, 0.3); seen(230, 78, 108, 70, k * (1 - 0.5 * w), '210,190,150'); fade(k * (1 - 0.55 * w), () => { pallet(214, 114, 0.62); laz(214, 88, now, 7.4, 1); jesus(270, 86, now, 6.6); }); haze(230, -40, 300 * w, 140 * w, 1.5 * w, HOLY); flow([300, 218], [250, -40], now, w, GOLD, 18, 0, 0); martha(214, 240, now, 8); say(214, 240, -0.1, now, MARTHA, k, 58, 14, 0.4); jesus(304, 236, now, 9.4);
    },
    lastday({ s, now }) {
      // 她望着很远的那一天：地平线亮了，地里的光一盏盏升起来
      const k = ramp(s, 1, 7); sky(1); haze(200, 128, 460 * k, 120 * k, 1.6 * k, '255,206,130'); K.dawn(0.5 * k); hills(130, L, R, 0.7); ground(136, '#1f2840'); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 60], q = ramp(s, 1.4 + c * 3, 3.8 + c * 3.2), x = L + a * (R - L), y = 150 + d * 24; ell(x, y, 5, 1.7); fill('rgba(8,12,24,0.8)'); fade(q, () => light(x, y - q * (22 + d * 54), 3, n % 7 === 3 ? LAZ : LAMP, 1)); } martha(150, 242, now, 8); say(150, 242, -1.1, now, MARTHA, 1 - 0.4 * k, 66, 14, 0.4); jesus(250, 238, now, 9.6);
    },
    life({ s, now }) {
      // 光从他身上流进黑土里，土里暗掉的一盏盏又亮，长出来，不再灭
      const k = ramp(s, 0.4, 3), w = ramp(s, 2, 7); sky(0.8); hills(150, L, R, 0.7); g.fillStyle = '#1c1a26'; g.fillRect(L, 156, R - L, 500); seg(L, 156, R, 156, STONE, 0.8, 1.3); for (let n = 0; n < 50; n++) { const [a, c] = RND[n + 90]; ell(L + a * (R - L), 172 + c * 110, 3.4, 2); fill('rgba(120,110,120,0.28)'); } glow(200, 126, 0.5 * k, now, 170); haze(200, 200, 260 * k, 100 * k, 1.1 * k); for (let n = 0; n < 13; n++) { const x = -40 + n * 40, y = 220 + (n % 3) * 17, q = ramp(s, 1.8 + Math.abs(n - 6) * 0.5, 3.4 + Math.abs(n - 6) * 0.5), c = n === 5 ? LAZ : LAMP; flow([200, 134], [x, y], now, k * 0.9, GOLD, 7, n * 0.1); ring(x, y, 6, '130,140,170', 1 - q, 1.2); fade(q, () => { path([[x, y - 6], [x + 3, (y + 156) / 2], [x, 157]]); ink('150,214,130', 1, 1.8); for (const e of [-1, 1]) at(x + e * 5, 146, e * 0.6, () => { ell(0, 0, 3, 7 * q); fill('#7ec878'); }); light(x, y, 5.6, c, 1); }); } jesus(200, 126, now, 11, 1, 3);
    },
    believe({ s, now }) {
      const k = ramp(s, 1.2, 5.4); lane(now, 0.35); haze(220, -40, 340 * k, 170 * k, 1.5 * k, HOLY); for (let n = 0; n < 16; n++) { const q = n / 15; if (q < k) { ell(286 + Math.sin(q * 6 + now) * 4, lerp(214, -40, q), 2, 2.4); fill(`rgba(${HOLY},0.85)`); } } jesus(286, 236, now, 10, 1, 3); haze(214, 238, 100 * k, 66 * k, 1.1 * k, MARTHA); martha(214, 238, now, lerp(6.6, 10, k), 1); rings(214, 238, k, MARTHA, 3, 16, now); flow([286, 236], [214, 238], now, k, GOLD, 7, 0, 14);
    },
    whisper({ s, now }) {
      const k = ramp(s, 0.4, 3), w = ramp(s, 3.2, 6); inside(now); crew([[64, 224], [92, 250], [128, 262], [170, 266], [210, 258], [46, 256]], LAMP, now, 5.6, 0.8); mary(138, 220, now, 7.4); haze(138, 220, 70 * w, 50 * w, w, MARY); rings(138, 220, w, GOLD, 2, 14, now); const x = lerp(326, 178, k); martha(x, 218, now, 7.6); say(x, 218, Math.PI, now, MARTHA, ramp(s, 2.6, 3.6), 24, 10, 0.4); if (k < 0.99) prints((t) => [lerp(326, x, t), 230], k, MARTHA, 1, 0.1);
    },
    hurry({ s, now }) {
      const P = lane(now), k = ramp(s, 0.8, 5.8), T = lerp(0.04, 0.6, k), [x, y] = P(T); prints(P, T, MARY, 1.1, 0.05, 0.12); for (let n = 0; n < 4; n++) if (k > 0.05 && k < 0.97) { const [u, v] = P(Math.max(0, T - 0.05 - n * 0.02)); seg(u, v - 5 + n * 4, u - 12, v - 6 + n * 4, MARY, 0.6, 1.3); } mary(x, y, now, 7.8); jesus(334, 238, now, 9.4); martha(330, 216, now, 7); crew([[366, 226], [374, 250], [394, 236]], LAMP, now, 5.2);
    },
    follow({ s, now }) {
      // 众人跟在她后头；他们心里想的是另一条路，通到山脚的坟
      const P = lane(now), k = ramp(s, 0.4, 6), w = ramp(s, 2.4, 5.6); seen(276, 74, 92, 64, w, '90,100,150'); fade(w, () => { cave(292, 112, 0.7); mary(252, 116, now, 5); tears(252, 118, 12, now, 1, '170,214,250', 0, 0.8); }); const T = lerp(0.2, 0.66, k), [x, y] = P(T); prints(P, T, MARY, 1.1, 0.05, 0.12); for (let n = 0; n < 12; n++) { const [u, v] = P(Math.max(0.02, T - 0.1 - n * 0.034)); one(u, v + ((n * 5) % 3 - 1) * 9, LAMP, 5, 1, now); if (n % 4 === 1) say(u, v, -1, now, LAMP, w * 0.8, 26, 9, 0.4); } mary(x, y, now, 7.8);
    },
    fall({ s, now }) {
      const k = ramp(s, 0.8, 4.2); lane(now, 0.3); jesus(286, 226, now, 10); const x = lerp(196, 258, k), y = lerp(226, 262, k); ell(256, 268, 42 * k, 6 * k); fill(`rgba(${MARY},0.24)`); mary(x, y, now, lerp(8, 6.8, k), 1 - 0.25 * k); tears(x - 1, y + 3, 8, now, ramp(s, 3, 5), '190,220,250', 0, 0.9); crew([[118, 232], [140, 252], [96, 254], [160, 236], [120, 266]], LAMP, now, 5.2, 0.8); martha(330, 238, now, 7);
    },
    stir({ s, now }) {
      const k = ramp(s, 0.8, 4.6), j = Math.sin(now * 9) * 1.6 * k; lane(now, 0.22); const S = [[112, 236, LAMP], [142, 222, LAMP], [80, 224, LAMP], [168, 248, LAMP], [96, 258, LAMP], [136, 262, LAMP]]; S.forEach(([x, y, c], n) => { one(x, y, c, 5.4, 0.8, now); tears(x, y + 5, 16, now, 0.9, '170,214,250', n * 0.17, 0.9); }); mary(236, 254, now, 7.4, 0.85); tears(236, 260, 16, now, 1, '190,220,250', 0.3); haze(290, 216, 130 * k, 90 * k, 1.3 * k); for (let n = 0; n < 4; n++) { g.beginPath(); for (let m = 0; m <= 72; m++) { const t = (m / 72) * TAU, r = (18 + n * 11) * (1 + 0.075 * k * (Math.sin(t * 5 + now * 2.6) + 0.6 * Math.sin(t * 9 - now * 3.4))), u = 290 + Math.cos(t) * r, v = 216 + Math.sin(t) * r; m ? g.lineTo(u, v) : g.moveTo(u, v); } ink(GOLD, k * (0.95 - n * 0.2), 1.6); } one(290 + j, 216, GOLD, 10.5, 1, now);
    },
    where({ s, now }) {
      const k = ramp(s, 2.4, 6.6); grave(now, { lit: 0.35 }); ring(MX, 100, 7, LAZ, 0.55, 1.1); for (const [x, y] of [[140, 226], [158, 246]]) { one(x + 14 * k, y, LAMP, 5.6, 1, now); say(x + 14 * k, y, -0.15, now, LAMP, ramp(s, 0.8, 2.4), 60, 12, 0.35); } const x = lerp(24, 104, k); prints((t) => [lerp(-120, x, t), 252], 1, GOLD, 1.2, 0.07); jesus(x, 238, now, 9.4); mary(x - 28, 254, now, 7); martha(x - 34, 228, now, 7); crew([[-20, 236], [-44, 252], [-66, 234], [-10, 264], [-90, 250]].map(([a, c]) => [a + 80 * k, c]), LAMP, now, 5);
    },
    wept({ s, now }) {
      // 只有他，和他的眼泪
      const k = ramp(s, 0.4, 3); sky(1); hills(176, L, R, 0.6); ground(182, '#1a2138'); haze(200, 150, 190, 130, 1.1); haze(200, 250, 170 * k, 40 * k, 1.1 * k); one(200, 138, GOLD, 15, 1, now); ring(200, 138, 25, GOLD, 0.5, 1.1); for (const [e, d] of [[-7, 0], [8, 0.42]]) tears(200 + e, 156, 88, now * 0.8, k, '196,226,252', d, 2.1); ell(200, 250, 54 * ramp(s, 2, 7), 7 * ramp(s, 2, 7)); fill('rgba(120,176,226,0.5)');
    },
    loved({ s, now }) {
      const k = ramp(s, 0.4, 3), w = ramp(s, 3, 6.6); lane(now, 0.25); jesus(200, 214, now, 9.6); tears(200, 224, 26, now, 1, '196,226,252', 0, 1.1); seen(94, 78, 70, 54, k, '190,180,120'); laz(94, 78, now, 7.6, k); flow([194, 206], [100, 82], now, k, GOLD, 14, 0, 18); crew([[60, 246], [92, 236], [118, 256], [78, 264]], LAMP, now, 5.6); say(92, 236, 0.1, now, LAMP, k * (1 - 0.6 * w), 40, 12, 0.4); crew([[292, 240], [322, 232], [346, 254], [304, 262]], LAMP, now, 5.6); say(304, 236, Math.PI + 0.2, now, '236,160,150', w, 60, 12, 0.4); seen(316, 78, 80, 56, w, BORN); fade(w, () => { born(290, 78, now, 8); }); fade(w, () => { cave(350, 104, 0.46); });
    },
    tomb({ s, now, p, B }) {
      const q = B.p, f = q.first, J = f ? lerp(-20, 118, ramp(s, 0, 5.6)) : 118, free = q.free ? ramp(s, 0.4, 5) : 0, out = p.out * (q.free ? 1 : ramp(s, 0.4, 6)), glowIn = p.shout * ramp(s, 2.4, 6) + p.out;
      const op = q.open && q.push ? ramp(s, 0.8, 6) : p.open; grave(now, { open: op, lit: 0.3 + 0.25 * p.high + 0.2 * p.out, shake: q.push && s > 1 && s < 6 ? 0.8 : 0, deep: (x, y) => { if (glowIn > 0.01) { haze(x, y, 60 * glowIn, 56 * glowIn, 1.5 * glowIn, LAZ); if (out < 0.02) one(x, y + 4, LAZ, 8 * Math.min(1, glowIn), Math.min(1, glowIn), now); } } });
      if (p.high > 0.02) { const h = p.high * ramp(s, 0.6, 5); haze(MX, 40, 300 * h, 190 * h, 1.7 * h, HOLY); for (let n = 0; n < 30; n++) { const [a, c] = RND[n + 30], t = (now * 0.14 + a) % 1; ell(MX + (c - 0.5) * lerp(220, 70, t), lerp(-60, 150, t), 2, 2.8); fill(`rgba(${HOLY},${h * Math.sin(Math.PI * t)})`); } }
      if (p.smell > 0.02) for (let n = 0; n < 9; n++) { const h = p.smell * ramp(s, 0.3 + n * 0.25, 3 + n * 0.25), q = (now * 0.1 + n / 9) % 1, e = (RND[n + 3][0] - 0.5) * 90, x = MX + e - q * 46 * h, y = MY - 20 - q * 92 * h, f = Math.sin(Math.PI * q); haze(x, y, 58, 34, 1.3 * h * f, '142,148,66'); if (n % 2) { path(Array.from({ length: 14 }, (_, m) => [x - 18 + m * 2.8, y + Math.sin(m * 0.62 + now + n) * 4])); ink('176,182,104', 0.6 * h * f, 1.6); } } if (p.smell > 0.02) haze(MX, MY - 24, 120 * p.smell, 70 * p.smell, 1.1 * p.smell, '142,148,66');
      const back = 26 * p.smell * ramp(s, 1.4, 4); crew([[54, 224], [30, 244], [74, 262], [8, 228], [44, 268], [-16, 250], [-40, 232], [-64, 256]].map(([a, c]) => [a - back - (f ? 150 * (1 - ramp(s, 0.5, 6)) : 0), c]), LAMP, now, 5);
      const pu = p.push; [[176, 226], [190, 244], [166, 252]].forEach(([a, c], n) => { const x1 = lerp(MX - 46 + n * 5, MX + 20 + n * 6, op), y1 = [200, 222, 236][n]; const t = pu * (q.open ? 1 : ramp(s, 1.2, 4.6)) * (1 - 0); one(lerp(a - back - 70, x1, t), lerp(c, y1, t), LAMP, 5.8, 1, now); if (q.push && s > 1.6 && s < 6) seg(x1 - 12, y1, x1 - 20, y1 + 1, LAMP, 0.7 * t, 1.4); });
      const m = p.smell * ramp(s, 0.4, 2.6); const wk = f ? 140 * (1 - ramp(s, 0.3, 5.8)) : 0; mary(lerp(84, 90, p.out) - wk, 250, now, 7); martha(lerp(86, 178, Math.max(m, p.high * 0.72)) - wk, lerp(224, 232, m), now, 7.4); if (m > 0.3) say(178, 232, Math.PI, now, MARTHA, m, 36, 12, 0.4);
      if (q.high) say(J, 236, -0.05, now, GOLD, p.high, 26, 15, 0.4); if (q.push && !q.open) say(J, 236, -0.25, now, GOLD, 1, 70, 15, 0.35);
      if (p.pray > 0.02) { const h = p.pray * ramp(s, 0.6, 4.6); haze(J, -30, 260 * h, 150 * h, 1.5 * h, HOLY); for (let n = 0; n < 22; n++) { const t = (now * 0.13 + n / 22) % 1; for (const e of [-1, 1]) { ell(J + e * 9, e < 0 ? lerp(222, -50, t) : lerp(-50, 222, t), 1.9, 2.6); fill(`rgba(${e < 0 ? GOLD : HOLY},${h * Math.sin(Math.PI * t)})`); } } haze(40, 244, 150 * h, 50 * h, 0.9 * h); }
      if (p.shout > 0.02) { for (let n = 0; n < 34; n++) { const t = (now * 0.3 + n * 0.618) % 1, r = lerp(18, 152, t), e = -0.4 + ((n * 0.755) % 1) * 0.55, z = 3 - t; ell(J + Math.cos(e) * r, 232 + Math.sin(e) * r, z, z); fill(`rgba(${GOLD},${cl(p.shout) * Math.sin(Math.PI * t)})`); } }
      jesus(J, 236, now, 9.8 + p.shout * 1.6, 1, 2);
      if (out > 0.02) { const x = lerp(MX, 226, out) - 44 * free, y = lerp(MY - 22, 224, out) + 6 * free; haze(x, y, 110 * out, 80 * out, 1.1 * out, LAZ); const a = cl(1 - free * 2.4) * ramp(out, 0.35, 0.9), bind = (P) => { if (a > 0.02) for (const [u, v, w, z, d] of P) strip(x + u, y + v, x + w, y + z, d, 8, a); }; if (free > 0) wraps(236, 236, free); bind([[-8, -17, 38, 4, 4]]); laz(x, y, now, 10); bind([[-32, -2, 24, 24, 6]]); /* 布条一条从后面、一条从前面搭过他，还没有解 */ if (free > 0.5) rings(x, y, free, LAZ, 2, 17, now); }
    },
    many({ s, now }) {
      const k = ramp(s, 0.8, 6.4); grave(now, { open: 1, lit: 0.65 }); wraps(262, 232, 1); jesus(150, 226, now, 10, 1, 3); laz(192, 234, now, 8); mary(182, 256, now, 7); martha(210, 254, now, 7); haze(90, 244, 240 * k, 70 * k, 1.1 * k); for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 100], x = -120 + a * 240, y = 218 + c * 52, t = ramp(s, 1 + (120 - x) * 0.013, 2.4 + (120 - x) * 0.013), no = n % 6 === 5; one(x, y, LAMP, 4.8 + d, no ? 0.7 : 1 - t, now); if (!no) { haze(x, y, 26 * t, 18 * t, t); light(x, y, 4.8 + d, '255,220,140', t); } }
    },
    tell({ s, now }) {
      const k = ramp(s, 0.4, 4.6), w = ramp(s, 4, 7), P = curve([-20, 256], [70, 262], [170, 236], [256, 236]); day(0.2); hills(118, L, R, 0.8); ground(124, '#232c44'); jerusalem(318, 140, 0.62, now, { lit: 0.7 }); road(P, 20, 18, 0.8); village(-10, 168, 0.5, 0.5, now); crew([[300, 222], [324, 236], [348, 222], [306, 254], [338, 258]], PHAR, now, 6.4); for (let n = 0; n < 4; n++) { const [x, y] = P(cl(k * 1 - n * 0.07)); one(x, y + (n % 2 ? 7 : -5), LAMP, 5.6, 1, now); if (n < 2) say(x, y, -0.1, now, LAMP, w, 36, 11, 0.4); } seen(96, 72, 74, 56, w, '170,180,140'); fade(w, () => { cave(92, 104, 0.6, 1, () => laz(-22, 6, now, 8)); });
    },
    council({ s, now, p, B }) {
      bench(now); const f = B.p.first; SEATS.forEach(([x, y], n) => { const t = f ? ramp(s, 0.2 + (n % 10) * 0.32, 2 + (n % 10) * 0.32) : 1; one(lerp(200, x, t), lerp(152, y, t), PHAR, 5.8, t, now); });
      if (p.one > 0.02) { const a = p.one, k = ramp(s, 2.6, 6.6); one(200, 204, PHAR, 9, a, now); haze(200, 204, 70, 46, a, PHAR); rings(200, 204, a, PHAR, 2, 15, now); g.fillStyle = `rgba(12,14,34,${0.7 * a})`; g.fillRect(L, -2, R - L, 128); seen(200, 62, 150, 50, 0.6 * a, '120,120,180'); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 44]; folk(214 + u * 150, 34 + v * 62, a * (0.3 + 0.7 * k), 3 + k); } haze(104, 64, 70 * (1 - k), 50 * (1 - k), 1.2 * a); one(104, 64, GOLD, 9, a * (1 - k), now); ring(104, 64, 9, GOLD, a * Math.max(0.2, k), 1.6); haze(290, 64, 130 * k, 50 * k, 0.9 * k * a); seg(160, 40, 160, 90, STONE, 0.5 * a, 1); }
      if (p.plot > 0.02) { const k = p.plot * ramp(s, 0.6, 5.4); g.fillStyle = `rgba(60,8,16,${0.3 * k})`; g.fillRect(L, -400, R - L, 1100); SEATS.forEach(([x, y], n) => { if (n % 2) say(x, y, Math.atan2(206 - y, 200 - x), now, '236,120,120', k, 44, 10, 0.3); haze(x, y, 24 * k, 18 * k, 0.7 * k, FOE); }); haze(200, 194, 110 * k, 56 * k, 1.1 * k, '150,34,40'); ring(200, 194, 9, GOLD, k, 1.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(200, 194, lerp(110, 17 + n * 4, k), lerp(50, 14 + n * 3, k), 0, 0, TAU); ink('226,92,92', 0.8 * k, 1.4); } }
    },
    rome({ s, now }) {
      // 他们怕的事：披甲带枪的兵一排排上来，城和圣殿暗下去
      const k = ramp(s, 1, 7); sky(1); haze(200, 120, 420 * k, 150 * k, 1.2 * k, '190,50,40'); hills(130, L, R, 0.7); ground(136, '#1f2438'); temple(200, 172, 0.72, now, { door: 0.1, glow: 0.8 * (1 - k) }); for (const [x, q] of [[60, 0.8], [108, 0.7], [296, 0.7], [344, 0.8]]) house(x, 172, q, now, { lit: 0.9 * (1 - k) }); g.fillStyle = `rgba(30,6,10,${0.4 * k})`; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 12; n++) folk(90 + n * 20, 196 + (n % 2) * 8, 1 - 0.75 * k, 4); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) for (const e of [-1, 1]) { const x = 200 + e * (lerp(330, 34 + r * 8, k) + n * 34), y = 220 + r * 21; seg(x + 6, y + 9, x + 6, y - 27, WOOD, 1, 1.6); path([[x + 4, y - 26], [x + 6, y - 35], [x + 8, y - 26]]); g.closePath(); fill('#c8ccd8'); one(x, y, FOE, 5.4, 1, now); }
    },
    gather({ s, now }) {
      // 散在远近各处的光，都往一处聚拢，成了一个
      const k = ramp(s, 1, 7); sky(1); hills(120, L, R, 0.6); ground(126, '#1b2340'); for (const [x, y, q] of [[-60, 140, 0.34], [60, 150, 0.36], [340, 148, 0.36], [450, 142, 0.34]]) village(x, y, q, 0.5, now, x & 7); haze(200, 208, 240 * k, 120 * k, 1.4 * k); for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 60], x0 = -130 + a * 660, y0 = 140 + c * 136, t = ramp(s, 0.8 + d * 2.4, 4 + d * 3), q = n * 2.4, r = 5.6 * Math.sqrt(n + 8), x = lerp(x0, 200 + Math.cos(q) * r * 1.35, t), y = lerp(y0, 208 + Math.sin(q) * r * 0.86, t); if (t > 0.03 && t < 0.97) seg(x, y, lerp(x, x0, 0.16), lerp(y, y0, 0.16), PALE, 0.5, 1); folk(x, y, 1, 3.8, n % 3 === 0 ? HOLY : LAMP); } ring(200, 208, 9.4, GOLD, 1 - k, 1.4); jesus(200, 208, now, 11, k, 2);
    },
    ephraim({ s, now }) {
      const k = ramp(s, 0.2, 6), P = curve([-140, 270], [60, 272], [170, 214], [286, 190]); sky(0.6); K.dawn(0.7); for (const [y, c] of [[104, '#3b3a50'], [126, '#4a4350'], [150, '#57494c']]) { path([[L, y + 60], ...Array.from({ length: 34 }, (_, n) => [L + (n / 33) * (R - L), y - 16 * Math.sin(n * 0.7 + y) - 8 * Math.sin(n * 1.7 + y)]), [R, y + 60]]); g.closePath(); fill(c); ink('214,176,140', 0.5, 1); } g.fillStyle = '#54484a'; g.fillRect(L, 160, R - L, 500); for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 70]; rock(L + a * (R - L), 172 + c * 116, 2 + d * 4, n % 20); } village(312, 180, 0.7, 0.8, now); road(P, 32, 12, 0.7); const T = lerp(0.3, 0.86, k); prints(P, T, GOLD, 1.1, 0.04, 0.1); for (let n = 0; n < 8; n++) { const [u, v] = P(Math.max(0, T - 0.07 - n * 0.032)); one(u, v + (n % 2 ? 7 : -5), LAMP, 5, 1, now); } const [x, y] = P(T); jesus(x, y, now, 8);
    },
    feast({ s, now }) {
      // 四面的人上耶路撒冷去；路边的水池里，人下去洗，出来更亮
      const k = ramp(s, 0, 7.4), P = curve([-160, 236], [30, 240], [90, 170], [196, 146]), Q = curve([560, 226], [400, 230], [310, 170], [212, 146]); bright(0.5, 124, [94, 104, 84]); jerusalem(204, 142, 0.74, now, { lit: 0.7 }); road(P, 24, 8, 0.8); road(Q, 24, 8, 0.8); for (const [F, z] of [[P, 0], [Q, 1]]) for (let n = 0; n < 15; n++) { const T = cl(k * 0.72 + n * 0.066 - 0.32), [x, y] = F(T); if (T < 0.02 || T > 0.97) continue; const r = lerp(5.4, 2.4, T); if (n % 5 === 2 && T < 0.7) sheep(x, y + 4, lerp(0.62, 0.3, T), now * 2); else one(x, y - r + (n % 2) * 3, LAMP, r, 1, now); }
      const E = [[112, 238], [140, 228], [196, 232], [250, 226], [288, 238], [296, 262], [262, 280], [200, 284], [138, 280], [104, 262]]; path(E); g.closePath(); fill('#5d5a6c'); ink(STONE, 1, 1.4); for (let n = 0; n < 4; n++) { const x = 116 + n * 15; quad([[x, 240 + n * 2.4], [x + 14, 238 + n * 2.4], [x + 13, 270 - n], [x - 1, 268 - n]], ['#8a8698', '#777389', '#625f78', '#4c5a7a'][n], STONE, 0.8, 1); } path([[172, 246], [206, 240], [252, 240], [276, 248], [278, 262], [252, 270], [204, 272], [174, 266]]); g.closePath(); fill('#255078'); ink(STONE, 0.9, 1.2); for (let n = 0; n < 6; n++) { const u = 184 + (n % 3) * 26 + Math.sin(now + n) * 3; seg(u, 249 + n * 3.4, u + 14, 249 + n * 3.4, '190,220,246', 0.7, 1); } for (let n = 0; n < 5; n++) { const t = cl(s / 7 * 1.8 - n * 0.2), x = lerp(104, 262 + n * 20, t), dip = Math.sin(Math.PI * t), y = 240 + dip * 14 - t * (n % 2) * 10; if (t > 0.3 && t < 0.7) { g.beginPath(); g.ellipse(x, y + 5, 12, 3.6, 0, 0, TAU); ink('200,228,250', 0.9, 1.2); } haze(x, y, 26 * cl(t * 2 - 1), 18 * cl(t * 2 - 1), 0.6 * cl(t * 2 - 1), HOLY); one(x, y, LAMP, 5.2, 0.6 + 0.4 * t, now); }
    },
    seek({ s, now }) {
      // 圣殿的院子里，人人在找；他们说的那一位的位置空着，只有一圈
      const k = ramp(s, 0.6, 5.6); day(0.35); temple(200, 162, 0.86, now, { door: 0.3, glow: 0.6 }); g.fillStyle = '#2b3350'; g.fillRect(L, 162, R - L, 500); seg(L, 162, R, 162, STONE, 0.8, 1.2); for (let n = 0; n < 5; n++) seg(L, 176 + n * (12 + n * 2), R, 176 + n * (12 + n * 2), STONE, 0.18, 0.7); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; g.beginPath(); g.arc(200, 222, 13, t, t + 0.2); ink(GOLD, 0.35 + 0.65 * k, 2); } for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 140], e = n % 2 ? 1 : -1, x0 = 200 + e * (90 + a * 220), y0 = 196 + c * 72, q = n * 2.4, x = lerp(x0, 200 + Math.cos(q) * (46 + (n % 4) * 28), k) + Math.sin(now * 0.8 + n * 2) * 5, y = lerp(y0, 228 + Math.sin(q) * (22 + (n % 4) * 7), k); one(x, y, LAMP, 4.8 + d, 1, now); if (n % 4 === 0) say(x, y, e > 0 ? Math.PI + 0.1 : -0.1, now, LAMP, k, 26, 9, 0.4); }
    },
    order({ s, now }) {
      const k = ramp(s, 0.6, 3.6), w = ramp(s, 2.6, 6.4); sky(1); hills(120, L, R, 0.6); for (const [x, q, st] of [[-130, 1, 1], [-20, 1.05, 0], [82, 1, -1], [320, 1, 1], [430, 1.05, 0], [540, 1, 1]]) house(x, 170, q, now, { lit: 0.5, stair: st }); box(158, 92, 84, 78, '#343c58', STONE, 1, 1.4); box(184, 122, 32, 48, '#0b1020', STONE, 1, 1.2); lamp(170, 112, now, 1, 0.6); lamp(230, 112, now, 1, 0.6); g.fillStyle = '#20273e'; g.fillRect(L, 170, R - L, 500); seg(L, 170, R, 170, STONE, 0.8, 1.2); crew([[176, 184], [200, 180], [224, 184]], PHAR, now, 7); for (const a of [0.35, 0.95, 1.57, 2.2, 2.8]) say(200, 186, a, now, PHAR, k, 100, 18, 0.3); for (let n = 0; n < 12; n++) one(24 + n * 32, 250 + (n % 3) * 9, LAMP, 4.8, 0.85, now); for (const [e, n] of [[-1, 0], [-1, 1], [-1, 2], [1, 0], [1, 1], [1, 2]]) { const x = 200 + e * lerp(26, 66 + n * 44, w), y = lerp(186, 214 + (n % 2) * 12, w); haze(x, y, 30, 22, 0.8 * w, FOE); one(x, y, FOE, 5.8, w, now); fade(w, () => { seg(x + 9, y + 12, x + 13, y - 17, WOOD, 1, 3); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
