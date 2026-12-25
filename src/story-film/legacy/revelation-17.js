// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 17 章的画面：旷野里朱红色的兽，紫红的衣料，金杯，七座山，十个王，许多水，那座大城。
// 那女人不画人形：只是一点玫红的光 SHE；衣料平铺在石头上、首饰散放、金杯立在旁边，都和光分开。兽照经文画，不指是哪一国。
// 兽、王、金杯、大城从第 16 章 import，羔羊从第 4 章，约翰珊瑚杏。cityProps(K) 第 18、19 章接着用：
//   spread(x, y, w, d, 布色, now, seed, a) 平铺的衣料（PURP 紫、SCAR 朱红）；jewels(x, y, k, now, a) 散放的首饰；she(x, y, now, a, r)。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { EVIL, FIRE, NATIONS, PURPLE, RND, WARM } from './revelation-1.js';
import { BLOODY, WRATH } from './revelation-15.js';
import { COAT, foes } from './revelation-16.js';

export const SHE = '255,120,160', PURP = ['#6a3a86', '#4c2866', '222,180,255'], SCAR = ['#a8303a', '#7c2030', '255,180,160'];

export function cityProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, T = foes(K), { fade, haze, poly } = T;
  /** 一幅平铺的衣料，(x, y) 是左上角，w 宽 d 深，近处往左斜；c = [布, 褶, 线] */
  const spread = (x, y, w, d, c, now, seed = 0, a = 1) => fade(a, () => { const S = d * 0.55, E = (u, v) => [x + u * w - v * S, y + v * d + Math.sin(u * 9 + seed + v * 3) * 1.6], P = []; for (let n = 0; n <= 12; n++) P.push(E(n / 12, 0)); for (let n = 1; n <= 4; n++) P.push(E(1, n / 4)); for (let n = 12; n >= 0; n--) P.push(E(n / 12, 1)); poly(P, c[0], c[2], 1, 1.4); g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const v = (n + 0.5) / 9, u = RND[seed * 9 + n][0] * 0.5, Q = []; for (let q = 0; q <= 10; q++) Q.push(E(u + q * 0.05, v + Math.sin(q * 0.5 + n) * 0.03)); path(Q); ink(c[1], 0.7, 3); path(Q); ink(c[2], 0.35, 0.9); } g.restore(); for (let n = 0; n <= 26; n++) { const [u, v] = E(n / 26, 0.93); ell(u, v, 1.3, 1); fill('rgb(240,200,120)'); } });
  /** 首饰：金项链、镯子、各色宝石、一串珍珠，散放在 (x, y) 附近，宽约 140 */
  const jewels = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 90, 36, 0.9, GOLD); for (let n = 0; n < 17; n++) { const t = (n / 16) * Math.PI * 1.7 + 0.5; ell(-34 + Math.cos(t) * 25, Math.sin(t) * 10, 3, 2.4); fill('#e2b660'); ink('255,244,212', 1, 0.8); } poly([[-39, 9], [-28, 9], [-33, 19]], '#e2b660', '255,244,212', 1, 1); for (const [u, v] of [[14, 8], [25, 11]]) { ell(u, v, 9, 5); ink('120,80,30', 1, 4.4); ell(u, v, 9, 5); ink('240,200,120', 1, 2.6); } for (let n = 0; n < 15; n++) { const u = 8 + n * 4.1, v = -9 + Math.sin(n * 0.7) * 4; ell(u, v, 2.5, 2.4); fill('#f4eefa'); ink('176,168,210', 1, 0.7); ell(u - 0.8, v - 0.8, 0.7, 0.7); fill('#fff'); } [[46, 6, '#d8463c'], [57, 10, '#3f9a78'], [66, 3, '#4668c8'], [-2, 15, '#c8903c'], [40, 15, '#9a5ac0']].forEach(([u, v, c], n) => { poly([[u - 4.6, v], [u - 2, v - 4], [u + 3, v - 4], [u + 5, v], [u + 1, v + 4.4], [u - 3, v + 4]], c, '255,240,220', 1, 1); const q = 3 * Math.abs(Math.sin(now * 0.9 + n * 1.7)); seg(u - q, v - 3, u + q, v - 3, '255,255,255', 0.9, 0.8); }); }));
  const she = (x, y, now, a = 1, r = 7) => light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), SHE, a);
  return { ...T, jewels, she, spread };
}

