// 《路加福音》第 2 章故事版的画面：食槽里的婴儿、野地里的牧羊人、圣殿里的两位老人、十二岁那年。
// 光的说法和第 1 章一样：耶稣 金，马利亚 淡粉，约瑟 天蓝，天使 暖白带细光，众人 蓝白，教师（文士）淡紫，皇帝 紫加冠。
// 这一章另加：牧羊人 蓝白加一根杖，西面 草绿，亚拿 浅陶色。布景（村子、圣殿、耶路撒冷、屋里）从第 1 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { ELIZ, FOE, HOLY, JOSEPH, KING, MARY, STONE, WOOD, lukeProps } from './luke-1.js';

const SIM = '150,214,140', ANNA = '226,164,140', TEACH = '192,166,232';
export const BEATS = [
  { at: '亚古士督下了一道命令', set: 'decree', dur: 7, p: {} },
  { at: '各人回到自己的城去登记', set: 'roads', dur: 7, p: {} },
  { at: '上犹太去', set: 'journey', dur: 7, p: {} },
  { at: '她生了头胎的儿子', set: 'manger', dur: 7, p: { born: 1 } },
  { at: '夜间轮流看守羊群', set: 'field', dur: 6, p: {} },
  { at: '主的荣光在他们四周照耀', set: 'field', dur: 6, p: { angel: 1 } },
  { at: '报一个大喜的消息', set: 'news', dur: 7, p: {} },
  { at: '你们会找到一个婴儿', set: 'token', dur: 6, p: {} },
  { at: '一大队天上的军兵', set: 'host', dur: 7.5, p: {} },
  { at: '回天上去了', set: 'depart', dur: 7, p: {} },
  { at: '他们急忙去了', set: 'manger', dur: 6.5, p: { born: 1, come: 1 } },
  { at: '传开了', set: 'tell', dur: 7, p: {} },
  { at: '把这一切都存在心里，反复思量', set: 'ponder', dur: 7, p: {} },
  { at: '牧羊的人回去了', set: 'back', dur: 6.5, p: {} },
  { at: '给他起名叫耶稣', set: 'named', dur: 6.5, p: {} },
  { at: '带着孩子上耶路撒冷去', set: 'upto', dur: 7, p: {} },
  { at: '一对斑鸠', set: 'doves', dur: 6, p: {} },
  { at: '一直盼望以色列得安慰', set: 'wait', dur: 7.5, p: {} },
  { at: '他被圣灵带领', set: 'enter', dur: 7, p: {} },
  { at: '把孩子接到怀里', set: 'hold', dur: 8, p: { lit: 1 } },
  { at: '许多人跌倒', set: 'fall', dur: 7.5, p: {} },
  { at: '被一把剑刺透', set: 'sword', dur: 7.5, p: {} },
  { at: '日夜事奉上帝', set: 'anna', dur: 8, p: {} },
  { at: '她走上前来称谢上帝', set: 'thanks', dur: 6.5, p: {} },
  { at: '到自己的城拿撒勒去了', set: 'down', dur: 6.5, p: {} },
  { at: '孩子渐渐长大', set: 'grow', dur: 7.5, p: {} },
  { at: '逾越节是犹太人', set: 'pass', dur: 7, p: {} },
  { at: '少年耶稣却留在了耶路撒冷', set: 'stay', dur: 7.5, p: {} },
  { at: '在亲戚和熟人中间找他', set: 'seek', dur: 7.5, p: {} },
  { at: '就回耶路撒冷去找', set: 'again', dur: 6.5, p: {} },
  { at: '他坐在教师们中间', set: 'learn', dur: 7, p: {} },
  { at: '我焦急地找你', set: 'learn', dur: 6.5, p: { mom: 1, z: 1 } },
  { at: '在我父的家里', set: 'father', dur: 7, p: {} },
  { at: '他就同他们下去', set: 'down', dur: 6.5, p: {}, grown: 1 },
  { at: '智慧和身量', set: 'tall', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { manger: { born: 0, come: 0 }, field: { angel: 0 }, hold: { lit: 0 }, learn: { mom: 0, z: 0 } });
const RND = (() => { const r = seeded(2207); return Array.from({ length: 320 }, () => [r(), r(), r(), r()]); })();
// 羊群：撒开的位子，远的先画
const FLOCK = (() => { const r = seeded(61), out = []; for (let gap = 1; out.length < 22; gap *= 0.998) { const x = -60 + r() * 400, y = 196 + r() * 66; if (Math.hypot((x - 226) / 86, (y - 236) / 34) < 1) continue; if (!out.some((o) => Math.hypot((o[0] - x) / 40, (o[1] - y) / 15) < gap)) out.push([x, y, r() < 0.5 ? -1 : 1, r()]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { sheep, ox } = props(K);
  const { altar, angel, box, colonnade, crown, curve, day, fade, far, ground, haze, house, jerusalem, lamp, mat, olive, one, prints, quad, rings, road, rolled, room, say, shape, swaddled, temple, tufts, village } = lukeProps(K);
  /** 摊开的皮卷：两端自己卷起来，和皮一样高，没有木轴 */
  const hide = (x, y, w, h, rows = 3) => { quad([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2 + 0.8], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2 - 0.8]], '#cbb98f', '255,240,204', 1, 1.2); for (let r = 0; r < rows; r++) for (let q = x - w / 2 + 9, n = 0; q < x + w / 2 - 12; n++) { const d = 4 + ((n * 5 + r * 3) % 4) * 2.4, v = y - h / 2 + ((r + 0.7) * h) / (rows + 0.4); seg(q, v, Math.min(q + d, x + w / 2 - 9), v, '82,58,36', 0.95, 1.4); q += d + 3; } for (const e of [-1, 1]) { const u = x + (e * w) / 2; quad([[u - 4, y - h / 2], [u + 4, y - h / 2], [u + 3.4, y + h / 2], [u - 3.4, y + h / 2]], '#b8a375', '255,240,204', 1, 1); seg(u - e, y - h / 2 + 3, u - e, y + h / 2 - 2, '110,84,52', 0.6, 0.8); ell(u, y - h / 2, 4, 1.7); fill('#e0cf9f'); ink('110,84,52', 1, 0.8); ell(u - e * 0.6, y - h / 2, 1.9, 0.8); ink('110,84,52', 1, 0.7); } };
  const folk = (x, y, a = 1, r = 2.9) => light(x, y, r, LAMP, a);
  const flip = (x, y, dir, f) => { g.save(); g.translate(x, y); g.scale(dir, 1); f(); g.restore(); };
  const lamb = (x, y, k, dir, t, eat = 0) => flip(x, y, dir, () => sheep(0, 0, k, t, eat));
  /** 牧羊人：一点光，手边一根弯头的杖 */
  const herd = (x, y, now, r = 5, a = 1, e = 1) => { seg(x + e * 9, y + 13, x + e * 9, y - 17, '222,190,120', a, 2); g.beginPath(); g.arc(x + e * 5.5, y - 17, 3.6, Math.PI, TAU); ink('222,190,120', a, 2); one(x, y, LAMP, r, a, now); };
  /** 抱着的孩子：自己的光旁边，裹着布的一小团，一道弧托着 */
  const carry = (x, y, c, now, k = 1, e = 1) => { one(x, y, c, 6.6 * k, 1, now); swaddled(x + e * 13 * k, y + 8 * k, 0.4 * k, GOLD, now); g.beginPath(); g.arc(x + e * 12 * k, y + 5 * k, 14 * k, 0.15, Math.PI - 0.15); ink(c, 1, 1.5); };
  /** 石头凿的食槽，里面铺着干草 */
  const trough = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n]; const u = -40 + a * 80; seg(u, -26, u + (b - 0.5) * 26, -34 - c * 10, '222,190,112', 0.95, 1.3); } quad([[-52, -28], [52, -28], [44, 0], [-44, 0]], '#4a5170', STONE, 1, 1.7); quad([[-52, -28], [52, -28], [48, -22], [-48, -22]], '#5b6280', STONE, 0.8, 0.9); for (const [a, b] of [[-30, -14], [-4, -9], [22, -16], [34, -7]]) seg(a, b, a + 9, b - 2, STONE, 0.5, 0.9); });
  const hay = (x, y, k) => { for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 40], u = (a - 0.5) * 90 * k; seg(x + u, y - b * 5, x + u + (c - 0.5) * 20 * k, y - 6 - b * 9 * k, '222,190,112', 0.75, 1.1); } };
  /** 斑鸠，头朝右，脚在 y=0 */
  const dove = (x, y, k, dir, now) => flip(x, y, dir, () => { g.scale(k, k); const b = Math.sin(now * 2 + x) * 0.8; for (const e of [-2, 4]) { seg(e, -7, e + 1, 0, FOE, 1, 1.6); seg(e + 1, 0, e + 6, 0.5, FOE, 1, 1.3); } shape([[-44, -8], [-26, -20, -12, -27], [2, -34, 12, -34 + b], [14, -46 + b, 24, -45 + b], [32, -43 + b, 31, -36 + b], [28, -26, 22, -16], [12, -4, -8, -6], [-24, -6, -44, -8]]); g.closePath(); fill('#b9a6a2'); ink('255,240,226', 1, 1.5); shape([[-40, -9], [-22, -22, -2, -26], [10, -22, 6, -13], [-10, -8, -40, -9]]); g.closePath(); fill('#8e7c80'); ink('255,240,226', 0.8, 1.1); for (let n = 0; n < 4; n++) seg(-26 + n * 8, -12, -14 + n * 7, -20, '255,240,226', 0.55, 0.9); for (const d of [0, 3]) seg(15, -33 + d + b, 22, -30 + d + b, '40,36,50', 1, 1.6); ell(25, -40 + b, 1.5, 1.5); fill('#1a1420'); path([[31, -40 + b], [38, -38 + b], [31, -36 + b]]); g.closePath(); fill('#5a4a40'); });
  /** 圣殿的院子：廊子、大门在后面 */
  const yard = (now, k = 0.35, door = 0.4) => { day(k); far(150); ground(156, '#1d2643'); colonnade(L, 96, 166, 58); colonnade(304, R, 166, 58); temple(200, 184, 0.96, now, { door, glow: 0.9 }); };
  /** 廊子底下，近看：粗柱子和铺石地 */
  const porch = (now) => { g.fillStyle = '#1b2443'; g.fillRect(L, -400, R - L, 1100); for (let y = -70, m = 0; y < 176; y += 19, m++) { seg(L, y, R, y, STONE, 0.13, 0.7); for (let e = L + (m % 2) * 20; e < R; e += 40) seg(e, y, e, y + 19, STONE, 0.1, 0.7); } for (let e = -330; e < R; e += 132) { box(e - 16, -120, 32, 292, '#424c6c', STONE, 0.95, 1.4); for (const d of [-7, 1, 8]) seg(e + d, -120, e + d, 164, STONE, 0.28, 0.8); box(e - 22, 162, 44, 13, '#555d7a', STONE, 0.95, 1.1); } g.fillStyle = '#2a2e4a'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, 176 + n * (7 + n), R, 176 + n * (7 + n), STONE, 0.2, 0.8); for (let n = -14; n < 20; n++) seg(200 + n * 40, 176, 200 + n * 74, 300, STONE, 0.17, 0.8); };
  /** 众人背着东西走：P 路，t 走到哪，n 个 */
  const band = (P, t, n, now, seedAt, wide = 14, c = LAMP) => { for (let m = 0; m < n; m++) { const [a, b, d] = RND[m + seedAt], q = t - (m / n) * 0.42 - a * 0.02; if (q < 0 || q > 1) continue; const [x, y] = P(q); one(x, y - 4 + (b - 0.5) * wide, c, 2.6 + d * 1.6, 1, now); if (m % 4 === 0) box(x + 4, y - 4 + (b - 0.5) * wide, 6, 5, '#5a4430', WOOD, 0.9, 0.8); } };

  return {
    decree({ s, now }) {
      // 罗马：皇帝坐在柱子前，命令一卷卷送过海，送到各地
      sky(1); const k = ramp(s, 0.4, 5.6); g.fillStyle = '#16294e'; g.fillRect(L, 168, R - L, 500); for (let n = 0; n < 12; n++) { const y = 172 + n * 9, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.7) * 1.5]); path(pts); ink(LAMP, 0.42 - n * 0.02, 0.8); }
      shape([[L, 172], [-200, 158, -60, 164], [40, 158, 142, 172], [150, 182, 120, 188], [-60, 196, L, 190]]); g.closePath(); fill('#1f2b4c'); ink(PALE, 0.8, 1.2);
      at(66, 172, 0, () => { haze(0, -56, 110, 80, 0.8); for (let n = 0; n < 3; n++) box(-64 + n * 5, -5 * (n + 1), 128 - n * 10, 5.4, '#4a5170', STONE, 0.9, 0.9); for (let n = 0; n < 6; n++) { const x = -48 + n * 19.2; if (n === 2 || n === 3) { box(x - 3, -66, 6, 51, '#46506e', STONE, 0.6, 0.8); continue; } box(x - 4, -66, 8, 51, '#59627f', STONE, 0.95, 1); box(x - 6, -70, 12, 5, '#6a7290', STONE, 0.95, 0.8); } box(-60, -80, 120, 10, '#59627f', STONE, 1, 1.2); path([[-64, -80], [0, -102], [64, -80]]); g.closePath(); fill('#46506e'); ink(STONE, 1, 1.4); box(-13, -44, 26, 28, '#6a3a5a', GOLD, 1, 1.2); light(0, -34, 7.4, KING, 1); crown(0, -44, 1.05); });
      const I = [[176, 232, 0.24], [330, 214, 0.26], [276, 262, 0.26], [60, 256, 0.24], [470, 250, 0.26], [430, 196, 0.2], [-90, 262, 0.24]]; I.forEach(([x, y, q], n) => { ell(x, y + 1, 190 * q, 34 * q); fill('#1f2b4c'); ink(PALE, 0.7, 1); const w = ramp(s, 2.2 + n * 0.4, 3.2 + n * 0.4); village(x, y, q, 0.1 + w, now, 0.2); const P = curve([80, 146], [110, 110], [x - 20, y - 90], [x, y - 24]), t = ramp(s, 0.6 + n * 0.4, 3 + n * 0.4); for (let m = 0; m < 14; m++) { const u = m / 14; if (u < t) { const [a, b] = P(u); ell(a, b, 1.5, 1.5); fill(`rgba(${GOLD},0.7)`); } } const [a, b] = P(t); if (t > 0) rolled(a, b, 0.62, -0.3 + n * 0.12); }); void k;
    },
    roads({ s, now }) {
      day(0.3); hills(118, L, R, 0.8); g.fillStyle = '#141e3a'; g.fillRect(L, 117, R - L, 500); const V = [[50, 136, 0.34], [350, 132, 0.34], [206, 160, 0.4], [30, 228, 0.5], [372, 224, 0.5], [214, 268, 0.5], [-110, 180, 0.45], [520, 180, 0.45]], RD = [[0, 4], [1, 3], [2, 5], [3, 1], [4, 2], [5, 0], [6, 2], [7, 2]]; tufts(150, 110, now, 60);
      for (const [a, b] of RD) { const [x0, y0] = V[a], [x1, y1] = V[b]; g.beginPath(); g.moveTo(x0, y0 + 2); g.quadraticCurveTo((x0 + x1) / 2 + (y1 - y0) * 0.22, (y0 + y1) / 2 + 10, x1, y1 + 2); ink('120,104,96', 0.75, 5); g.beginPath(); g.moveTo(x0, y0 + 2); g.quadraticCurveTo((x0 + x1) / 2 + (y1 - y0) * 0.22, (y0 + y1) / 2 + 10, x1, y1 + 2); ink(GOLD, 0.35, 0.8); } V.slice().sort((a, b) => a[1] - b[1]).forEach(([x, y, k], n) => village(x, y, k, 0.6, now, n * 0.17));
      const C = [LAMP, '180,214,240', '214,200,240', '240,220,180', '190,226,206', LAMP, '226,196,206', '180,200,250']; RD.forEach(([a, b], r) => { const [x0, y0] = V[a], [x1, y1] = V[b], mx = (x0 + x1) / 2 + (y1 - y0) * 0.22, my = (y0 + y1) / 2 + 10; for (let m = 0; m < 6; m++) { const q = cl(0.08 + cl(s / 7) * 0.62 - m * 0.05 + (r % 3) * 0.05), u = 1 - q; light(u * u * x0 + 2 * u * q * mx + q * q * x1, u * u * y0 + 2 * u * q * my + q * q * y1 - 1, 3, C[r], q > 0 ? 1 : 0); } });
    },
    journey({ s, now }) {
      day(0.55); far(136, 0.9); hills(164, L - 60, R + 120, 1); g.fillStyle = '#16203c'; g.fillRect(L, 163, R - L, 500); tufts(178, 90, now); village(322, 160, 0.62, 0.7, now, 0.1); olive(60, 214, 1.1, now); olive(24, 232, 0.9, now); olive(366, 236, 1.1, now); const P = curve([-20, 270], [150, 286], [190, 196], [290, 166]); road(P, 34, 7); const t = 0.1 + ramp(s, 0, 7) * 0.5, [x, y] = P(t), k = lerp(1.15, 0.9, t); prints(P, t, JOSEPH, 1.1, 0.04, 0); prints((q) => { const [a, b] = P(q); return [a - 6, b + 6]; }, t, MARY, 1, 0.04, 0);
      one(x + 12 * k, y - 10, JOSEPH, 6.4 * k, 1, now); one(x - 14 * k, y - 8, MARY, 6.4 * k, 1, now); light(x - 13 * k, y + 5 * k, 3.1 * k, GOLD, 1); g.beginPath(); g.arc(x - 13 * k, y + 4 * k, 8.5 * k, -0.3, Math.PI + 0.3); ink(MARY, 1, 1.4); seg(x + 23 * k, y - 26 * k, x + 21 * k, y + 4, WOOD, 1, 2); haze(322, 134, 80, 50, 0.7 * ramp(s, 2, 6));
    },
    manger({ s, now, p, B }) {
      const c = p.come; room(now, { FY: 212 }); 
      // 楼上的客房挤满了人；下面是养牲口的地方
      box(L, 28, R - L, 50, '#232a4a'); { const q = g.createLinearGradient(0, 28, 0, 78); q.addColorStop(0, 'rgba(246,206,128,0.12)'); q.addColorStop(1, 'rgba(246,206,128,0.34)'); g.fillStyle = q; g.fillRect(L, 28, R - L, 50); } for (let c0 = -4; c0 < 9; c0++) { const x0 = c0 * 100 + 30; box(x0 - 4, 26, 8, 52, '#39425f', STONE, 0.9, 1); box(x0 + 40, 34, 12, 12, 'rgba(255,206,122,0.8)', STONE, 0.7, 0.9); mat(x0 + 50, 77, 40); jar(x0 + 90, 77, 15, 0.9); for (let n = 0; n < 9; n++) { const [a, b, d] = RND[n + 60 + (c0 + 4) * 9]; folk(x0 + 13 + n * 8.6 + (a - 0.5) * 6, 72 - (n % 3) * 7 - b * 5, 0.95, 2.4 + d * 1.5); } } box(L, 78, R - L, 8, '#5a4430', WOOD, 1, 1.4); for (let n = -10; n < 18; n++) { ell(n * 46 + 6, 91, 5, 5); fill('#4a3826'); ink(WOOD, 0.9, 0.9); } for (const e of [28, 372, -160, 560]) box(e - 6, 86, 12, 126, '#4a3826', WOOD, 0.95, 1.2);
      ox(330, 214, 1.02, 0.3); flip(66, 218, 1, () => sheep(0, 0, 0.95, now * 0.3)); lamb(26, 238, 0.85, 1, 1); hay(332, 252, 1.2); hay(40, 262, 1.1); haze(200, 200, 150, 90, 0.7 + 0.5 * p.born); lamp(130, 120, now, 1, 1.1); seg(131, 86, 131, 114, WOOD, 0.9, 1.2);
      trough(200, 246, 1.15); if (p.born > 0.02) { const k = p.born, y = lerp(196, 210, k); swaddled(202, y, lerp(0.7, 1.15, k), GOLD, now, k); for (let n = 0; n < 16; n++) { const t = Math.PI * (1.04 + (n / 15) * 0.92), r = n % 2 ? 58 : 70; seg(200 + Math.cos(t) * 48, 212 + Math.sin(t) * 38, 200 + Math.cos(t) * r, 212 + Math.sin(t) * (r - 10), GOLD, 0.85 * k, 1.4); } }
      one(122, 224, MARY, 8, 1, now); one(276, 222, JOSEPH, 8, 1, now); if (B.p.come) for (let n = 0; n < 4; n++) { const k = ramp(s, 0.2 + n * 0.3, 2.6 + n * 0.3), X = [92, 142, 250, 300][n]; herd(lerp(n < 2 ? -70 : 470, X, k), 254 - (n % 3 === 0 ? 4 : 0), now, 5, 1, n < 2 ? -1 : 1); }
    },
    field({ s, now, p }) {
      const A = p.angel; sky(1); moon(64, 40, 1 - A); hills(150, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 149, R - L, 500); village(344, 152, 0.34, 0.5, now, 0.3); tufts(168, 100, now); haze(210, 150, 330, 190, 1.1 * A); if (A > 0.02) for (let n = 0; n < 5; n++) { const r = ((now * 0.12 + n / 5) % 1); ell(226, 224, 40 + r * 300, 14 + r * 80); ink(HOLY, 0.75 * (1 - r) * A, 1.5); }
      for (const [x, y, d, u] of FLOCK) lamb(x, y, 0.5 + (y - 196) * 0.004, d, 1 + u, u > 0.5 && A < 0.4 ? 1 : 0); // 火堆
      fade(1 - A * 0.55, () => { haze(226, 230, 90, 50, 1, '236,140,72'); for (const e of [-0.4, 0.45]) at(226, 240, e, () => box(-17, -3, 34, 5, '#5a3a26', WOOD, 1, 1)); for (let n = 0; n < 6; n++) { const e = 214 + n * 5, h = (16 + (n % 3) * 6) * (1 + 0.15 * Math.sin(now * 7 + n * 2)); shape([[e - 5, 238], [e - 6, 238 - h * 0.5, e, 238 - h], [e + 6, 238 - h * 0.5, e + 5, 238]]); fill(n % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,140,72,0.95)'); } });
      const S = [[178, 226, -1], [274, 226, 1], [196, 254, -1], [262, 254, 1]]; S.forEach(([x, y, e], n) => { const j = A * Math.sin(now * 8 + n * 2) * 1.6, dx = A * e * 13; herd(x + dx + j, y, now, n === 1 && A < 0.3 ? 5.4 : lerp(n === 1 ? 5.4 : 3.6, 5.2, A), n === 1 ? 1 : lerp(0.6, 1, A), e); }); if (A < 0.3) rings(274, 226, 0.7, LAMP, 2, 11, now); // 轮到的那个醒着
      angel(226, 128, now, A, 1.25);
    },
    news({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 5); haze(200, 80, 320, 170, 0.8); hills(168, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 167, R - L, 500); angel(200, 62, now, 1, 1.05);
      const V = [[200, 190, 0.6, 0], [70, 186, 0.36, 1], [330, 186, 0.36, 1], [-60, 190, 0.4, 2], [460, 190, 0.4, 2]]; for (const [x, y, q, d] of V) village(x, y, q, 0.15 + ramp(s, 1 + d, 2.6 + d) * 0.9, now, 0.1); haze(200, 170, 90 * k, 50 * k, 1.2 * k); light(200, 184, 6.5, GOLD, ramp(s, 0.8, 2.2)); for (let n = 0; n < 18; n++) { const t = Math.PI * (1.03 + (n / 17) * 0.94); seg(200 + Math.cos(t) * 13, 184 + Math.sin(t) * 13, 200 + Math.cos(t) * (n % 2 ? 22 : 30), 184 + Math.sin(t) * (n % 2 ? 22 : 30), GOLD, ramp(s, 1, 2.6), 1.5); }
      for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n + 90], x = 200 + (a - 0.5) * 900, y = 206 + b * 62, w = ramp(s, 1.6 + Math.hypot(x - 200, y - 184) / 90, 2.6 + Math.hypot(x - 200, y - 184) / 90); folk(x, y - Math.abs(Math.sin(now * 3 + n)) * 3 * w, lerp(0.22, 1, w), 2.2 + c * 1.6); if (w > 0 && n % 2) ring(x, y, 7, GOLD, 0.6 * w, 1); }
    },
    token({ s, now }) {
      // 天使说的记号：光里看得见一个食槽，一个包着布的婴儿
      sky(1); hills(178, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 177, R - L, 500); tufts(196, 70, now); const k = ramp(s, 0.4, 3.4); angel(330, 50, now, 1, 0.85); haze(182, 126, 190 * k, 130 * k, 1.3 * k); for (let n = 0; n < 3; n++) { g.beginPath(); for (let m = 0; m <= 50; m++) { const t = (m / 50) * TAU, w = 1 + 0.03 * Math.sin(t * 7 + now + n); g.lineTo(182 + Math.cos(t) * (126 + n * 10) * w * k, 122 + Math.sin(t) * (74 + n * 7) * w * k); } g.closePath(); ink(HOLY, (0.6 - n * 0.18) * k, 1.3); }
      fade(k, () => { trough(182, 168, 1.4); swaddled(186, 122, 1.45, GOLD, now); for (let n = 0; n < 13; n++) { const t = Math.PI * (1.08 + (n / 12) * 0.84); seg(182 + Math.cos(t) * 66, 122 + Math.sin(t) * 40, 182 + Math.cos(t) * (n % 2 ? 78 : 90), 122 + Math.sin(t) * (n % 2 ? 48 : 56), GOLD, 0.9, 1.5); } }); [[70, 244, -1], [126, 256, -1], [188, 250, 1], [246, 256, 1]].forEach(([x, y, e]) => herd(x, y, now, 5.6, 1, e)); lamb(322, 256, 0.7, -1, 1); lamb(364, 246, 0.6, -1, 2);
    },
    host({ s, now }) {
      sky(1); haze(200, 30, 420, 200, 1.1 * ramp(s, 0, 2.4)); hills(206, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 205, R - L, 500); tufts(216, 50, now);
      for (let r = 5; r >= 0; r--) { const m = 15 + r * 2; for (let n = 0; n < m; n++) { const [a, b, c] = RND[r * 27 + n], k = ramp(s, 0.3 + r * 0.45 + a * 0.5, 1.4 + r * 0.45 + a * 0.5), x = 200 + (n - (m - 1) / 2) * (40 - r * 1.4) + (a - 0.5) * 30, y = 162 - r * 32 - Math.cos((x - 200) / 260) * 16 + (b - 0.5) * 24 + (1 - k) * -26, w = 0.5 + 0.5 * Math.sin(now * 2 - r * 0.9 + n * 0.3), q = (5.6 - r * 0.5) * (0.65 + c * 0.6); if (k <= 0) continue; for (let e = 0; e < 8; e++) { const t = (e / 8) * TAU + 0.2; seg(x + Math.cos(t) * (q + 3), y + Math.sin(t) * (q + 3), x + Math.cos(t) * (q + 6 + w * 4), y + Math.sin(t) * (q + 6 + w * 4), HOLY, 0.65 * k, 1); } light(x, y, q, HOLY, k); } }
      { const q = ramp(s, 3.4, 6); g.fillStyle = `rgba(255,236,186,${0.16 * q})`; g.fillRect(L, 205, R - L, 300); for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 200], u = (now * 0.12 + b) % 1; light(200 + (a - 0.5) * 760, 190 + u * 60, 1.4, HOLY, q * Math.sin(Math.PI * u)); } } [[110, 240, -1], [160, 250, -1], [222, 248, 1], [276, 240, 1]].forEach(([x, y, e]) => herd(x, y, now, 5, 1, e)); lamb(52, 252, 0.6, 1, 1); lamb(334, 252, 0.6, -1, 2); lamb(368, 240, 0.5, -1, 2); lamb(16, 240, 0.5, 1, 1);
    },
    depart({ s, now }) {
      sky(1); const k = ramp(s, 0, 4.4); haze(110, lerp(40, -80, k), 260, 150, 1 - 0.6 * k); for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 10], x = 110 + (a - 0.5) * lerp(240, 170, k), y = lerp(40 + b * 90, 2 + b * 54, k); light(x, y, lerp(4.4, 1.7, k), HOLY, 1 - 0.3 * k); for (let e = 0; e < 8; e++) { const t = (e / 8) * TAU + a; seg(x + Math.cos(t) * 6, y + Math.sin(t) * 6, x + Math.cos(t) * lerp(10, 7, k), y + Math.sin(t) * lerp(10, 7, k), HOLY, 0.7 * (1 - k * 0.5), 1); } }
      hills(166, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 165, R - L, 500); village(318, 178, 0.6, 0.8, now, 0.3); tufts(184, 80, now); haze(318, 160, 90, 50, 0.9 * k); light(312, 172, 4, GOLD, ramp(s, 2, 4)); const P = curve([-30, 262], [150, 284], [190, 196], [296, 184]); road(P, 26, 8); for (const [x, y, d] of [[24, 216, 1], [58, 206, -1], [92, 220, 1], [40, 236, 1], [126, 210, -1]]) lamb(x, y, 0.6, d, 1, 1);
      const t = ramp(s, 1.4, 7) * 0.74 + 0.1; for (let n = 0; n < 4; n++) { const q = t - n * 0.075; if (q < 0) continue; const [x, y] = P(q); prints(P, q, LAMP, 0.9, 0.06, Math.max(0, q - 0.2)); herd(x, y - 7 + (n % 2) * 5, now, 4.6, 1, 1); for (let m = 0; m < 3; m++) seg(x - 11 - m * 3, y - 11 + m * 5, x - 22 - m * 3, y - 9 + m * 5, LAMP, 0.6 * (1 - ramp(s, 6, 7)), 1.1); }
    },
    tell({ s, now }) {
      // 天刚亮的街上，牧人边走边说，一扇扇窗亮了
      day(0.4 + 0.3 * ramp(s, 0, 5)); far(150, 0.8); ground(196, '#1d2542'); for (const [x, y, k, st, n] of [[-120, 200, 1.2, 0, 3], [36, 200, 1.12, 0, 0], [170, 196, 0.98, 0, 1], [300, 200, 1.16, 0, 2], [440, 200, 1.1, 0, 3], [580, 200, 1.2, 0, 4]]) house(x, y, k, now, { lit: ramp(s, 0.6 + n * 0.8, 1.8 + n * 0.8), stair: st, up: n % 2 }); const X = [60, 150, 236, 322];
      X.forEach((x0, n) => { const x = x0 + ramp(s, 0, 6) * 18, y = 236 + (n % 2) * 12; herd(x, y, now, 5.6, 1, 1); say(x, y, -1.2 + (n % 2) * -0.8, now + n, GOLD, ramp(s, 0.6 + n * 0.5, 1.6 + n * 0.5), 34, 11, 0.55); }); for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 30], x = -60 + n * 24 + (a - 0.5) * 12, k = ramp(s, 1 + c * 3, 2.4 + c * 3), y = lerp(200, 212 + b * 8, k); if (X.some((q) => Math.abs(q + 18 - x) < 13)) continue; folk(x, y, k, 3.6); for (let m = 0; m < 5; m++) { const t = Math.PI * (1.15 + m * 0.175); seg(x + Math.cos(t) * 7, y + Math.sin(t) * 7, x + Math.cos(t) * 11, y + Math.sin(t) * 11, LAMP, 0.8 * ramp(k, 0.7, 1), 1); } }
    },
    ponder({ s, now }) {
      room(now, {}); haze(200, 170, 190, 130, 0.7, MARY); trough(330, 250, 0.92); swaddled(332, 222, 0.92, GOLD, now); mat(196, 262, 64);
      // 听见的、看见的，一样样收进她心里：天使的光、牧人的杖、食槽、星夜里的羊
      const x = 196, y = 188, I = [[0, 0], [1, 1], [2, 2], [3, 3]]; one(x, y, MARY, 13, 1, now); for (let n = 0; n < 3; n++) { ring(x, y, 27 + n * 9 + Math.sin(now * 1.2 + n) * 1.4, MARY, 0.85 - n * 0.22, 1.5); } I.forEach(([, n]) => { const k = ramp(s, 0.4 + n * 1.1, 3.4 + n * 1.1), a = -2.5 + n * 0.72 + now * 0.05 * (1 - k), r = lerp(150, 66, k), px = x + Math.cos(a) * r * 1.15, py = y + Math.sin(a) * r * 0.95, q = lerp(1, 0.75, k); haze(px, py, 34, 28, 0.9); at(px, py, 0, () => { g.scale(q, q); if (n === 0) angel(0, 0, now, 0.9, 0.42); if (n === 1) herd(-3, 2, now, 5); if (n === 2) trough(0, 12, 0.42); if (n === 3) sheep(0, 12, 0.6, 0); }); for (let m = 0; m < 4; m++) { const u = (now * 0.3 + m / 4) % 1; light(lerp(px, x, 0.25 + u * 0.6), lerp(py, y, 0.25 + u * 0.6), 1.7, GOLD, k * Math.sin(Math.PI * u)); } });
    },
    back({ s, now }) {
      day(0.6); far(150, 0.9); ground(156, '#1c2542'); village(52, 172, 0.5, 0.3, now, 0.3); tufts(172, 90, now); const P = curve([80, 186], [190, 196], [170, 266], [430, 246]); road(P, 9, 30); const t = 0.12 + ramp(s, 0, 6) * 0.62; for (let n = 3; n >= 0; n--) { const q = t - n * 0.1; if (q < 0) continue; const [x, y] = P(q), k = lerp(0.7, 1.2, q); herd(x, y - 8 * k - Math.abs(Math.sin(now * 3 + n)) * 3, now, 5.2 * k, 1, 1); for (let m = 0; m < 5; m++) { const u = (now * 0.18 + m / 5 + n * 0.13) % 1; light(x + Math.sin(u * 6 + m * 2.3 + n * 1.7) * 20, y - 20 - u * (90 + m * 12), lerp(2.4, 1.2, u), GOLD, Math.sin(Math.PI * u)); } } prints(P, t - 0.02, LAMP, 1);
      haze(200, -30, 340, 130, 0.9 * ramp(s, 1.4, 5)); for (const [x, y, d] of [[350, 262, -1], [386, 246, -1], [308, 214, -1], [352, 214, -1], [424, 256, -1], [470, 240, -1]]) lamb(x, y, 0.72, d, now * 0.4 + x);
    },
    named({ s, now }) {
      room(now, { win: 330, view: () => { sky(1); village(330, 124, 0.24, 0.6, now); } }); const k = cl((s - 0.4) / 3.6) * 8; for (let n = 0; n < 8; n++) { const q = cl(k - n); seg(58 + n * 13, 96, 56 + n * 13, lerp(96, 120, q), n === 7 ? GOLD : STONE, q > 0 ? 1 : 0, n === 7 ? 3.2 : 2.4); } // 墙上记着：满了八天
      mat(200, 252, 66); haze(200, 218, 160, 80, 1); swaddled(202, 224, 1.4, GOLD, now); one(112, 224, MARY, 8.4, 1, now); one(292, 226, JOSEPH, 8.4, 1, now);
      const w = ramp(s, 3.4, 5.6); say(124, 220, 0.05, now, MARY, w, 26, 12, 0.5); say(280, 222, Math.PI, now, JOSEPH, w, 26, 12, 0.5); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, r = n % 2 ? 1.18 : 1.36; seg(200 + Math.cos(t) * 62, 222 + Math.sin(t) * 34, 200 + Math.cos(t) * 62 * r, 222 + Math.sin(t) * 34 * r, GOLD, w, 1.6); } fade(w * 0.8, () => angel(200, 122, now, 0.8, 0.6)); // 天使早就说过的那个名字
    },
    upto({ s, now, B }) {
      day(0.6); far(140, 0.7); ground(170, '#1c2542'); jerusalem(256, 192, 0.8, now); olive(28, 214, 1.1, now); olive(62, 206, 0.8, now); tufts(204, 66, now); const P = curve([-30, 268], [110, 292], [250, 268], [256, 196]); road(P, 34, 14); const t = 0.14 + ramp(s, 0, 6.6) * 0.56, [x, y] = P(t); prints(P, t, JOSEPH, 1.1, 0.045); carry(x - 8, y - 12, MARY, now, 1.1); one(x + 38, y - 14, JOSEPH, 7, 1, now); void B;
    },
    doves({ s, now }) {
      yard(now, 0.45, 0.4); altar(334, 218, 0.7, now, 1); const k = ramp(s, 0.2, 2.4); haze(176, 226, 150, 60, 0.9); at(lerp(120, 170, k), 262, 0, () => { g.scale(0.8, 0.8); // 柳条笼里一对斑鸠
        ell(0, 0, 62, 11); fill('#4a3826'); ink(WOOD, 1, 1.4); dove(-24, -4, 0.82, 1, now); dove(26, -4, 0.82, -1, now + 2); for (let n = -5; n <= 5; n++) { shape([[n * 11.6, 0], [n * 12.4, -46, n * 2.4, -64]]); ink('226,184,124', 0.75, 1.2); } for (const q of [-20, -42]) { ell(0, q, lerp(62, 40, -q / 60) + 4, 8, 0, 0, Math.PI); ink('226,184,124', 0.75, 1.2); } ell(0, -2, 62, 11, 0, 0, Math.PI); ink('226,184,124', 1, 3); g.beginPath(); g.arc(0, -69, 7, 0, TAU); ink('226,184,124', 1, 2); });
      carry(lerp(-60, 48, k), 226, MARY, now, 1.1); one(lerp(-30, 90, k), 244, JOSEPH, 7.4, 1, now);
    },
    wait({ s, now }) {
      // 一天又一天：院子里天亮了又黑，他还坐在柱子底下等
      const T = cl(s / 7) * 4, w = 0.5 - 0.5 * Math.cos(T * TAU), end = ramp(s, 6, 7.4); yard(now, 0.06 + 0.55 * w * (1 - end) + 0.12 * end, 0.1); for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 70], x = L + ((a * 1240 + s * (40 + c * 60)) % 1240), y = 208 + b * 20; if (Math.abs(x - 200) > 26) folk(x, y, 0.55, 2.8); }
      box(136, 214, 18, 26, '#39425f', STONE, 0.95, 1.2); box(246, 214, 18, 26, '#39425f', STONE, 0.95, 1.2); box(122, 206, 156, 11, '#4a5170', STONE, 1, 1.2); const x = 200, y = 193; one(x, y, SIM, 9.5, 1, now); rings(x, y, 1, SIM, 2, 17, now); haze(x, y - 26, 80, 70, 0.95); for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 5], q = (now * 0.13 + b) % 1; light(x + (a - 0.5) * 60 * (1 - q * 0.5), 104 + q * 78, 1.4 + c, HOLY, Math.sin(Math.PI * q)); } // 圣灵在他身上
      const gz = lerp(0, 1, end); light(lerp(-60, 34, gz), 236, 5, GOLD, gz); haze(34, 236, 70 * gz, 40 * gz, gz); 
    },
    enter({ s, now }) {
      yard(now, 0.5, 0.45); altar(334, 214, 0.55, now, 1); const k = ramp(s, 0.2, 5.4), sx = lerp(384, 232, k), sy = lerp(232, 236, k); for (let n = 0; n < 9; n++) { const q = (now * 0.3 + n / 9) % 1; light(sx - 14 - q * 46, sy - 26 + Math.sin(q * 6 + n) * 5, 1.9, HOLY, Math.sin(Math.PI * q)); } haze(sx - 30, sy - 24, 50, 30, 0.8); one(sx, sy, SIM, 8, 1, now); prints((q) => [lerp(400, sx + 12, q), sy + 12], 1, SIM, 1.1, 0.12);
      const mx = lerp(6, 134, k); prints((q) => [lerp(-20, mx - 10, q), 250], 1, MARY, 1, 0.12); carry(mx, 234, MARY, now, 1.15); one(mx - 34, 240, JOSEPH, 7, 1, now); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 90], x = L + a * 1240, y = 206 + b * 12; if (x > 120 && x < 260) continue; folk(x, y, 0.75, 2.6); }
    },
    hold({ s, now, p }) {
      const k = p.lit * ramp(s, 0.4, 5); sky(1); haze(200, 170, lerp(90, 420, k), lerp(70, 260, k), 1.15); hills(154, L, R, 0.8); g.fillStyle = '#121c38'; g.fillRect(L, 153, R - L, 500); for (let n = 0; n < 48; n++) { const t = (n / 48) * TAU, r0 = 74 + (n % 3) * 6, r1 = r0 + lerp(0, 70 + (n % 4) * 40, k); seg(200 + Math.cos(t) * r0, 200 + Math.sin(t) * r0 * 0.7, 200 + Math.cos(t) * r1, 200 + Math.sin(t) * r1 * 0.7, n % 2 ? GOLD : HOLY, 0.5 * k, 1.2); }
      // 怀里的孩子，光一直照到远处各样的人那里
      const C = ['240,176,120', '150,214,200', '214,170,226', '240,220,150', '150,190,240', '226,160,170', '180,220,150']; for (let n = 0; n < 76; n++) { const [a, b, c] = RND[n + 110], e = n % 2 ? 1 : -1, x = 200 + e * (104 + a * 440), y = 168 + b * 92, w = ramp(s, 1.2 + Math.abs(x - 200) / 90, 2.4 + Math.abs(x - 200) / 90) * p.lit; light(x, y, 2.6 + c * 1.6, C[n % 7], lerp(0.16, 1, w)); }
      const x = 200, y = 184; one(x, y, SIM, 15, 1, now); swaddled(x + 6, y + 36, 1.35, GOLD, now); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, y + 20, 56 + n * 7, 0.12 + n * 0.06, Math.PI - 0.12 - n * 0.06); ink(SIM, 0.95 - n * 0.25, 2); } one(98, 240, MARY, 7.4, 1, now); one(306, 240, JOSEPH, 7.4, 1, now);
    },
    fall({ s, now }) {
      sky(1); ground(176, '#17203c'); const k = ramp(s, 0.8, 4.4); haze(200, 160, 160, 120, 1); // 中间立着这孩子；一边的人绊倒下去，一边的人站起来
      quad([[166, 226], [172, 204], [228, 204], [234, 226]], '#4a5170', STONE, 1, 1.5); swaddled(202, 190, 1, GOLD, now); for (let n = 0; n < 16; n++) { const t = Math.PI * (1.06 + (n / 15) * 0.88); seg(200 + Math.cos(t) * 46, 190 + Math.sin(t) * 40, 200 + Math.cos(t) * (n % 2 ? 58 : 72), 190 + Math.sin(t) * (n % 2 ? 52 : 66), GOLD, 0.9, 1.5); }
      for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 20], q = ramp(s, 0.8 + a * 2.2, 2.4 + a * 2.2), x = 146 - (n % 5) * 27 - b * 20, y1 = 234 + Math.floor(n / 5) * 13 + a * 9; const y = lerp(136 + Math.floor(n / 5) * 14 + b * 10, y1, q * q); light(x, y, lerp(4.6, 3.2, q), '150,160,196', lerp(1, 0.4, q)); if (q > 0.02) for (let m = 1; m < 5; m++) seg(x, y - m * 10 * q, x, y - m * 10 * q - 5, '150,160,196', 0.6 - m * 0.12, 1.2); }
      for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 50], q = ramp(s, 1.4 + a * 2.4, 3.4 + a * 2.4), x = 256 + (n % 5) * 27 + b * 20, y0 = 236 + Math.floor(n / 5) * 14, y = lerp(y0, 132 + Math.floor(n / 5) * 15 + a * 13, q); light(x, y, lerp(3, 5, q), q > 0.5 ? '255,226,158' : LAMP, lerp(0.4, 1, q)); if (q > 0.02) for (let m = 1; m < 5; m++) seg(x, y + 6 + m * 10 * q, x, y + 1 + m * 10 * q, GOLD, 0.7 - m * 0.13, 1.2); }
      for (let n = 0; n < 7; n++) { const e = -90 - n * 30; light(200 + e * 0.9, 268 - (n % 2) * 5, 3, FOE, k); say(200 + e * 0.9, 268 - (n % 2) * 5, -0.9, now + n, FOE, k * 0.8, 18, 6, 0.4); } // 反对的声音
    },
    sword({ s, now }) {
      sky(1); ground(206, '#151d38'); const k = ramp(s, 0.6, 3), x = 200, y = 176; haze(x, y, 170, 110, 0.8, MARY); one(x, y, MARY, 15, 1, now); for (let n = 0; n < 3; n++) ring(x, y, 28 + n * 9, MARY, 0.7 - n * 0.2, 1.4);
      // 一把铁剑，从上面落下来，停在她心口
      at(x, lerp(-60, y - 6, k), 0, () => { path([[-7, -96], [-8, -30], [0, 0], [8, -30], [7, -96]]); g.closePath(); fill('#8f9cbe'); ink('240,246,255', 1, 1.6); seg(0, -94, 0, -14, '240,246,255', 0.8, 1.1); box(-19, -103, 38, 7, '#8a6c38', GOLD, 1, 1.2); box(-4.5, -128, 9, 25, '#5a3a2a', GOLD, 1, 1.1); ell(0, -132, 7, 6); fill('#8a6c38'); ink(GOLD, 1, 1.1); }); if (k > 0.95) for (let n = 0; n < 9; n++) { const t = Math.PI * (0.08 + (n / 8) * 0.84); path([[x + Math.cos(t) * 17, y + Math.sin(t) * 17], [x + Math.cos(t + 0.09) * 26, y + Math.sin(t + 0.09) * 26], [x + Math.cos(t) * 36, y + Math.sin(t) * 36]]); ink('255,220,232', 0.9, 1.4); }
      // 许多人心里藏着的颜色，都露出来
      const C = [FOE, GOLD, KING, '150,214,200', '240,176,120', LAMP]; for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 140], e = n % 2 ? 1 : -1, X = 200 + e * (70 + Math.floor(n / 2) * 32 + a * 10), Y = 226 + b * 34, q = ramp(s, 3.2 + a * 2.2, 4.6 + a * 2.2); light(X, Y, 5, '120,130,166', 1 - q); if (q > 0) { light(X, Y, 5, C[n % 6], q); for (let m = 0; m < 7; m++) { const t = (m / 7) * TAU + a; seg(X + Math.cos(t) * 8, Y + Math.sin(t) * 8, X + Math.cos(t) * (8 + 5 * q), Y + Math.sin(t) * (8 + 5 * q), C[n % 6], q, 1.2); } } }
    },
    anna({ s, now }) {
      // 天黑天亮又天黑，她一直在殿院里；灯一直没有灭
      const T = cl(s / 7.4) * 3, w = 0.5 - 0.5 * Math.cos(T * TAU); yard(now, 0.05 + 0.6 * w, 0.4); { const a = (T % 1) * Math.PI * 1.0, sx = lerp(-20, 420, T % 1), sy = 90 - Math.sin(a) * 60; if (T < 2.99) { haze(sx, sy, 60, 60, w); light(sx, sy, 8, '255,226,158', w); } } altar(58, 214, 0.6, now, 1); const x = 226, y = 232; 
      haze(x, y, 130, 60, 0.9); lamp(182, 250, now, 1, 1.2); mat(x + 6, 264, 48); one(x, y, ANNA, 9.5, 1, now); rings(x, y, 1, ANNA, 2, 17, now); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n], q = (now * (0.1 + c * 0.05) + b) % 1; light(x + (a - 0.5) * lerp(20, 70, q) + Math.sin(q * 6 + n) * 5, y - 14 - q * 120, lerp(2.6, 1.2, q), ANNA, Math.sin(Math.PI * q)); } // 日夜的祈求往上去
      at(318, 250, 0, () => { ell(0, 0, 15, 4.6); fill('#4a3826'); ink(WOOD, 1, 1.2); ell(0, -1.4, 10, 2.6); fill('#1a1420'); jar(30, 4, 26, 0.95); }); // 空着的盘子：禁食
    },
    thanks({ s, now }) {
      yard(now, 0.45, 0.5); const k = ramp(s, 0.2, 2.2), ax = lerp(330, 236, k); haze(170, 226, 170, 70, 1); carry(126, 222, MARY, now, 1.2); one(88, 232, JOSEPH, 7.4, 1, now); one(148, 254, SIM, 7, 1, now); one(ax, 224, ANNA, 9.5, 1, now); prints((q) => [lerp(360, ax + 14, q), 240], 1, ANNA, 1.1, 0.12); for (let n = 0; n < 9; n++) { const [a, b] = RND[n], q = (now * 0.16 + b) % 1; light(ax + (a - 0.5) * 40, 208 - q * 100, 2, ANNA, k * Math.sin(Math.PI * q)); } say(ax, 224, 0.35, now, ANNA, k, 60, 14, 0.5);
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 180], x = 270 + a * 170, y = 214 + b * 54, q = ramp(s, 2 + a * 2, 3.4 + a * 2); folk(x + (1 - q) * 14, y, lerp(0.35, 1, q), 3 + c); ring(x + (1 - q) * 14, y, 7.4, GOLD, 0.75 * q, 1); }
    },
    down({ s, now, B }) {
      const G = B.grown; day(G ? 0.7 : 0.55); far(132, 0.8); hills(160, L - 80, R + 80, 1); g.fillStyle = '#16203c'; g.fillRect(L, 159, R - L, 500); jerusalem(48, 150, 0.27, now); tufts(180, 90, now); const P = curve([52, 154], [40, 236], [170, 290], [318, 214]); road(P, 7, 18); village(334, 214, 0.86, 0.6, now, 0.2); olive(384, 238, 0.9, now); const t = 0.2 + ramp(s, 0, 6.4) * 0.56, [x, y] = P(t), k = lerp(0.7, 1.1, t); prints(P, t, JOSEPH, k, 0.045); if (G) { one(x + 24 * k, y - 12, JOSEPH, 6.6 * k, 1, now); one(x - 24 * k, y - 12, MARY, 6.6 * k, 1, now); one(x, y - 9, GOLD, 6 * k, 1, now); rings(x, y - 9, 0.7, GOLD, 2, 11, now); } else { carry(x - 10, y - 12, MARY, now, k); one(x + 34 * k, y - 14, JOSEPH, 6.8 * k, 1, now); }
    },
    grow({ s, now }) {
      // 门边一点光一年一年大起来；门前的小橄榄树也长高了
      const T = cl(s / 7), k = T; day(0.3 + 0.25 * Math.sin(T * Math.PI)); far(150, 0.8); village(330, 166, 0.5, 0.6, now, 0.2); ground(168, '#1c2542'); tufts(190, 80, now); house(92, 214, 1.5, now, { stair: 0 }); one(34, 236, JOSEPH, 7.4, 1, now); one(66, 246, MARY, 7.4, 1, now); olive(334, 236, lerp(0.35, 1.8, k), now); const n = 6, P = (q) => [lerp(122, 250, q), 244 - Math.sin(q * Math.PI) * 8];
      for (let m = 0; m < n; m++) { const q = m / (n - 1); if (q <= T + 0.01) { const [x, y] = P(q); ring(x, y, lerp(3, 10, q) + 2.4, GOLD, 0.65, 1.1); light(x, y, lerp(2.6, 9, q) * 0.62, GOLD, 0.35); } } const [x, y] = P(T); haze(x, y - 20, lerp(40, 130, T), lerp(40, 110, T), 1); light(x, y, lerp(3, 11, T), GOLD, 1); for (let m = 0; m < 16; m++) { const [a, b, c] = RND[m + 9], q = (now * 0.13 + b) % 1; light(x + (a - 0.5) * 70, y - 120 + q * 104, 1.4 + c, HOLY, T * Math.sin(Math.PI * q)); }
    },
    pass({ s, now }) {
      sky(1); moon(64, 46, 1); far(140, 0.7); ground(172, '#17203c'); jerusalem(214, 190, 0.92, now); tufts(206, 60, now, 40); for (const [n, P] of [[0, curve([-120, 262], [40, 280], [180, 262], [212, 196])], [1, curve([520, 264], [360, 286], [250, 262], [216, 196])]]) { road(P, 32, 13); band(P, 0.3 + ramp(s, 0, 7) * 0.66, 15, now, 20 + n * 40, 20); } const P = curve([-120, 262], [40, 280], [180, 262], [212, 196]), [x, y] = P(0.24 + ramp(s, 0, 7) * 0.42); one(x + 13, y - 8, JOSEPH, 6.4, 1, now); one(x - 13, y - 8, MARY, 6.4, 1, now); one(x, y - 1, GOLD, 4.6, 1, now); lamb(330, 262, 0.62, -1, now * 2); lamb(292, 268, 0.56, -1, now * 2 + 1);
    },
    stay({ s, now }) {
      day(0.55); far(130, 0.7); ground(166, '#1c2542'); jerusalem(110, 186, 0.86, now); tufts(200, 70, now, 40); olive(372, 214, 1, now); const P = curve([110, 190], [130, 262], [260, 282], [480, 238]); road(P, 14, 34); const t = ramp(s, 0, 7); band(P, 0.24 + t * 0.7, 20, now, 60, 22); const [x, y] = P(0.16 + t * 0.56); one(x + 11, y - 9, JOSEPH, 6.6, 1, now); one(x - 13, y - 5, MARY, 6.6, 1, now);
      // 少年还在城里最高的那座殿那边
      const q = ramp(s, 1.4, 3.6); haze(110, 104, 80 * q, 60 * q, 1.2); light(110, 108, lerp(4, 7, q), GOLD, 1); rings(110, 108, q, GOLD, 3, 13, now);
    },
    seek({ s, now }) {
      // 走了一天，天黑扎营：一堆火一堆火地找过去，都没有他
      sky(1); hills(150, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 149, R - L, 500); tufts(164, 100, now); const F = [[60, 196], [166, 180], [286, 194], [346, 240], [210, 246], [84, 254], [-70, 230], [480, 210]]; F.forEach(([x, y], n) => { haze(x, y, 46, 26, 0.95, '236,140,72'); for (let m = 0; m < 7; m++) { const t = (m / 7) * TAU + 0.5; folk(x + Math.cos(t) * 27, y + Math.sin(t) * 12 + 2, 0.95, 3); } for (let m = 0; m < 3; m++) { const e = x - 4 + m * 4, h = (13 + (m % 2) * 8) * (1 + 0.15 * Math.sin(now * 7 + m * 2 + n)); shape([[e - 3.4, y], [e - 4, y - h * 0.5, e, y - h], [e + 4, y - h * 0.5, e + 3.4, y]]); fill(m % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,140,72,0.95)'); } });
      const W = [[-30, 226], [84, 218], [166, 202], [262, 214], [312, 246], [236, 266], [126, 256]], T = cl(s / 6.4) * (W.length - 1), m = Math.min(W.length - 2, Math.floor(T)), q = ramp(T - m, 0.2, 1), x = lerp(W[m][0], W[m + 1][0], q), y = lerp(W[m][1], W[m + 1][1], q); for (let n = 0; n <= m; n++) for (let u = 0; u < 1; u += 0.14) { if (n + u > T) break; ell(lerp(W[n][0], W[n + 1][0], u), lerp(W[n][1], W[n + 1][1], u) + 6, 2.2, 1.3); fill(`rgba(${MARY},0.8)`); } one(x - 8, y, MARY, 7, 1, now); one(x + 10, y + 3, JOSEPH, 7, 1, now); say(x + 10, y, -0.4, now, JOSEPH, 1, 26, 11, 0.5); say(x - 8, y, Math.PI + 0.4, now + 1, MARY, 1, 26, 11, 0.5); g.setLineDash([3.4, 3.6]); ring(x + 1, y + 13, 5, GOLD, 1, 1.5); g.setLineDash([]); // 他们中间空着的那个位子
    },
    again({ s, now }) {
      sky(0.9); K.dawn(0.35 * ramp(s, 2, 6.4)); far(136, 0.8); ground(170, '#18213d'); jerusalem(288, 188, 0.7, now, { lit: 1 }); olive(40, 206, 1, now); olive(84, 200, 0.7, now); tufts(200, 70, now); const P = curve([-40, 270], [130, 290], [250, 262], [288, 192]); road(P, 34, 12); const t = 0.12 + ramp(s, 0, 6) * 0.68, [x, y] = P(t); prints(P, t, MARY, 1.2, 0.03); one(x + 13, y - 12, MARY, 7, 1, now); one(x - 13, y - 9, JOSEPH, 7, 1, now); for (let n = 0; n < 6; n++) seg(x - 26 - n * 3, y - 22 + n * 5, x - 50 - n * 6, y - 18 + n * 6, n % 2 ? MARY : JOSEPH, 0.8 * (1 - ramp(s, 5.4, 6.4)), 1.3);
    },
    learn({ s, now, p }) {
      const z = lerp(1, 1.28, p.z); g.save(); g.translate(lerp(0, 200 - 176 * z, p.z), lerp(0, 160 - 196 * z, p.z)); g.scale(z, z); porch(now); haze(200, 214, 190, 70, 1); mat(200, 254, 96);
      const N = 9; for (let n = 0; n < N; n++) { const t = Math.PI * (0.94 + (n / (N - 1)) * 1.12), x = 200 + Math.cos(t) * 112, y = 226 + Math.sin(t) * 36; one(x, y, TEACH, 6.4, 1, now); const turn = (now * 0.5 + n * 0.37) % 2; if (turn < 1) say(x, y, Math.atan2(224 - y, 200 - x), now + n, TEACH, Math.sin(Math.PI * turn) * (1 - p.mom * 0.8), 24, 10, 0.4); else for (let m = 0; m < 5; m++) { const a = Math.PI * (1.15 + m * 0.175); seg(x + Math.cos(a) * 10, y + Math.sin(a) * 10, x + Math.cos(a) * 15, y + Math.sin(a) * 15, TEACH, 0.8 * Math.sin(Math.PI * (turn - 1)), 1.1); } }
      hide(200, 256, 74, 22); const x = 200, y = 218; one(x, y, GOLD, 8.4, 1, now); for (const a of [-0.35, -1.57, -2.8]) say(x, y, a, now + a, GOLD, 1 - p.mom * 0.6, 44, 14, 0.42); rings(x, y, 0.7, GOLD, 1, 14, now); if (p.mom > 0.01) { const k = p.mom; one(lerp(-40, 116, k), 256, MARY, 7.8, k, now); one(lerp(-70, 86, k), 246, JOSEPH, 7.8, k, now); prints((q) => [lerp(-60, 78, q), 264], k, MARY, 1.1, 0.08); say(lerp(-40, 116, k), 254, -0.35, now, MARY, k, 40, 12, 0.45); } g.restore();
    },
    father({ s, now }) {
      // 他父的家：整座殿亮起来，光和他是同一个颜色
      const k = ramp(s, 0.4, 4.4); sky(1 - 0.4 * k); haze(200, 90, 300 * k + 60, 200 * k + 60, 1.1); far(150); ground(156, '#1d2643'); colonnade(L, 70, 172, 64); colonnade(330, R, 172, 64); temple(200, 200, 1.12, now, { door: k, glow: 0.6 + k }); { const q = g.createLinearGradient(0, 178, 0, 262); q.addColorStop(0, `rgba(255,226,158,${0.8 * k})`); q.addColorStop(1, 'rgba(255,226,158,0)'); path([[182, 200], [218, 200], [276, 268], [124, 268]]); g.closePath(); fill(q); } for (let n = 0; n < 26; n++) { const t = Math.PI * (1 + n / 25), r = 128; seg(200 + Math.cos(t) * r, 112 + Math.sin(t) * r * 0.86, 200 + Math.cos(t) * (r + (n % 2 ? 14 : 26) * k), 112 + Math.sin(t) * (r + (n % 2 ? 14 : 26) * k) * 0.86, GOLD, 0.85 * k, 1.4); }
      one(200, 232, GOLD, 9, 1, now); rings(200, 232, 1, GOLD, 3, 15, now); one(112, 250, MARY, 7.4, 1, now); one(80, 242, JOSEPH, 7.4, 1, now); for (const [x, y] of [[290, 240], [316, 252], [342, 240], [366, 254]]) one(x, y, TEACH, 5.6, 1, now);
    },
    tall({ s, now }) {
      // 一年一年往上走，越走越大；上面的光、四周的人都靠近他
      const T = cl(s / 7.2); day(0.55); haze(200, -20, 340, 170, 0.5 + 0.8 * T); far(166, 0.8); village(48, 196, 0.62, 0.6, now, 0.2); const G = (x) => 236 - 84 / (1 + ((x - 214) / 82) ** 2), pts = []; for (let x = L; x <= R; x += 8) pts.push([x, G(x)]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill('#1e2846'); path(pts); ink(GOLD, 0.8, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 9 + n * n])); ink(PALE, 0.16, 0.7); } tufts(238, 40, now, 50);
      const X = (q) => lerp(74, 214, q), Y = (q) => G(X(q)) - lerp(5, 16, q); prints((q) => [X(q), G(X(q)) + 5], T, GOLD, 1.1, 0.05); for (let m = 0; m < 5; m++) { const q = m / 5; if (q < T - 0.04) { ring(X(q), Y(q), lerp(4, 11, q), GOLD, 0.75, 1.3); light(X(q), Y(q), lerp(2.4, 6, q), GOLD, 0.35); } } const x = X(T), y = Y(T), r = lerp(3, 12, T); haze(x, y, lerp(30, 120, T), lerp(30, 100, T), 1); light(x, y, r, GOLD, 1); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU, e = n % 2 ? 1.9 : 2.5; seg(x + Math.cos(t) * r * 1.45, y + Math.sin(t) * r * 1.45, x + Math.cos(t) * r * e, y + Math.sin(t) * r * e, GOLD, 0.9 * T, 1.4); } for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 9], q = (now * 0.13 + b) % 1; light(x + (a - 0.5) * 90, y - 130 + q * 112, 1.4 + c, HOLY, T * Math.sin(Math.PI * q)); }
      one(112, 252, MARY, 6.8, 1, now); one(138, 246, JOSEPH, 6.8, 1, now); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 60], k = ramp(s, 1 + c * 3, 4 + c * 3), x1 = 158 + (n % 12) * 15 + b * 16, y1 = 220 + Math.floor(n / 12) * 20 + a * 20; folk(lerp(x1 + (x1 < 230 ? -260 : 220), x1, k), y1, k, 3 + a * 1.2); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
