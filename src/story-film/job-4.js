// 《约伯记》第 4 章的画面：以利法头一次开口。画他举的比方：断了牙的狮子、夜里从面前掠过的灵、泥土的房子、拔掉绳子的帐篷。
// 谁是哪种光见 job-kit.js：约伯 金，以利法 橙，别的人 蓝白，恶人 红；那个灵只画成一片没有轮廓的淡光。共用画法在 job-3.js。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAY, MUD, RND, WOOD, jobArt, mod } from './job-3.js';

export const BEATS = [
  { at: '三个朋友坐在他旁边', set: 'circle', dur: 6, p: {} },
  { at: '使发软的手有了力气', set: 'well', dur: 8, p: {} },
  { at: '扶起过快要跌倒的人', set: 'slope', dur: 7.5, p: {} },
  { at: '事情临到你头上', set: 'struck', dur: 7.5, p: {} },
  { at: '不就是你的倚靠吗', set: 'lean', dur: 8, p: {} },
  { at: '有哪个无辜的人灭亡了', set: 'search', dur: 8, p: {} },
  { at: '耕种罪恶、播撒祸害的人', set: 'field', dur: 8, p: { grow: 1 } },
  { at: '上帝一吹气', set: 'field', dur: 7, p: { grow: 1, blow: 1 } },
  { at: '少壮狮子的牙却被敲断了', set: 'teeth', dur: 7.5, p: {} },
  { at: '母狮的幼崽也四处离散', set: 'cubs', dur: 8, p: {} },
  { at: '有一句话悄悄地传到我这里', set: 'room', dur: 7, p: { word: 1 } },
  { at: '人们正沉沉睡着', set: 'asleep', dur: 7.5, p: {} },
  { at: '有一个灵从我面前掠过', set: 'room', dur: 7, p: { pass: 1 } },
  { at: '它站住了，我却认不出', set: 'room', dur: 7, p: { pass: 1, form: 1 } },
  { at: '能算洁净吗', set: 'bowl', dur: 8, p: {} },
  { at: '连自己的使者都指出差错', set: 'angels', dur: 8, p: {} },
  { at: '何况住在泥土房子里的人呢', set: 'clay', dur: 7, p: {} },
  { at: '他们像蛀虫一样被压碎', set: 'day', dur: 8, p: {} },
  { at: '他们帐篷的绳子不是被拔掉了吗', set: 'cord', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.field = { grow: 0, blow: 0 }; START.room = { word: 0, pass: 0, form: 0 };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, A = jobArt(K);
  const { above, barley, bez, box, circle, cub, dim, flame, glow, ground, gust, house, lamp, land, line, lion, part, along, poly, rock, shape, soul, staff, thorn, town, wave, ox } = A;
  /** 夜里的屋里：泥砖墙、小窗、墙上的木梁、地 */
  const room = (F) => { sky(1); g.fillStyle = '#1d1c2c'; g.beginPath(); g.rect(L, -400, R - L, 400 + F); g.rect(66, 62, 46, 46); g.fill('evenodd'); for (let r = 0; r < 22; r++) for (let n = 0; n < 34; n++) { const x = L + n * 37 + (r % 2) * 18 + RND[(n + r * 5) % 400][0] * 8, y = -40 + r * 12; if (y < F - 3 && !(x > 38 && x < 114 && y > 56 && y < 112)) seg(x, y, x + 24, y, CLAY, 0.13, 0.7); } box(62, 58, 54, 5, '#4a3a34', WOOD, 0.9, 1); box(62, 107, 54, 5, '#4a3a34', WOOD, 0.9, 1); g.beginPath(); g.rect(66, 62, 46, 46); ink(CLAY, 0.8, 1.2); box(L, 14, R - L, 9, '#3a2f30', WOOD, 0.8, 1.1); for (let x = L + 20; x < R; x += 74) { ell(x, 32, 5, 5); fill('#3a2f30'); ink(WOOD, 0.8, 1); } ground(F); };
  return {
    circle({ s, now }) { land(214); circle(now, { who: s > 1.6 ? 2 : 0, talk: ramp(s, 1.6, 3) }); },

    well({ s, now }) {
      const F = 176, k = ramp(s, 1.4, 3.2), up = ramp(s, 3, 6.4); land(F);
      // 剖开的井：三根绳子垂下去，罐子沉在井底；约伯的话到了，罐子一只只上来
      box(118, F, 164, 200, '#070b18'); for (const e of [118, 282]) for (let y = F + 4; y < 320; y += 9) box(e - (e < 200 ? 12 : 0), y, 12, 8, '#3a3a50', PALE, 0.5, 0.8); g.fillStyle = '#1d3a63'; g.fillRect(118, 252, 164, 100); seg(118, 252, 282, 252, LAMP, 0.9, 1.3); for (const y of [100, 104]) seg(104, y, 296, y, WOOD, 1, y === 100 ? 5 : 1); for (const x of [104, 296]) seg(x, F, x, 98, WOOD, 1, 5);
      for (let n = 0; n < 3; n++) { const x = 150 + n * 50, u = cl(up * 1.5 - n * 0.25), y = lerp(268, 196, ease(u)), sag = (1 - u) * 9; g.beginPath(); g.moveTo(x, 104); g.quadraticCurveTo(x + sag, (y + 80) / 2, x, y - 26); ink(WOOD, 1, 1.8); jar(x, y, 28, 1); light(x + (n - 1) * 4, lerp(166, 150, u), 6.6, LAMP, 0.45 + 0.55 * u); glow(x, 156, 26 * u, 22 * u, GOLD, 0.5 * u); if (n < 3) wave(46, 150, x - 7, 156 - 6 * n, now, GOLD, 0.8 * (1 - 0.5 * up), cl(k * 1.5 - n * 0.2), 3); }
      soul(38, 152, 9, GOLD, now, { talk: k * (1 - 0.4 * up) });
    },

    slope({ s, now }) {
      const T = (x) => 222 - 0.24 * (x - 40), fall = ramp(s, 0.4, 1.8), up = ramp(s, 2.6, 5.4), r = 1.12 * fall * (1 - up); land(196, { scrub: 0 });
      path([[L, T(L)], [R, T(R)], [R, 700], [L, 700]]); g.closePath(); fill('#17233f'); seg(L, T(L), R, T(R), PALE, 0.85, 1.4); for (let n = 0; n < 60; n++) { const [u, v] = RND[n], x = lerp(L, R, u); ell(x, T(x) + 8 + v * 80, 3 + v * 3, 1.4); ink(PALE, 0.35, 0.8); }
      // 一个人在坡上歪倒，一道金光托住他，杖又立直了
      const x = 232, y = T(x); staff(x + 13, y, 46, r); const px = x - 2 + 20 * fall * (1 - up), py = lerp(y - 26, y - 9, fall * (1 - up)); const q = ramp(s, 1.7, 3); g.beginPath(); g.moveTo(112, T(112) - 22); g.quadraticCurveTo(180, y + 4, lerp(112, px, q), lerp(T(112) - 22, py + 9, q)); ink(GOLD, 0.95 * q, 2.2); glow(px, py, 40 * up, 34 * up, GOLD, 0.6 * up); light(px, py, 8, LAMP, 1);
      soul(98, T(98) - 24, 9, GOLD, now, { talk: q * (1 - up * 0.6) }); staff(82, T(82), 46, -0.05); light(330, T(330) - 22, 6, LAMP, 0.6); staff(342, T(342), 36, 0.04, 0.6);
    },

    struck({ s, now }) {
      const T = (x) => 222 - 0.24 * (x - 40), hit = ramp(s, 1.4, 2.6); land(196, { scrub: 0, clear: 1 - 0.6 * hit }); g.fillStyle = `rgba(70,34,40,${0.35 * hit})`; g.fillRect(L, -400, R - L, 700);
      path([[L, T(L)], [R, T(R)], [R, 700], [L, 700]]); g.closePath(); fill('#17233f'); seg(L, T(L), R, T(R), PALE, 0.85, 1.4);
      // 同一个坡，这回灾祸打在约伯自己身上：石头滚下来，杖倒了，光低下去、直抖
      for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 20], t = cl((s - 0.5 - n * 0.16) / 1.7), x1 = 250 + n * 13 - (n % 3) * 44, x = lerp(430 + n * 30, x1, t), y = lerp(T(430) - 150 + v * 60, T(x1) + (n % 3) * 7, t * t) - Math.abs(Math.sin(t * 9)) * 14 * (1 - t); rock(x, y, 9 + u * 9, 12 + v * 12, RED, '#4a2a30'); }
      gust(now, 20, 170, 0.8 * hit, { n: 26, dir: -1, c: RED, v: 0.6 }); const jig = hit * Math.sin(now * 17) * 1.4; staff(206, T(206), 46, lerp(0, -1.3, hit)); soul(180 + jig, lerp(T(180) - 26, T(180) - 9, hit), 9, GOLD, now, { a: 1 - 0.35 * hit });
      for (const [n, x] of [40, 72, 104].entries()) light(x, T(x) - 14 - n * 4, 6, LAMP, 0.8);
    },

    lean({ s, now }) {
      const F = 204, a = ramp(s, 0.6, 3), b = ramp(s, 3.6, 6.6); land(F, { day: 0.5 * b });
      // 他身后一块立得稳的大石，上面有光；前面一条路通到天亮的地方
      path([[120, 300], [262, 300], [352, F], [346, F]]); g.closePath(); fill(`rgba(${GOLD},${0.12 + 0.35 * b})`); ink(GOLD, 0.35 + 0.6 * b, 1.3); glow(350, F, 130 * b, 70 * b, GOLD, 0.8 * b); above(0.75 * a, 96, F + 8);
      rock(96, F + 22, 58, 122, a > 0.4 ? GOLD : PALE, '#33405f'); for (let n = 0; n < 7; n++) seg(52 + n * 8, F + 14 - n * 3, 58 + n * 8, F - 30 - n * 6, PALE, 0.25, 0.8); soul(lerp(196, 168, a), F + 8, 9, GOLD, now, { a: 0.6 + 0.4 * a });
      if (b > 0) for (let n = 0; n < 5; n++) { const u = mod(now * 0.12 + n / 5, 1); if (u < b) light(lerp(200, 348, u), lerp(F + 34, F + 2, u), lerp(3, 1, u), GOLD, 0.9); }
    },

    search({ s, now }) {
      const F = 116, k = cl((s - 0.4) / 6); land(F, { scrub: 0 });
      // 他一家一家地找：每一盏都还亮着
      const H = [[40, 156], [116, 150], [196, 156], [276, 150], [354, 156], [2, 206], [82, 212], [162, 204], [242, 212], [322, 204], [402, 212], [-90, 158], [-180, 206], [-280, 160], [-370, 206], [474, 156], [560, 206], [650, 158], [750, 206]];
      const P = [[10, 178], [390, 178], [390, 236], [10, 236]], [ex, ey] = along(P, k); for (const [n, [x, y]] of H.entries()) { const seen = n < 5 ? cl((k * 3 - (x - 10) / 380) * 8) : n < 11 ? cl((k * 3 - 1.05 - (390 - x) / 380) * 8) : 1; house(x, y, 52, 34, 0.35 + 0.65 * seen, { c: seen > 0.5 ? GOLD : PALE }); light(x + 34, y - 5, 5.6, seen > 0.5 ? GOLD : LAMP, 0.95); }
      A.steps(P, k, 60, ELIPHAZ, 0.8); light(ex, ey - 4, 8, ELIPHAZ, 1);
    },

    field({ s, now, p }) {
      const F = 150, gone = p.blow, go = cl(p.grow * 1.6), h = cl(p.grow * 1.8 - 0.8); land(F, { scrub: 0 }); g.fillStyle = '#22202e'; g.fillRect(L, F + 1, R - L, 400);
      for (let r = 0; r < 5; r++) { const y = F + 14 + r * 21; seg(L, y, R, y, RED, 0.3 * (1 - gone) + 0.12, 1.6); seg(L, y + 4, R, y + 4, '20,14,22', 0.8, 2.4); }
      if (p.blow > 0.01) { glow(-20, 60, 260, 130, HOLY, 0.7 * p.blow); gust(now, 30, 240, p.blow, { n: 34, c: HOLY, v: 0.75, len: 120 }); }
      const X = lerp(-10, 330, go); for (let r = 0; r < 5; r++) for (let n = 0; n < 40; n++) { const [u, v, w] = RND[(n + r * 41) % 420], x = L + n * 31 + u * 16, y = F + 14 + r * 21, on = cl((X + 60 - (x > 330 ? 330 : x)) / 60) * h, hh = (22 + r * 4 + v * 10) * on; if (gone > 0.02) { const t = cl(gone * 1.5 - u * 0.5); if (t < 0.55) thorn(x, y, hh * (1 - t), now, RED, 1, 0.25 + 1.2 * t, n); else { seg(x, y, x + 1.5, y - 5 - v * 3, ASH, 0.8, 1.6); seg(x + 7, y - 1, x + 17 + v * 7, y - 2 - w * 2, ASH, 0.4, 1.2); } if (t > 0 && t < 1) { const z = t * 150; seg(x + z, y - 20 - z * 0.3 * w, x + z + 9, y - 24 - z * 0.3 * w, RED, 1 - t, 1.6); } } else { if (hh < 3 && x < X) { ell(x, y - 2, 1.8, 1.4); fill(`rgba(${RED},0.9)`); } thorn(x, y, hh, now, RED, 1, 0.25, n); } }
      if (h < 0.7) { dim(1 - h * 1.45, () => { ox(X + 30, F + 60, 0.72, now * 3); seg(X - 46, F + 44, X + 44, F + 24, WOOD, 1, 3); path([[X - 54, F + 22], [X - 44, F + 44], [X - 34, F + 64]]); ink(WOOD, 1, 3.6); }); }
      const lx = lerp(X - 74, 200, h); light(lx, F + 42 - 6 * h, 8.5, RED, 1 - gone); ring(lx, F + 36, 9, ASH, gone, 1.3);
    },

    teeth({ s, now }) {
      const F = 252, hit = ramp(s, 2.6, 3), roar = ramp(s, 0.3, 1.4); land(F - 14, { scrub: 0 });
      // 近看一头吼着的狮子；一声响，牙断了，掉在地上
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.5 + n / 4, 1); g.beginPath(); g.arc(300, 122, 18 + t * 110, -0.75, 0.75); ink(CLAY, roar * (1 - hit * 0.75) * (1 - t) * 0.9, 2); }
      lion(114, F + 8, 2.05, now, { gape: 0.35 + 0.65 * roar, teeth: hit > 0.4 ? 0.38 : 1 });
      if (hit > 0.02 && s < 3.6) for (let n = 0; n < 9; n++) { const t = n / 9 * 2.6 - 1.3, q = 14 + 40 * cl((s - 2.7) / 0.8); seg(256 + Math.cos(t) * q * 0.5, 122 + Math.sin(t) * q * 0.5, 256 + Math.cos(t) * q, 122 + Math.sin(t) * q, HOLY, 1 - cl((s - 2.8) / 0.8), 2); }
      for (const [n, [x1, z]] of [[282, 13], [304, 10], [322, 8], [298, 7]].entries()) { const t = cl((s - 2.8 - n * 0.1) / 1.1); if (t > 0) at(lerp(254 - n * 4, x1, t), lerp(126, 249 + (n % 2) * 9, t * t) - Math.sin(Math.PI * t) * 24, t * (4 + n) + 1.2, () => { poly([[-z * 0.32, 0], [0, z], [z * 0.32, 0], [z * 0.1, -2]], '#f4ecd8', '255,255,255', 1, 0.9); }); }
    },

    cubs({ s, now }) {
      const F = 150, k = ramp(s, 1, 6), fade = ramp(s, 0.4, 3); land(F, { hill: 0.7 });
      // 岩洞口：雄狮只剩一个淡淡的影子，幼狮各走各的
      poly([[60, F + 6], [84, 92], [128, 62], [190, 54], [252, 72], [300, 100], [330, F + 6]], '#232e4a', PALE, 0.9, 1.4); poly([[142, F + 6], [150, 112], [190, 92], [232, 108], [246, F + 6]], '#060914', PALE, 0.7, 1.1); for (let n = 0; n < 9; n++) seg(80 + n * 24, 122 - (n % 3) * 14, 92 + n * 24, 112 - (n % 3) * 14, PALE, 0.35, 0.9);
      lion(190, F + 8, 0.72, now, { a: 1 - 0.86 * fade }); for (const [n, x] of [262, 284, 276].entries()) { seg(x, F + 12 + n * 4, x + 15, F + 9 + n * 4, '236,226,206', 0.6 + 0.3 * fade, 2.4); } // 啃剩的旧骨头：没有新的猎物
      for (const [n, [x1, y1, d]] of [[34, 186, -1], [120, 252, -1], [292, 250, 1], [372, 190, 1]].entries()) { const P = bez(190 + (n - 1.5) * 14, F + 12, lerp(190, x1, 0.4), F + 40 + (n % 3) * 12, x1, y1, 20), u = 0.06 + 0.94 * k; A.steps(P, u, 12, CLAY, 0.55); const [x, y] = along(P, u); cub(x, y + 6, 0.8 + (y1 - 180) / 200, s < 6 ? now * 6 + n : n, d); }
    },

    room({ s, now, p }) {
      const F = 214, wind = p.pass * (1 - p.form), hush = p.form; room(F); const flow = ramp(s, 0.5, 4.5);
      // 横杆上搭着的羊毛毯，流苏平时垂着，有东西掠过就全飘起来
      seg(250, 92, 356, 92, WOOD, 1, 3); box(270, 92, 66, 54, '#4a3650', CLAY, 1, 1.2); for (const y of [104, 112, 128]) seg(271, y, 335, y, CLAY, 0.6, 1.4); const lift = p.pass * (0.75 - 0.25 * hush) ; for (let n = 0; n < 14; n++) { const x = 272 + n * 4.8, w = Math.sin(now * (hush > 0.5 ? 1 : 8) + n) * 0.12 * p.pass, t = Math.PI / 2 - lift * 1.9 + w; seg(x, 146, x + Math.cos(t) * 16, 146 + Math.sin(t) * 16, CLAY, 0.95, 1.4); }
      A.bed(40, F + 34, 96); lamp(330, F + 6, 1, 0.9 - 0.35 * p.pass, now, wind * 0.9);
      if (p.word > 0.02) { const P = bez(84, 82, 130, 60, 222, 172, 40), k = p.word * flow; path(part(P, k)); ink(HOLY, 0.35 * p.word, 1); for (let n = 0; n < 15; n++) { const u = n / 14; if (u < k) { const [x, y] = along(P, u); light(x, y + Math.sin(now * 2 + n) * 1.6, 1 + 1.4 * u * u, HOLY, p.word * (0.25 + 0.7 * u)); } } }
      if (p.pass > 0.01) { // 淡淡的一长片，从左边掠到右边；站住以后停在他面前，边缘一直散着
        const u = hush > 0 ? 1 : ramp(s, 0.2, 4.6), cx = lerp(lerp(-120, 292, u), 150, hush), w = lerp(150, 66, hush), a = p.pass; for (let n = 0; n < 9; n++) glow(cx + Math.sin(now * 0.7 + n * 2) * w * 0.35, lerp(128, 132, hush) + Math.cos(now * 0.6 + n) * lerp(12, 34, hush), w * (0.7 + RND[n][0] * 0.5), lerp(34, 74, hush), HOLY, 0.16 * a);
        for (let n = 0; n < 20; n++) { const [v, z, q] = RND[n + 200]; if (hush < 0.98) { const y = 88 + v * 84, x = cx + 60 - z * 60; path(Array.from({ length: 14 }, (_, i) => [x - i * 14, y + Math.sin(i * 0.5 - now * 3 + n) * 5])); ink(HOLY, a * (1 - hush) * (0.25 + 0.5 * q), 1.1); } if (hush > 0.02) { const x = cx + (v - 0.5) * 110, y0 = 74 + z * 34, y1 = 160 + q * 34; path(Array.from({ length: 10 }, (_, i) => [x + Math.sin(i * 0.8 + now * 0.9 + n) * 5, lerp(y0, y1, i / 9)])); ink(HOLY, a * hush * 0.12, 2.4); } }
      }
      const sh = Math.sin(now * 16) * 1.6 * p.pass * (1 - hush * 0.5); light(232 + sh, F - 14, 9.5, ELIPHAZ, 1);
    },

    asleep({ s, now }) {
      const F = 150, off = ramp(s, 0.2, 3.2), sh = ramp(s, 3, 4.4); land(F, { scrub: 0 });
      // 整座镇的灯一盏盏灭了，都睡着；只有一间里，橙色的光在发抖
      const H = [[18, 158, 54, 38], [92, 162, 60, 46], [308, 162, 58, 44], [380, 158, 52, 36], [-56, 206, 66, 42], [40, 216, 70, 46], [360, 216, 70, 46], [456, 206, 66, 42]]; town(F + 6, (n) => 0.9 * (1 - cl(off * 1.6 - (n % 5) * 0.12))); for (const [n, [x, y, w, h]] of H.entries()) house(x, y, w, h, 0.9 * (1 - cl(off * 1.7 - n * 0.09)));
      box(134, 128, 132, 112, '#1a1928', CLAY, 1, 1.5); box(128, 121, 144, 8, '#3a3448', CLAY, 1, 1.2); for (let r = 0; r < 8; r++) for (let n = 0; n < 6; n++) seg(140 + n * 21 + (r % 2) * 8, 138 + r * 12, 152 + n * 21 + (r % 2) * 8, 138 + r * 12, CLAY, 0.2, 0.7); seg(134, 240, 266, 240, CLAY, 0.9, 1.6); A.bed(146, 239, 46);
      const j = sh * Math.sin(now * 19) * 2.6; glow(224, 212, 52, 46, ELIPHAZ, 0.45); for (const [d, a] of [[-6, 0.35], [6, 0.35], [0, 1]]) light(224 + j + d * sh, 214 + Math.cos(now * 23) * sh * 1.2, 9, ELIPHAZ, a); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 224 + e * (20 + n * 7); path([[x, 202 - n], [x + e * 3, 208], [x, 214], [x + e * 3, 220 + n]]); ink(ELIPHAZ, sh * (0.95 - n * 0.25), 1.6); }
    },

    bowl({ s, now }) {
      const F = 208, k = ramp(s, 1.6, 4.4); land(F); above(k, 200, F + 6);
      // 大碗剖开看：暗里是清的，光一照，里面全是尘
      const W = (y) => 92 * Math.sqrt(cl(1 - ((y - 118) / 88) ** 2)); g.beginPath(); g.moveTo(104, 116); g.bezierCurveTo(106, 176, 150, 208, 178, 210); g.lineTo(222, 210); g.bezierCurveTo(250, 208, 294, 176, 296, 116); g.lineTo(284, 116); g.bezierCurveTo(282, 164, 244, 196, 200, 196); g.bezierCurveTo(156, 196, 118, 164, 116, 116); g.closePath(); fill('#6a4c38'); ink(CLAY, 1, 1.6);
      g.beginPath(); g.moveTo(117, 130); g.bezierCurveTo(122, 168, 158, 195, 200, 195); g.bezierCurveTo(242, 195, 278, 168, 283, 130); g.closePath(); fill(k > 0.02 ? `rgb(${Math.round(lerp(40, 120, k))},${Math.round(lerp(72, 138, k))},${Math.round(lerp(118, 156, k))})` : '#284876'); seg(117, 130, 283, 130, LAMP, 1, 1.5);
      for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 100], y = 134 + v * 56, x = 200 + (u - 0.5) * 1.72 * W(y) + Math.sin(now * 0.4 + n) * 3; if (Math.abs(x - 200) < W(y) * 0.9) { ell(x, y, 1.2 + w * 1.8, 1 + w * 1.2, w * 3); fill(`rgba(42,28,24,${0.95 * k})`); } } light(338, F + 4, 8, LAMP, 1); if (k > 0.3) for (let n = 0; n < 14; n++) { const [u, v] = RND[n + 240]; ell(338 + (u - 0.5) * 12, F + 4 + (v - 0.5) * 12, 1.2, 1); fill(`rgba(42,28,24,${0.8 * k})`); }
    },

    angels({ s, now }) {
      const k = ramp(s, 1.4, 5.6); sky(1); K.clouds(0.5); above(0.9, 200, 220); hills(250, L, R, 0.8); ground(250); light(200, 262, 3, LAMP, 0.9); // 地上小小的一点，是人
      // 上面的光挨个看过去：一排亮的里面，也有几点暗了一角
      const N = 17; for (let n = 0; n < N; n++) { const u = n - 8, x = 200 + u * 46, y = 116 + u * u * 1.15 + (n % 2) * 34, bad = [3, 6, 8, 11, 14].includes(n) ? cl(k * 2.4 - (n - 2) * 0.12) : 0, a = 1 - 0.62 * bad; glow(x, y, 34 * a, 40 * a, HOLY, 0.5 * a); g.beginPath(); g.moveTo(x, y - 24); g.quadraticCurveTo(x + 8, y - 3, x, y + 15); g.quadraticCurveTo(x - 8, y - 3, x, y - 24); g.closePath(); fill(`rgba(${HOLY},${a})`); if (bad > 0.02) { g.save(); g.clip(); g.fillStyle = `rgba(58,48,66,${bad})`; g.fillRect(x - 10, y - 8, 20, 30); g.restore(); g.beginPath(); g.moveTo(x, y - 24); g.quadraticCurveTo(x + 8, y - 3, x, y + 15); g.quadraticCurveTo(x - 8, y - 3, x, y - 24); g.closePath(); ink(RED, 0.8 * bad, 1.2); } }
    },

    clay({ s, now }) {
      const F = 196, k = ramp(s, 1.6, 6); land(F, { scrub: 0 });
      // 一间泥砖屋，剖开地面：底下没有石头，只是尘土，正一粒粒散掉
      g.fillStyle = '#3a2e30'; g.fillRect(L, F + 1, R - L, 300); seg(L, F, R, F, CLAY, 0.9, 1.4); for (let n = 0; n < 260; n++) { const [u, v, w] = RND[n], x = 200 + (u - 0.5) * (n % 2 ? 260 : 1180), y = F + 4 + v * 92; ell(x, y + (Math.abs(x - 200) < 80 ? 5 * k * w : 0), 1 + w * 1.4, 0.9 + w); fill(`rgba(${CLAY},${0.25 + 0.4 * w})`); }
      at(200, F, 0.035 * k, () => { house(0, 0, 150, 112, 0.25, { c: CLAY }); light(8, -26, 9, LAMP, 1); for (const P of [[[-60, 0], [-52, -26], [-62, -46], [-50, -74]], [[64, 0], [56, -20], [66, -44]], [[20, 0], [28, -12], [22, -20]]]) { path(part(P, k)); ink('10,8,16', 1, 3); path(part(P, k)); ink(CLAY, 0.7, 0.9); } });
      for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 60], t = mod(now * 0.28 + u, 1); ell(200 + (v - 0.5) * 190, F - 2 - w * 40 * (1 - t) + t * 6, 1.6, 1.3); fill(`rgba(${CLAY},${0.8 * k * Math.sin(Math.PI * t)})`); }
    },

    day({ s, now }) {
      const F = 206, t = cl(s / 7), x = lerp(-30, 430, t), y = 108 - 96 * Math.sin(Math.PI * cl(lerp(0.04, 0.96, t))); land(F, { scrub: 0, day: 0.95 * Math.sin(Math.PI * cl(lerp(0.12, 0.93, t))) });
      if (t < 0.99) A.sun(x, y, 12, now, 1 - ramp(s, 6.2, 7));
      // 太阳走过一天，泥屋一间间碎成土；没有一个人来看
      for (const [n, [q, w, h]] of [[66, 52, 40], [134, 58, 52], [206, 54, 44], [276, 60, 56], [344, 50, 40], [-30, 54, 44], [-120, 60, 50], [-220, 52, 42], [-330, 58, 48], [436, 56, 48], [530, 52, 40], [630, 60, 52], [740, 54, 44]].entries()) {
        const c = cl((t - 0.16 - (n % 5) * 0.15) * 5), z = ease(c); if (c < 0.6) at(q, F + 8, (n % 2 ? 1 : -1) * 0.1 * z, () => { g.save(); g.scale(1, 1 - 0.55 * z); house(0, 0, w, h, 0.7 * (1 - c)); g.restore(); if (c < 0.3) light(w * 0.5 + 9, -5, 5.4, LAMP, 1); });
        if (c > 0) { const a = cl(c * 1.6); for (let m = 0; m < 22; m++) { const [u, v, r] = RND[(m + n * 23) % 460], bx = q + (u - 0.5) * w * 1.35, top = h * 0.42 * (1 - Math.abs(u - 0.5) * 1.7); dim(a, () => at(bx, F + 8 - v * Math.max(2, top), r * 3, () => box(-4, -3, 8, 6, '#4a3a3e', CLAY, 0.9, 0.9))); } if (c < 1) for (let m = 0; m < 8; m++) glow(q + (RND[m + n][0] - 0.5) * w, F - 10 - 20 * z, 22, 16, CLAY, 0.35 * Math.sin(Math.PI * c)); ring(q + w * 0.5 + 12, F + 3, 5.4, LAMP, 0.7 * a, 1.2); }
      }
    },

    cord({ s, now }) {
      const F = 210, pull = ramp(s, 1.2, 2), f = ramp(s, 1.9, 4.4), e = ease(f); land(F);
      // 帐篷：绳子从地上拔出来，篷就塌下去，里面的光灭了
      const pole = lerp(0, 1.12, e), top = [200 + Math.sin(pole) * 92, F - Math.cos(pole) * 92], l = [200 - 96, F], r = [296 + 14 * e, F], ml = [lerp(152, 150, e), lerp(F - 72, F - 9, e)], mr = [lerp(250, 262, e), lerp(F - 72, F - 26, e)];
      glow(200, F - 24, 80 * (1 - f), 50 * (1 - f), ELIPHAZ, 0.6); path([l, ml, top, mr, r]); g.closePath(); fill('#2a3557'); ink(PALE, 0.95, 1.5); for (let n = 0; n < 6; n++) { const x = lerp(l[0], r[0], (n + 0.7) / 6.4); g.beginPath(); g.moveTo(x - 13, F); g.quadraticCurveTo(x - 4, F - 13 * e - n % 2 * 4, x + 15, F); ink(PALE, 0.75 * e, 1); } for (let n = 1; n < 9; n++) { const u = n / 9, a = u < 0.5 ? [lerp(ml[0], top[0], u * 2), lerp(ml[1], top[1], u * 2)] : [lerp(top[0], mr[0], u * 2 - 1), lerp(top[1], mr[1], u * 2 - 1)]; seg(a[0], a[1], lerp(l[0], r[0], u), F, PALE, 0.28, 0.7); }
      if (f < 0.6) dim(1 - f * 1.6, () => poly([[184, F], [200, F - 62], [216, F]], '#c98a4c', GOLD, 0.9, 1)); seg(200, F, ...top, WOOD, 0.6 + 0.4 * e, 2.6);
      seg(...mr, 330, F + 4, PALE, 0.8, 1.2); seg(331, F + 6, 328, F - 8, WOOD, 1, 2.6); // 右边的绳子还在
      const px = lerp(68, 96, pull), py = F + 4 - 40 * Math.sin(Math.PI * pull * 0.8) * (1 - f) - 2; g.beginPath(); g.moveTo(...ml); g.quadraticCurveTo(lerp(110, 96, pull), lerp(F - 34, F - 30, pull) * (1 - f) + (F + 6) * f, px, lerp(py, F + 14, f)); ink(PALE, 0.95, 1.4); at(px, lerp(py, F + 14, f), lerp(0, 1.4, pull), () => seg(-1, 4, 2, -10, WOOD, 1, 3)); ell(68, F + 6, 4, 1.8); fill('#060914'); ink(PALE, 0.7 * pull, 0.9);
      light(262, F + 24, 8, LAMP, 1 - f); ring(262, F + 24, 8.6, LAMP, 0.35 + 0.5 * f, 1.4);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
