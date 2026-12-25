// 《希伯来书》第 13 章的画面：最后一件件的嘱咐；昨天今天永远一样的那一位；出到营外；守夜的带领人；祝福和问安。
// 光色与布景照第 8–12 章：耶稣金光、祭司橙、写信的人一盏没名字的白光（WRITER）；提摩太淡绿，和《腓立比书》一致。
// 营外、城门外那几刻：烧祭物只画远处一堆火和烟；十字架只有两根木头，立在远处，上面没有人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { yardFar } from './hebrews-1.js';
import { CORE, SAND } from './legacy/exodus-1.js';
import { abraham } from './legacy/genesis-17.js';
import { BLOOD, RND, WARM, hebKit, zion } from './hebrews-8.js';

export const BEATS = [
  { at: '弟兄相爱的心', set: 'brothers', dur: 7, p: {} },
  { at: '不知不觉就款待了天使', set: 'strangers', dur: 8, p: {} },
  { at: '好像和他们一同被囚', set: 'prisoners', dur: 7.5, p: {} },
  { at: '人人都要尊重', set: 'marriage', dur: 7, p: {} },
  { at: '我决不撇下你，也决不丢弃你', set: 'money', dur: 7.5, p: {} },
  { at: '主是帮助我的，我不害怕', set: 'helper', dur: 7.5, p: {} },
  { at: '仔细看他们一生的结局', set: 'leaders', dur: 7.5, p: {} },
  { at: '直到永远也是一样', set: 'same', dur: 8, p: {} },
  { at: '不要被各种各样怪异的教导带走了', set: 'carried', dur: 7.5, p: {} },
  { at: '我们有一座祭坛', set: 'altar', dur: 7, p: {} },
  { at: '它们的身体却在营外烧掉', set: 'outside', dur: 7.5, p: {} },
  { at: '在城门外受苦', set: 'gate', dur: 8, p: {} },
  { at: '担当他所受的羞辱', set: 'goout', dur: 8, p: {} },
  { at: '我们寻求的是那将来的城', set: 'tocome', dur: 8, p: {} },
  { at: '把赞美当作祭献给上帝', set: 'praise', dur: 7.5, p: {} },
  { at: '不要忘了行善和与人分享', set: 'share', dur: 7.5, p: {} },
  { at: '时刻警醒', set: 'watch', dur: 8, p: {} },
  { at: '好让我早一点回到你们那里', set: 'pray', dur: 7.5, p: {} },
  { at: '把群羊的大牧人我们的主耶稣', set: 'shepherd', dur: 8.5, p: {} },
  { at: '在各样善事上装备你们', set: 'equip', dur: 7.5, p: {} },
  { at: '简短地写信给你们', set: 'brief', dur: 7, p: {} },
  { at: '已经被释放了', set: 'timothy', dur: 7.5, p: {} },
  { at: '从意大利来的人', set: 'greetings', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOE = '226,96,78', DUSK = '#2b2636', TIM = '170,212,140', HOLY = '255,250,226', GUEST = '190,170,214';

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, light } = K, H = hebKit(K), A = abraham(K), { T, L1, P, jesus, writer, priest, folk } = H, { fade, glow, prints, quad, sheep, shrine, view } = T;
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0), city = (x, y, k, now, lit) => zion(K, H, x, y, k, now, lit);
  const basin = (x, y, k) => { T.bowl(x, y, k, 0); ell(x, y + 2 * k, 43 * k, 9 * k); fill('#6e1f2a'); ink(BLOOD, 1, 1.2); };
  /** 一段城墙，当中一座门；门口中间在 (x, y) */
  const gateWall = (x, y, k, x0, x1) => { quad([[x0, y], [x1, y], [x1, y - 74 * k], [x0, y - 74 * k]], '#3d3a50', SAND, 0.95, 1.5); for (let r = 1; r < 6; r++) { seg(x0, y - r * 12.4 * k, x1, y - r * 12.4 * k, SAND, 0.26, 0.9); for (let u = x0 + (r % 2) * 13; u < x1; u += 26) seg(u, y - r * 12.4 * k, u, y - (r - 1) * 12.4 * k, SAND, 0.2, 0.8); } for (const e of [-1, 1]) { const c = x + e * 34 * k; quad([[c - 14 * k, y], [c + 14 * k, y], [c + 14 * k, y - 98 * k], [c - 14 * k, y - 98 * k]], '#4a4660', SAND, 1, 1.6); seg(c - 17 * k, y - 98 * k, c + 17 * k, y - 98 * k, SAND, 1, 3); } quad([[x - 20 * k, y], [x + 20 * k, y], [x + 20 * k, y - 62 * k], [x - 20 * k, y - 62 * k]], '#d8a058', SAND, 1, 1.5); glow(x, y - 28 * k, 54 * k, 0.7, '255,206,132'); };
  const hill = () => { T.shape([[60, 330], [90, 246], [170, 226, 216, 196], [270, 170, 330, 196], [390, 226, R, 240], [R, 330]]); g.closePath(); fill('#29222f'); ink(SAND, 0.85, 1.4); };
  const bricks = () => { g.fillStyle = '#121426'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 13; r++) for (let n = -8; n < 14; n++) { const x = n * 64 + (r % 2) * 32, y = 206 - r * 24; quad([[x, y], [x + 62, y], [x + 62, y - 22], [x, y - 22]], n % 2 ? '#1f2338' : '#1b1f32', PALE, 0.22, 0.8); } T.earth(208, '#1f1b2a', SAND, 0.6); };
  return {
    brothers({ s, now }) {
      // 一盏灯的火递给下一盏，递出去的那一盏没有变暗；一直递到最后一个人
      const q = cl((s - 0.4) / 5.4) * 6; L1.room(now, { FY: 206 }); P.table(200, 186, 330, 40); glow(200, 150, 70 + 30 * q, 0.3 + 0.1 * q, '244,176,96'); for (let n = 0; n < 7; n++) { const x = 62 + n * 46, on = cl(q - n + 1), y = 244 + (n % 2) * 9; P.lamp(x, 184, 0.86, now, on); light(x - 2, y, 6.4, LAMP, 0.45 + 0.55 * on); if (on > 0.5) glow(x - 2, y, 32, 0.6, WARM); } const u = q % 1, n = Math.floor(q); if (q < 6) light(lerp(62 + n * 46, 108 + n * 46, u) - 12, 166 - Math.sin(u * Math.PI) * 20, 3.6, '255,214,130', 1);
    },
    strangers({ s, now }) {
      const k = ramp(s, 0.4, 3.4), h = ramp(s, 4.6, 7.2); sky(1); K.moon(60, 40, 0.8, 0); T.far(150, 0.7); T.earth(156, DUSK, SAND, 0.5); P.room(262, 236, 230, 118, { now, lit: 1 }); L1.mat(268, 232, 130); P.loaf(262, 226, 1.1); P.loaf(280, 228, 1); T.bowl(240, 224, 0.26, 1, '122,34,48'); light(334, 212, 6.6, LAMP, 1); light(316, 226, 5.8, LAMP, 1); L1.prints((t) => [lerp(-30, 160, t), 256 - t * 14], 1, GUEST, 1.1, 0.07); [[0, 206], [0.14, 226]].forEach(([d, X], n) => { const t = cl(k * 1.14 - d), x = lerp(-20, X, t), y = lerp(250, n ? 222 : 212, t); light(x, y - step(now, t < 1, n), 6, GUEST, 1 - h); if (h > 0) { glow(x, y, 70 * h, 0.95 * h, HOLY); light(x, y - 3 * h, 7, HOLY, h); for (let m = 0; m < 12; m++) { const a = (m / 12) * TAU + now * 0.2, r = 18 + (m % 3) * 6; ell(x + Math.cos(a) * r, y - 3 + Math.sin(a) * r, 1.3, 1.3); fill(`rgba(${HOLY},${0.9 * h})`); } } });
    },
    prisoners({ s, now }) {
      const k = ramp(s, 0.8, 4.4), q = ramp(s, 4, 6.6); bricks(); quad([[320, 208], [372, 208], [372, 112], [320, 112]], '#4a3a30', '214,166,124', 1, 1.6); for (let n = 1; n < 4; n++) seg(320 + n * 13, 114, 320 + n * 13, 206, '214,166,124', 0.5, 1); glow(150, 210, 60 + 110 * q, 0.8 * q, '244,176,96'); P.chain(60, 150, 124, 226, 12, { w: 1 }); P.chain(104, 146, 168, 234, 12, { w: 1 }); for (const [x, y] of [[130, 232], [172, 240], [100, 246]]) light(x, y, 6.4, LAMP, 0.5 + 0.5 * q);
      // 有人从门口进来，带着灯和饼，就在他们中间坐下
      [[214, 238, 0], [148, 256, 0.16]].forEach(([X, Y, d], n) => { const t = cl(k * 1.16 - d), x = lerp(346, X, t), y = lerp(200, Y, t); if (t > 0) light(x, y - step(now, t < 1, n), 6.6, WARM, cl(t * 6)); if (!n && t > 0.05) P.loaf(x + 18, y + 8, 1); }); if (k > 0.05) P.lamp(lerp(330, 196, k), lerp(206, 262, k), 0.7, now, 1);
    },
    marriage({ s, now }) {
      const k = ramp(s, 0.4, 5.6); sky(1); K.dawn(0.3); glow(200, 150, 220, 0.5 + 0.4 * k, '255,206,150'); T.far(160, 0.7); T.earth(166, '#2f2f36', SAND, 0.55); L1.house(200, 226, 1.7, now, { lit: 1 }); // 门边两棵葡萄藤往上长，在门楣上连成一条
      const V = (e, t) => [200 + e * lerp(96, 0, cl((t - 0.5) * 2)), lerp(226, 128, cl(t * 2)) - Math.sin(t * 9) * 4]; for (const e of [-1, 1]) { g.beginPath(); for (let m = 0; m <= 30; m++) g.lineTo(...V(e, (m / 30) * k)); ink('120,150,96', 1, 2.8); for (let m = 1; m < 15; m++) { const t = m / 15; if (t > k) break; const [x, y] = V(e, t); ell(x + (m % 2 ? 6 : -5), y + 4, 6, 4.4, m); fill('#4f7a4c'); ink('176,220,150', 0.9, 0.9); if (m % 4 === 2) for (const [a, b] of [[0, 9], [-4, 13], [4, 13], [0, 17]]) { ell(x + a, y + b, 3, 3); fill('#7a4a86'); } } } light(lerp(120, 188, k), 246, 7.4, '255,226,158', 1); light(lerp(280, 212, k), 246, 7, '250,206,218', 1);
    },
    money({ s, now }) {
      // 一边是一堆银钱；一边是一块饼、一盏灯，和一直坐在旁边的那一位。人离开银钱，坐到这边来
      const k = ramp(s, 1.2, 5); L1.room(now, { FY: 206 }); T.shape([[330, 256], [322, 236, 338, 222], [350, 214, 366, 222], [386, 234, 378, 256], [352, 262, 330, 256]]); g.closePath(); fill('#6a4e3c'); ink(SAND, 1, 1.4); T.shape([[340, 222], [334, 214, 342, 208], [354, 212, 366, 208], [372, 214, 364, 222]]); g.closePath(); fill('#7a5a44'); ink(SAND, 1, 1.2); for (let n = 0; n < 26; n++) { const q = RND[n + 300], x = 330 - q * 62, y = 260 - (1 - q) * RND[n + 330] * 26 + RND[n + 360] * 6; ell(x, y, 6.6, 4.6, RND[n + 390] - 0.5); fill('#a9b2ca'); ink('240,246,255', 1 - 0.5 * k, 1); ell(x, y, 3.4, 2.2, RND[n + 390] - 0.5); ink('90,100,130', 0.9, 0.8); } glow(316, 232, 80, 0.5 * (1 - k), '214,224,248'); P.table(108, 214, 120, 30); P.loaf(96, 208, 1.4); P.lamp(136, 212, 0.9, now, 1); jesus(60, 232, 11, now); glow(100, 220, 60 + 90 * k, 0.7 * k, GOLD); prints((t) => [lerp(274, 162, t), 262 - t * 6], k, LAMP, 1.3, 0.12); light(lerp(266, 156, k), 246 - step(now, k > 0 && k < 1), 7, LAMP, 1);
    },
    helper({ s, now }) {
      const k = ramp(s, 1.2, 5.6); sky(1); T.far(170, 0.6); T.earth(176, DUSK, SAND, 0.5); glow(200, 170, 60 + 270 * k, 0.9 * k, GOLD); glow(200, 170, 110 * k, 0.9 * k, CORE); for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU + 0.1, d = lerp(62, 176, k) + (n % 3) * 20, x = 200 + Math.cos(a) * d * 1.25, y = 226 + Math.sin(a) * d * 0.34; seg(x + 6, y + 9, x + 6, y - 22, '222,156,96', 0.9, 1.5); light(x, y - step(now, k > 0 && k < 1, n), 4.6, FOE, 0.95 - 0.35 * k); } jesus(200, 196, 13, now, k); light(200, 232, 7.4, LAMP, 1);
    },
    leaders({ s, now }) {
      const k = ramp(s, 1.6, 7); sky(1); glow(330, 90, 230, 0.9, GOLD); glow(330, 90, 90, 0.8, CORE); T.far(160, 0.6); T.earth(166, DUSK, SAND, 0.55); const F = (t) => [lerp(-20, 330, t) + Math.sin(t * 5) * 24 * (1 - t), lerp(264, 120, t ** 1.2)]; prints(F, 1, WARM, 1.9, 0.045); [0.9, 0.78, 0.66].forEach((t, n) => { const [x, y] = F(t); light(x, y - 12, 6 - n * 0.4, WARM, 1); glow(x, y - 12, 40, 0.7, GOLD); }); for (let n = 0; n < 6; n++) { const t = 0.5 * k + 0.02 - n * 0.055; if (t < 0) continue; const [x, y] = F(t); light(x + (n % 2 ? 7 : -4), y - 10 - step(now, k < 1, n), 6, LAMP, 1); }
    },
    same({ s, now }) {
      // 同一个地方：早晨、正午、夜里；树从苗长大又落叶；当中那盏灯始终一样大、一样亮
      const u = cl(s / 7.4), d = Math.max(0, Math.sin(u * Math.PI)), gr = ramp(u, 0, 0.45), old = ramp(u, 0.6, 1); sky(1 - 0.75 * d); K.dawn(0.85 * d); { const x = lerp(-20, 420, u), y = 150 - Math.sin(u * Math.PI) * 120; glow(x, y, 80, d, GOLD); light(x, y, 10, '255,206,120', d); } if (old > 0) K.moon(320, 48, old, 0); T.far(168, 0.8); T.earth(174, d > 0.5 ? '#3a4038' : '#2b2c34', SAND, 0.6); fade(1 - 0.8 * old, () => P.tree(76, 226, 26 + 110 * gr, 1, 0.8 * gr * (1 - old), now)); for (let n = 0; n < 14; n++) if (old > 0) { const t = cl(old * 1.6 - RND[n] * 0.6); ell(76 + (RND[n + 20] - 0.5) * 120, lerp(140, 236, t), 3.4, 1.8, n); fill(`rgba(206,150,80,${old})`); } fade(gr, () => L1.house(326, 222, 0.9, now, { lit: old })); glow(200, 200, 130, 0.85, GOLD); jesus(200, 204, 14, now);
    },
    carried({ s, now }) {
      const k = ramp(s, 0.6, 3); sky(0.9); K.wind(k); P.gust(k, now, 10, 230); T.far(170, 0.6); T.earth(176, DUSK, SAND, 0.5); P.tree(196, 236, 150, 1, 0.6, now); glow(196, 226, 130, 0.85, GOLD); jesus(196, 226, 11, now); for (const [x, y] of [[150, 244], [172, 256], [222, 256], [244, 242]]) { light(x, y, 6.2, LAMP, 1); glow(x, y, 28, 0.6, WARM); }
      // 各种颜色的风吹过来，没有靠着树的几盏被卷走
      [['236,150,96', 60], ['190,130,220', 100], ['120,196,190', 140], ['226,110,120', 24]].forEach(([c, y], n) => { for (let m = 0; m < 3; m++) { const t = (now * 0.22 + m / 3 + n * 0.13) % 1, x = lerp(-120, 520, t); g.beginPath(); g.moveTo(x - 70, y + 10); g.bezierCurveTo(x - 30, y - 14, x + 10, y + 22, x + 50, y); ink(c, 0.85 * k * Math.sin(Math.PI * t), 2.6); } }); [[70, 236], [104, 252], [40, 254]].forEach(([x, y], n) => { const t = ramp(s, 2 + n * 0.8, 6 + n * 0.5); light(lerp(x, 330 + n * 26, t), lerp(y, 60 + n * 30, t) + Math.sin(now * 2 + n) * 12 * t, 5.8, LAMP, 1 - 0.45 * t); });
    },
    altar({ s, now }) {
      const k = ramp(s, 0.6, 4.6); sky(1); T.far(140, 0.6); T.earth(146, DUSK, SAND, 0.5); yardFar(T, 70, 190, 1.75, now); glow(304, 180, 70 + 170 * k, 0.9 * k, GOLD); for (let r = 0; r < 4; r++) for (let n = 0; n < (r > 2 ? 4 : 5); n++) { const x = 304 + (n - (r > 2 ? 1.5 : 2)) * 21 + (r % 2 ? 4 : -2), y = 236 - r * 14; path([[x - 11, y], [x - 9, y - 13], [x + 7, y - 15], [x + 11, y - 2], [x + 6, y + 2]]); g.closePath(); fill(n % 2 ? '#57506a' : '#4b465e'); ink(SAND, 0.95, 1.2); } if (k > 0) T.fire(304, 180, 1.3 * k, now); for (let n = 0; n < 4; n++) seg(270 + n * 4, 178 - n * 3, 338 - n * 4, 178 - n * 3, '196,150,100', 1, 4); glow(304, 160, 60, 0.6 * k, CORE); for (const [x, y] of [[250, 252], [274, 262], [306, 264], [338, 260], [362, 248]]) { light(x, y, 6, LAMP, 0.6 + 0.4 * k); glow(x, y, 26, 0.7 * k, WARM); }
      // 帐幕里的祭司走到半路就停住
      const t = ramp(s, 2, 5); for (const n of [0, 1]) priest(lerp(150, 200 - n * 20, t), lerp(222, 236 + n * 12, t) - step(now, t > 0 && t < 1, n), 6.4, now);
    },
    outside({ s, now }) {
      const k = ramp(s, 0.6, 5); sky(1); T.far(120, 0.6); T.earth(126, '#322a36', SAND, 0.5); for (const [x, y] of [[24, 160], [70, 146], [128, 142], [186, 148], [228, 166], [238, 200], [206, 228], [140, 238], [76, 236], [22, 214], [-6, 186], [-60, 160], [-70, 220]]) A.tent(x, y, 0.72, 1, 1); yardFar(T, 100, 190, 0.98, now, { fire: 0.4 }); priest(lerp(176, 142, k), 204, 5, now); basin(lerp(166, 132, k), 208, 0.2);
      // 营外老远一堆火
      const F = (t) => [lerp(206, 344, t), lerp(210, 236, t)]; prints(F, k, PALE, 1.2, 0.07); const f = ramp(s, 3.4, 6.4); if (f > 0) { T.smoke(350, 214, 170, 54, now, f); T.fire(350, 238, 1.7 * f, now); } else { ell(350, 238, 26, 7); fill('#4a3a36'); } if (k < 1) for (const d of [0, 0.08]) { const [x, y] = F(Math.max(0, k - d)); priest(x, y - 8 - step(now, 1, d * 20), 4.8, now); }
    },
    gate({ s, now }) {
      const k = ramp(s, 0.4, 2.8), off = ramp(s, 3.2, 4.4), on = ramp(s, 5, 7.6); sky(1); K.dawn(0.1 + 0.4 * on); T.far(176, 0.6); T.earth(196, DUSK, SAND, 0.5); hill(); P.cross(300, 184, 78, { lit: 0.25 + 0.3 * on, now }); gateWall(56, 238, 1.1, L, 118); const x = lerp(56, 246, k), y = lerp(226, 170, k); prints((t) => [lerp(70, 246, t), lerp(244, 190, t)], k, WARM, 1.2, 0.08); if (on > 0) glow(246, 170, 60 + 330 * on, 0.8 * on, GOLD); jesus(x, y - step(now, k < 1), 10, now, 1 - off); if (off > 0) ring(246, 170, 10, WARM, off * (1 - 0.5 * on), 1.8); for (const [a, b] of [[100, 262], [132, 252], [156, 268], [64, 266], [30, 262], [190, 262]]) { light(a, b, 5.8, LAMP, 1 - on); light(a, b, 6, WARM, on); }
    },
    goout({ s, now }) {
      const k = ramp(s, 0.6, 6.4); sky(1); K.dawn(0.16); T.far(176, 0.6); T.earth(196, DUSK, SAND, 0.5); hill(); glow(300, 150, 190, 0.85, GOLD); jesus(300, 164, 13, now); gateWall(56, 238, 1.1, L, 118); for (let n = 0; n < 8; n++) light([-100, -72, -44, -16, 4, 104, 90, -130][n], 149 + (n % 2) * 3, 4.4, FOE, 0.95); for (let n = 0; n < 9; n++) { const t = (now * 0.45 + n / 9) % 1, y = 150 + (n % 3) * 18, x = lerp(100, 210, t); seg(x, y + t * 30, x + 9, y + t * 30 + 2, FOE, 0.8 * Math.sin(Math.PI * t), 2); } const F = (t) => [lerp(56, 286, t), lerp(238, 196, t) + Math.sin(t * Math.PI) * 18]; prints(F, k, LAMP, 1.2, 0.06); for (let n = 0; n < 8; n++) { const t = 0.94 * k - n * 0.075 + 0.02; if (t < 0) continue; const [x, y] = F(t); light(x, y - 10 - step(now, k < 1, n) + (n % 2) * 6, 6, LAMP, 1); if (t > 0.6) glow(x, y - 10, 30, 1.75 * (t - 0.6), WARM); }
    },
    tocome({ s, now }) {
      const k = ramp(s, 0.8, 6.8); sky(1 - 0.4 * k); K.dawn(0.55 * k); glow(300, 110, 260, 0.35 + 0.6 * k, GOLD); fade(0.2 + 0.8 * k, () => city(300, 150, 0.6, now, 1)); T.far(176, 0.6); T.earth(182, DUSK, SAND, 0.55); fade(1 - 0.75 * k, () => L1.house(36, 226, 1, now, { lit: 1 - k })); if (k > 0) for (let n = 0; n < 16; n++) { ell(-10 + RND[n] * 100, 226 + RND[n + 20] * 10, 5 + RND[n + 40] * 5, 3.4); fill('#3b3a50'); ink(PALE, 0.7 * k, 0.9); } const x = lerp(40, 236, k); for (let n = 0; n < 7; n++) light(x + 14 - n * 20 - (n > 2 ? 26 : 0), 246 - k * 20 + n * 3 - step(now, k < 1, n), 6, LAMP, 1);
      // 卷起来的帐棚，两个人抬着走
      at(x - 40, 240 - 14 * k, 0, () => { quad([[-20, 6], [20, 6], [18, -7], [-18, -7]], '#4a3a3e', SAND, 1, 1.4); seg(-28, -10, 28, -10, '196,150,100', 1, 3); for (const e of [-10, 10]) seg(e, -9, e, 6, '226,194,112', 1, 1.6); });
    },
    praise({ s, now }) {
      // 众人开口，声音一圈圈往上；到了枝头就结成果子
      const k = ramp(s, 0.8, 6.8); sky(1); K.dawn(0.25); glow(200, 90, 240, 0.4 + 0.5 * k, GOLD); T.far(184, 0.7); T.earth(190, '#2d3230', '176,196,150', 0.55); P.tree(200, 226, 168, 1, k, now); [[40, 246], [82, 258], [126, 248], [274, 248], [318, 258], [360, 246]].forEach(([x, y], n) => { light(x, y, 6.4, LAMP, 1); glow(x, y, 30, 0.6 * k, WARM); for (let m = 0; m < 3; m++) { const t = (now * 0.24 + m / 3 + n * 0.17) % 1, X = lerp(x, 200 + (x - 200) * 0.3, t), Y = lerp(y - 10, 118, t); glow(X, Y, 12, 0.8 * Math.sin(Math.PI * t), WARM); ell(X, Y, 2.4, 2.4); fill(`rgba(255,244,206,${Math.sin(Math.PI * t)})`); } });
    },
    share({ s, now }) {
      const k = ramp(s, 0.6, 5.6), q = ramp(s, 4.4, 6.4); sky(1); K.moon(200, 36, 0.8, 0); T.far(150, 0.7); T.earth(156, DUSK, SAND, 0.55); L1.house(56, 222, 1.15, now, { lit: 1 }); L1.house(340, 222, 1.15, now, { lit: q });
      // 一只篮子的饼，从亮着的人家提到黑着的人家
      L1.prints((t) => [lerp(90, 304, t), 262], k, LAMP, 1.2, 0.08); const x = lerp(96, 288, k); light(x, 240 - step(now, k > 0 && k < 1), 7, LAMP, 1); P.basket(x + 22, 254, 30); for (let n = 0; n < 4; n++) P.loaf(x + 13 + n * 6, 240 - (n % 2) * 4, 0.8); for (const [a, b] of [[330, 244], [354, 252]]) { light(a, b, 6, LAMP, 0.35 + 0.65 * q); glow(a, b, 36, 0.8 * q, WARM); } P.loaf(94, 258, 1); light(68, 246, 6, LAMP, 1);
    },
    watch({ s, now }) {
      // 夜里各家都熄了灯，月亮从东走到西；城墙上那几盏一直没灭
      const u = cl(s / 7.4); sky(1); K.moon(lerp(20, 380, u), 84 - Math.sin(u * Math.PI) * 58, 1, 0); if (u > 0.8) K.dawn((u - 0.8) * 2); T.far(140, 0.7); T.earth(146, DUSK, SAND, 0.5); [[40, 206, 0.8], [140, 196, 0.72], [250, 198, 0.74], [356, 206, 0.8]].forEach(([x, y, z], n) => L1.house(x, y, z, now, { lit: 1 - ramp(s, 0.4 + n * 0.4, 1.4 + n * 0.4) })); quad([[L, 232], [R, 232], [R, 330], [L, 330]], '#34324a', PALE, 0.9, 1.5); for (let r = 0; r < 4; r++) { seg(L, 246 + r * 14, R, 246 + r * 14, PALE, 0.25, 0.9); for (let x = L + (r % 2) * 16; x < R; x += 32) seg(x, 232 + r * 14, x, 246 + r * 14, PALE, 0.2, 0.8); } [[76, 0], [200, 1], [324, 2], [-60, 3], [470, 4]].forEach(([x, n]) => { const X = x + Math.sin(now * 0.5 + n) * 16; P.lamp(x + 30, 230, 0.9, now, 1); light(X, 220, 7, '255,214,150', 1); glow(X, 220, 60, 0.8, GOLD); });
    },
    pray({ s, now }) {
      // 左边一盏没名字的白光；右边那间屋里众人的祷告一点点飞过来，他就上路往回走
      const k = ramp(s, 3, 7); sky(1); T.far(150, 0.7); T.earth(156, DUSK, SAND, 0.55); L1.house(30, 216, 0.9, now, { lit: 1 }); P.room(318, 240, 150, 110, { now, lit: 1 }); const Q = [[276, 226], [300, 232], [324, 226], [348, 232], [366, 224]]; folk(Q.map(([x, y], n) => [x, y, n]), now, 1, 5.8); const F = (t) => [lerp(56, 226, t), lerp(240, 246, t) + Math.sin(t * 5) * 6]; L1.road((t) => F(t * 1.1), 9, 9, 0.8); const [x, y] = F(k); for (let n = 0; n < 16; n++) { const t = (now * 0.22 + n / 16) % 1, [a, b] = Q[n % 5]; ell(lerp(a, x, t), lerp(b - 8, y - 14, t) - Math.sin(t * Math.PI) * 86, 2, 2); fill(`rgba(255,244,206,${Math.sin(Math.PI * t)})`); } writer(x, y - 12 - step(now, k > 0 && k < 1), 8, now); if (k > 0.8) glow(x, y - 12, 50, (k - 0.8) * 4, WARM);
    },
    shepherd({ s, now }) {
      // 山洞的石头滚开，金光从里面出来，往上走；羊一只只跟在后面
      const o = ramp(s, 0.4, 2), k = ramp(s, 1.8, 7); sky(1 - 0.5 * k); K.dawn(0.15 + 0.7 * k); glow(330, 70, 230, 0.8 * k, GOLD); T.far(180, 0.7); T.shape([[L, 330], [L, 170], [-160, 120, -30, 118], [70, 116, 130, 176], [160, 214, 230, 210], [320, 196, 380, 140], [460, 100, R, 110], [R, 330]]); g.closePath(); fill('#2d3432'); ink(SAND, 0.9, 1.5); T.shape([[24, 218], [22, 180, 46, 170], [72, 164, 88, 186], [94, 200, 92, 218]]); g.closePath(); fill('#07080f'); ink(SAND, 1, 1.6); glow(58, 200, 60, 0.9 * o * (1 - 0.6 * k), GOLD); at(lerp(58, 0, o), 196, -2 * o, () => { ell(0, 0, 25, 25); fill('#5a5464'); ink(SAND, 1, 1.6); for (const [a, b] of [[-9, -6], [7, 4], [-3, 11]]) { ell(a, b, 4, 2.4); ink(SAND, 0.4, 0.8); } }); const F = (t) => [lerp(58, 350, t), t < 0.45 ? lerp(212, 232, t / 0.45) : lerp(232, 150, ease((t - 0.45) / 0.55))]; const [x, y] = F(0.94 * k); for (let n = 5; n >= 0; n--) { const t = 0.94 * k - 0.13 - n * 0.095; if (t > 0) { const [a, b] = F(t); fade(cl(t * 14), () => sheep(a, b + 6, 0.62, k < 1 ? now * 5 + n : 0, 0)); } } jesus(x, y - 14 - step(now, k < 1), 12, now, o);
    },
    equip({ s, now }) {
      // 每个人身边都落下一样做事用的东西：灯、篮子、书卷、饼、瓦罐、手杖
      const k = ramp(s, 0.6, 5.4); L1.room(now, { FY: 200 }); glow(200, 70, 220, 0.6, GOLD); const it = [(x, y) => P.lamp(x, y, 0.9, now, 1), (x, y) => P.basket(x, y, 28), (x, y) => L1.rolled(x, y - 6, 1), (x, y) => { P.loaf(x - 6, y - 4, 1); P.loaf(x + 8, y - 3, 1); }, (x, y) => K.jar(x, y, 28, 1), (x, y) => seg(x - 3, y + 2, x + 8, y - 34, '196,150,100', 1, 3.4)]; [[46, 226], [108, 238], [170, 228], [230, 228], [292, 238], [350, 226]].forEach(([x, y], n) => { const q = cl(k * 1.7 - n * 0.13), Y = lerp(90, y + 34, ease(q)); if (q > 0) fade(cl(q * 3), () => at(x + 18, Y, 0, () => { g.scale(1.55, 1.55); it[n](0, 0); })); light(x - 8, y - 10, 6.6, LAMP, 1 - q); light(x - 8, y - 10, 7, WARM, q); if (q > 0) glow(x - 8, y - 10, 30, 0.6 * q, GOLD); });
    },
    brief({ s, now }) { H.desk(now, { write: ramp(s, 0.2, 5.4), pen: 1 }); },
    timothy({ s, now }) {
      const o = ramp(s, 0.4, 2), k = ramp(s, 1.6, 6.8); sky(1); K.dawn(0.35 * k); T.far(166, 0.7); T.earth(172, DUSK, SAND, 0.55); quad([[L, 226], [128, 226], [128, 96], [L, 96]], '#2c3050', PALE, 1, 1.6); for (let r = 1; r < 7; r++) { seg(L, 226 - r * 19, 128, 226 - r * 19, PALE, 0.25, 0.9); for (let x = -412 + (r % 2) * 17; x < 128; x += 34) seg(x, 226 - r * 19, x, 245 - r * 19, PALE, 0.2, 0.8); } quad([[40, 226], [92, 226], [92, 140], [40, 140]], '#0b0d18', PALE, 1, 1.8); quad([[40, 226], [lerp(92, 22, o), 226 + 10 * o], [lerp(92, 22, o), 140 - 5 * o], [40, 140]], '#5a4232', '214,166,124', 1, 1.6); P.chain(74, 246, 116, 250, 6, { w: 1 }); prints((t) => [lerp(66, 296, t), 258 - t * 12], k, TIM, 1.3, 0.07); light(lerp(66, 294, k), lerp(214, 238, ramp(k, 0, 0.3)) - step(now, k > 0 && k < 1), 7.6, TIM, o); writer(330, 236, 8, now); if (k > 0.85) glow(312, 236, 90, (k - 0.85) * 5, WARM);
    },
    greetings({ s, now }) {
      // 两岸：这边白光和从意大利来的人，那边一座小城；船把信带过去，问安跟着一路亮过去
      const k = cl(s / 6), q = ramp(s, 5, 7.6), C1 = '#2a2a38'; sky(1); K.dawn(0.25 + 0.3 * q); K.water(0, 3, 0.03, 172); T.shape([[L, 330], [L, 186], [-60, 176, 50, 186], [96, 200, 116, 250], [120, 290, 120, 330]]); g.closePath(); fill(C1); ink(SAND, 0.9, 1.4); T.shape([[R, 330], [R, 180], [420, 170, 330, 188], [292, 204, 286, 250], [280, 290, 280, 330]]); g.closePath(); fill(C1); ink(SAND, 0.9, 1.4); L1.village(388, 196, 0.6, 0.3 + 0.7 * q, now, 0.3); writer(36, 214, 8.4, now); for (const [x, y] of [[8, 234], [34, 244], [62, 232], [80, 246], [-30, 226]]) light(x, y, 5.6, '246,196,150', 1); const x = lerp(146, 256, k); at(x, K.sea(x, 3, 0.03, 172) + 2, Math.sin(now) * 0.03, () => { g.scale(0.62, 0.62); K.ship({ sail: 1 }); }); for (let n = 0; n < 14; n++) { const t = n / 13; if (t < k * 1.05) { ell(lerp(44, 356, t), 200 - Math.sin(t * Math.PI) * 120, 2.6, 2.6); fill(`rgba(255,240,196,${0.6 + 0.4 * Math.sin(now * 3 - n)})`); } } for (const [a, b] of [[320, 226], [346, 236], [372, 226], [400, 238], [440, 228]]) { light(a, b, 5.8, LAMP, 1 - q); light(a, b, 6, WARM, q); } glow(370, 210, 150, 0.7 * q, GOLD);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
