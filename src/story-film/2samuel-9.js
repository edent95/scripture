// 《撒母耳记下》第 9 章故事版的画面：大卫因约拿单的缘故，善待他的儿子米非波设。
// 光：大卫 金加王冠，米非波设 = 淡青绿（约拿单的青绿淡一点），身边总有两根拄着走路的短杖；约拿单 = 青绿（已经去世，只剩一圈），扫罗 = 紫（也只剩一圈），
// 仆人洗巴 = 土黄，他的儿子和仆人 = 小的土黄，大卫的儿子们 = 浅金，玛吉 = 蓝白，米非波设的小儿子米迦 = 小的淡青绿。
// 方位：耶路撒冷在约旦河西（左），罗底巴在河东（右）。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOOD } from './1samuel-5.js';
import { JON, SAUL } from './1samuel-10.js';
import { EARTH, HEIR, MEPHI, zion } from './2samuel-7.js';

const ZIBA = '206,186,112';
const RND = (() => { const r = seeded(2909); return Array.from({ length: 900 }, () => r()); })();

export function lame(K) {
  const { g, at, ell, ink, seg } = K;
  const Z = zion(K), { man, shape } = Z;
  /** 一根拄着走的短杖：树枝削的，上头留着一个杈。底在 (x, y) */
  const cane = (x, y, h, rot = 0) => at(x, y, rot, () => { for (const [c, w] of [['90,60,38', 4.8], ['226,176,120', 2.6]]) { shape([[0, 0], [2, -h * 0.4, -1, -h * 0.78]]); ink(c, 1, w); shape([[-1, -h * 0.78], [-3, -h * 0.9, -h * 0.16, -h]]); ink(c, 1, w * 0.85); shape([[-1, -h * 0.78], [3, -h * 0.88, h * 0.13, -h * 0.97]]); ink(c, 1, w * 0.85); } });
  /** 米非波设：淡青绿的光，两根短杖放在旁边。down 杖放倒几成 */
  const mephi = (x, y, r = 11, now = 0, { a = 1, down = 0, side = 1, h = null } = {}) => { const H = h ?? r * 2.7; cane(x + side * r * 2, y + r * 1.8, H, side * lerp(0.1, 1.5, down)); cane(x + side * r * 2.8, y + r * 2.1, H, side * lerp(0.22, 1.42, down)); man(x, y, MEPHI, r, now, a); };
  /** 一个人心里或话里的景象：椭圆的一片 */
  const vision = (x, y, rx, ry, a, c, f) => Z.fade(a, () => { g.save(); ell(x, y, rx, ry); g.clip(); f(); g.restore(); for (let n = 0; n < 5; n++) { ell(x, y, rx - n * 1.6, ry - n * 1.4); ink(c, 0.5 - n * 0.09, 1.8); } });
  return { ...Z, cane, mephi, vision };
}

