// 《历代志上》第 14 章故事版的画面：香柏木的房子，两次打非利士人，香脂树梢上的脚步声。
// 光照《撒母耳记下》第 5 章：大卫 = 金加窄金额带，推罗人 = 海蓝，石匠木匠 = 石白，非利士人 = 红，以色列人 = 蓝白，孩子 = 后代的淡金，别国 = 杂色。
// 上帝不画样子，只有从上面来的金光；树梢上的脚步画成一排排往前压下去的光。非利士人的神像画成石头立柱，烧的时候只见火。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, FOE, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const TYRE = '110,176,226', MASON = '226,226,236', HEIR = '255,220,160';
const LANDS = ['126,146,250', '120,204,220', '222,120,70', '240,150,190', '180,214,120', '206,170,250'];
const RND = (() => { const r = seeded(11014); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '派使者来见大卫', set: 'hiram', dur: 7.5, p: {} },
  { at: '他的王国被高高抬起', set: 'lifted', dur: 7.5, p: {} },
  { at: '生了儿女', set: 'children', dur: 7.5, p: {} },
  { at: '就都上来寻找他', set: 'search', dur: 7.5, p: {} },
  { at: '我可以上去攻打非利士人吗', set: 'ask', dur: 7.5, p: {} },
  { at: '冲破了我的仇敌', set: 'flood', dur: 8, p: {} },
  { at: '人们就用火把它们烧了', set: 'burn', dur: 8, p: {} },
  { at: '非利士人又来了', set: 'again', dur: 7, p: {} },
  { at: '要从旁边绕开', set: 'around', dur: 8, p: {} },
  { at: '香脂树梢上有脚步的声音', set: 'steps', dur: 8, p: {} },
  { at: '从基遍一直打到基色', set: 'chase', dur: 8, p: {} },
  { at: '大卫的名声传到各地', set: 'fame', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const S = chron(K), { above, arrow, booth, box, bough, curve, dav, day, dots, fade, fire, folks, foes, gone, haze, land, log, mount, one, prints, pts, quad, road, rock, shape, shield, spear, town, village, who, words, zion } = S;
  const tree = (x, y, k, now, rustle = 0) => { quad([[x - 5 * k, y], [x + 5 * k, y], [x + 3 * k, y - 52 * k], [x - 3 * k, y - 52 * k]], '#4a3626', WOOD, 1); for (const e of [-1, 1]) { shape([[x, y - 34 * k], [x + e * 10 * k, y - 46 * k, x + e * 20 * k, y - 56 * k]]); ink(WOOD, 1, 2 * k); } [[0, -84, 25, 21], [-21, -62, 20, 16], [21, -62, 20, 16], [0, -60, 20, 15]].forEach(([dx, dy, rx, ry], n) => { const w = Math.sin(now * 6 + n + x) * 3 * rustle; ell(x + dx * k + w, y + dy * k, rx * k, ry * k); fill(n % 2 ? '#24513f' : '#2b5f49'); ink('150,210,160', 0.8, 1.1); for (let m = 0; m < 9; m++) { const a = m * 2.4, d = Math.sqrt((m + 0.5) / 9) * 0.8, u = x + (dx + Math.cos(a) * rx * d) * k + w, v = y + (dy + Math.sin(a) * ry * d) * k; shape([[u - 3 * k, v], [u, v - 3.4 * k, u + 3 * k, v], [u, v + 3 * k, u - 3 * k, v]]); g.closePath(); ink('176,230,180', 0.7, 0.8); } }); };
  /** 石头立柱样的神像：下面宽，上面平，几道横纹 */
  const idol = (x, y, k, rot = 0, burn = 0) => at(x, y, rot, () => { quad([[-15 * k, 0], [15 * k, 0], [11 * k, -58 * k], [-11 * k, -58 * k]], burn > 0.6 ? '#3b2a26' : '#8a6a3c', burn > 0.6 ? '150,90,70' : '244,206,130', 1.4); box(-15 * k, -65 * k, 30 * k, 8 * k, burn > 0.6 ? '#33241f' : '#a5814a', '244,206,130', 1 - burn * 0.6, 1.2); for (let n = 1; n < 5; n++) seg((-14 + n * 0.7) * k, -n * 11 * k, (14 - n * 0.7) * k, -n * 11 * k, '244,206,130', 0.7 * (1 - burn * 0.6), 1); });
  const burnt = (s, n) => s > 5 + n * 0.3;
  return {
    hiram({ now, s }) {
      const t = ramp(s, 0, 5), k = ramp(s, 4.4, 7); day(0.56); g.fillStyle = '#163b62'; g.fillRect(L, 128, R - L, 160); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 134 + RND[n + 60] * 74; seg(x, y, x + 18, y, '160,206,240', 0.35, 1); } shape([[L, 300], [L, 196], [60, 204, 220, 214], [320, 220, R, 208], [R, 300]]); g.closePath(); fill('#232b48'); ink(EARTH, 0.8, 1.3); zion(330, 200, 0.44, now, { lit: 0.8, wall: 1 }); dav(330, 224, 11, now, { crown: 1 });
      // 一排排香柏木扎成筏子，顺着海漂下来
      for (let r = 0; r < 3; r++) { const x = lerp(-240 - r * 110, 170 - r * 116, t), y = 170 + (r % 2) * 14 + Math.sin(now * 1.6 + r) * 2; for (let n = 0; n < 5; n++) { box(x - 46, y - n * 6, 92, 5.6, '#7a4a2e', '240,190,140', 1, 0.9); ell(x + 46, y - n * 6 + 2.8, 3, 2.8); fill('#c08a5a'); } for (const e of [-24, 24]) seg(x + e, y - 25, x + e, y + 6, '220,196,150', 1, 1.8); one(x - 14, y - 32, TYRE, 6.4, 1, now); one(x + 16, y - 32, TYRE, 6.4, 1, now); }
      for (let n = 0; n < 6; n++) { const q = ramp(s, 3.6 + n * 0.25, 6.4 + n * 0.12); if (q > 0) one(lerp(190, 226 + n * 17, q), lerp(178, 250 + (n % 2) * 9, q), n < 2 ? TYRE : MASON, 6.4, 1, now); } fade(k, () => { for (let n = 0; n < 5; n++) { box(48 + (n % 3) * 26 + (n > 2 ? 13 : 0), 248 - (n > 2 ? 15 : 0), 25, 14, '#565e78', STONE, 1, 1.2); } for (let n = 0; n < 6; n++) { const x = 128 + (n % 3) * 4, y = 256 - n * 5; box(x, y, 66, 4.8, '#7a4a2e', '240,190,140', 1, 0.9); } });
    },
    lifted({ now, s }) {
      const k = ramp(s, 0.6, 6); sky(1); above(200, 0.9 * k, now); land(176); const Y = lerp(214, 160, k); quad([[lerp(110, 40, k), 300], [lerp(290, 360, k), 300], [276, Y + 4], [124, Y + 4]], '#26304e', EARTH, 1.4); S.courses(lerp(116, 96, k), lerp(284, 304, k), Y + 12, 6, 12, 22); S.cedarHouse(200, Y + 6, 1, now, { lit: 1 }); dav(200, Y + 14, 13, now, { crown: 1 }); pts(56, 200, 254, 230, 20, 7).forEach(([x, y], n) => { haze(x, y, 18, 15, 0.45 * k); one(x, y, LAMP, 5.4, lerp(0.55, 1, k), now); if (k > 0.3 && n % 2) { const q = (now * 0.24 + RND[n]) % 1; ell(lerp(200, x, q), lerp(Y + 16, y - 6, q), 1.8, 1.8); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * q)})`); } });
    },
    children({ now, s }) {
      S.cedarRoom(now, { win: 330, view: () => { sky(1); } }); S.mat(200, 262, 190); S.lamp(48, 230, now, 1, 1.2); dav(178, 178, 13, now, { crown: 1 }); for (let n = 0; n < 4; n++) one(214 + n * 18, 182 + (n % 2) * 6, ['255,170,190', '236,150,206', '250,190,160', '222,160,240'][n], 8, 1, now); for (let n = 0; n < 13; n++) { const a = ramp(s, 0.4 + n * 0.4, 1 + n * 0.4), x = 54 + n * 24.5, y = 226 + Math.sin(n * 1.7) * 13 - Math.abs(Math.sin(now * 2.4 + n * 1.3)) * 3; if (a <= 0) continue; const sol = n === 3; haze(x, y, 28, 28, a * (sol ? 1 : 0.5)); one(x, y, sol ? '255,240,196' : HEIR, (sol ? 9 : 6.4) * a, 1, now); }
    },
    search({ now, s }) {
      const t = ramp(s, 0.2, 5.6), k = ramp(s, 3.2, 7); sky(1); land(130); mount(120, 92, 110, 176, '#26304e', PALE); mount(20, 104, 90, 178, '#222b48', PALE); zion(340, 164, 0.42, now, { lit: 0.8, wall: 1 }); for (let n = 0; n < 90; n++) { const row = n % 3, P = curve([-80, 262 - row * 26], [60, 262 - row * 30], [150, 236 - row * 22], [250, 256 - row * 28]), q = cl(t * 1.2 - RND[n] * 0.7); if (q <= 0) continue; const [x, y] = P(q); foes([[x + (RND[n + 90] - 0.5) * 16, y + (RND[n + 180] - 0.5) * 22]], now, 1, 3.8); if (n % 9 === 0) { fire(x, y - 9, 0.42, now + n); } } for (let n = 0; n < 11; n++) { const q = cl(k * 1.2 - n * 0.02), x = lerp(340, 288 + RND[n + 40] * 84, q), y = lerp(180, 218 + RND[n + 60] * 40, q); one(x, y, LAMP, 5.4, k > 0 ? 1 : 0, now); } dav(lerp(340, 300, k), lerp(178, 200, k), 12, now, { crown: 1 });
    },
    ask({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6); sky(1); land(166); above(130, lerp(0.35, 1, k), now); rock([[L, 300], [L, 214], [40, 206], [90, 212], [180, 210], [214, 226], [236, 300]], { n: 18 }); dav(130, 194, 14, now, { crown: 1 }); dots((q) => [130, lerp(176, 40, q)], t * (1 - ramp(s, 3, 4)), GOLD, 11, 2); for (let n = 0; n < 12; n++) { const q = (now * 0.4 + n / 12) % 1; ell(130 + (RND[n] - 0.5) * 40, lerp(30, 178, q), 2, 2); fill(`rgba(255,236,186,${k * Math.sin(Math.PI * q)})`); } foes(Array.from({ length: 34 }, (_, n) => [270 + RND[n] * 190, 208 + RND[n + 40] * 44]), now, 1, 4.6); for (const x of [290, 336, 380]) booth(x, 202, 0.7, 0.9); if (k > 0) dots((q) => [lerp(150, 262, q), lerp(200, 226, q) - Math.sin(Math.PI * q) * 14], k, GOLD, 12, 2);
    },
    flood({ now, s }) {
      // 一道水冲开石坝，同一刻他们冲开敌人的阵
      const k = ramp(s, 1.4, 5.6), b = ramp(s, 1.2, 2); day(0.3); land(120); mount(30, 44, 130, 178, '#26304e', PALE); mount(370, 44, 130, 178, '#26304e', PALE); g.save(); g.beginPath(); g.moveTo(130, 118); g.lineTo(270, 118); g.lineTo(lerp(262, 460, k), 150 + 130 * k); g.lineTo(lerp(138, -60, k), 150 + 130 * k); g.closePath(); g.clip(); g.fillStyle = '#1d5486'; g.fillRect(L, 100, R - L, 220); for (let n = 0; n < 90; n++) { const q = (RND[n] + now * 0.7) % 1, y = 120 + q * 160, x = 200 + (RND[n + 90] - 0.5) * (140 + q * 420); seg(x, y, x + (x - 200) * 0.09, y + 12, '196,230,252', 0.75, 1.5); } g.restore(); for (let n = 0; n < 22; n++) { const i = n % 11, r = (n / 11) | 0, q = Math.abs(i - 5) < 4 ? b * k : 0, x = 134 + i * 13 + r * 6, y = 152 - r * 11; ell(lerp(x, 200 + (x - 200) * 3.4, q), lerp(y, 236 + RND[n] * 40, q) - Math.sin(Math.PI * q) * 40, 8, 6, q * 6); fill('#565e78'); ink(STONE, 1, 1.1); }
      for (let n = 0; n < 60; n++) { const x0 = 40 + RND[n + 300] * 320, y0 = 206 + RND[n + 400] * 50, e = x0 < 200 ? -1 : 1, q = ramp(k, 0.3 + RND[n] * 0.2, 0.8), x = x0 + e * q * 130; if (n % 4 === 0) gone(x, y0, 4.6, FOE, q); else foes([[x, y0]], now, 1 - 0.35 * q, 4.8); } const p = ramp(s, 2, 6); dav(200, lerp(172, 216, p), 13, now, { crown: 1 }); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, r = (n / 2) | 0, x = 200 + e * (16 + r * 15) * lerp(0.6, 1, p), y = lerp(164, 210 - r * 7, p); one(x, y, LAMP, 5.6, 1, now); if (n % 3 === 0) spear(x + e * 6, y + 7, 28, 1); }
    },
    burn({ now, s }) {
      const k = ramp(s, 2, 5); sky(1); land(156); for (const [x, y] of [[40, 176], [92, 170], [344, 172], [390, 178]]) booth(x, y, 0.7, 0.2); foes(Array.from({ length: 12 }, (_, n) => [lerp(340, 470, cl(s / 5)) + n * 14, 176 + (n % 3) * 9]), now, 0.7, 4.4); const I = [[148, 240, -0.12], [196, 246, 0.06], [246, 240, 0.2]]; haze(200, 206, 150, 100, 1.3 * k, '255,150,80'); I.forEach(([x, y, r], n) => { box(x - 22, y - 1, 44, 8, burnt(s, n) ? '#33241f' : '#565e78', STONE, 1, 1.1); idol(x, y, 0.95, r, ramp(s, 4 + n * 0.3, 6.6)); }); for (let n = 0; n < 8; n++) box(120 + n * 20, 244 + (n % 2) * 6, 34, 6, '#6a4a2e', WOOD, 1, 1); I.forEach(([x, y], n) => { const a = ramp(s, 2 + n * 0.5, 4 + n * 0.4); if (a > 0) { fire(x, y + 4, 1.9 * a, now + n, 1); fire(x + 20, y + 8, 1.1 * a, now + n + 2, 1); } }); if (k > 0) S.smoke(200, 176, 120, now, k); const t = ramp(s, 0.2, 2); dav(66, 220, 13, now, { crown: 1 }); for (let n = 0; n < 7; n++) { const x = [lerp(40, 112, t), 30, 92, 292, 322, 350, 304][n], y = [232, 246, 256, 246, 232, 250, 262][n]; one(x, y, LAMP, 6.4, 1, now); if (n === 0 && s < 3.4) { seg(x + 6, y, x + 18, y - 14, WOOD, 1, 2.4); fire(x + 18, y - 13, 0.5, now); } }
    },
    again({ now, s }) {
      const t = ramp(s, 0, 6); day(0.24); land(116); mount(8, 48, 150, 206, '#26304e', PALE); mount(396, 48, 150, 206, '#26304e', PALE); for (let n = 0; n < 130; n++) { const a = RND[n + 500], q = cl(t * 1.4 - a * 0.4), z = RND[n + 640], x1 = 200 + (RND[n] - 0.5) * lerp(180, 420, z), y1 = 164 + z * 98; if (q <= 0) continue; const x = lerp(200 + (RND[n + 20] - 0.5) * 60, x1, q), y = lerp(122, y1, q); if (n % 10 === 0 && q > 0.9) booth(x, y, lerp(0.5, 0.85, z), 0.9); else foes([[x, y]], now, 1, lerp(3, 5, z)); }
    },
    around({ now, s }) {
      // 从正面一直上去的路暗下去；另一条路绕到树林后面
      const t = ramp(s, 0.6, 2.6), k = ramp(s, 2.6, 7.4); sky(1); land(120); above(74, 0.6 * (1 - 0.4 * k), now); const A = curve([74, 250], [130, 244], [180, 236], [226, 226]), Z = curve([74, 250], [70, 170], [190, 140], [340, 156]); dots(A, 1 - 0.75 * t, FOE, 10, 2.2); road(Z, 20, 12, 0.7 * t); foes(Array.from({ length: 46 }, (_, n) => [214 + RND[n] * 96, 206 + RND[n + 60] * 50]), now, 1, 4.6); for (let n = 0; n < 6; n++) tree(330 + n * 27 + RND[n] * 10, 214 + (n % 2) * 26 + RND[n + 7] * 8, 0.7 + RND[n + 30] * 0.26, now, 0.2); for (let n = 16; n >= 0; n--) { const [x, y] = Z(cl(k * 1.05 - n * 0.022)); one(x + (RND[n] - 0.5) * 12, y + (RND[n + 9] - 0.5) * 12, LAMP, 5, 1, now); } const [u, v] = Z(k); dav(u, v - 4, 11.5, now, { crown: 1 }); prints(Z, k, GOLD, 1, 0.05);
    },
    steps({ now, s }) {
      const t = s / 8; sky(1); land(176); for (let n = 0; n < 9; n++) { const x = -60 + n * 66, on = Math.exp(-(((x - lerp(-40, 460, t)) / 80) ** 2)); tree(x + (RND[n] - 0.5) * 22, 210 + RND[n + 20] * 16, 1.12 + RND[n + 40] * 0.3, now, 0.2 + 1.6 * on); } for (let n = 0; n < 16; n++) { const x = -70 + n * 36, q = ramp(t, n / 17, n / 17 + 0.06), a = q * (1 - 0.55 * ramp(t, n / 17 + 0.1, n / 17 + 0.4)); if (q > 0) { const y = 96 + (n % 2) * 13; haze(x, y - 8, 54, 44, 1.6 * a); ell(x, y - 8, 14, 5.5); fill(`rgba(255,240,196,${a})`); for (const e of [-1, 1]) seg(x + e * 12, y - 9, x + e * 19, y - 16, GOLD, a * 0.8, 1.4); } } const go = ramp(s, 5, 7.8); dav(lerp(96, 168, go), 246, 12, now, { crown: 1 }); for (let n = 0; n < 14; n++) { const x = lerp(-60 + n * 11, 10 + n * 11, go), y = 244 + (n % 3) * 10; one(x, y, LAMP, 5.4, 1, now); if (n % 3 === 0) spear(x + 5, y + 7, 28, 1); }
    },
    chase({ now, s }) {
      const t = ramp(s, 0, 7.2); day(0.4); land(110); S.town(72, 142, 0.5, now, 0.8); S.town(372, 254, 0.62, now, 0.6); const P = curve([90, 156], [170, 150], [210, 220], [330, 246]); road(P, 16, 36, 0.75); for (let n = 0; n < 44; n++) { const d = RND[n] * 0.26, q = cl(t * 0.72 + 0.12 + d), [x, y] = P(Math.min(0.94, q)), dx = (RND[n + 50] - 0.5) * 22, dy = (RND[n + 100] - 0.5) * 22; if (n % 3 === 0) { const f = RND[n + 200] * 0.7 + 0.12, [u, v] = P(f), a = ramp(t * 0.72 + d, f - 0.06, f); if (a > 0) { gone(u + dx, v + dy, 4.6, FOE, a); continue; } } foes([[x + dx, y + dy]], now, 1, 4.6); } for (let n = 0; n < 18; n++) { const [x, y] = P(cl(t * 0.7 - RND[n + 150] * 0.12)); one(x + (RND[n + 20] - 0.5) * 20, y + (RND[n + 70] - 0.5) * 20, LAMP, 5.2, 1, now); } const [u, v] = P(t * 0.7 + 0.02); dav(u, v - 8, 12, now, { crown: 1 });
    },
    fame({ now, s }) {
      const k = ramp(s, 0.4, 6.4); sky(1); land(140); above(200, 0.6 * k, now); zion(200, 190, 0.5, now, { lit: 1, wall: 1, house: 1 }); dav(200, 214, 12, now, { crown: 1 }); [[28, 162], [372, 162], [12, 240], [388, 240], [96, 262], [304, 262]].forEach(([x, y], n) => { const c = LANDS[n], a = ramp(k, 0.4 + n * 0.05, 0.8 + n * 0.03), e = x < 200 ? -1 : 1; village(x, y, 0.32, 0.8, now, n * 0.13); for (let m = 0; m < 5; m++) one(x - 22 + m * 11 + e * 12 * a, y + 10 + (m % 2) * 6 + 3 * a, c, lerp(6, 4, a), lerp(1, 0.6, a), now); haze(x, y, 46, 30, 0.5 * a); for (let m = 0; m < 9; m++) { const q = cl(k * 1.6 - m * 0.07); if (q > 0 && q < 1) { ell(lerp(200, x, q), lerp(210, y + 8, q), 2, 2); fill('rgba(255,226,158,0.95)'); } } for (let m = 1; m < 12; m++) { ell(lerp(200, x, m / 12), lerp(210, y + 8, m / 12), 1.1, 1.1); fill(`rgba(255,226,158,${0.6 * a})`); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
