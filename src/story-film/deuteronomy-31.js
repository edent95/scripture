// 《申命记》第 31 章故事版的画面：摩西不能过河、约书亚当着众人接过去、七年念一次的律法、云柱停在会幕门口、写下一首歌、书卷放在约柜旁边。
// 光色照第 1、23 章：摩西 金加杖，约书亚 天蓝，百姓 蓝白，祭司与利未人 米白，外族人 浅陶色；十二支派用 TRIBE。上帝没有样子，只有光和云柱。
// 歌 = 从光里飘出来的一粒粒金光，不画音符，也不画一叠弧线（像 Wi-Fi）。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { GUEST, JOSHUA, LEAF, PRIEST, SAND, TRIBE, WOOD, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(3119); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '我今天一百二十岁了', set: 'river', dur: 8, p: {} },
  { at: '要亲自在你前面过去', set: 'ahead', dur: 8, p: {} },
  { at: '他不会放开你', set: 'brave', dur: 7, p: {} },
  { at: '摩西把约书亚叫来', set: 'joshua', dur: 8, p: {} },
  { at: '摩西把这律法写下来', set: 'write', dur: 7.5, p: {} },
  { at: '每到第七年的住棚节', set: 'read', dur: 8, p: {} },
  { at: '你死的日子近了', set: 'cloud', dur: 8, p: {} },
  { at: '会去跟从别的神', set: 'leave', dur: 7.5, p: {} },
  { at: '把脸藏起来不看他们', set: 'hide', dur: 7.5, p: {} },
  { at: '写下一首歌', set: 'song', dur: 8, p: {} },
  { at: '上帝又嘱咐约书亚', set: 'charge', dur: 7.5, p: {} },
  { at: '把这书卷放在约柜旁边', set: 'ark', dur: 8, p: {} },
  { at: '我知道你悖逆', set: 'stubborn', dur: 7.5, p: {} },
  { at: '叫天和地作见证', set: 'witness', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, beam, bend, dusk, fade, glow, one, quad, shape, sheet } = W;
  /** 会幕：和出埃及记、约书亚记同一座 */
  const tent = (x, y, k, now) => { glow(x, y - 20, 120 * k, 0.35, GOLD); J.tabernacle(x, y, k, now, { fence: 0, glow: 1 }); };
  /** 唱出来的声音：一粒粒小金光往上往外飘 */
  const sing = (x, y, now, a, reach = 120) => { if (a <= 0) return; glow(x, y - 20, reach, 0.4 * a, GOLD); for (let n = 0; n < 60; n++) { const t = (now * 0.16 + RND[n + 700]) % 1, q = -Math.PI / 2 + (RND[n + 780] - 0.5) * 2.6; ell(x + Math.cos(q) * (14 + t * reach), y + Math.sin(q) * (14 + t * reach), 2, 2); fill(`rgba(255,226,150,${a * Math.sin(Math.PI * t)})`); } };
  return {
    river({ s, now }) {
      // 摩西一个人慢慢走到河边，停住；对岸的灯亮着，他的脚印到水边就没有了
      const k = ramp(s, 0, 5.6), P = bend([[330, 254], [270, 246], [226, 232], [200, 206]]), [x, y] = P(k); M.plains(now, { k: 0.3, tents: 0 }); M.prints(P, k, GOLD, 1.1, 0.055); glow(x, y, 80, 0.45, GOLD); M.moses(x, y, 1.75); M.mass(200, 262, 330, 8, 60, { r: 3.8, now, a: 0.6 });
    },
    ahead({ s, now }) {
      // 一团光先过了河，落在对岸，那边亮起一条路；天蓝的那点走到众人最前头
      const k = ramp(s, 0.4, 4.6), x = 200, y = lerp(206, 124, k); M.plains(now, { k: 0.2 }); beam(x, y, now, 0.9, 36); glow(x, y, 120, 0.9, GOLD); glow(x, y, 40, 1, '255,238,200'); for (let n = 0; n < 40; n++) { const t = RND[n], v = lerp(206, 126, t); if (v > y) { ell(200 + (RND[n + 50] - 0.5) * lerp(44, 14, t), v, 2, 1.4); fill('rgba(255,226,150,0.9)'); } } one(200, lerp(262, 226, ramp(s, 2.4, 6)), JOSHUA, 8, 1, now); for (let n = 0; n < 100; n++) { const u = -150 + RND[n + 90] * 700, v = 238 + RND[n + 200] * 26; light(lerp(u, 200 + (u - 200) * 0.72, ramp(s, 3, 7)), v, 4, LAMP, 1); } M.moses(112, 218, 1.4);
    },
    brave({ s, now }) {
      // 夜里一片微微发抖的光；一粒粒金光落下来，停在每一个人旁边，抖着的都稳住、亮了
      const k = ramp(s, 0.6, 4.4); J.day(0.05); J.ridge(150, 44, { seed: 7 }); X.earth(150, '#2c2636', SAND, 0.4); glow(200, 214, 300, 0.5 * k, GOLD); for (let n = 0; n < 90; n++) { const t = RND[n] * TAU, d = Math.sqrt(RND[n + 100]), q = cl(k * 1.5 - RND[n + 200] * 0.5); if (q <= 0) continue; const u = 200 + Math.cos(t) * 170 * d, v = 216 + Math.sin(t) * 36 * d; ell(u + 7, lerp(v - 90, v - 5, q), 2.1, 2.1); fill(`rgba(255,220,130,${q})`); } for (let n = 0; n < 90; n++) { const t = RND[n] * TAU, d = Math.sqrt(RND[n + 100]), j = (1 - k) * 4; light(200 + Math.cos(t) * 170 * d + Math.sin(now * 14 + n) * j, 216 + Math.sin(t) * 36 * d + Math.cos(now * 13 + n) * j, 4.4, LAMP, lerp(0.4, 1, k)); }
    },
    joshua({ s, now }) {
      // 众人围成半圈；天蓝的那点从人群里走出来，站到摩西旁边，摩西的金光分了一些过去，染上它
      const k = ramp(s, 0.2, 3), h = ramp(s, 3.4, 6.4); M.plains(now, { k: 0.32 }); glow(200, 200, 110, 0.5, GOLD); M.moses(160, 200, 1.75); const x = lerp(330, 246, k), y = lerp(246, 204, k); for (let n = 0; n < 40; n++) { const t = (now * 0.35 + RND[n]) % 1; if (h > 0.02) { ell(lerp(170, 240, t), 200 - Math.sin(Math.PI * t) * 22 + (RND[n + 40] - 0.5) * 12, 2, 2); fill(`rgba(255,224,140,${Math.min(1, h * 2) * Math.sin(Math.PI * t)})`); } } glow(x, y, 60, 0.8 * h, GOLD); one(x, y, JOSHUA, 9, 1, now); for (let n = 0; n < 110; n++) { const t = Math.PI * RND[n + 90], d = 1 + RND[n + 210] * 0.7; light(200 + Math.cos(t) * 190 * d, 214 + Math.sin(t) * 40 * d - (d - 1) * 14, 4.2, LAMP, 1); }
    },
    write({ s, now }) {
      // 帐棚里，皮卷上一行行写满；写好了，祭司和长老走到跟前来接
      const k = cl((s - 0.2) / 4.2), h = ramp(s, 4.4, 6.8); J.day(0.08); quad([[L, 60], [R, 60], [R, 210], [L, 210]], '#2c2030', SAND, 0.3, 1); for (let n = 0; n < 40; n++) seg(L + n * 32, 60, L + n * 32 + 6, 210, WOOD, 0.22, 1.4); X.earth(210, '#3a2f38', SAND, 0.5); glow(200, 130, 170, 0.5, GOLD); sheet(200, 134, 176, 100, { done: k, cols: 3, rows: 7 }); M.moses(200, 236, 1.6); for (const [x, y, c, r] of [[74, 232, PRIEST, 8], [106, 246, PRIEST, 7], [292, 246, LAMP, 8], [326, 232, LAMP, 8]]) one(x + (x < 200 ? -120 : 120) * (1 - h), y, c, r, 1, now);
    },
    read({ s, now }) {
      // 树枝搭的棚子排成一圈；大的小的、本地的外来的都走来坐下，中间一卷皮卷打开，声音传出去
      const k = ramp(s, 0, 3.6), o = ramp(s, 2.6, 4.6); dusk(now, 0.35, 146, '#3a3440', 4); for (const [x, y, z] of [[-60, 184, 1], [40, 178, 0.95], [130, 172, 0.85], [270, 172, 0.85], [360, 178, 0.95], [460, 184, 1]]) at(x, y, 0, () => { g.scale(z, z); for (const e of [-30, 30]) seg(e, 0, e, -38, WOOD, 1, 3); quad([[-30, 0], [30, 0], [30, -34], [-30, -34]], '#1c1a28', WOOD, 0.4, 1); glow(0, -14, 30, 0.6, '255,206,122'); for (let n = 0; n < 15; n++) { shape([[-37 + n * 5.2, -36 + (n % 2) * 3], [-36 + n * 5.2, -46 - (n % 3) * 3, -30 + n * 5.2, -50 + (n % 2) * 5]]); ink(n % 3 ? LEAF : '112,170,124', 1, 3); } seg(-36, -37, 36, -37, WOOD, 1, 3.4); }); glow(200, 206, 110, 0.6 * o, GOLD); fade(ramp(s, 1.6, 2.8), () => sheet(200, 204, 76, 40, { done: 1, cols: 2, rows: 4 })); one(258, 206, PRIEST, 8, 1, now); for (let n = 0; n < 34; n++) { const t = (now * 0.16 + n * 0.618) % 1, e = 0.15 + RND[n + 240] * (Math.PI - 0.3); ell(200 + Math.cos(e) * (44 + t * 130), 208 + Math.sin(e) * (18 + t * 40), 1.7, 1.7); fill(`rgba(${GOLD},${0.9 * o * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 70; n++) { const x = L * 0.4 + ((n + RND[n]) / 70) * 740, y = 232 + RND[n + 80] * 30, q = cl(k * 1.5 - RND[n + 160] * 0.5); light(x + (x < 200 ? -1 : 1) * 160 * (1 - q), y, [5.6, 4.6, 2.8][n % 3], n % 8 === 5 ? GUEST : LAMP, 1); }
    },
    cloud({ s, now }) {
      // 会幕立在营地中间；云柱慢慢落下来，停在门口上方；金的和天蓝的两点光站在门前
      const k = ramp(s, 0.4, 4.4), h = ramp(s, 0, 3); J.day(0.1); J.ridge(156, 40, { seed: 3 }); X.earth(156, '#2c2636', SAND, 0.4); tent(196, 214, 1.15, now); glow(198, 100, 120, 0.5 * k, GOLD); X.pillar(198, lerp(0, 122, k), 190, 27, now, 0.8, ramp(s, 0.2, 1.2)); glow(198, 190, 80, 0.8 * k, GOLD); M.moses(lerp(120, 262, h), 240, 1.4); one(lerp(60, 312, h), 244, JOSHUA, 8, 1, now);
    },
    leave({ s, now }) {
      // 好地上，一群群光离开会幕，往右边的木柱和冒烟的坛走去；会幕门前越来越空
      const k = ramp(s, 0.4, 6.8); dusk(now, 0.25, 150, '#2c3a36', 6); tent(74, 200, 0.72, now); J.asherah(316, 196, 0.9); J.baal(364, 200, 0.7, now, { fire: 1 }); for (let n = 0; n < 60; n++) { const q = cl(k * 1.4 - RND[n] * 0.4), x = lerp(20 + RND[n + 70] * 130, 262 + RND[n + 70] * 140, q), y = 214 + RND[n + 140] * 44; if (n > 55) light(60 + (n - 56) * 22, 224 + (n % 2) * 12, 4.6, LAMP, 1); else light(x, y, 4.4, LAMP, lerp(1, 0.6, q)); }
    },
    hide({ s, now }) {
      // 天上那团光被厚厚的云一层层遮住；地上灯暗下来，几点光抬头望
      const k = ramp(s, 0.4, 4.6); J.day(0.12); glow(200, 40, 200, 1 - 0.85 * k, GOLD); glow(200, 40, 70, 1 - k, '255,240,206'); for (const [x, y, w, d] of [[90, 40, 150, 0], [310, 40, 150, 0], [200, 56, 170, 1], [-80, 44, 170, 0], [480, 44, 170, 0]]) X.cloud(x + (x < 200 ? -1 : x > 200 ? 1 : 0) * 180 * (1 - k), y - (d ? 130 * (1 - k) : 0), w, 44, now, 0.1, 1); J.ridge(156, 40, { seed: 2 }); X.earth(156, '#26222e', SAND, 0.3); for (const [x, y, z] of [[80, 206, 1], [210, 196, 0.9], [330, 208, 1]]) M.hamlet(x, y, z, '255,206,122', 1 - 0.85 * k); for (const [x, y] of [[50, 240], [140, 248], [226, 236], [300, 250], [364, 240]]) one(x, y, LAMP, 6.4, 1 - 0.5 * k, now);
    },
    song({ s, now }) {
      // 歌从摩西那里传开，先是大的光跟着唱，再是后面的小光；整片人群都飘起小小的金光
      const k = ramp(s, 0.2, 6.4); M.plains(now, { k: 0.22 }); glow(200, 196, 100, 0.5, GOLD); M.moses(200, 194, 1.7); sing(200, 194, now, ramp(s, 0, 1), 130); for (let n = 0; n < 110; n++) { const x = -160 + RND[n] * 720, y = 218 + RND[n + 120] * 44, d = Math.abs(x - 200) / 360, q = cl(k * 2 - d * 1.3), r = n % 3 === 1 ? 2.9 : 4.4; light(x, y, r, q > 0.5 ? '255,238,196' : LAMP, lerp(0.55, 1, q)); if (q > 0.5 && n % 4 === 1) for (let m = 0; m < 2; m++) { const t = (now * 0.4 + m / 2 + RND[n + 240]) % 1; ell(x + (m ? 5 : -4) + Math.sin(t * 5 + n) * 3, y - 6 - t * 18, 1.5, 1.5); fill(`rgba(255,226,150,${0.9 * Math.sin(Math.PI * t)})`); } }
    },
    charge({ s, now }) {
      // 会幕门前只剩天蓝的那一点；上面的光落在它身上，它前面一条路伸向河对岸
      const k = ramp(s, 0.4, 4); M.plains(now, { k: 0.16, tents: 0 }); beam(200, 206, now, k, 40); glow(200, 206, 110, 0.8 * k, GOLD); one(200, 206, JOSHUA, 10, 1, now); const e = ramp(s, 3, 6.6); for (let n = 0; n < 60; n++) { const t = RND[n]; if (t > e) continue; ell(200 + (RND[n + 70] - 0.5) * lerp(50, 14, t) + Math.sin(t * 5) * 8, lerp(200, 112, t), 1.9, 1.3); fill('rgba(255,226,150,0.95)'); } M.mass(200, 256, 340, 12, 80, { r: 4, now });
    },
    ark({ s, now }) {
      // 卷好的书卷由利未人送过来，平放在约柜旁边的地上
      const k = ramp(s, 0.4, 4.2), v = ramp(s, 4, 6); J.day(0.08); quad([[L, 40], [R, 40], [R, 214], [L, 214]], '#2c2030', SAND, 0.3, 1); for (let n = 0; n < 40; n++) seg(L + n * 32, 40, L + n * 32 + 5, 214, WOOD, 0.22, 1.4); X.earth(214, '#3a2f38', SAND, 0.5); J.ark(128, 246, 1.5, now, { glow: 1, men: 0 }); const x = lerp(430, 296, k), y = lerp(196, 262, k); glow(x, y - 8, 60, 0.7 * v, GOLD); at(x, y, 0, () => { g.scale(1.45, 1.45); quad([[-40, 0], [40, 0], [40, -18], [-40, -18]], '#bfa06c', '255,236,190', 1, 1.4); ell(40, -9, 4, 9); fill('#8e7146'); ink('255,236,190', 1, 1.2); ell(40, -9, 1.8, 4.4); ink('255,236,190', 1, 1); ell(-40, -9, 4, 9); fill('#8e7146'); ink('255,236,190', 1, 1.2); seg(-40, -6, 40, -6, '120,90,56', 0.6, 1); for (const u of [-3, 3]) seg(u, 0, u, -18, '150,70,60', 1, 2.4); }); one(lerp(470, 336, k) + 24 * v, lerp(176, 226, k), PRIEST, 8, 1, now); one(lerp(400, 266, k) + 40 * v, lerp(170, 224, k), PRIEST, 7, 1, now);
    },
    stubborn({ s, now }) {
      // 摩西说着话，人群里一处处的光背过去、往外走，染了一点灰红；他的光暗了一些，还站在那里
      const k = ramp(s, 1, 6.4); M.plains(now, { k: 0.2 }); glow(200, 200, 90, 0.5 - 0.2 * k, GOLD); M.moses(200, 198, 1.7); J.say(200, 200, Math.PI / 2, now, GOLD, 1 - 0.4 * k, 40, 16, 0.9); for (let n = 0; n < 100; n++) { const x = -120 + RND[n] * 640, y = 222 + RND[n + 110] * 38, go = RND[n + 220] < 0.72, e = x < 200 ? -1 : 1; light(x + (go ? e * (60 + RND[n + 330] * 90) * k : 0), y - (go ? 26 * k * RND[n + 440] : 0), 4.2, go && k > 0.2 ? '222,120,116' : LAMP, 1); }
    },
    witness({ s, now }) {
      // 十二种颜色的光走来，围在摩西四周；满天的星和脚下的地都亮着，歌从中间升上去
      const k = ramp(s, 0.2, 4), T = Object.values(TRIBE), a = ramp(s, 3.6, 5.4); J.day(0.05); for (let n = 0; n < 120; n++) { const x = L + RND[n] * (R - L), y = -20 + RND[n + 130] * 160; ell(x, y, 1.5, 1.5); fill(`rgba(255,240,206,${(0.45 + 0.55 * Math.sin(now * 2 + n)) * lerp(0.4, 1, a)})`); } J.ridge(160, 36, { seed: 5 }); X.earth(160, '#332c3a', SAND, 0.6); glow(200, 230, 260, 0.35 * a, GOLD); M.moses(200, 206, 1.8); sing(200, 206, now, a, 150); T.forEach((c, i) => { const t = Math.PI * (0.02 + (i / 11) * 0.96), x = 200 - Math.cos(t) * 158, y = 206 + Math.sin(t) * 46; for (let m = 0; m < 5; m++) light(lerp(200 - Math.cos(t) * 460, x + (m ? (RND[i * 5 + m + 300] - 0.5) * 34 : 0), k), lerp(y + 20, y + (m ? 4 + RND[i * 5 + m + 400] * 20 : 0), k), m ? 3.6 : 6.4, c, 1); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