export const BEATS = [
  { at: '扫罗家还有剩下的人吗', set: 'left', dur: 7.5, p: {} },
  { at: '你是洗巴吗', set: 'ziba', dur: 6.5, p: {} },
  { at: '还有约拿单的一个儿子', set: 'son', dur: 7, p: {} },
  { at: '他在罗底巴', set: 'where', dur: 7, p: {} },
  { at: '从玛吉家里把他接来', set: 'fetch', dur: 7.5, p: {} },
  { at: '脸伏在地上下拜', set: 'bow', dur: 7, p: {} },
  { at: '不要怕，我一定', set: 'fear', dur: 7.5, p: {} },
  { at: '所有的田地都还给你', set: 'land', dur: 7.5, p: {} },
  { at: '这样一条死狗', set: 'low', dur: 7, p: {} },
  { at: '凡是属于扫罗和他全家的', set: 'given', dur: 7.5, p: {} },
  { at: '洗巴有十五个儿子', set: 'plough', dur: 7.5, p: {} },
  { at: '像王的一个儿子一样', set: 'like', dur: 7.5, p: {} },
  { at: '名叫米迦', set: 'mica', dur: 7, p: {} },
  { at: '米非波设住在耶路撒冷', set: 'table', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, ring, seg, sky, jar } = K;
  const Z = lame(K), { bowl, cane, cedarRoom, city, curve, dav, day, donkey, dots, fade, haze, hill, house, jordan, land, man, mephi, olive, one, ox, prints, quad, road, seat, shape, sheep, table, tufts, village, vision } = Z;
  const bow = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[0, -17], [9, -9, 8, 0], [9, 9, 0, 17]]); ink(WOOD, 1, 2.4); seg(0, -17, 0, 17, '236,240,250', 0.8, 0.8); });
  const field = (x, y, w, h, a, now, seed = 0) => { quad([[x, y], [x + w, y], [x + w + 14, y + h], [x - 14, y + h]], '#4a3a34', EARTH, 0.7, 1); for (let r = 0; r < 4; r++) { const q = (r + 0.5) / 4, v = y + h * q, x0 = x - 14 * q + 3, x1 = x + w + 14 * q - 3; seg(x0, v, x1, v, '150,112,90', 0.7, 1.2); if (a > 0.02) for (let n = 0; n < 11; n++) { const u = lerp(x0 + 3, x1 - 3, (n + RND[n + r * 11 + seed] * 0.6) / 11), z = a * (6 + r); seg(u, v, u + Math.sin(now + n) * 0.8, v - z, '190,206,120', 1, 1.2); ell(u + Math.sin(now + n) * 0.8, v - z - 1, 1.5, 2.4 * a); fill('rgba(240,212,130,1)'); } } };
  return {
    left({ now, s }) {
      const t = ramp(s, 0.8, 4), k = ramp(s, 3.2, 6.6); sky(1); land(184); village(290, 196, 0.72, 0.5 * (1 - t), now, 0.3); one(266, 218, SAUL, 11, 1 - t, now); ring(266, 218, 10, SAUL, 0.9 * t, 1.6); ring(266, 218, 18, SAUL, 0.35 * t, 1); one(306, 224, JON, 11, 1 - t, now); ring(306, 224, 10, JON, t, 1.7); haze(306, 224, 60, 50, 0.9 * k, JON); bow(334, 236, 1.1, 0.3); dav(84, 222, 14, now); dots((q) => [lerp(104, 290, q), 216 - Math.sin(q * Math.PI) * 38], k, GOLD, 15, 2); // 扫罗、约拿单都只剩一圈；大卫想的是约拿单
    },
    ziba({ now, s }) {
      const t = ramp(s, 0, 4.4); cedarRoom(now, { door: 330, open: 0.7, lampX: 176 }); seat(74, 254, 1.3); dav(134, 224, 14, now); const x = lerp(332, 206, t); prints((q) => [lerp(334, x + 14, q), lerp(214, 254, Math.min(1, q * 1.2))], t, ZIBA, 1.1, 0.1); man(x, lerp(190, 232, Math.min(1, t * 1.2)), ZIBA, 10.5, now);
    },
    son({ now, s }) {
      const t = ramp(s, 0.8, 3); cedarRoom(now, { lampX: 40 }); seat(62, 254, 1.2); dav(116, 224, 13, now); man(166, 244, ZIBA, 10.5, now); vision(276, 142, 112, 80, t, MEPHI, () => { sky(1); land(168); house(312, 180, 0.95, now, { stair: 0, lit: 0.55 }); mephi(222, 178, 11, now, { side: 1, h: 34 }); });
    },
    where({ now, s }) {
      const t = ramp(s, 0.8, 5.6); day(0.35); land(150); jordan(196, 150, now, 26); city(70, 206, 0.56, now, { lit: 0.8 }); hill(340, 150, 110, 214, '#26304e'); house(338, 158, 0.6, now, { stair: 0, lit: 0.3 + 0.7 * t }); one(306, 172, MEPHI, 5, ramp(s, 3.6, 5.6), now); dav(92, 226, 10, now); man(126, 230, ZIBA, 7.5, now); dots(curve([136, 220], [180, 140], [240, 130], [300, 164]), t, ZIBA, 18, 2);
    },
    fetch({ now, s }) {
      const t = ramp(s, 0, 7), P = curve([372, 178], [300, 226], [240, 236], [104, 224]), [x, y] = P(t), w = t < 1 ? 1 : 0; day(0.6); land(150); jordan(222, 150, now, 24); city(64, 206, 0.56, now, { lit: 0.8 }); house(368, 168, 0.6, now, { stair: 0, lit: 0.6 }); man(396, 180, LAMP, 5, now); road(P, 14, 34, 0.55); tufts(180, 90, now, 34); olive(420, 196, 0.7, now); prints(P, t, MEPHI, 1, 0.05); donkey(x, y + 16, 0.86, -1, now, { walk: w }); at(x + 12, y - 12, 0, () => { cane(2, 14, 34, 0.35); cane(9, 14, 34, 0.5); }); man(x + 4, y - 30, MEPHI, 9.5, now); for (const d of [-42, 40]) one(x + d, y + 4, LAMP, 6, 1, now); // 他骑在驴上，两根短杖绑在旁边
    },
    bow({ now, s }) {
      const t = ramp(s, 0.4, 3.4); cedarRoom(now, { door: 356, open: 0.6, lampX: 186 }); seat(74, 254, 1.35); dav(138, 222, 15, now); mephi(lerp(286, 254, t), lerp(214, 247, t), 11, now, { down: ramp(s, 1.6, 3.4), h: 36 }); dots((q) => [lerp(160, 236, q), lerp(222, 242, q)], ramp(s, 3.6, 5.6), GOLD, 9, 1.9);
    },
    fear({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 2.8, 6.4); cedarRoom(now, { lampX: 40 }); seat(64, 254, 1.4); haze(214, 110, 110, 80, 1 * k, JON); ring(214, 108, 17, JON, 0.95 * k, 1.8); one(214, 108, JON, 13, 0.55 * k, now); fade(k, () => bow(246, 110, 1.3, 0.2)); dav(lerp(124, 176, t), lerp(224, 232, t), 14, now); prints((q) => [lerp(124, 162, q), 258], t, GOLD, 1.1, 0.14); mephi(250, lerp(246, 230, k), lerp(9.5, 12, k), now, { a: lerp(0.65, 1, k), down: 1 - 0.95 * k, h: 34 }); // 大卫走近了；他们中间记着的是约拿单
    },
    land({ now, s }) {
      const t = s / 6.6; day(0.6); land(136); hill(330, 104, 170, 190, '#2a3a4c'); village(332, 116, 0.3, 0.7, now, 0.3); [[34, 160, 100, 34], [164, 158, 94, 36], [286, 170, 86, 30], [66, 206, 110, 46], [214, 212, 130, 44]].forEach(([x, y, w, h], n) => { const a = ramp(t, n * 0.15, n * 0.15 + 0.35); field(x, y, w, h, a, now, n * 44); haze(x + w / 2, y + h / 2, w * 0.7, h, 0.6 * a, MEPHI); }); dav(26, 236, 12, now); mephi(190, 258, 9, now, { h: 24 });
    },
    low({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3.2, 6); Z.cam(lerp(1, 1.55, t), lerp(200, 196, t), 226, lerp(226, 206, t), () => { cedarRoom(now, { dark: 0.35 * t, lampX: 186 }); seat(98, 254, 1.2); dav(156, 220, 15, now); mephi(262, lerp(230, 256, t), lerp(11, 5.5, t), now, { a: lerp(1, 0.6, t), down: t, h: 34 }); haze(262, 246, 80, 44, 0.9 * k); dots((q) => [lerp(178, 248, q), lerp(222, 250, q) - Math.sin(q * Math.PI) * 10], k, GOLD, 7, 2.1); }); // 他把自己说得极低；王的光还是照到他
    },
    given({ now, s }) {
      const t = s / 6.4; day(0.45); land(166); const IT = [[56, () => house(56, 206, 0.78, now, { stair: 0, lit: 0.8 })], [150, () => { for (const [u, v] of [[132, 200], [160, 206], [146, 218]]) sheep(u, v, 0.62, u % 7, 0.4); }], [240, () => { for (const [u, h] of [[222, 34], [244, 40], [264, 30]]) jar(u, 212, h, 1); }], [336, () => { olive(318, 210, 0.95, now); olive(356, 212, 1.05, now); }]]; IT.forEach(([x, f], n) => { const a = ramp(t, 0.12 + n * 0.2, 0.36 + n * 0.2); haze(x, 196, 66, 46, 1 - a, SAUL); haze(x, 196, 70, 50, 1.2 * a, MEPHI); f(); ring(x, 160, 5, SAUL, 0.8 * (1 - a), 1.3); one(x, 160, MEPHI, 4.6, a, now); }); dav(70, 246, 12, now); man(128, 250, ZIBA, 9, now); mephi(312, 250, 10, now, { h: 26 }); // 扫罗的东西，一样样归到米非波设名下
    },
    plough({ now, s }) {
      const t = s / 7; day(0.65); land(128); village(336, 138, 0.3, 0.7, now, 0.2); g.fillStyle = '#3a2f34'; g.fillRect(L, 148, R - L, 400); for (let r = 0; r < 6; r++) for (const d of [0, 7]) seg(L, 160 + r * 19 + d, R, 160 + r * 19 + d, EARTH, 0.35, 1.1); const X = lerp(-30, 250, t); quad([[L, 200], [X + 8, 200], [X + 8, 212], [L, 212]], 'rgba(120,82,62,0.95)'); ox(X + 60, 200, 0.92, now * 3); seg(X + 4, 196, X + 42, 178, '206,160,104', 1, 3); shape([[X - 8, 168], [X + 2, 188, X + 10, 206]]); ink('90,60,38', 1, 5); shape([[X - 8, 168], [X + 2, 188, X + 10, 206]]); ink('226,176,116', 1, 3); man(X - 14, 180, ZIBA, 9.5, now);
      for (let n = 0; n < 15; n++) one(24 + (n % 8) * 48 + (n > 7 ? 24 : 0) + RND[n] * 10, 226 + (n > 7 ? 15 : 0) + RND[n + 20] * 6, '240,214,130', 5.2, ramp(t, n * 0.02, 0.15 + n * 0.02), now); for (let n = 0; n < 20; n++) one(18 + (n % 10) * 40 + RND[n + 40] * 10, 254 + Math.floor(n / 10) * 13 + RND[n + 60] * 4, ZIBA, 3.8, 0.9 * ramp(t, 0.2 + n * 0.015, 0.4 + n * 0.015), now); // 十五个儿子，二十个仆人
    },
    like({ now, s }) {
      const t = ramp(s, 1, 4.6); cedarRoom(now, { lampX: 200 }); table(200, 238, 128, now, 7); dav(200, 184, 14, now); for (const [x, y] of [[104, 206], [146, 194], [298, 208]]) one(x, y, HEIR, 9, 1, now); const x = lerp(392, 254, t), y = lerp(236, 194, t); haze(254, 200, 44, 34, 0.7 * (1 - t), HEIR); bowl(250, 226, 1, 1, t); man(x, y, MEPHI, 9.5, now); cane(lerp(406, 352, t), lerp(262, 256, t), 32, 0.1); cane(lerp(416, 363, t), lerp(264, 258, t), 32, 0.22); haze(254, 194, 60, 48, ramp(s, 4, 6), HEIR); // 桌边空着的那个位子
    },
    mica({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 6.2); day(0.45); land(168); house(300, 212, 1.15, now, { stair: 0 }); mephi(140, 214, 12, now, { side: -1, h: 32 }); one(172, 234 - Math.abs(Math.sin(now * 2.4)) * 3 * t, MEPHI, 5.6, t, now); haze(172, 232, 40, 32, 0.6 * t, MEPHI); for (let n = 0; n < 11; n++) { const u = lerp(300 + (RND[n] - 0.5) * 40, 226 + (n % 6) * 26 + RND[n + 20] * 20, k), v = lerp(212, 234 + (n > 5 ? 17 : 0) + RND[n + 40] * 13, k); one(u, v, ZIBA, 5, k, now); } man(212, 224, ZIBA, 8.5, now);
    },
    table({ now, s }) {
      const t = ramp(s, 0.6, 6); cedarRoom(now, { win: 336, view: () => { sky(1); K.moon(338, 96, t); village(330, 124, 0.24, 0.9, now, 0.2); }, lampX: 60 }); table(196, 240, 118, now, 7); dav(160, 190, 14, now); man(232, 196, MEPHI, 12, now); haze(232, 196, 90, 70, 0.7 * t, MEPHI); cane(334, 252, 50, -0.12); cane(348, 254, 50, 0.04); bowl(214, 226, 1, 1, t); for (const [x, y] of [[98, 208], [286, 212]]) one(x, y, HEIR, 8, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
