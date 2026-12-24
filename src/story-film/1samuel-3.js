// 《撒母耳记上》第 3 章故事版的画面：上帝夜里呼唤撒母耳。
// 光照第 1 章：撒母耳 暖白，以利 橙，以利的两个儿子 黄绿，以色列人 蓝白。耶和华不画样子：声音是从上面来的金色弧线，来了站在那里就是一片高高的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELI, SAMUEL, SONS, shiloh } from './1samuel-1.js';

const STONE = '222,204,170', WOOD = '196,150,100', DARK = '142,92,140';
const RND = (() => { const r = seeded(1303); return Array.from({ length: 400 }, () => r()); })();

export const BEATS = [
  { at: '那些日子，耶和华的话很少', set: 'rare', dur: 7, p: {} },
  { at: '他的眼睛开始昏暗', set: 'dim', dur: 6.5, p: {} },
  { at: '撒母耳躺在耶和华的殿里', set: 'lamp', dur: 7, p: { z: 1 } },
  { at: '耶和华呼唤撒母耳。撒母耳说', set: 'call', dur: 6, p: {} },
  { at: '他就去躺下了', set: 'night', dur: 7.5, p: {}, n: 1 },
  { at: '耶和华又一次呼唤撒母耳', set: 'night', dur: 7.5, p: {}, n: 2 },
  { at: '以利这才明白', set: 'night', dur: 7.5, p: {}, n: 3 },
  { at: '如果再有人叫你', set: 'listen', dur: 7, p: {} },
  { at: '耶和华来了，站在那里', set: 'stand', dur: 7, p: {} },
  { at: '两只耳朵都要嗡嗡作响', set: 'ears', dur: 7, p: {} },
  { at: '他却没有制止他们', set: 'guilt', dur: 7, p: {} },
  { at: '永远得不到赎罪', set: 'stain', dur: 7.5, p: {} },
  { at: '就开了耶和华殿的门', set: 'dawnd', dur: 7, p: {} },
  { at: '请不要瞒着我', set: 'ask', dur: 6.5, p: {} },
  { at: '什么也没有隐瞒', set: 'tell', dur: 7, p: {} },
  { at: '他看怎样好，就怎样做吧', set: 'bow', dur: 7, p: {} },
  { at: '他的话没有一句落空', set: 'words', dur: 7.5, p: {} },
  { at: '从但到别是巴', set: 'dan', dur: 8, p: {} },
  { at: '耶和华继续在示罗显现', set: 'again', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const S = shiloh(K), { above, motes, ark, bowl, box, cam, curve, day, fade, gate, haze, house, inside, land, mat, olive, one, prints, quad, rings, road, say, seat, shape, smoke, stand, stoneAltar, tabernacle, tufts, village, ox, FY } = S;
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  /** 从上面来的声音：一道道金弧落下来 */
  const voice = (x, y, a, now, n = 4) => { if (a <= 0.01) return; haze(x, y - 190, 210, 150, 0.9 * a); motes(x, y - 200, 40, 190, Math.PI * 0.27, Math.PI * 0.73, now, a, { n: n * 9, flow: 0.16, k: 1.2 }); };
  /** 躺着：席子上平铺一条毯子，光贴在毯子上（毯子鼓起来再加一点光会像人身）。dir 光靠哪边 */
  const lying = (x, y, c, now, r = 8, dir = -1, a = 1) => { blanket(x, y, c, dir); one(x + dir * 28, y + 1, c, r, a, now); };
  const blanket = (x, y, c, dir = -1) => { const m = x - dir * 34, f = m - dir * 26; mat(m, y + 16, 42, 1); for (const [v, w] of [[12, 14], [7.5, 12.5], [3, 13.2]]) box(f - w, y + v - 5, w * 2, 4.6, '#4a4060', c, 0.8, 1); }; // 席子空着，被子叠在另一头；光停在席子旁边，不放在枕头的位置
  /** 夜里的圣所：右边是约柜、灯和撒母耳的席子，左边隔着一道幔子是以利躺的地方 */
  const EX = 62, SX = 250;
  const nightRoom = (now, { lamp = 0.75, dark = 0.55 } = {}) => { inside(now, { vx: 332, part: 0.5, lx: 178, lamp, dark, arkGlow: 0.6 }); box(L, 40, 124 - L, FY - 40, '#1b1a2c'); for (let x = 100; x > L; x -= 30) seg(x, 40, x + 2, FY, '170,150,146', 0.28, 1); box(120, 34, 9, FY - 34, '#8a6238', GOLD, 0.9, 1.1); shape([[129, 40], [152, 42], [148, 90, 131, 128]]); g.closePath(); fill('#2f3a72'); ink(PALE, 0.8, 1.1); for (const e of [6, 12, 17]) seg(129 + e, 42, 131 + e * 0.4, 112, PALE, 0.35, 0.8); };
  return {
    rare({ now, s }) {
      sky(1); land(188); moon(56, 40, 1, 0); tabernacle(232, 200, 1.05, now, { open: 0.25, glow: 0.5 }); // 难得有一道光落下来，还没有到地上就淡了
      const t = cl((s - 0.4) / 5), a = Math.sin(Math.PI * cl(t * 1.1)), y = lerp(-40, 66, t); haze(250, y, 80, 60, 0.9 * a); motes(250, y - 60, 8, 74, 0.7, Math.PI - 0.7, now, a, { n: 24, flow: 0.12 }); const k = ramp(s, 1, 5); one(300, 236, ELI, 8.5, 1, now); one(lerp(176, 262, k), 240, SAMUEL, 5.5, 1, now); prints((q) => [lerp(160, lerp(170, 256, k), q), 254], 1, SAMUEL, 0.8, 0.12); jar(lerp(188, 274, k), 254, 18); // 提着灯油
    },
    dim({ now, s }) {
      nightRoom(now, { lamp: 0.8, dark: 0.35 }); const t = ramp(s, 0.6, 4.6); g.fillStyle = `rgba(5,7,16,${0.74 * t})`; g.fillRect(L, -400, R - L, 1100); haze(178, 132, lerp(120, 46, t), lerp(100, 40, t), 1.1); // 灯在他眼里只剩一小团
      haze(178, 128, lerp(60, 22, t), lerp(50, 18, t), 0.9, '255,226,160'); lying(88, 238, ELI, now, 11, 1); 
    },
    lamp({ now, s, p }) {
      cam(lerp(1, 1.42, p.z), lerp(200, 262, p.z), 200, 200, () => { inside(now, { vx: 318, part: 0.62, lx: 206, lamp: 0.72, dark: 0.3, arkGlow: 1 }); lying(268, 236, SAMUEL, now, 7.5); });
    },
    call({ now, s }) {
      const t = ramp(s, 0.4, 2), k = ramp(s, 2.4, 4.6); cam(1.3, 236, 200, 200, () => { inside(now, { vx: 330, part: 0.5, lx: 158, lamp: 0.7, dark: 0.4, arkGlow: 0.7 }); voice(238, 238, t, now); if (k < 0.05) lying(262, 236, SAMUEL, now, 7.5); else blanket(262, 236, SAMUEL); if (k >= 0.05) { one(lerp(234, 238, k), lerp(237, 206, k), SAMUEL, lerp(7.5, 9.5, k), 1, now); rings(238, 206, k, SAMUEL, 3, 15, now); } });
    },
    night({ now, s, B }) {
      const n = B.n, z = n === 2 ? lerp(1, 1.5, ramp(s, 1.6, 4)) : n === 3 ? lerp(1, 1.12, ramp(s, 3.4, 5.6)) : 1; cam(z, lerp(200, 108, ramp(z, 1, 1.5)), 212, 212, () => { nightRoom(now, { lamp: lerp(0.8, 0.6, n / 3), dark: 0.5 }); const c = 1 - ramp(s, 1, 2.2), go = ramp(s, 0.9, 3), back = n < 2 ? ramp(s, 4.4, 7) : 0, u = go - back, wake = n === 3 ? ramp(s, 3.4, 5.6) : 0; voice(SX, 234, n === 3 ? Math.max(c, 0.55 * wake) : c, now);
      blanket(SX + 8, 238, SAMUEL); const x = lerp(SX - 22, n === 2 ? 126 : 108, u), y = 238 - Math.sin(Math.PI * u) * 5; for (let m = 0; m < n; m++) { const last = m === n - 1; prints((q) => [lerp(SX - 26, 108, q), 256 + m * 7], last ? go : 1, SAMUEL, 0.9, 0.08); }
      if (wake < 0.05) lying(EX, 238, ELI, now, 9, 1); else { blanket(EX - 6, 238, ELI, 1); one(lerp(EX + 28, EX + 4, wake), lerp(239, 206, wake), ELI, lerp(9, 11.5, wake), 1, now); haze(EX + 4, 206, 90, 80, wake); rings(EX + 4, 206, wake, GOLD, 3, 19, now); }
      one(x, y, SAMUEL, 7.5, 1, now); if (n < 3) { const q = ramp(s, 2.8, 3.4) * (n === 2 ? 1 : 1 - ramp(s, 4.6, 5.6)); say(EX + 26, 234, -0.5, now, ELI, q, 34, 13); } if (n < 2 && back > 0.98) rings(x, y, 0.7, SAMUEL, 2, 12, now);
      if (wake > 0) for (let m = 0; m < 14; m++) { const q = m / 13; ell(lerp(EX + 12, SX - 10, q), lerp(192, 96, q) + Math.sin(q * 6) * 5, 1.6, 1.6); fill(`rgba(${GOLD},${wake > q ? 0.85 : 0})`); } }); // 他想到声音是从哪里来的
    },
    listen({ now, s }) {
      nightRoom(now, { lamp: 0.55, dark: 0.55 }); one(EX + 8, 214, ELI, 11, 1, now); say(EX + 8, 214, 0.08, now, ELI, 1 - ramp(s, 2, 3.4), 40, 16); const u = ramp(s, 1.4, 4.4), x = lerp(112, SX - 20, u); prints((q) => [lerp(112, x - 4, q), 258], 1, SAMUEL, 0.9, 0.1); if (u > 0.98) lying(SX + 8, 238, SAMUEL, now, 7.5); else { blanket(SX + 8, 238, SAMUEL); one(x, 238, SAMUEL, 7.5, 1, now); } const k = ramp(s, 4.6, 6.4); rings(SX - 20, 239, k, SAMUEL, 3, 15, now); haze(SX - 20, 239, 80, 70, k, SAMUEL); // 等着听
    },
    stand({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 3, 5); cam(1.24, 218, 200, 200, () => { inside(now, { vx: 336, part: 0.55, lx: 118, lamp: 0.5, dark: 0.5 * (1 - t * 0.6), arkGlow: 0.8 + 0.4 * t }); haze(226, 130, 92, 200, 1.5 * t); haze(226, 130, 46, 160, 1.3 * t, '255,240,206'); for (let n = 0; n < 13; n++) { const x = 226 + (n - 6) * 8, h = 150 - Math.abs(n - 6) * 13 + Math.sin(now * 1.1 + n) * 7; seg(x, 210, x + Math.sin(now * 0.7 + n) * 2, 210 - h * t, '255,240,206', 0.5 * t * (1 - Math.abs(n - 6) / 8), 1.6); } blanket(178, 240, SAMUEL); one(lerp(150, 162, k), lerp(240, 214, k), SAMUEL, 8.5, 1, now); motes(226, 190, 20, 70, 2.5, 3.8, now, t, { n: 14, flow: 0.18 }); });
    },
    ears({ now, s }) {
      sky(1); land(150); const t = ramp(s, 0.4, 5); above(200, 0.9, now); for (let n = 0; n < 4; n++) { const q = cl(t * 1.5 - n * 0.16); for (let m = 0; m < 7; m++) { const a = m * 0.9 + n * 0.37; g.beginPath(); g.ellipse(200, 158, 24 + q * (380 + n * 10), 10 + q * 116, 0, a, a + 0.42); ink(GOLD, 0.9 * (1 - q * 0.55) * (q > 0 ? 1 : 0), 2); } } [[44, 178, 0.34, 0.1], [330, 172, 0.32, 0.5], [118, 226, 0.46, 0.7], [292, 240, 0.5, 0.3], [-90, 214, 0.44, 0.6], [500, 208, 0.44, 0.2]].forEach(([x, y, k, d], n) => { const hit = ramp(s, 1 + Math.hypot(x - 200, y - 158) / 80, 1.8 + Math.hypot(x - 200, y - 158) / 80), j = Math.sin(now * 26 + n) * 0.8 * hit; village(x + j, y, k, 0.35 + 0.6 * hit, now, d); for (const e of [-1, 1]) { const px = x + e * 24 + j * 2; folk(px, y + 13, 5.2); for (const w of [-1, 1]) for (let m = 0; m < 3; m++) { g.beginPath(); g.arc(px + w * 3, y + 13, 7 + m * 4, w < 0 ? Math.PI - 0.6 : -0.6, w < 0 ? Math.PI + 0.6 : 0.6); ink(GOLD, hit * (0.95 - m * 0.25), 1.3); } } });
    },
    guilt({ now, s }) {
      sky(0.6); land(186); const t = ramp(s, 0.6, 5.4); house(268, 206, 1.7, now, { lit: 1 - 0.9 * t, stair: 1 }); one(66, 206, SONS, 9.5, 1, now); one(104, 222, SONS, 9.5, 1, now); for (const [x, y, a] of [[40, 246, 0.4], [88, 258, 2.6]]) at(x, y, a, () => bowl(0, 0, 0.95, 0)); for (let n = 0; n < 5; n++) { ell(56 + n * 14, 250 + (n % 2) * 9, 5, 3.4, n); fill('#9a4450'); ink('250,170,170', 0.9, 0.9); } // 地上是被糟蹋的祭物
      { const C = Array.from({ length: 11 }, (_, n) => [172 + n * 19, 92 - Math.sin((n / 10) * Math.PI) * 20 + (n % 2) * 7 + Math.sin(now * 0.6 + n) * 1.5, 17 + RND[n] * 8]); fade(t, () => { for (const [x, y, r] of C) { ell(x, y, r * 1.25, r); ink('150,130,176', 0.8, 2.6); } for (const [x, y, r] of C) { ell(x, y, r * 1.25, r); fill('rgb(34,26,48)'); } }); smoke(84, 194, 84, now, 0.6 * t, 1.2); haze(268, 160, 130, 70, 0.6 * t, '20,14,30'); } // 咒诅像一团团黑烟，从儿子那里罩到整座房子上
      seat(196, 268, 1.05); one(196, 226, ELI, 9.5, 1, now); ring(196, 226, 16, ELI, 0.7, 1.1);
    },
    stain({ now, s }) {
      sky(0.8); land(192); above(150, 0.55, now); stoneAltar(92, 238, 1.25, now, { smoke: 1 }); for (let n = 0; n < 4; n++) { const t = ramp(s, 0.3 + n * 1.3, 1.5 + n * 1.3), up = ramp(s, 1.3 + n * 1.3, 2.3 + n * 1.3); if (t < 1 || up < 1) fade((1 - up) * Math.min(1, t * 3), () => bowl(lerp(222, 96, t), lerp(262, 172, t), 1.05, 1)); } house(292, 226, 1.35, now, { lit: 0.35, stair: 1 }); for (let n = 0; n < 9; n++) { const a = n * 0.7; shape([[292 + (n - 4) * 17, 226], [286 + (n - 4) * 16 + Math.sin(now * 0.6 + a) * 4, 196, 292 + (n - 4) * 15, 172 - (n % 3) * 9]]); ink(DARK, 0.95, 3); } for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(120, 190, 40 + q * 62, -0.5, 0.35); ink('206,214,236', 0.5 * Math.sin(Math.PI * q), 1.2); } one(292, 246, ELI, 8, 0.8, now); ring(292, 246, 15, DARK, 0.95, 2);
    },
    dawnd({ now, s }) {
      const t = ramp(s, 0.4, 3.4); gate(now, { dx: 200, open: lerp(0, 1, t), lit: 0.9 }); dawn(0.42 * t); haze(200, 250, 150, 60, 0.9 * t); { path([[170, 206], [230, 206], [268, 290], [132, 290]]); g.closePath(); fill(`rgba(255,226,158,${0.2 * t})`); } const k = ramp(s, 3.6, 6); one(lerp(200, 146, k), lerp(212, 236, ramp(s, 1.4, 3.4)), SAMUEL, 8, 1, now); fade(k, () => { ring(146, 236, 14, SAMUEL, 0.9, 1.3); }); seat(330, 254, 1); one(330, 214, ELI, 9, 0.9, now);
    },
    ask({ now, s }) {
      gate(now, { dx: 96, open: 1 }); dawn(0.3); seat(286, 260, 1.3); one(286, 208, ELI, 12, 1, now); say(286, 208, Math.PI + 0.1, now, ELI, 1, 78, 19, 0.45); const t = ramp(s, 0.4, 3); const x = lerp(112, 172, t); one(x, 234, SAMUEL, 8.5, 1, now); prints((q) => [lerp(108, x, q), 254], 1, SAMUEL, 0.9, 0.14); // 他身上藏着的话：一叠折得好好的布，还没有打开
      at(x - 24, 246, Math.sin(now * 5) * 0.03, () => { haze(0, -4, 32, 28, 0.8); for (const [y, w, c, d] of [[5, 20, '#4e3442', 0], [-0.5, 17, '#6a4658', 2], [-6, 18.5, '#5a3a4a', -1], [-11, 14, '#74506a', 1]]) { shape([[d - w + 3, y + 0.6], [d - w * 0.3, y - 2, d + w * 0.3, y + 0.4], [d + w * 0.7, y + 1.6, d + w - 2, y - 0.4], [d + w + 3, y + 3, d + w - 2, y + 6], [d + w * 0.2, y + 7.6, d - w + 3, y + 6], [d - w - 2, y + 3.4, d - w + 3, y + 0.6]]); g.closePath(); fill(c); ink('214,164,190', 0.9, 1); shape([[d - w + 5, y + 3.2], [d, y + 4.8, d + w - 1, y + 2.8]]); ink('214,164,190', 0.4, 0.7); } for (let n = 0; n < 5; n++) seg(-13 + n * 2.6, 11.5, -14 + n * 2.6, 16, '214,164,190', 0.8, 0.9); });
    },
    tell({ now, s }) {
      gate(now, { dx: 200, open: 1 }); dawn(0.3); seat(312, 260, 1.3); const t = ramp(s, 0.4, 5.4); one(312, 208, ELI, 12, lerp(1, 0.75, t), now); one(94, 232, SAMUEL, lerp(8, 10, t), 1, now); at(78, 256, 0, () => { quad([[-20, -5], [17, -6], [24, 5], [-27, 6]], '#5a3a4a', '214,164,190', 1, 1.2); seg(-23, 0, 20, -0.5, '214,164,190', 0.4, 0.8); seg(-2, -5.5, -2, 5.5, '214,164,190', 0.4, 0.8); }); for (let n = 0; n < 15; n++) { const q = cl((s - 0.4 - n * 0.24) / 1.8); if (q <= 0) continue; const a = (n / 15) * TAU, x = lerp(104, 312 + Math.cos(a) * (34 + RND[n] * 10), q), y = lerp(230, 204 + Math.sin(a) * (32 + RND[n + 9] * 10), q) - Math.sin(Math.PI * q) * 58; light(x, y, 3.2, n % 3 ? GOLD : DARK, 0.95); }
    },
    bow({ now, s }) {
      sky(0.5); dawn(0.45); land(186); tabernacle(330, 200, 0.7, now, { open: 1, fence: 1 }); const t = ramp(s, 0.6, 4.4); above(150, t, now); haze(150, 150, 110, 150, 0.7 * t); seat(196, 262, 1.2); mat(120, 270, 52); one(lerp(196, 128, t), lerp(214, 250, t), ELI, lerp(12, 9, t), 1, now); one(258, 236, SAMUEL, 8, 1, now);
    },
    words({ now, s }) {
      day(0.4); land(214); const t = ramp(s, 0, 2.4), r = lerp(6, 13, t); tabernacle(40, 222, 0.5, now, { open: 1, fence: 0 }); above(84, 0.7 * t, now); one(92, 190, SAMUEL, r, 1, now); haze(92, 190, 80, 80, 0.9 * t, SAMUEL); for (let n = 0; n < 9; n++) { const q = cl((s - 1.2 - n * 0.42) / 2), x = lerp(104, 142 + n * 28 + RND[n] * 14, q), low = 232 + (n % 3) * 9, y = q < 0.6 ? lerp(188, low - 4, (q / 0.6) ** 2) : lerp(low - 4, 186 - RND[n + 20] * 104, ramp(q, 0.6, 1)); if (q <= 0) continue; if (q > 0.6) { ell(x, low + 3, 10, 2.6); ink(GOLD, 0.55, 1); } light(x, y, 4.4, GOLD, 1); } // 快要碰到地，又亮着升起来
    },
    dan({ now, s }) {
      sky(1); g.fillStyle = '#172241'; g.fillRect(L, 74, R - L, 700); { const M = [[L, 92], [-150, 84], [-60, 88], [10, 70], [44, 62], [78, 44], [104, 48], [132, 34], [160, 40], [186, 30], [214, 42], [244, 38], [270, 54], [306, 60], [350, 78], [450, 84], [600, 78], [R, 90]]; path([...M, [R, 140], [L, 140]]); g.closePath(); fill('#24345c'); path(M); ink(PALE, 0.95, 1.3); for (let n = 4; n < 14; n++) { const [x, y] = M[n], d = 13 + (n * 7) % 11; path([[x - 11, y + 5], [x, y + 1], [x + 12, y + 5], [x + 6, y + 9], [x + 3, y + d], [x - 2, y + 9], [x - 6, y + d - 4]]); g.closePath(); fill('rgba(223,232,251,0.92)'); seg(x + 10, y + 12, x + 24, y + 34, PALE, 0.4, 0.8); } } // 北边的雪山
      g.fillStyle = '#172241'; g.fillRect(L, 118, R - L, 700); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, 122 + n * 19 + Math.sin(x * 0.02 + n * 1.9) * 6); ink(PALE, 0.16, 0.8); } const P = curve([190, 106], [330, 140], [40, 206], [222, 256]); const t = ramp(s, 0.4, 6); road(P, 6, 26); [[0.02, 0.2, 40], [0.24, 0.24, -42], [0.45, 0.27, 48], [0.64, 0.3, -48], [0.84, 0.35, 66]].forEach(([u, k, d], n) => { const [x, y] = P(u), on = ramp(t, u * 0.85, u * 0.85 + 0.12); village(x + d, y + 6, k, 0.1 + 0.85 * on, now, n * 0.17); haze(x + d, y - 6, 60, 36, 0.8 * on); for (let m = 0; m < 5; m++) folk(x + d + (RND[n * 9 + m] - 0.5) * 60, y + 12 + RND[n * 9 + m + 60] * 7, 2.4 + u * 1.4, 0.3 + 0.7 * on); }); const [x, y] = P(t); prints(P, t, SAMUEL, 0.9, 0.04); one(x, y, SAMUEL, lerp(4, 8, t), 1, now); palm(96, 270, 46, 1); at(134, 274, 0, () => { ell(0, 0, 18, 6); fill('#0a1022'); ink(STONE, 1, 3.4); }); palm(60, 266, 34, 0.9); // 最南边：井和椰枣树
    },
    again({ now, s }) {
      day(0.35); land(184); const t = ramp(s, 0.4, 4.4); above(214, 0.4 + 0.6 * t, now); haze(200, 120, 190, 130, 1.1 * t); tabernacle(230, 200, 1.15, now, { open: 0.3 + 0.7 * t, glow: 0.6 + t }); one(238, 214, SAMUEL, 11, 1, now); rings(238, 214, t, GOLD, 3, 18, now); for (let n = 0; n < 34; n++) { const q = ramp(s, 1 + RND[n] * 2, 3.6 + RND[n] * 3), e = n % 2 ? 1 : -1; folk(238 + e * lerp(320, 44 + RND[n + 40] * 170, q), 236 + RND[n + 80] * 34, 4.2, 0.95); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