export const BEATS = [
  { at: '有一位过来跟我说话', set: 'come', dur: 7, p: {} },
  { at: '也喝她淫乱的酒喝醉了', set: 'wine', dur: 7.5, p: {} },
  { at: '把我带到旷野', set: 'desert', dur: 7, p: {} },
  { at: '一只朱红色的兽', set: 'beast', dur: 7.5, p: {} },
  { at: '穿着紫色和朱红色的衣服', set: 'clothes', dur: 7.5, p: {} },
  { at: '手里拿着一个金杯', set: 'cup', dur: 7, p: {} },
  { at: '是个奥秘', set: 'name', dur: 7, p: {} },
  { at: '喝为耶稣作见证的人的血', set: 'lamps', dur: 7.5, p: {} },
  { at: '你为什么惊奇', set: 'why', dur: 7, p: {} },
  { at: '将要从无底坑', set: 'pit', dur: 8, p: {} },
  { at: '没有写在生命册', set: 'book', dur: 7.5, p: {} },
  { at: '七个头是七座山', set: 'hills', dur: 7.5, p: {} },
  { at: '五个已经倒了', set: 'kings', dur: 7.5, p: { five: 1 } },
  { at: '它自己是第八个', set: 'kings', dur: 7, p: { five: 1, eight: 1 } },
  { at: '你看见的十只角是十个王', set: 'ten', dur: 7.5, p: {} },
  { at: '把自己的能力和权柄交给兽', set: 'give', dur: 7.5, p: {} },
  { at: '羔羊要胜过他们', set: 'lamb', dur: 7.5, p: {} },
  { at: '你看见的那些水', set: 'waters', dur: 7.5, p: {} },
  { at: '他们要恨那淫妇', set: 'burn', dur: 7.5, p: {} },
  { at: '把这念头放进他们心里', set: 'heart', dur: 7, p: {} },
  { at: '就是那座大城', set: 'city', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { kings: { five: 0, eight: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K, T = cityProps(K), { B, G, angel, babel, band, beast, bowl, chalice, cloud, fade, flame, glyph, god, ground, haze, jewels, john, king, lamb, lamp, poly, pour, roll, shade, shape, she, smoke, spread, stand, words } = T;
  /** 旷野：沙丘一道一道，零星的刺丛 */
  const dunes = (now, y = 150, c = 1) => { sky(1); hills(y - 6, L, R, 0.7); for (let r = 0; r < 5; r++) { const Y = y + r * r * 5 + r * 13, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, Y + Math.sin(x * (0.018 - r * 0.0018) + r * 2.1) * (5 + r * 2.4)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#3a3240', '#403644', '#463a46', '#4c3e48', '#52424a'][r]); path(pts); ink(STONE, 0.6 * c, 1.1); for (let n = 1; n < 4; n++) { path(pts.map(([u, v]) => [u, v + n * 4])); ink(STONE, 0.1 * c, 0.8); } } for (let n = 0; n < 18; n++) { const [u, v] = RND[n + 40], x = L + ((n * 0.618) % 1) * (R - L), Y = y + 34 + v * 90; for (const d of [-2, -1, 0, 1, 2]) seg(x, Y, x + d * 4, Y - 7 - u * 5 + Math.abs(d) * 2, '176,170,130', 0.6, 1); } };
  const red = (x, y, k, now, o = {}) => beast(x, y, k, now, { c: COAT.scarlet, crowns: 0, open: 0.5, ...o });

  return {
    come({ s, now }) {
      sky(1); hills(156, L, R, 0.6); G.pool(160, now, '#24477e'); const k = ramp(s, 0.4, 4), far = ramp(s, 3.6, 6.4); she(306, 178, now, far, 5); haze(306, 184, 70, 30, 0.8 * far, SHE); for (let n = 0; n < 4; n++) { ell(306, 190, 22 + n * 17 + Math.sin(now + n) * 2, 4 + n * 3.4, 0, 0.15, Math.PI - 0.15); ink('255,190,214', far * (0.8 - n * 0.17), 1.2); } poly([[-430, 330], [-430, 214], [-100, 206, 40, 214], [150, 222, 186, 330]], '#2f3450', STONE, 0.9, 1.4); john(110, 240, now, 1, 7.5); const X = lerp(260, 76, k), Y = lerp(20, 128, k); angel(X, Y, now, 1, 0.95); bowl(X + 38, Y + 26, 0.9, now); words(X + 8, Y + 16, 110, 234, ramp(s, 3, 5), now, WARM, { bend: 6, n: 9 });
    },
    wine({ s, now }) {
      // 一只大金杯歪过来，酒流到地上人的小陶杯里；诸王和众人的光摇晃、发红
      sky(0.8); hills(150, L, R, 0.6); ground(158, '#241d34'); const k = ramp(s, 0.4, 2.4), f = ramp(s, 1.6, 4), w = ramp(s, 3.2, 6.4); chalice(180, 108, 1.5, { full: 1 - 0.5 * f, tilt: 0.62 * k }); pour(251, 72, 258, 190, now, f, 4); if (f > 0.4) { ell(256, 194, 62 * f, 9 * f); fill(`rgb(${BLOODY})`); ink('240,130,110', 0.8, 1); }
      for (let n = 0; n < 6; n++) { const x = [40, 96, 150, 336, 372, 12][n], y = [186, 204, 190, 188, 208, 214][n], q = Math.sin(now * 1.3 + n * 2) * 6 * w; king(x + q, y, now, 1, 6.4); haze(x + q, y, 26, 22, 0.9 * w, WRATH); } for (let n = 0; n < 30; n++) { const v = RND[n + 20][1], x = -190 + ((n * 0.618) % 1) * 780 + Math.sin(now * 1.1 + n) * 5 * w, y = 224 + v * 36; light(x, y, 4, LAMP, 1); light(x, y, 4, '240,110,100', 0.75 * w); if (n % 3 === 0) { poly([[x + 7, y - 3], [x + 9, y + 6], [x + 15, y + 6], [x + 17, y - 3]], '#7a4a34', '250,200,160', 1, 0.9); ell(x + 12, y - 3, 5, 1.4); fill(`rgb(${BLOODY})`); } }
    },
    desert({ s, now }) {
      const k = ramp(s, 0.6, 5.6); at(lerp(110, 0, k), 0, 0, () => dunes(now, 150)); const P = (t) => [lerp(40, 178, t), lerp(120, 214, t) - Math.sin(Math.PI * t) * 56], [X, Y] = P(k); for (let n = 1; n < 14; n++) { const [x, y] = P(k * (n / 14)); ell(x - 6, y, 1.8, 1.8); fill(`rgba(${WARM},${(0.7 * n) / 14})`); } haze(X, Y, 60, 50, 0.9, WARM); john(X, Y, now, 1, 7.5); angel(X + 46, Y - 40, now, 1, 0.85);
    },
    beast({ s, now }) { dunes(now, 156); const k = ramp(s, 0, 4); red(lerp(330, 196, k), 252, lerp(0.7, 1.02, k), now, { open: 0.7, step: 1 - k, names: ramp(s, 3.4, 5.6) }); she(lerp(262, 96, k), lerp(150, 92, k), now, ramp(s, 1, 3), 8); john(38, 262, now, 1, 6.5); },
    clothes({ s, now }) {
      // 石台上平铺着紫色、朱红色两幅衣料，首饰摆上来；她的光在远处角上
      sky(0.9); haze(200, 60, 280, 120, 0.6, WARM); g.fillStyle = '#2c2a44'; g.fillRect(L, 118, R - L, 600); seg(L, 118, R, 118, STONE, 0.9, 1.4); for (let n = 1; n < 6; n++) seg(L, 118 + n * (14 + n * 4), R, 118 + n * (14 + n * 4), STONE, 0.12, 0.8); she(360, 62, now, 1, 7); spread(76, 132, 180 * ramp(s, 0.2, 2) + 6, 62, PURP, now, 1); spread(222, 172, 100 + 56 * ramp(s, 1.2, 3.2), 66, SCAR, now, 4, ramp(s, 0.6, 2)); jewels(96, 236, 1.06, now, ramp(s, 3, 4.8)); for (const [x, c, n] of [[-120, PURP, 2], [-300, SCAR, 3], [470, PURP, 5], [640, SCAR, 6]]) spread(x, 150, 140, 70, c, now, n);
    },
    cup({ s, now }) {
      sky(0.7); g.fillStyle = '#241e34'; g.fillRect(L, 226, R - L, 400); seg(L, 226, R, 226, STONE, 0.8, 1.3); const k = ramp(s, 0.2, 3.4); haze(200, 130, 220, 150, 0.9, GOLD); she(56, 76, now, 1, 8); smoke(200, 78, 70, 80, now, 0.9 * k, '150,66,84', 12); chalice(200, 244, lerp(2.4, 3.6, k), { full: 1 }); for (let n = 0; n < 16; n++) { const [u, , w] = RND[n + 12], t = (now * 0.12 + w) % 1; ell(200 + (u - 0.5) * 150, 74 - t * 60, 2.2, 2.2); fill(`rgba(90,30,50,${Math.sin(Math.PI * t)})`); }
    },
    name({ s, now }) {
      // 一行手写的字在暗处一个一个亮出来；底下是大城的影子
      sky(0.7); hills(200, L, R, 0.7); ground(214, '#1c1a30'); fade(0.32 + 0.4 * ramp(s, 4, 6.6), () => babel(now, { y: 244, k: 0.62, lit: 0.8 })); she(200, 34, now, 1, 8); const k = ramp(s, 0.4, 5); haze(200, 106, 210, 50, 0.6 * k, WARM); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const m = r * 9 + n, q = ease(cl(k * 18 - m)); if (q <= 0) continue; const x = 72 + n * 32, y = 88 + r * 36; glyph(x, y, 10, m * 5 + 2, '236,206,150', q, 1.9); }
    },
    lamps({ s, now }) {
      // 一排小灯一盏一盏灭下去，每灭一盏，金杯里的红就高一点
      sky(0.7); hills(150, L, R, 0.6); ground(160, '#1e1a30'); she(356, 80, now, 1, 8); haze(356, 80, 60, 50, 1.2 * ramp(s, 3, 7), '240,80,90'); john(262, 262, now, 1, 6); const k = ramp(s, 0.6, 6.4); for (let r = 0, n = 0; r < 3; r++) for (let m = 0; m < 5; m++, n++) { const x = 28 + m * 42 + (r % 2) * 18, y = 182 + r * 24, q = cl(k * 16 - n); lamp(x, y, now + n, 1 - q, 0.95); if (q <= 0.3) continue; for (let e = 0; e < 3; e++) { const t = (now * 0.2 + e / 3 + n * 0.1) % 1; ell(x + 9 + Math.sin(t * 5 + n) * 3, y - 6 - t * 22, 1.6 + t * 2, 1.6 + t * 2); fill(`rgba(170,176,200,${0.4 * Math.sin(Math.PI * t)})`); } for (let e = 0; e < 5; e++) { const t = (now * 0.24 + e / 5 + n * 0.17) % 1, u = 1 - t; ell(u * u * x + 2 * u * t * 230 + t * t * 318, u * u * y + 2 * u * t * 110 + t * t * 140, 1.9, 1.9); fill(`rgba(216,66,58,${0.9 * Math.sin(Math.PI * t) * (k < 0.99 ? 1 : 0.5)})`); } } chalice(318, 240, 2.1, { full: Math.max(0.05, k) });
    },
    why({ s, now }) { dunes(now, 150); const k = ramp(s, 0.4, 3); fade(0.8, () => red(300, 206, 0.52, now)); she(246, 122, now, 1, 5); john(136, 236, now, 1, 9); angel(lerp(20, 78, k), lerp(90, 128, k), now, 1, 1.3); words(90, 142, 136, 228, ramp(s, 2, 4), now, WARM, { bend: 12, n: 14, r: 2.2 }); },
    pit({ s, now }) {
      // 先只剩一个淡淡的影子；地上裂开深坑，兽从里面上来
      dunes(now, 132, 0.8); const a = ramp(s, 0, 1.6), up = ramp(s, 2.6, 6.4), rx = Math.max(0.01, 170 * a), ry = Math.max(0.01, 36 * a); fade(0.32 * (1 - a), () => red(200, 214, 0.7, now)); ell(200, 228, rx, ry); fill('#0a0714'); ink(STONE, a, 1.8); for (let n = 1; n < 6; n++) { ell(200, 228 + n * 3, rx * (1 - n * 0.1), ry * (1 - n * 0.12)); ink('200,90,80', a * (0.6 - n * 0.09), 1.1); } haze(200, 238, 120 * a, 30 * a, 0.8 * up, WRATH); g.save(); g.beginPath(); g.moveTo(L, -400); g.lineTo(R, -400); g.lineTo(R, 228); g.lineTo(200 + rx, 228); g.ellipse(200, 228, rx, ry, 0, 0, Math.PI); g.lineTo(L, 228); g.closePath(); g.clip(); if (up > 0.01) red(200, lerp(440, 262, up), 0.94, now, { open: 0.8 }); g.restore(); haze(200, 256, 150 * a, 22 * a, 1.6 * up, '40,14,28');
    },
    book({ s, now }) {
      // 生命册展开着，写着名字；底下许多光却转向另一头的兽
      sky(1); hills(166, L, R, 0.6); ground(172, '#22243e'); haze(106, 82, 150, 100, 1.1, WARM); roll(106, 86, 1.6, { done: 1 }); red(312, 196, 0.56, now, { open: 0.6 }); const k = ramp(s, 1, 5.6); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 30], x0 = -120 + ((n * 0.618) % 1) * 470, x = lerp(x0, 206 + u * 180, k), y = 208 + v * 52; if (k < 0.98 && k > 0.05) for (let m = 1; m < 4; m++) light(x - m * 6, y, 1.6, LAMP, 0.35 / m); light(x, y, 4.2, LAMP, 0.95); }
    },
    hills({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 4.4); ground(236, '#22243e'); [[-10, 0.9], [410, 0.95], [66, 1.05], [336, 1.05], [128, 1.2], [272, 1.2], [200, 1.4]].forEach(([x, z], n) => { const q = ease(cl(k * 7 - n)), h = 78 * z * q, w = 62 * z; if (h < 1) return; poly([[x - w, 238], [x - w * 0.62, 238 - h * 0.5, x - w * 0.36, 238 - h * 0.78], [x - w * 0.1, 238 - h * 1.04, x + w * 0.16, 238 - h * 0.94], [x + w * 0.5, 238 - h * 0.7, x + w, 238]], ['#2a3154', '#2e3558'][n % 2], STONE, 0.95, 1.4); for (let m = 0; m < 9; m++) { const [u, v] = RND[n * 9 + m], X = x + (u - 0.5) * w, Y = 232 - v * h * 0.6; shape([[X, Y], [X + 5, Y - 5, X + 11, Y + 2]]); ink(STONE, 0.4 * q, 1); } }); const a = ramp(s, 3.8, 5.6); haze(200, 100, 190, 54, 0.8 * a, SHE); she(200, 78, now, a, 9);
    },
    kings({ now, p }) {
      // 七个灯座排成一行：五盏先后灭了，一盏还亮，一盏还没有点；后来多出第八盏暗红的，后面是一片黑
      sky(0.8); ground(196, '#1f2038'); const f = p.five, e = p.eight; for (let n = 0; n < 7; n++) { const x = 32 + n * 56 - e * (12 + n * 8), o = n < 5 ? 1 - cl(f * 5.6 - n) : n === 5 ? 1 : 0; stand(x, 222, 96, now, o, 1); band(x + 1, 244, 9, 1); if (n < 5 && o < 0.4) for (let m = 0; m < 3; m++) { const t = (now * 0.16 + m / 3 + n * 0.2) % 1; ell(x + Math.sin(t * 5) * 4, 118 - t * 40, 2 + t * 3, 2 + t * 3); fill(`rgba(176,182,206,${0.45 * (1 - o) * Math.sin(Math.PI * t)})`); } if (n === 5) haze(x, 112, 50, 50, 0.6, PURPLE); } if (e > 0.01) { const X = lerp(430, 358, e); for (let n = 0; n < 7; n++) cloud(440 + n * 40, 130 + (n % 3) * 44, 86, n, e, '96,36,44', '14,8,18'); stand(X, 226, 104, now, 0, e); haze(X, 116, 60, 56, 1.4 * e, WRATH); flame(X, 120, 8, 30 * e, now * 0.8, 0.95 * e, 3); }
    },
    ten({ s, now }) {
      // 十只弯角立成一排，每只旁边慢慢亮起一点紫光和一个金环
      sky(0.9); ground(214, '#22203a'); haze(200, 200, 280, 60, 0.6, EVIL); for (const pass of [0, 1]) for (let n = 0; n < 10; n++) { const x = 12 + n * 38, y = 232 + (n % 2) * 12, k = ramp(s, 0.4 + n * 0.36, 2 + n * 0.36), h = 88 + (n % 3) * 12, d = n < 5 ? -0.16 : 0.16; if (!pass) { B.horn(x, y, -0.12, h, 10, d, '#b9a27a', '255,236,196'); continue; } light(x + 20, y - 30 - (n % 3) * 14, 5.6, PURPLE, k); band(x + 19, y + 6, 8, k); }
    },
    give({ s, now }) {
      // 十个王的金环一个一个送到兽跟前
      sky(0.8); hills(150, L, R, 0.6); ground(156, '#221f36'); red(278, 226, 0.84, now, { open: 0.4 }); for (let n = 0; n < 10; n++) { const b = n > 4 ? 1 : 0, x = 16 + (n % 5) * 27 + b * 12, y = 194 + b * 32, k = ramp(s, 0.4 + n * 0.45, 2.6 + n * 0.45); light(x, y, 5.6, PURPLE, 1 - 0.4 * k); band(lerp(x + 12, 186 + (n % 5) * 26 + b * 12, k), lerp(y + 8, 250 + b * 13, k) - Math.sin(Math.PI * k) * 40, 9.4, 1); }
    },
    lamb({ s, now }) {
      // 羔羊站着不动，光往外推；兽和十个王退到暗处
      sky(0.9); hills(164, L, R, 0.7); ground(172, '#20264a'); const k = ramp(s, 1.4, 6); haze(116, 170, lerp(90, 320, k), lerp(70, 170, k), 1.4, WARM); for (let n = 0; n < 26; n++) light(-70 + ((n * 0.618) % 1) * 330 * (0.75 + 0.25 * k), 240 + RND[n + 60][1] * 24, 3.8, '255,226,170', 1); fade(1 - 0.5 * k, () => { red(lerp(292, 344, k), lerp(226, 206, k), lerp(0.8, 0.56, k), now, { open: 1 - 0.7 * k }); for (let n = 0; n < 10; n++) light(lerp(206, 286, k) + (n % 5) * 22, lerp(238, 218, k) + (n > 4 ? 12 : 0), lerp(4.6, 3.4, k), PURPLE, 0.9); }); lamb(120, 222, lerp(1.5, 1.8, k), now, { seven: 1 });
    },
    waters({ s, now }) {
      // 水面上一道道波纹，变成一群一群几种颜色的光
      const k = ramp(s, 0.8, 5.6); sky(1); G.pool(96, now, '#24477e', 0.5 * (1 - k * 0.7)); g.fillStyle = `rgba(28,32,62,${0.7 * k})`; g.fillRect(L, 97, R - L, 600); she(200, 58, now, 1, 7.5); for (let r = 0; r < 9; r++) for (let n = 0; n < 56; n++) { const [u, v] = RND[(r * 37 + n) % 400], x = L + n * 22.4 + (r % 2) * 11 + u * 6, y = 110 + r * (9 + r * 1.2) + Math.sin(x * 0.045 + now * 0.9 + r * 1.7) * 3 * (1 - k * 0.6) + (v - 0.5) * 8 * k, a = cl(k * 2 - RND[(n + r * 5) % 400][2]); if (a > 0.02) light(x, y, 1.6 + r * 0.3, NATIONS[(n + r * 2) % 6], a); }
    },
    burn({ s, now }) {
      // 兽和十个王围上来；衣料和空杯在火里，烟往上
      sky(0.6); hills(140, L, R, 0.6); ground(148, '#241a2c'); const k = ramp(s, 0.4, 3), f = ramp(s, 2.6, 6.4); red(lerp(420, 312, k), 214, 0.68, now, { open: 1 }); for (let n = 0; n < 10; n++) light(lerp(420, 262, k) + (n % 5) * 24, 232 + (n > 4 ? 15 : 0), 5, PURPLE, 1); haze(108, 196, 150 * f, 120 * f, 1.3 * f, FIRE); smoke(108, 176, 90, 190, now, 0.8 * f, '110,90,104', 18); fade(1 - 0.4 * f, () => { spread(60, 192, 120, 36, PURP, now, 1); spread(36, 226, 130, 34, SCAR, now, 4); }); for (let n = 0; n < 11; n++) flame(28 + n * 15, 226 + (n % 3) * 12, 8 + (n % 3) * 3, (34 + (n % 4) * 13) * f, now * 0.7, 0.95, n); chalice(206, 252, 0.9, { full: 0, tilt: 1.3 * k }); she(40, 92, now, 1 - 0.75 * f, 7);
    },
    heart({ s, now }) {
      // 高处的金光落下来，每一个王里面多了一点金；他们朝一个方向走
      sky(1); hills(160, L, R, 0.6); ground(168, '#20223c'); god(200, 10, 190, now); const k = ramp(s, 0.6, 4), m = ramp(s, 3.4, 6.6); red(336, 206, 0.52, now, { open: 0.3 }); for (let n = 0; n < 10; n++) { const x = 24 + n * 25 + m * 34, y = 218 + (n % 3) * 15; for (let q = 0; q < 9; q++) { const t = (now * 0.13 + q / 9 + n * 0.07) % 1; if (t > k) continue; ell(lerp(200, x, t), lerp(26, y - 5, t), 1.7, 1.7); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * t)})`); } king(x, y, now, 1, 7); light(x, y, 2.8, GOLD, k); }
    },
    city({ s, now }) {
      // 那一点光散开，散开的地方是一座大城，窗里都亮着；诸王的光在城外围着
      const k = ramp(s, 0.4, 4.4), q = ramp(s, 0.6, 3.6); sky(0.9); hills(196, L, R, 0.7); ground(214, '#22203a'); she(200, 82, now, 1 - k, 9); haze(200, 130, 100 + 200 * k, 60 + 60 * k, 1.1 * (0.3 + k * 0.4), SHE); fade(k, () => babel(now, { y: 232, k: 0.96, lit: ramp(s, 2.4, 6) })); if (q < 0.98) for (let n = 0; n < 40; n++) { const [u, , w] = RND[n + 50], t = u * TAU; ell(200 + Math.cos(t) * q * 210 * w, 82 + (Math.sin(t) * 0.4 + 1) * q * 90 * w, 2, 2); fill(`rgba(${SHE},${1 - q})`); } for (let n = 0; n < 9; n++) king(6 + n * 47, 264 - (n % 2) * 8, now, ramp(s, 4 + n * 0.2, 5.4 + n * 0.2), 5.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
