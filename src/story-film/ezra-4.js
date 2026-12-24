// 《以斯拉记》第 4 章故事版的画面：要一起建的人、泄气的工地、一封封盖了泥印的皮卷、长了草的根基。
// 光：所罗巴伯 = 橙；耶书亚 = 薄荷绿；众人 = 蓝白；拦阻的人、告状的人 = 红；被买通的谋士 = 灰紫；亚哈随鲁 = 紫加金额带，亚达薛西 = 紫红加金额带。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, ARTAX, FOE, JESHUA, OFF, PRIEST, STONE, TATT, WARM, WOOD, ZERUB, rnd } from './ezra-1.js';
import { site } from './ezra-3.js';

export const BEATS = [
  { at: '就来见所罗巴伯和各族长', set: 'come', dur: 7, p: {} },
  { at: '自从亚述王以撒哈顿', set: 'moved', dur: 7.5, p: {} },
  { at: '要照波斯王古列的吩咐', set: 'refuse', dur: 7, p: {} },
  { at: '使犹大人泄气', set: 'scare', dur: 7.5, p: {} },
  { at: '还买通谋士', set: 'hire', dur: 7.5, p: {} },
  { at: '亚哈随鲁王一登基', set: 'ahas', dur: 7, p: {} },
  { at: '用的是亚兰字', set: 'aram', dur: 7.5, p: {} },
  { at: '掌管政令的利宏和书记伸帅', set: 'seals', dur: 8, p: {} },
  { at: '信上说，回来的犹大人', set: 'walls', dur: 7.5, p: {} },
  { at: '王家的收入必受亏损', set: 'tax', dur: 7.5, p: {} },
  { at: '查一查列祖的记事册', set: 'books', dur: 7.5, p: {} },
  { at: '他们最后说', set: 'west', dur: 7.5, p: {} },
  { at: '信在王面前念过了', set: 'read', dur: 7, p: {} },
  { at: '从前有过强盛的王', set: 'mighty', dur: 7.5, p: {} },
  { at: '直到我再下令', set: 'answer', dur: 7.5, p: {} },
  { at: '急忙到耶路撒冷去', set: 'force', dur: 7.5, p: {} },
  { at: '工程就停了', set: 'still', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 工地：没盖完的殿。长枪、泥印的信……第 4–6 章用 */
export function yard4(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = site(K), { box, fade, haze, log, plain, shape, temple } = S;
  /** 盖到一半的殿：built 0–1；两边搭着木架子；stuff 地上放不放石头木料 */
  const works = (x, gy, k, now, built, { scaff = 1, stuff = 1, weed = 0 } = {}) => at(x, gy, 0, () => { g.scale(k, k); temple(0, 0, 1, now, { built, lit: 0.35 }); if (scaff) for (const e of [-1, 1]) { for (const u of [92, 112]) seg(e * u, 2, e * u, -84, WOOD, 1, 2.2); for (const v of [-28, -56, -82]) seg(e * 88, v, e * 116, v, WOOD, 1, 2); for (const v of [-28, -56, -82]) for (const u of [92, 112]) for (const d of [-2, 0, 2]) seg(e * u - 3, v + d + 1.6, e * u + 3, v + d - 1.6, '236,214,170', 1, 1); } if (stuff) { for (let n = 0; n < 4; n++) box(-150 + n * 17 + (n > 2 ? -34 : 0), 12 - (n > 2 ? 11 : 0), 16, 11, '#59648a', '255,236,196', 1, 1); for (let n = 0; n < 4; n++) log(138 + n * 3, 8 + n * 5, 60, 5); } if (weed > 0.02) for (let n = 0; n < 60; n++) { const u = -160 + rnd(n) * 320, v = 2 + rnd(n + 40) * 20, h = (6 + rnd(n + 80) * 12) * weed; for (const d of [-1, 0, 1]) seg(u, v, u + d * h * 0.4 + Math.sin(now + n) * 0.8, v - h, '150,200,160', 0.9, 1); } });
  /** 皮卷的信：一行行亚兰字，底边一排泥印；seals 盖了几枚 */
  const deed = (x, y, w, h, { t = 1, seals = 1, rows, a = 1 } = {}) => fade(a, () => { S.scroll(x, y, w, h, { t, rows }); for (let n = 0; n < seals; n++) S.bulla(x - ((Math.ceil(seals) - 1) / 2) * 27 + n * 27, y + h / 2 + 5, 0.95 * cl(seals - n)); });
  /** 长枪，立着，底在 (x, y) */
  const spear = (x, y, h = 46, rot = 0) => at(x, y, rot, () => { seg(0, 0, 0, -h, '168,130,90', 1, 1.8); shape([[0, -h + 4], [-3.4, -h - 3, 0, -h - 13], [3.4, -h - 3, 0, -h + 4]]); g.closePath(); fill('#c98a50'); ink('255,222,170', 1, 0.8); });
  /** 翻倒的篮子，石灰和碎石撒出来 */
  const tipped = (x, y, d = 1) => at(x, y, 0, () => { g.scale(d, 1); shape([[-16, 2], [-20, -10, -10, -18], [8, -14], [12, -6, 9, 2]]); g.closePath(); fill('#8a6438'); ink('250,214,160', 1, 1.2); for (let n = 0; n < 4; n++) shape([[-17 + n * 6, 1], [-18 + n * 6.4, -9, -12 + n * 6, -16]]), ink('250,214,160', 0.5, 0.8); ell(9, -6, 3.4, 8); fill('#2a1c18'); ink('250,214,160', 1, 1); for (let n = 0; n < 6; n++) { ell(16 + n * 4.6, 1 - (n % 2) * 3, 3, 2.2); fill('#737ea4'); ink(STONE, 0.9, 0.7); } });
  /** 写字的苇笔，尖在 (x, y) */
  const pen = (x, y, k = 1) => at(x, y, 0.62, () => { g.scale(k, k); path([[0, 0], [-1.8, -7], [-2, -60], [2, -62], [1.8, -4]]); g.closePath(); fill('#8f6f3c'); ink('226,196,130', 1, 1); for (const v of [-18, -36, -52]) { seg(-2.8, v, 2.8, v - 1, '226,196,130', 1, 1.6); } });
  /** 一个放大的字（弯钩、斜笔，只是记号）；i 哪一种 */
  const GLY = [[[[-6, -6], [6, -6], [5, 8]]], [[[5, -9], [-2, 1], [5, 3], [-2, 11]]], [[[-7, -5], [-3, 7], [0, 4], [0, -4]], [[0, 4], [6, -5]]], [[[-6, -6], [6, 7]], [[5, -6], [-2, 0]], [[-5, 0], [-6, 7]]], [[[6, -6], [-5, -5], [-5, 6], [6, 5]]], [[[-5, -6], [5, -6]], [[1, -6], [0, 8], [-5, 9]]], [[[4, -6], [6, -2], [-1, 8]], [[-5, -5], [0, 0]]]];
  const glyph = (x, y, k, i, c = '70,44,30') => { for (const l of GLY[i % 7]) { path(l.map(([u, v]) => [x + u * k, y + v * k])); ink(c, 1, 2.6 * k); } };
  void haze; void plain; void shape; void ell;
  return { ...S, deed, glyph, pen, spear, tipped, works };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, palm, path, seg } = K;
  const S = yard4(K), { altar, bowl, box, bulla, camel, courier, curve, deed, dust, fade, first, folk, haze, house, jeru, kingOf, letter, one, pen, plain, road, ruin, script, shape, smoke, spear, spray, steps, throne, works } = S;
  void bulla; void script; void PALE;
  const base = (now, b, o) => { plain(150, 0.25); works(200, 206, 1.02, now, b, o); };
  return {
    come({ now, s }) {
      base(now, 0.2); const t = ramp(s, 0.2, 4.6); folk(16, 40, 190, 238, 262, now, { r: 3.8 }); one(150, 232, ZERUB, 8); one(120, 240, JESHUA, 8); for (let n = 0; n < 14; n++) { const x = lerp(520 + n * 12, 232 + (n % 7) * 23 + (n > 6 ? 10 : 0), t), y = 238 + Math.floor(n / 7) * 18 + rnd(n) * 5; one(x, y, FOE, n ? 4.4 : 7); } spray(224, 238, now, { dir: Math.PI, wide: 0.7, far: 46, n: 12, c: '250,170,150', a: ramp(s, 4, 5.4) });
    },
    moved({ now, s }) {
      plain(140); shape([[L, 160], [60, 128, 150, 152], [190, 166, 230, 162]]); ink(STONE, 0.2, 1); const f = curve([470, 150], [360, 170], [330, 220], [150, 226]); road(f, 12, 30); road((q) => [lerp(470, R + 40, q), 150], 12, 12); const t = cl(s / 6.4); // 从很远的地方被迁来，在这里安了家，自己也有坛
      for (let n = 0; n < 26; n++) { const q = cl(t * 1.3 - n * 0.02), [x, y] = f(q); if (q > 0) one(x + (rnd(n) - 0.5) * 16, y + (rnd(n + 9) - 0.5) * 12, FOE, lerp(2.2, 4, q), 0.95); } altar(74, 236, 0.86, now, { fire: 0.7 * ramp(s, 3.6, 6) }); smoke(74, 180, 80, now, 1 * ramp(s, 4, 6.4)); for (let n = 0; n < 7; n++) one(20 + n * 20, 262 + (n % 2) * 8, FOE, 4.2, ramp(s, 3 + n * 0.2, 4 + n * 0.2)); for (const [x, y] of [[-40, 200], [-110, 216], [146, 196], [196, 204]]) fade(ramp(s, 2, 4.6), () => house(x, y, 40, 28, 1)); jeru(330, 150, 0.36, now, { homes: 0.3, temple: 0.2 });
    },
    refuse({ now, s }) {
      base(now, 0.2); const t = ramp(s, 1.4, 5.4); for (let n = 0; n < 13; n++) one(66 + n * 13, 236 + (n % 2) * 8, n === 11 ? ZERUB : n === 9 ? JESHUA : LAMP, n === 11 || n === 9 ? 8 : 4.4); for (let n = 0; n < 14; n++) { const x = lerp(232 + (n % 7) * 23, 330 + n * 26, t), y = 238 + Math.floor(n / 7) * 18 + rnd(n) * 5 + t * 10; one(x, y, FOE, n ? 4.4 : 7); } steps((q) => [lerp(250, 372, q), 262], t, FOE, 1.2, 0.08); // 一群人留下，一群人掉头走
      haze(224, 240, 20, 60, 0.0); S.scroll(200, 98, 90, 50, { t: 1, rows: 3, seal: 0.8 });
    },
    scare({ now, s }) {
      const t = ramp(s, 1, 5); base(now, 0.3); g.fillStyle = `rgba(8,10,26,${0.28 * t})`; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(420, 176 + rnd(n) * 150, t), y = 168 + rnd(n + 7) * 84; seg(x, y + 8, x, y - 4, WOOD, 1, 2); S.flame(x, y - 4, 13, now); haze(x, y - 8, 26, 24, 0.8, FOE); } // 四周一圈火把；工地上的灯缩成一团，暗下去
      for (let n = 0; n < 18; n++) { const a = n * 2.39996, r = lerp(130, 44, t) * Math.sqrt((n + 1) / 18); one(200 + Math.cos(a) * r, 240 + Math.sin(a) * r * 0.28, LAMP, lerp(4.4, 3.2, t), 1 - 0.45 * t); } S.tipped(84, 270, 1); S.tipped(312, 268, -1);
    },
    hire({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760] }); S.table(200, 238, 210, 40); const t = ramp(s, 0.4, 3.6), u = ramp(s, 3.6, 7); one(60, 214, FOE, 9); for (let n = 0; n < 3; n++) one(338 + (n % 2) * 18, 196 + n * 22, TATT, 7.4); for (let n = 0; n < 18; n++) { const q = cl(t * 1.6 - n * 0.035), x = lerp(96, 262 + (n % 6) * 8, q), y = 194 - Math.floor(n / 6) * 5 - Math.sin(Math.PI * q) * 30; ell(x, y, 5, 3); fill('#a9b5d6'); ink('240,246,255', 1, 0.8); } // 银子推过去，建殿的计划被划掉
      fade(1, () => { S.scroll(186, 128, 156, 84, { t: 0, rows: 4 }); at(186, 162, 0, () => { g.scale(0.52, 0.52); const c = '90,56,34'; for (const [x, y, w, h] of [[-88, -10, 176, 10], [-60, -106, 120, 96], [-84, -56, 24, 46], [60, -56, 24, 46], [-14, -62, 28, 52]]) { g.beginPath(); g.rect(x, y, w, h); ink(c, 1, 2.4); } for (const v of [-37, -42, -69, -74]) seg(-60, v, 60, v, c, 0.7, 1.4); }); }); for (let n = 0; n < 5; n++) { const q = cl(u * 5 - n); if (q > 0) shape([[128 + n * 8, 96 + n * 13], [186, 90 + n * 14, 128 + n * 8 + 100 * q, 104 + n * 13]]), ink('176,60,44', 1, 3.4); }
    },
    ahas({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 30, 370, 430, 540, 650, 760] }); S.cloth(94, 148, 42, 92, 'purple', now, 1); S.cloth(252, 306, 42, 92, 'purple', now, 1); throne(200, 216, 1.14); const t = ramp(s, 0.1, 2.4); kingOf(200, lerp(246, S.seatY(216, 1.14), t), AHAS, 10); const f = curve([430, 280], [360, 250], [300, 262], [232, 246]), u = ramp(s, 2, 6), [x, y] = f(u); one(x, y, FOE, 7); letter(x - 22, y - 10, 1.15, -0.1); steps((q) => [f(q)[0], f(q)[1] + 12], u, FOE, 1, 0.08);
    },
    aram({ now, s }) {
      S.room(230); haze(200, 120, 230, 130, 0.6); const t = cl((s - 0.3) / 6.4); S.scroll(204, 118, 330, 156, { t: 0, rows: 5 }); const n = 5, i = Math.floor(t * n), q = t * n - i; { const per = 17; for (let r = 0; r < n; r++) for (let m = 0; m < per; m++) if (r * per + m < t * n * per) { if (rnd(r * 31 + m + 5) > 0.15) S.glyph(346 - m * 17.2, 64 + r * 27, 0.95, Math.floor(rnd(r * 17 + m) * 7)); } } // 字从右往左写
      if (t < 1) pen(lerp(346, 52, q), 66 + i * 27 + 8, 1.3); else pen(330, 232, 1.2); S.lamp(40, 226, 1.4, now, 1); one(372, 250, FOE, 7);
    },
    seals({ now, s }) {
      plain(196); S.table(200, 252, 330, 40); haze(200, 130, 190, 110, 0.6); const N = 9, u = cl((s - 0.4) / 6.2) * N; deed(200, 124, 262, 118, { t: 1, rows: 7, seals: u }); const C = [FOE, '246,146,110', '214,120,140', '236,170,96', '200,130,176', '230,120,70', '188,150,120', '244,180,140', '206,110,110']; for (let n = 0; n < N; n++) { const x = 92 + n * 27, t = cl(u - n + 0.6), done = u > n + 1; one(x, 268 - (done ? 0 : 34 * Math.sin(Math.PI * cl(t))), C[n], n < 2 ? 7 : 5.2, t > 0 ? 1 : 0.45); } // 各地各族的人，一个接一个把印按上去
      for (const e of [-1, 1]) folk(12, 200 + e * 190, 200 + e * 520, 214, 280, now, { c: FOE, r: 3.6, a: 0.7 });
    },
    walls({ now, s }) {
      plain(170); const t = ramp(s, 0.4, 6); haze(200, 130, 260, 130, 0.55 * t, FOE); jeru(200, 226, 1.16, now, { homes: 0.55, wall: t, temple: 0.3 }); for (let n = 0; n < 12; n++) one(200 + (n - 5.5) * 32, 240 + (n % 2) * 6, LAMP, 3.6); one(26, 262, FOE, 8); one(48, 272, FOE, 6); spray(36, 256, now, { dir: -0.5, wide: 0.6, far: 70, n: 14, c: '250,150,130' }); // 从远处看过去，城墙一段段接起来
    },
    tax({ now, s }) {
      plain(140, 0.2); S.palaceFar(336, 152, 0.52, now); jeru(20, 160, 0.5, now, { homes: 0.6, wall: 1, temple: 0.3 }); const f = curve([56, 172], [150, 260], [270, 250], [336, 160]); road(f, 30, 12); const stop = ramp(s, 3, 5); for (let n = 0; n < 9; n++) { const q = ((now * 0.09 + n / 9) % 1), [x, y] = f(q); if (q < stop * 1.02) continue; const k = lerp(0.62, 0.3, q); S.donkey(x, y + 4, k, now * 5 + n, { pack: 1 }); } // 往王宫去的税，从城这头断了
      const G = lerp(0, 1, stop); box(18, 158 - 0, 0.1, 0.1, '#000'); at(56, 176, 0, () => { box(-24, -46, 48, 46, '#364060', STONE, 1, 1.4); S.leaf(-15, -36, 15 * G + 0.01, 36, 1); S.leaf(15 - 15 * G, -36, 15 * G + 0.01, 36, -1); if (G < 0.98) haze(0, -16, 20, 24, 0.9 * (1 - G)); }); const B = (x, v) => { for (let n = 0; n < 12; n++) { if (n > 12 * v) continue; ell(x + (n % 4) * 9 - 13, 262 - Math.floor(n / 4) * 6, 5.4, 3.4); fill('#d8a748'); ink('255,246,214', 1, 0.8); } }; bowl(330, 280, 34, 'gold'); { const v = 1 - 0.9 * ramp(s, 3.4, 7); for (let n = 0; n < 16 * v; n++) { ell(308 + (n % 6) * 9, 250 - Math.floor(n / 6) * 6, 5.4, 3.4); fill('#d8a748'); ink('255,246,214', 1, 0.8); } } void B; kingOf(336, 134, ARTAX, 5);
    },
    books({ now, s }) {
      S.room(214); S.archive(16, 14, 112, 180, 3, 4, 3); S.archive(272, 14, 112, 180, 3, 4, 9); S.lamp(70, 236, 1.3, now, 1); const t = ramp(s, 0.6, 3); S.scroll(200, 128, 176, 142, { t: 0, open: 0.35 + 0.65 * t, rows: 6 }); if (t > 0.9) { const u = ramp(s, 2.8, 6); g.save(); g.beginPath(); g.rect(118, 62, 168, 132); g.clip(); fade(cl(u * 2), () => { haze(200, 150, 110, 70, u, '236,110,60'); ruin(200, 178, 0.74, now, { ember: u, weed: 0 }); S.script(122, 280, 70, 2, 11, 1, 0); }); g.restore(); } // 册子里记着：这座城烧过
shape([[308, 240], [312, 262, 332, 262], [352, 262, 356, 240]]); g.closePath(); fill('#7a5638'); ink('250,214,160', 1, 1.3); shape([[309, 240], [320, 232, 326, 226], [336, 224, 342, 233], [350, 236, 355, 240]]); g.closePath(); fill('#dfe5f4'); ink('255,255,255', 1, 1); for (let n = 0; n < 9; n++) seg(318 + n * 4, 236 - (n % 3) * 3, 320 + n * 4, 235 - (n % 3) * 3, '150,160,190', 1, 1.2); one(296, 250, FOE, 7);
    },
    west({ now, s }) {
      S.route(now, { t: 0, lit: 1 }); for (let n = 0; n < 24; n++) { const x = 44 + rnd(n) * 190, y = 60 + rnd(n + 40) * 200; if (Math.hypot(x - 76, y - 220) < 24) continue; const a = 1 - ramp(s, 1 + (1 - (x - 44) / 190) * 0 + rnd(n) * 4, 2 + rnd(n) * 4); house(x, y, 12, 9, a); if (a > 0) haze(x, y - 3, 16, 12, a); else if (a < 1) seg(x, y, x, y, GOLD, 0, 1); } const t = ramp(s, 1, 6.4); if (t > 0) { path([[L, -400], [128, -400], [128, -20], [140, 38], [176, 46], [250, 76], [300, 116], [336, 168], [392, 236], [440, 300], [R, 400], [R, 700], [L, 700]]); g.closePath(); fill(`rgba(6,8,22,${0.62 * t})`); } kingOf(382, 262, ARTAX, 7); haze(76, 214, 40, 30, 0.9 * t, FOE); // 大河以西一片一片暗下去
    },
    read({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 26, 374, 430, 540, 650, 760] }); throne(84, 220, 1.04); kingOf(84, S.seatY(220, 1.04), ARTAX, 10); const t = ramp(s, 0.4, 3); S.scroll(256, 118, 196, 108, { t: 1, rows: 7, open: 0.3 + 0.7 * t }); one(256, 210, OFF, 8); spray(240, 200, now, { dir: Math.PI + 0.3, wide: 0.5, far: 100, n: 20, a: ramp(s, 2.4, 3.6) }); for (let n = 0; n < 4; n++) { const u = ramp(s, 3 + n * 0.8, 4.4 + n * 0.8); fade(u, () => letter(lerp(460, 306 - (n % 2) * 40, u), 262 - Math.floor(n / 2) * 13, 1.1, 0.03)); } S.table(286, 292, 130, 20);
    },
    mighty({ now, s }) {
      plain(150, 0.4); shape([[-40, 226], [60, 176, 120, 170], [280, 170], [340, 176, 440, 226]]); g.closePath(); fill('#24305a'); ink(STONE, 0.8, 1.3); first(200, 172, 0.92, 1); haze(200, 110, 150, 100, 0.8); for (let n = 0; n < 12; n++) { const x = 30 + n * 30; if (n > 3 && n < 8) continue; house(x, 206 - 26 * Math.sin((n / 11) * Math.PI), 28, 24, 1); } kingOf(200, 190, '236,200,120', 8); // 从前强盛的时候：各地的贡物往这里送
      for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const q = cl(s / 6.4 * 1.1 - n * 0.09), x = 200 + e * lerp(440, 40 + n * 34, q), y = lerp(276, 246, q) + (n % 2) * 8; if (n % 2) S.donkey(x, y, 0.62, q < 1 ? now * 5 + n : 0, { dir: -e, pack: 1 }); else camel(x, y, 0.62, q < 1 ? now * 5 + n : 0, 1, -e); }
    },
    answer({ now, s }) {
      const t = cl((s - 0.2) / 3.4), u = ramp(s, 4.4, 7.4); plain(180, 0.15); S.palaceFar(-60, 190, 0.8, now); kingOf(56, 150, ARTAX, 9); deed(210, 100, 230, 110, { t, rows: 6, seals: ramp(s, 3.6, 4.2) }); road((q) => [lerp(L - 20, R + 20, q), 254], 34, 34); const x = lerp(-60, 256, u); dust(x, 256, 1, now, 1); courier(x, 258, 1.05, now, 1, OFF);
    },
    force({ now, s }) {
      base(now, 0.3); const t = ramp(s, 0.2, 4.4), u = ramp(s, 3, 6.6); for (let n = 0; n < 18; n++) { const x = lerp(470 + n * 16, 176 + (n % 9) * 25 + (n > 8 ? 12 : 0), t), y = 240 + Math.floor(n / 9) * 24; spear(x + 7, y + 10, 46 + rnd(n) * 8, (rnd(n + 5) - 0.5) * 0.14); one(x, y, FOE, n ? 4.8 : 7.4); } for (let n = 0; n < 16; n++) { const x = lerp(60 + (n % 8) * 26, -190 + (n % 8) * 33, u), y = 244 + Math.floor(n / 8) * 18; one(x, y, n === 7 ? ZERUB : n === 6 ? JESHUA : LAMP, n === 6 || n === 7 ? 7.4 : 4.2, 1 - 0.35 * u); } fade(ramp(s, 3, 4), () => { S.tipped(46, 276, 1); S.tipped(124, 278, -1); });
    },
    still({ now, s }) {
      const q = cl(s / 7) * 3, d = Math.sin(Math.PI * (q % 1)) * (q < 3 ? 1 : 0); K.sky(1 - d * 0.5); K.dawn(d * 0.5); K.hills(150, L - 80, R + 80, 0.8); S.ground(150, '#18213f'); works(200, 206, 1.02, now, 0.3, { weed: ramp(s, 0.6, 6.6) * 1.25 }); { const a = Math.PI * (1 - (q % 1)); if (q < 3) S.sun(200 - Math.cos(a) * 190, 150 - Math.sin(a) * 110, 9, now, 0.9); } S.lamp(200, 262, 1.6, now, 1 - ramp(s, 3, 5)); if (s > 4.4) smoke(224, 250, 60, now, 1.4 * (1 - ramp(s, 6.4, 8))); void TAU; void PRIEST; void WARM; void palm; // 太阳起落几回，草盖过石头，灯灭了
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
